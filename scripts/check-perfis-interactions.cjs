// Eventos, DTOs e registos de consola dos ecrãs 21 a 29 (Operador e Administrador).
// Usa o mesmo adaptador de hooks de check-agricultor-interactions.cjs, com useEffect
// e console capturados. Não substitui a conferência visual nem o teste da câmara no dispositivo.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const React = require('react');

let rendering;
const contexts = new Map();
const efeitos = [];
const react = {
  ...React,
  useState(initial) {
    const owner = rendering;
    const index = owner.index++;
    if (!(index in owner.slots)) owner.slots[index] = typeof initial === 'function' ? initial() : initial;
    return [owner.slots[index], value => {
      owner.slots[index] = typeof value === 'function' ? value(owner.slots[index]) : value;
    }];
  },
  useContext: context => contexts.get(context),
  useRef(initial) {
    const owner = rendering;
    const index = owner.index++;
    if (!(index in owner.slots)) owner.slots[index] = { current: initial };
    return owner.slots[index];
  },
  // Executa o efeito na primeira renderização ou quando as dependências mudam; guarda a limpeza.
  useEffect(fn, deps) {
    const owner = rendering;
    const index = owner.index++;
    const anterior = owner.slots[index];
    if (anterior && deps && deps.length === anterior.deps.length && deps.every((d, i) => Object.is(d, anterior.deps[i]))) return;
    if (anterior?.limpar) anterior.limpar();
    const registo = { deps, limpar: undefined };
    owner.slots[index] = registo;
    registo.limpar = fn() || undefined;
    efeitos.push(registo);
  },
};
const native = new Proxy({
  StyleSheet: { create: styles => styles, absoluteFill: {}, absoluteFillObject: {} }, Platform: { OS: 'web' },
  Linking: { openSettings: () => Promise.resolve() },
}, { get: (target, key) => target[key] || key });
let reactRuntime = react;
let nativeRuntime = native;
let safeAreaRuntime = { SafeAreaView: 'SafeAreaView', useSafeAreaInsets: () => ({ bottom: 0 }) };
let svgRuntime = { __esModule: true, default: 'Svg', Path: 'Path', Line: 'Line' };
const linhas = [];
// expo-camera: a permissão e a resposta ao pedido são controladas pelo teste.
const camara = {
  permissao: { granted: true, canAskAgain: true, status: 'granted' },
  resposta: { granted: true, canAskAgain: true, status: 'granted' },
};
const cameraRuntime = {
  CameraView: function CameraView() { return null; },
  useCameraPermissions: () => [camara.permissao, async () => { camara.permissao = camara.resposta; return camara.resposta; }],
};
const consola = { log: (...args) => linhas.push(args.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join(' ')) };
const cache = new Map();
function load(filename) {
  filename = path.resolve(filename);
  if (cache.has(filename)) return cache.get(filename);
  const exports = {};
  cache.set(filename, exports);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(compiled, {
    exports, console: consola, encodeURIComponent,
    require: name => {
      if (name === 'react') return reactRuntime;
      if (name === 'react-native') return nativeRuntime;
      if (name === 'react-native-safe-area-context') return safeAreaRuntime;
      if (name === 'react-native-svg') return svgRuntime;
      if (name === 'expo-camera') return cameraRuntime;
      if (/\.(png|jpe?g)$/.test(name)) return { uri: `file://${name}` };
      if (!name.startsWith('.')) return require(name);
      const resolved = path.resolve(path.dirname(filename), name);
      return load(['.ts', '.tsx'].map(ext => resolved + ext).find(candidate => fs.existsSync(candidate)));
    },
  }, { filename });
  return exports;
}
function component(fn, props = {}) {
  const owner = { slots: [], index: 0, render() {
    owner.index = 0;
    rendering = owner;
    return fn(props);
  } };
  return owner;
}
// Desdobra componentes de função locais (ex.: Acao) para encontrar os seus Pressable.
function nodes(tree, predicate) {
  if (Array.isArray(tree)) return tree.flatMap(child => nodes(child, predicate));
  if (!tree || typeof tree !== 'object' || !tree.props) return [];
  return [...(predicate(tree) ? [tree] : []), ...nodes(tree.props.children, predicate)];
}
function find(tree, name, prop, value) {
  const node = nodes(tree, n => n.type?.name === name && n.props[prop] === value)[0];
  assert.ok(node, `Componente esperado: ${name} ${prop}=${value}`);
  return node.props;
}
function count(tree, name) { return nodes(tree, n => n.type?.name === name).length; }
// Cada ação deve produzir exatamente uma linha "Ação" na consola.
function acao(executar, esperado) {
  const antes = linhas.length;
  executar();
  const novas = linhas.slice(antes).filter(l => l.includes('] Ação "'));
  assert.equal(novas.length, 1, `Uma linha de ação esperada para ${esperado}, obtidas: ${novas.join(' | ')}`);
  assert.ok(novas[0].startsWith(esperado), `Linha esperada: ${esperado}\nObtida: ${novas[0]}`);
  return linhas.slice(antes);
}

async function main() {
// ---------- Operador ----------
const operadorRoot = path.join(__dirname, '../src/operador');
const { OperadorProvider, OperadorContext } = load(path.join(operadorRoot, 'context/OperadorContext.tsx'));
const providerOp = component(OperadorProvider, { children: null });
const ctxOp = () => { const v = providerOp.render().props.value; contexts.set(OperadorContext, v); return v; };
const renderOp = screen => { ctxOp(); return screen.render(); };
ctxOp();

const { MinhasTarefasScreen } = load(path.join(operadorRoot, 'screens/MinhasTarefasScreen.tsx'));
const tarefas = component(MinhasTarefasScreen);
renderOp(tarefas);
assert.ok(linhas.includes('[Operador][21 · As minhas tarefas] Ação "abrir ecrã"'));
assert.ok(linhas.includes('[Operador][21 · As minhas tarefas] Pedido simulado GET /operadores/joao/tarefas'));
assert.ok(find(renderOp(tarefas), 'Notice', 'tone', 'info').children.join('').includes('2 notificações por ler'));
let novas = acao(() => find(renderOp(tarefas), 'Filtros', 'label', 'Estado das tarefas').onChange('emCurso'), '[Operador][21 · As minhas tarefas] Ação "separador de estado"');
assert.ok(!novas.some(l => l.includes('Pedido simulado')), 'Trocar de separador não faz pedido');
acao(() => find(renderOp(tarefas), 'OperadorScreen', 'title', 'As minhas tarefas').onSelecionarAba('Perfil'), '[Operador][21 · As minhas tarefas] Ação "barra de navegação": {"aba":"Perfil"}');
const linhasAntesRender = linhas.length;
renderOp(tarefas); renderOp(tarefas);
assert.equal(linhas.length, linhasAntesRender, 'Renderizar não regista ações');

const { AlertasOperadorScreen } = load(path.join(operadorRoot, 'screens/AlertasOperadorScreen.tsx'));
const alertas = component(AlertasOperadorScreen);
renderOp(alertas);
const marcar = () => nodes(renderOp(alertas), n => n.props.accessibilityRole === 'button' && n.props.style && n.props.disabled !== undefined)[0].props;
novas = acao(() => marcar().onPress(), '[Operador][25b · Alertas] Ação "marcar como lidas"');
assert.ok(novas.includes('[Operador][25b · Alertas] Pedido simulado PATCH /operadores/joao/notificacoes/lidas · corpo: DTO "leituraAlertas"'));
assert.ok(novas.some(l => l.startsWith('[Operador] DTO "leituraAlertas": {"operadorId":"joao","notificacaoIds":["n1","n2"]}')));
assert.equal(ctxOp().notificacoes.filter(n => !n.lida).length, 0);
assert.equal(find(renderOp(alertas), 'Filtros', 'label', 'Filtrar alertas').opcoes[1].label, 'Não lidas (0)');
assert.equal(count(renderOp(tarefas), 'Notice'), 0, 'O aviso de notificações desaparece quando já foram lidas');
const { PerfilOperadorScreen } = load(path.join(operadorRoot, 'screens/PerfilOperadorScreen.tsx'));
const perfilOp = component(PerfilOperadorScreen);
renderOp(perfilOp);
assert.equal(find(renderOp(perfilOp), 'OpcaoConta', 'title', 'Notificações').subtitle, 'Sem notificações por ler');
acao(() => find(renderOp(perfilOp), 'Button', 'label', 'Terminar sessão').onPress(), '[Operador][25 · O meu perfil] Ação "Terminar sessão"');
acao(() => find(renderOp(perfilOp), 'OpcaoConta', 'title', 'Alterar palavra-passe').onPress(), '[Operador][25 · O meu perfil] Ação "opção Alterar palavra-passe"');

const { ObservacaoScreen } = load(path.join(operadorRoot, 'screens/ObservacaoScreen.tsx'));
const obs = component(ObservacaoScreen);
assert.equal(find(renderOp(obs), 'TextField', 'label', 'Observações').value, '');
assert.equal(find(renderOp(obs), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa').marcada, false);
novas = acao(() => find(renderOp(obs), 'Button', 'label', 'Confirmar conclusão e observação').onPress(), '[Operador][24 · Concluir e observar] Ação "Confirmar conclusão e observação"');
assert.ok(novas.some(l => l.includes('"errosDeValidacao":{"confirmouConclusao":"Confirme que concluiu a tarefa."')));
assert.equal(ctxOp().ultimosDTOs.observacaoTarefa, undefined);
acao(() => find(renderOp(obs), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa').onChange(true), '[Operador][24 · Concluir e observar] Ação "caixa de confirmação": {"marcada":true}');
for (const [label, valor] of [['Estado de crescimento', 'Floração'], ['Estado de saúde', 'Saudável'], ['Condição do solo', 'Seco']]) {
  acao(() => find(renderOp(obs), 'CampoSelecao', 'label', label).onPress(), '[Operador][24 · Concluir e observar] Ação "abrir seletor"');
  acao(() => find(renderOp(obs), 'SeletorModal', 'title', label).onConfirm(valor), '[Operador][24 · Concluir e observar] Ação "confirmar seletor"');
}
acao(() => find(renderOp(obs), 'CampoSelecao', 'label', 'Estado de saúde').onPress(), '[Operador][24 · Concluir e observar] Ação "abrir seletor"');
acao(() => find(renderOp(obs), 'SeletorModal', 'title', 'Estado de saúde').onClose(), '[Operador][24 · Concluir e observar] Ação "cancelar seletor"');
acao(() => find(renderOp(obs), 'TextField', 'label', 'Observações').onChangeText('  Solo húmido.  '), '[Operador][24 · Concluir e observar] Ação "escrever": {"observacoes":"  Solo húmido.  "}');
find(renderOp(obs), 'TextField', 'label', 'Data de colheita (opcional)').onChangeText('31/02/2026');
find(renderOp(obs), 'Button', 'label', 'Confirmar conclusão e observação').onPress();
assert.ok(find(renderOp(obs), 'TextField', 'label', 'Data de colheita (opcional)').error);
assert.equal(ctxOp().ultimosDTOs.observacaoTarefa, undefined);
find(renderOp(obs), 'TextField', 'label', 'Data de colheita (opcional)').onChangeText('29/02/2028');
novas = acao(() => find(renderOp(obs), 'Button', 'label', 'Confirmar conclusão e observação').onPress(), '[Operador][24 · Concluir e observar] Ação "Confirmar conclusão e observação"');
const dtoObs = ctxOp().ultimosDTOs.observacaoTarefa;
assert.equal(dtoObs.dataColheita, '2028-02-29'); assert.equal(dtoObs.observacoes, 'Solo húmido.'); assert.equal(dtoObs.estadoSaude, 'Saudável');
assert.ok(novas.includes('[Operador][24 · Concluir e observar] Pedido simulado POST /tarefas/o1/observacoes · corpo: DTO "observacaoTarefa"'));
find(renderOp(obs), 'TextField', 'label', 'Data de colheita (opcional)').onChangeText('');
find(renderOp(obs), 'Button', 'label', 'Confirmar conclusão e observação').onPress();
assert.equal(ctxOp().ultimosDTOs.observacaoTarefa.dataColheita, null);
const obsDemo = component(ObservacaoScreen, { demonstrarPreenchido: true });
assert.ok(find(renderOp(obsDemo), 'TextField', 'label', 'Observações').value.startsWith('Rega concluída'));

const { ConcluirTarefaScreen } = load(path.join(operadorRoot, 'screens/ConcluirTarefaScreen.tsx'));
const concluir = component(ConcluirTarefaScreen);
assert.equal(find(renderOp(concluir), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa').marcada, false);
assert.equal(find(renderOp(concluir), 'TextField', 'label', 'Observação rápida (opcional)').value, '');
find(renderOp(concluir), 'Button', 'label', 'Concluir tarefa').onPress();
assert.equal(ctxOp().ultimosDTOs.conclusaoTarefa, undefined);
find(renderOp(concluir), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa').onChange(true);
novas = acao(() => find(renderOp(concluir), 'Button', 'label', 'Concluir tarefa').onPress(), '[Operador][24b · Concluir tarefa] Ação "Concluir tarefa"');
assert.ok(novas.includes('[Operador][24b · Concluir tarefa] Pedido simulado PATCH /tarefas/o1 · corpo: DTO "conclusaoTarefa"'));
assert.equal(ctxOp().ultimosDTOs.conclusaoTarefa.confirmouConclusao, true);
assert.equal(find(renderOp(component(ConcluirTarefaScreen, { demonstrarPreenchido: true })), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa').marcada, true);

const { LerCodigoQrScreen } = load(path.join(operadorRoot, 'screens/LerCodigoQrScreen.tsx'));
// 22a com permissão já concedida: Permitir fecha o diálogo e a câmara fica ativa.
const qr = component(LerCodigoQrScreen, { estado: 'permissao' });
renderOp(qr);
assert.ok(linhas.includes('[Operador][22 · Ler QR] Ação "permissão da câmara": {"estado":"granted","podePedirDeNovo":true}'));
assert.equal(count(renderOp(qr), 'CameraView'), 0, 'A câmara não fica ativa por baixo do diálogo');
let promessa;
acao(() => { promessa = find(renderOp(qr), 'DialogoPermissao', 'permitir', 'Permitir').onPermitir(); }, '[Operador][22 · Ler QR] Ação "Permitir câmara"');
await promessa;
assert.ok(linhas.at(-1).startsWith('[Operador][22 · Ler QR] Ação "resposta da permissão": {"estado":"granted"'));
assert.equal(count(renderOp(qr), 'DialogoPermissao'), 0);
assert.ok(linhas.includes('[Operador][22 · Ler QR] Ação "câmara ligada"'));
const camera = find(renderOp(qr), 'CameraView', 'facing', 'back');
assert.equal(camera.barcodeScannerSettings.barcodeTypes.join(), 'qr');
assert.equal(camera.enableTorch, false);
acao(() => find(renderOp(qr), 'Acao', 'label', 'Lanterna').onPress(), '[Operador][22 · Ler QR] Ação "lanterna": {"ligada":true');
assert.equal(find(renderOp(qr), 'CameraView', 'facing', 'back').enableTorch, true);

// Leitura válida: 22b com a parcela lida (P03), DTO e um só GET; as leituras seguintes ficam bloqueadas.
const ler = find(renderOp(qr), 'CameraView', 'facing', 'back').onBarcodeScanned;
novas = acao(() => ler({ data: 'campovivo:parcela:P03', type: 'qr' }), '[Operador][22 · Ler QR] Ação "código lido": {"conteudo":"campovivo:parcela:P03","tipo":"qr","resultado":"parcela","parcelaId":"P03"}');
assert.ok(novas.includes('[Operador][22 · Ler QR] Pedido simulado GET /parcelas/P03?operadorId=joao'));
assert.ok(novas.some(l => l.startsWith('[Operador] DTO "leituraQr": {"operadorId":"joao","parcelaId":"P03"')));
assert.equal(ctxOp().ultimosDTOs.leituraQr.parcelaId, 'P03');
const lido = renderOp(qr);
assert.equal(find(lido, 'FolhaInferior', 'titulo', 'Parcela detetada').titulo, 'Parcela detetada');
assert.equal(find(lido, 'CameraView', 'facing', 'back').onBarcodeScanned, undefined);
assert.equal(JSON.stringify(nodes(lido, n => n.type?.name === 'CartaoTarefa').map(n => n.props.tarefa.id)), '["o2"]');
const antesRepeticao = linhas.length;
ler({ data: 'campovivo:parcela:P01', type: 'qr' });
assert.equal(linhas.length, antesRepeticao, 'Leituras repetidas são ignoradas');
assert.equal(ctxOp().ultimosDTOs.leituraQr.parcelaId, 'P03');

// Leitura inválida: 22c; "Tentar novamente" volta a ler.
acao(() => find(renderOp(qr), 'Button', 'label', 'Ler outro código').onPress(), '[Operador][22 · Ler QR] Ação "Ler outro código"');
const lerOutro = find(renderOp(qr), 'CameraView', 'facing', 'back').onBarcodeScanned;
acao(() => lerOutro({ data: 'https://exemplo.pt', type: 'qr' }), '[Operador][22 · Ler QR] Ação "código lido": {"conteudo":"https://exemplo.pt","tipo":"qr","resultado":"não reconhecido"}');
assert.equal(find(renderOp(qr), 'FolhaInferior', 'titulo', 'Código não reconhecido').titulo, 'Código não reconhecido');
assert.equal(ctxOp().ultimosDTOs.leituraQr.parcelaId, 'P03');
acao(() => find(renderOp(qr), 'Button', 'label', 'Tentar novamente').onPress(), '[Operador][22 · Ler QR] Ação "Tentar novamente"');
assert.equal(typeof find(renderOp(qr), 'CameraView', 'facing', 'back').onBarcodeScanned, 'function');

// Pré-visualização 22b: P01 do Figma, sem leitura.
const qrLido = component(LerCodigoQrScreen, { estado: 'lido' });
renderOp(qrLido);
assert.equal(JSON.stringify(nodes(renderOp(qrLido), n => n.type?.name === 'CartaoTarefa').map(n => n.props.tarefa.id)), '["o1"]');
acao(() => find(renderOp(qrLido), 'Button', 'label', 'Ler outro código').onPress(), '[Operador][22 · Ler QR] Ação "Ler outro código"');
assert.equal(count(renderOp(qrLido), 'FolhaInferior'), 0);

// Código manual: abre preenchido com P01, valida e abre a parcela como uma leitura.
const campo = tree => find(tree, 'TextField', 'label', 'Código da parcela');
const manual = component(LerCodigoQrScreen);
renderOp(manual);
acao(() => find(renderOp(manual), 'Acao', 'label', 'Código manual').onPress(), '[Operador][22 · Ler QR] Ação "Código manual"');
assert.equal(campo(renderOp(manual)).value, 'P01');
assert.equal(find(renderOp(manual), 'CameraView', 'facing', 'back').onBarcodeScanned, undefined);
acao(() => campo(renderOp(manual)).onChangeText('P09'), '[Operador][22 · Ler QR] Ação "escrever": {"codigo":"P09"}');
acao(() => find(renderOp(manual), 'Button', 'label', 'Confirmar código').onPress(), '[Operador][22 · Ler QR] Ação "Confirmar código": {"codigo":"P09","errosDeValidacao"');
assert.ok(campo(renderOp(manual)).error);
campo(renderOp(manual)).onChangeText(' p02 ');
assert.equal(campo(renderOp(manual)).error, undefined);
novas = acao(() => find(renderOp(manual), 'Button', 'label', 'Confirmar código').onPress(), '[Operador][22 · Ler QR] Ação "Confirmar código": {"codigo":" p02 ","valido":true,"parcelaId":"P02"}');
assert.ok(novas.includes('[Operador][22 · Ler QR] Pedido simulado GET /parcelas/P02?operadorId=joao'));
assert.equal(ctxOp().ultimosDTOs.leituraQr.parcelaId, 'P02');
assert.equal(find(renderOp(manual), 'FolhaInferior', 'titulo', 'Parcela detetada').titulo, 'Parcela detetada');
// A partir do 22c, com o código de teste por omissão e sem precisar da câmara.
const manualInvalido = component(LerCodigoQrScreen, { estado: 'naoReconhecido' });
renderOp(manualInvalido);
acao(() => find(renderOp(manualInvalido), 'Button', 'label', 'Introduzir código manualmente').onPress(), '[Operador][22 · Ler QR] Ação "Introduzir código manualmente"');
find(renderOp(manualInvalido), 'Button', 'label', 'Confirmar código').onPress();
assert.equal(ctxOp().ultimosDTOs.leituraQr.parcelaId, 'P01');
assert.equal(find(renderOp(manualInvalido), 'FolhaInferior', 'titulo', 'Parcela detetada').titulo, 'Parcela detetada');

// Permissão por pedir, recusada e recusada de forma definitiva.
camara.permissao = { granted: false, canAskAgain: true, status: 'undetermined' };
camara.resposta = { granted: false, canAskAgain: false, status: 'denied' };
const qrSem = component(LerCodigoQrScreen);
renderOp(qrSem);
assert.equal(count(renderOp(qrSem), 'DialogoPermissao'), 1, 'O diálogo 22a abre quando a permissão ainda não foi pedida');
acao(() => find(renderOp(qrSem), 'DialogoPermissao', 'permitir', 'Permitir').onRecusar(), '[Operador][22 · Ler QR] Ação "Não permitir câmara"');
assert.ok(find(renderOp(qrSem), 'Notice', 'tone', 'danger').children.startsWith('Sem acesso à câmara'));
assert.equal(count(renderOp(qrSem), 'CameraView'), 0);
acao(() => { promessa = find(renderOp(qrSem), 'Button', 'label', 'Permitir acesso à câmara').onPress(); }, '[Operador][22 · Ler QR] Ação "Permitir câmara"');
await promessa;
assert.ok(find(renderOp(qrSem), 'Notice', 'tone', 'danger').children.includes('definitiva'));
assert.ok(linhas.includes('[Operador][22 · Ler QR] Ação "permissão da câmara": {"estado":"denied","podePedirDeNovo":false}'));
acao(() => find(renderOp(qrSem), 'Button', 'label', 'Abrir definições').onPress(), '[Operador][22 · Ler QR] Ação "Abrir definições"');
camara.permissao = { granted: true, canAskAgain: true, status: 'granted' };

// Fechar um ecrã executa a limpeza do efeito e regista o fecho.
const antesFecho = linhas.length;
efeitos.forEach(e => e.limpar && e.limpar());
assert.ok(linhas.slice(antesFecho).includes('[Operador][22 · Ler QR] Ação "fechar ecrã"'));
console.log('Operador: ecrãs 21 a 25b registam aberturas, ações, DTOs e pedidos simulados; contadores derivam do Context.');

// ---------- Administrador ----------
const adminRoot = path.join(__dirname, '../src/administrador');
const { AdministradorProvider, AdministradorContext } = load(path.join(adminRoot, 'context/AdministradorContext.tsx'));
const providerAd = component(AdministradorProvider, { children: null });
const ctxAd = () => { const v = providerAd.render().props.value; contexts.set(AdministradorContext, v); return v; };
const renderAd = screen => { ctxAd(); return screen.render(); };
ctxAd();

const { EmpresasScreen } = load(path.join(adminRoot, 'screens/EmpresasScreen.tsx'));
const empresas = component(EmpresasScreen);
renderAd(empresas);
assert.ok(linhas.includes('[Administrador][26 · Empresas] Pedido simulado GET /admin/empresas'));
novas = acao(() => find(renderAd(empresas), 'PesquisaCampos', 'placeholder', 'Pesquisar empresa ou NIF').onChange(' Hortas'), '[Administrador][26 · Empresas] Ação "escrever pesquisa": {"termo":" Hortas"}');
assert.ok(novas.includes('[Administrador] DTO "pesquisa": {"recurso":"empresas","termo":"Hortas"}'));
assert.ok(!novas.some(l => l.includes('Pedido simulado')), 'A pesquisa filtra no cliente');
find(renderAd(empresas), 'PesquisaCampos', 'placeholder', 'Pesquisar empresa ou NIF').onChange('');
assert.equal(count(renderAd(empresas), 'Filtros'), 0);
acao(() => find(renderAd(empresas), 'PesquisaCampos', 'placeholder', 'Pesquisar empresa ou NIF').alternarFiltros(), '[Administrador][26 · Empresas] Ação "botão de filtros": {"visiveis":true}');
acao(() => find(renderAd(empresas), 'Filtros', 'label', 'Filtrar por localidade').onChange('Chaves'), '[Administrador][26 · Empresas] Ação "opção de filtro"');
novas = acao(() => find(renderAd(empresas), 'Button', 'label', 'Aplicar filtros').onPress(), '[Administrador][26 · Empresas] Ação "Aplicar filtros"');
assert.ok(novas.includes('[Administrador][26 · Empresas] Pedido simulado GET /admin/empresas?localidade=Chaves'));
assert.equal(ctxAd().ultimosDTOs.filtro.filtros.localidade, 'Chaves');
assert.equal(count(renderAd(empresas), 'Filtros'), 0);
ctxAd().selecionarEmpresa('terra-douro');
assert.equal(ctxAd().empresaSelecionadaId, 'terra-douro');
assert.equal(ctxAd().ultimosDTOs.selecaoEmpresa.empresaId, 'terra-douro');
acao(() => find(renderAd(empresas), 'OpcaoConta', 'title', 'Ver campos desta empresa').onPress(), '[Administrador][26 · Empresas] Ação "Ver campos desta empresa": {"empresaId":"terra-douro"}');

const { UtilizadoresScreen } = load(path.join(adminRoot, 'screens/UtilizadoresScreen.tsx'));
const utilizadores = component(UtilizadoresScreen);
assert.equal(count(renderAd(utilizadores), 'PessoaCard'), 10);
novas = acao(() => find(renderAd(utilizadores), 'Filtros', 'label', 'Tipo de utilizador').onChange('Operador'), '[Administrador][27 · Utilizadores] Ação "separador de tipo"');
assert.ok(!novas.some(l => l.includes('Pedido simulado')));
assert.equal(count(renderAd(utilizadores), 'PessoaCard'), 7);
acao(() => find(renderAd(utilizadores), 'CampoSelecao', 'label', 'Empresa').onPress(), '[Administrador][27 · Utilizadores] Ação "abrir seletor"');
novas = acao(() => find(renderAd(utilizadores), 'SeletorModal', 'title', 'Empresa').onConfirm('hortas-norte'), '[Administrador][27 · Utilizadores] Ação "confirmar seletor"');
assert.ok(novas.includes('[Administrador][27 · Utilizadores] Pedido simulado GET /admin/utilizadores?empresaId=hortas-norte&tipo=Operador'));
assert.equal(count(renderAd(utilizadores), 'PessoaCard'), 2);
novas = acao(() => find(renderAd(utilizadores), 'PessoaCard', 'nome', 'Tiago Alves').onPress(), '[Administrador][27 · Utilizadores] Ação "cartão de utilizador"');
assert.equal(ctxAd().ultimosDTOs.selecaoUtilizador.utilizadorId, 'tiago');
acao(() => find(renderAd(utilizadores), 'PesquisaCampos', 'placeholder', 'Pesquisar nome ou email').alternarFiltros(), '[Administrador][27 · Utilizadores] Ação "botão de filtros": {"visiveis":false}');
assert.equal(count(renderAd(utilizadores), 'CampoSelecao'), 0);

const { CamposAdminScreen } = load(path.join(adminRoot, 'screens/CamposAdminScreen.tsx'));
const { parcelasMapa } = load(path.join(__dirname, '../src/agricultor/campos/components/MapaParcelas.tsx'));
const campos = component(CamposAdminScreen);
renderAd(campos);
acao(() => find(renderAd(campos), 'CampoSelecao', 'label', 'Âmbito da listagem').onPress(), '[Administrador][28 · Campos e detalhe] Ação "abrir seletor"');
acao(() => find(renderAd(campos), 'SeletorModal', 'title', 'Âmbito da listagem').onClose(), '[Administrador][28 · Campos e detalhe] Ação "cancelar seletor"');
acao(() => find(renderAd(campos), 'MapaParcelas', 'selecionada', parcelasMapa[0]).onSelecionar(parcelasMapa[2]), '[Administrador][28 · Campos e detalhe] Ação "parcela do mapa": {"parcelaId":"P03"}');
assert.equal(ctxAd().ultimosDTOs.selecaoParcela.parcelaId, 'P03');

const { PerfilAdministradorScreen } = load(path.join(adminRoot, 'screens/PerfilAdministradorScreen.tsx'));
const perfilAd = component(PerfilAdministradorScreen);
renderAd(perfilAd);
acao(() => find(renderAd(perfilAd), 'Button', 'label', 'Terminar sessão').onPress(), '[Administrador][29 · Perfil] Ação "Terminar sessão"');
acao(() => find(renderAd(perfilAd), 'AdministradorScreen', 'title', 'Perfil').onSelecionarAba('Empresas'), '[Administrador][29 · Perfil] Ação "barra de navegação": {"aba":"Empresas"}');
console.log('Administrador: ecrãs 26 a 29 registam pesquisa, filtros com pedido, seleções e cliques; empresa selecionada no Context.');

// ---------- Composição real com React e React Native Web ----------
cache.clear();
reactRuntime = React;
nativeRuntime = require('react-native-web');
safeAreaRuntime = {
  SafeAreaView: ({ children, style }) => React.createElement(nativeRuntime.View, { style }, children),
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
};
// Qualquer primitiva SVG (Path, Line, Rect, G...) é renderizada como o elemento homónimo.
svgRuntime = new Proxy({
  __esModule: true,
  default: ({ children, width, height, viewBox, fill }) => React.createElement('svg', { width, height, viewBox, fill }, children),
}, { get: (target, key) => target[key] ?? (typeof key === 'string' ? ({ children, accessible, ...props }) => React.createElement(key.toLowerCase(), props, children) : undefined) });
const { renderToStaticMarkup } = require('react-dom/server');
const ProvOp = load(path.join(operadorRoot, 'context/OperadorContext.tsx')).OperadorProvider;
const ProvAd = load(path.join(adminRoot, 'context/AdministradorContext.tsx')).AdministradorProvider;
for (const [root, Prov, name, title, props] of [
  [operadorRoot, ProvOp, 'MinhasTarefasScreen', 'As minhas tarefas'], [operadorRoot, ProvOp, 'MinhasTarefasScreen', 'Está tudo em dia', { vazio: true }],
  [operadorRoot, ProvOp, 'LerCodigoQrScreen', 'Ler código QR'], [operadorRoot, ProvOp, 'LerCodigoQrScreen', 'Parcela detetada', { estado: 'lido' }],
  [operadorRoot, ProvOp, 'LerCodigoQrScreen', 'Código não reconhecido', { estado: 'naoReconhecido' }],
  [operadorRoot, ProvOp, 'ParcelaTarefaScreen', 'P01 · Parcela e tarefa'], [operadorRoot, ProvOp, 'ConcluirTarefaScreen', 'Concluir tarefa'],
  [operadorRoot, ProvOp, 'ObservacaoScreen', 'Concluir e observar'], [operadorRoot, ProvOp, 'ResultadoTarefaScreen', 'Tarefa concluída'],
  [operadorRoot, ProvOp, 'ResultadoTarefaScreen', 'Guardado no telemóvel', { offline: true }],
  [operadorRoot, ProvOp, 'PerfilOperadorScreen', 'O meu perfil'], [operadorRoot, ProvOp, 'AlertasOperadorScreen', 'Alertas'],
  [adminRoot, ProvAd, 'EmpresasScreen', 'Empresas'], [adminRoot, ProvAd, 'UtilizadoresScreen', 'Utilizadores'],
  [adminRoot, ProvAd, 'CamposAdminScreen', 'Campos e detalhe'], [adminRoot, ProvAd, 'PerfilAdministradorScreen', 'Rita Santos'],
]) {
  const Screen = load(path.join(root, `screens/${name}.tsx`))[name];
  const html = renderToStaticMarkup(React.createElement(Prov, null, React.createElement(Screen, props)));
  assert.ok(html.includes(title), `O ecrã ${name} deve renderizar "${title}".`);
}
console.log('Operador e Administrador: as composições renderizaram com React e React Native Web.');
}
main().catch(erro => { console.error(erro); process.exit(1); });

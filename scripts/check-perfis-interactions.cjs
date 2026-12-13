// DTOs e pedidos simulados na consola dos ecrãs 21 a 29 (Operador e Administrador).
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
// React Navigation simulado: os ecrãs recebem navigation/route como props (e via useNavigation)
// e cada chamada fica registada em navegacoes, para verificar o destino sem um navegador real.
const navegacoes = [];
const acaoNavegacao = nome => (...args) => { navegacoes.push([nome, ...args]); };
const navigation = {
  navigate: acaoNavegacao('navigate'), push: acaoNavegacao('push'), replace: acaoNavegacao('replace'),
  goBack: acaoNavegacao('goBack'), popTo: acaoNavegacao('popTo'), popToTop: acaoNavegacao('popToTop'), reset: acaoNavegacao('reset'),
  addListener: () => () => {}, getParent: () => ({ reset: acaoNavegacao('reset do pai') }),
};
const navigationRuntime = { useNavigation: () => navigation, useIsFocused: () => true };
// Parâmetros de rota por omissão de cada ecrã (os mesmos dados das pré-visualizações do Figma).
const paramsPadrao = {
  ParcelaTarefaScreen: { parcelaId: 'P01' }, ConcluirTarefaScreen: { tarefaId: 'o1' },
  ObservacaoScreen: { tarefaId: 'o1' }, ResultadoTarefaScreen: { tarefaId: 'o1', offline: false },
};
const propsNavegacao = (nome, props = {}) => ({
  navigation, route: { name: nome, params: { ...paramsPadrao[nome], ...(props.offline !== undefined && { offline: props.offline }) } }, ...props,
});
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
      if (name === '@react-navigation/native') return navigationRuntime;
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
// Verifica a última ação de navegação registada.
// JSON porque os objetos vêm do contexto vm (outro protótipo).
function navegou(...esperada) { assert.equal(JSON.stringify(navegacoes.at(-1)), JSON.stringify(esperada)); }
function count(tree, name) { return nodes(tree, n => n.type?.name === name).length; }
// A consola só pode receber DTOs e pedidos simulados: cada passo indica as linhas exatas esperadas
// (por prefixo). Sem argumentos, o passo não pode escrever nada.
function esperar(executar, ...esperadas) {
  const antes = linhas.length;
  executar();
  const novas = linhas.slice(antes);
  assert.equal(novas.length, esperadas.length, `Esperadas ${esperadas.length} linhas, obtidas: ${novas.join(' | ') || 'nenhuma'}`);
  esperadas.forEach((inicio, i) => assert.ok(novas[i].startsWith(inicio), `Linha esperada: ${inicio}\nObtida: ${novas[i]}`));
}

async function main() {
// ---------- Operador ----------
const operadorRoot = path.join(__dirname, '../src/operador');
const { OperadorProvider, OperadorContext } = load(path.join(operadorRoot, 'context/OperadorContext.tsx'));
const providerOp = component(OperadorProvider, { children: null });
const ctxOp = () => { const v = providerOp.render().props.value; contexts.set(OperadorContext, v); return v; };
const renderOp = screen => { ctxOp(); return screen.render(); };
ctxOp();
const ecraOp = (nome, props) => component(load(path.join(operadorRoot, `screens/${nome}.tsx`))[nome], propsNavegacao(nome, props));
const botao = (screen, label) => find(renderOp(screen), 'Button', 'label', label);
const texto = (screen, label) => find(renderOp(screen), 'TextField', 'label', label);

const tarefas = ecraOp('MinhasTarefasScreen');
esperar(() => renderOp(tarefas), '[Operador][21 · As minhas tarefas] Pedido simulado GET /operadores/joao/tarefas');
assert.ok(find(renderOp(tarefas), 'Notice', 'tone', 'info').children.join('').includes('2 notificações por ler'));
esperar(() => find(renderOp(tarefas), 'Filtros', 'label', 'Estado das tarefas').onChange('emCurso'));
esperar(() => { renderOp(tarefas); renderOp(tarefas); });
esperar(() => nodes(renderOp(tarefas), n => n.props.accessibilityRole === 'button' && n.props.onPress)[0].props.onPress());
navegou('navigate', 'ParcelaTarefa', { parcelaId: 'P01' });
esperar(() => find(renderOp(tarefas), 'Filtros', 'label', 'Estado das tarefas').onChange('pendente'));
const cartao = nodes(renderOp(tarefas), n => n.type?.name === 'CartaoTarefa')[0].props;
cartao.onPress();
navegou('navigate', 'ParcelaTarefa', { parcelaId: cartao.tarefa.parcelaId });
botao(ecraOp('MinhasTarefasScreen', { vazio: true }), 'Ler código QR de uma parcela').onPress();
navegou('navigate', 'Ler QR');

const alertas = ecraOp('AlertasOperadorScreen');
esperar(() => renderOp(alertas), '[Operador][25b · Alertas] Pedido simulado GET /operadores/joao/notificacoes');
const marcar = () => nodes(renderOp(alertas), n => n.props.accessibilityRole === 'button' && n.props.style && n.props.disabled !== undefined)[0].props;
esperar(() => marcar().onPress(),
  '[Operador][25b · Alertas] Pedido simulado PATCH /operadores/joao/notificacoes/lidas · corpo: DTO "leituraAlertas"',
  '[Operador] DTO "leituraAlertas": {"operadorId":"joao","notificacaoIds":["n1","n2"]}');
esperar(() => marcar().onPress());
assert.equal(ctxOp().notificacoes.filter(n => !n.lida).length, 0);
assert.equal(find(renderOp(alertas), 'Filtros', 'label', 'Filtrar alertas').opcoes[1].label, 'Não lidas (0)');
assert.equal(count(renderOp(tarefas), 'Notice'), 0, 'O aviso de notificações desaparece quando já foram lidas');
const perfilOp = ecraOp('PerfilOperadorScreen');
esperar(() => renderOp(perfilOp), '[Operador][25 · O meu perfil] Pedido simulado GET /utilizador/me');
assert.equal(find(renderOp(perfilOp), 'OpcaoConta', 'title', 'Notificações').subtitle, 'Sem notificações por ler');
esperar(() => botao(perfilOp, 'Terminar sessão').onPress());
navegou('reset do pai', { index: 0, routes: [{ name: 'Abas' }] });

const obs = ecraOp('ObservacaoScreen');
esperar(() => renderOp(obs));
assert.equal(texto(obs, 'Observações').value, '');
assert.equal(find(renderOp(obs), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa').marcada, false);
// Submissão inválida e preenchimento dos campos não escrevem nada.
esperar(() => botao(obs, 'Confirmar conclusão e observação').onPress());
assert.equal(ctxOp().ultimosDTOs.observacaoTarefa, undefined);
esperar(() => {
  find(renderOp(obs), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa').onChange(true);
  for (const [label, valor] of [['Estado de crescimento', 'Floração'], ['Estado de saúde', 'Saudável'], ['Condição do solo', 'Seco']]) {
    find(renderOp(obs), 'CampoSelecao', 'label', label).onPress();
    find(renderOp(obs), 'SeletorModal', 'title', label).onConfirm(valor);
  }
  texto(obs, 'Observações').onChangeText('  Solo húmido.  ');
  texto(obs, 'Data de colheita (opcional)').onChangeText('31/02/2026');
  botao(obs, 'Confirmar conclusão e observação').onPress();
});
assert.ok(texto(obs, 'Data de colheita (opcional)').error);
assert.equal(ctxOp().ultimosDTOs.observacaoTarefa, undefined);
texto(obs, 'Data de colheita (opcional)').onChangeText('29/02/2028');
esperar(() => botao(obs, 'Confirmar conclusão e observação').onPress(),
  '[Operador] DTO "observacaoTarefa": {"tarefaId":"o1","confirmouConclusao":true,"estadoCrescimento":"Floração","estadoSaude":"Saudável","condicaoSolo":"Seco","dataColheita":"2028-02-29","observacoes":"Solo húmido.","fotografias":0}',
  '[Operador][24 · Concluir e observar] Pedido simulado POST /tarefas/o1/observacoes · corpo: DTO "observacaoTarefa"');
navegou('replace', 'Resultado', { tarefaId: 'o1', offline: false });
texto(obs, 'Data de colheita (opcional)').onChangeText('');
botao(obs, 'Confirmar conclusão e observação').onPress();
assert.equal(ctxOp().ultimosDTOs.observacaoTarefa.dataColheita, null);
assert.ok(texto(ecraOp('ObservacaoScreen', { demonstrarPreenchido: true }), 'Observações').value.startsWith('Rega concluída'));

const concluir = ecraOp('ConcluirTarefaScreen');
const caixa = screen => find(renderOp(screen), 'CaixaConfirmacao', 'label', 'Confirmo que concluí a tarefa');
esperar(() => renderOp(concluir));
assert.equal(caixa(concluir).marcada, false);
assert.equal(texto(concluir, 'Observação rápida (opcional)').value, '');
const antesInvalida = navegacoes.length;
esperar(() => botao(concluir, 'Concluir tarefa').onPress());
assert.equal(ctxOp().ultimosDTOs.conclusaoTarefa, undefined);
assert.equal(navegacoes.length, antesInvalida, 'Uma conclusão inválida não sai da folha');
esperar(() => { caixa(concluir).onChange(true); texto(concluir, 'Observação rápida (opcional)').onChangeText(' Feito '); });
esperar(() => botao(concluir, 'Concluir tarefa').onPress(),
  '[Operador] DTO "conclusaoTarefa": {"tarefaId":"o1","confirmouConclusao":true,"observacaoRapida":"Feito"}',
  '[Operador][24b · Concluir tarefa] Pedido simulado PATCH /tarefas/o1 · corpo: DTO "conclusaoTarefa"');
navegou('replace', 'Resultado', { tarefaId: 'o1', offline: false });
botao(concluir, 'Registar observação completa').onPress();
navegou('replace', 'Observacao', { tarefaId: 'o1' });
find(renderOp(concluir), 'FolhaInferior', 'titulo', 'Concluir tarefa').onFechar();
navegou('goBack');

const parcela = ecraOp('ParcelaTarefaScreen');
esperar(() => renderOp(parcela), '[Operador][23 · Parcela e tarefa] Pedido simulado GET /parcelas/P01?operadorId=joao');
esperar(() => botao(parcela, 'Concluir tarefa').onPress());
navegou('navigate', 'ConcluirTarefa', { tarefaId: 'o1' });
botao(parcela, 'Registar observação').onPress();
navegou('navigate', 'Observacao', { tarefaId: 'o1' });
assert.equal(caixa(ecraOp('ConcluirTarefaScreen', { demonstrarPreenchido: true })).marcada, true);

// 22a com permissão já concedida: Permitir fecha o diálogo e a câmara fica ativa.
const qr = ecraOp('LerCodigoQrScreen', { estado: 'permissao' });
esperar(() => renderOp(qr));
assert.equal(count(renderOp(qr), 'CameraView'), 0, 'A câmara não fica ativa por baixo do diálogo');
let promessa;
const antesPermitir = linhas.length;
promessa = find(renderOp(qr), 'DialogoPermissao', 'permitir', 'Permitir').onPermitir();
await promessa;
assert.equal(count(renderOp(qr), 'DialogoPermissao'), 0);
const camera = () => find(renderOp(qr), 'CameraView', 'facing', 'back');
assert.equal(camera().barcodeScannerSettings.barcodeTypes.join(), 'qr');
assert.equal(camera().enableTorch, false);
find(renderOp(qr), 'Acao', 'label', 'Lanterna').onPress();
assert.equal(camera().enableTorch, true);
assert.equal(linhas.length, antesPermitir, 'Permissão, câmara e lanterna não escrevem na consola');

// Leitura válida: 22b com a parcela lida (P03), DTO e um só GET; as leituras seguintes ficam bloqueadas.
const lerQr = camera().onBarcodeScanned;
esperar(() => lerQr({ data: 'campovivo:parcela:P03', type: 'qr' }),
  '[Operador] DTO "leituraQr": {"operadorId":"joao","parcelaId":"P03","conteudo":"campovivo:parcela:P03"}',
  '[Operador][22 · Ler QR] Pedido simulado GET /parcelas/P03?operadorId=joao');
const lido = renderOp(qr);
esperar(() => botao(qr, 'Ver parcela e tarefa').onPress());
navegou('navigate', 'ParcelaTarefa', { parcelaId: 'P03' });
assert.equal(find(lido, 'FolhaInferior', 'titulo', 'Parcela detetada').titulo, 'Parcela detetada');
assert.equal(camera().onBarcodeScanned, undefined);
assert.equal(JSON.stringify(nodes(lido, n => n.type?.name === 'CartaoTarefa').map(n => n.props.tarefa.id)), '["o2"]');
esperar(() => lerQr({ data: 'campovivo:parcela:P01', type: 'qr' }));
assert.equal(ctxOp().ultimosDTOs.leituraQr.parcelaId, 'P03');

// Leitura inválida: 22c, sem DTO; "Tentar novamente" volta a ler.
botao(qr, 'Ler outro código').onPress();
esperar(() => camera().onBarcodeScanned({ data: 'https://exemplo.pt', type: 'qr' }));
assert.equal(find(renderOp(qr), 'FolhaInferior', 'titulo', 'Código não reconhecido').titulo, 'Código não reconhecido');
botao(qr, 'Tentar novamente').onPress();
assert.equal(typeof camera().onBarcodeScanned, 'function');

// Pré-visualização 22b: P01 do Figma, sem leitura.
const qrLido = ecraOp('LerCodigoQrScreen', { estado: 'lido' });
esperar(() => renderOp(qrLido));
assert.equal(JSON.stringify(nodes(renderOp(qrLido), n => n.type?.name === 'CartaoTarefa').map(n => n.props.tarefa.id)), '["o1"]');
botao(qrLido, 'Ler outro código').onPress();
assert.equal(count(renderOp(qrLido), 'FolhaInferior'), 0);

// Código manual: abre preenchido com P01; só um código válido gera DTO e pedido.
const campo = screen => texto(screen, 'Código da parcela');
const manual = ecraOp('LerCodigoQrScreen');
renderOp(manual);
esperar(() => find(renderOp(manual), 'Acao', 'label', 'Código manual').onPress());
assert.equal(campo(manual).value, 'P01');
assert.equal(find(renderOp(manual), 'CameraView', 'facing', 'back').onBarcodeScanned, undefined);
esperar(() => { campo(manual).onChangeText('P09'); botao(manual, 'Confirmar código').onPress(); });
assert.ok(campo(manual).error);
campo(manual).onChangeText(' p02 ');
assert.equal(campo(manual).error, undefined);
esperar(() => botao(manual, 'Confirmar código').onPress(),
  '[Operador] DTO "leituraQr": {"operadorId":"joao","parcelaId":"P02","conteudo":"p02"}',
  '[Operador][22 · Ler QR] Pedido simulado GET /parcelas/P02?operadorId=joao');
assert.equal(find(renderOp(manual), 'FolhaInferior', 'titulo', 'Parcela detetada').titulo, 'Parcela detetada');
// A partir do 22c, com o código de teste por omissão e sem precisar da câmara.
const manualInvalido = ecraOp('LerCodigoQrScreen', { estado: 'naoReconhecido' });
renderOp(manualInvalido);
botao(manualInvalido, 'Introduzir código manualmente').onPress();
botao(manualInvalido, 'Confirmar código').onPress();
assert.equal(ctxOp().ultimosDTOs.leituraQr.parcelaId, 'P01');

// Permissão por pedir, recusada e recusada de forma definitiva.
camara.permissao = { granted: false, canAskAgain: true, status: 'undetermined' };
camara.resposta = { granted: false, canAskAgain: false, status: 'denied' };
const qrSem = ecraOp('LerCodigoQrScreen');
renderOp(qrSem);
assert.equal(count(renderOp(qrSem), 'DialogoPermissao'), 1, 'O diálogo 22a abre quando a permissão ainda não foi pedida');
find(renderOp(qrSem), 'DialogoPermissao', 'permitir', 'Permitir').onRecusar();
assert.ok(find(renderOp(qrSem), 'Notice', 'tone', 'danger').children.startsWith('Sem acesso à câmara'));
assert.equal(count(renderOp(qrSem), 'CameraView'), 0);
const antesRecusa = linhas.length;
await botao(qrSem, 'Permitir acesso à câmara').onPress();
assert.ok(find(renderOp(qrSem), 'Notice', 'tone', 'danger').children.includes('definitiva'));
botao(qrSem, 'Abrir definições').onPress();
assert.equal(linhas.length, antesRecusa);
camara.permissao = { granted: true, canAskAgain: true, status: 'granted' };

const resultado = ecraOp('ResultadoTarefaScreen', { offline: true });
esperar(() => renderOp(resultado));
esperar(() => botao(resultado, 'Tentar sincronizar agora').onPress(),
  '[Operador][24e · Guardado sem ligação] Pedido simulado POST /operadores/joao/sincronizacao');
botao(resultado, 'Voltar às minhas tarefas').onPress();
navegou('popTo', 'Abas', { screen: 'Tarefas' });
botao(ecraOp('ResultadoTarefaScreen'), 'Ler próximo código QR').onPress();
navegou('popTo', 'Abas', { screen: 'Ler QR' });
console.log('Operador: a consola recebe apenas DTOs e pedidos simulados; contadores derivam do Context.');
console.log('Operador: botões e cartões navegam para as rotas certas, com IDs em route.params.');

// ---------- Administrador ----------
const adminRoot = path.join(__dirname, '../src/administrador');
const { AdministradorProvider, AdministradorContext } = load(path.join(adminRoot, 'context/AdministradorContext.tsx'));
const providerAd = component(AdministradorProvider, { children: null });
const ctxAd = () => { const v = providerAd.render().props.value; contexts.set(AdministradorContext, v); return v; };
const renderAd = screen => { ctxAd(); return screen.render(); };
ctxAd();
const ecraAd = nome => component(load(path.join(adminRoot, `screens/${nome}.tsx`))[nome], propsNavegacao(nome));

const empresas = ecraAd('EmpresasScreen');
esperar(() => renderAd(empresas), '[Administrador][26 · Empresas] Pedido simulado GET /admin/empresas');
const pesquisa = () => find(renderAd(empresas), 'PesquisaCampos', 'placeholder', 'Pesquisar empresa ou NIF');
esperar(() => { pesquisa().onChange(' Hortas'); pesquisa().onChange(''); pesquisa().alternarFiltros(); });
esperar(() => find(renderAd(empresas), 'Filtros', 'label', 'Filtrar por localidade').onChange('Chaves'));
esperar(() => find(renderAd(empresas), 'Button', 'label', 'Aplicar filtros').onPress(),
  '[Administrador] DTO "filtro": {"recurso":"empresas","filtros":{"localidade":"Chaves"}}',
  '[Administrador][26 · Empresas] Pedido simulado GET /admin/empresas?localidade=Chaves');
assert.equal(count(renderAd(empresas), 'Filtros'), 0);
esperar(() => ctxAd().selecionarEmpresa('terra-douro'));
assert.equal(ctxAd().empresaSelecionadaId, 'terra-douro');

const utilizadores = ecraAd('UtilizadoresScreen');
esperar(() => renderAd(utilizadores), '[Administrador][27 · Utilizadores] Pedido simulado GET /admin/utilizadores');
assert.equal(count(renderAd(utilizadores), 'PessoaCard'), 10);
esperar(() => find(renderAd(utilizadores), 'Filtros', 'label', 'Tipo de utilizador').onChange('Operador'),
  '[Administrador] DTO "filtro": {"recurso":"utilizadores","filtros":{"tipo":"Operador"}}');
assert.equal(count(renderAd(utilizadores), 'PessoaCard'), 7);
esperar(() => find(renderAd(utilizadores), 'CampoSelecao', 'label', 'Empresa').onPress());
esperar(() => find(renderAd(utilizadores), 'SeletorModal', 'title', 'Empresa').onConfirm('hortas-norte'),
  '[Administrador] DTO "filtro": {"recurso":"utilizadores","filtros":{"empresaId":"hortas-norte","tipo":"Operador"}}',
  '[Administrador][27 · Utilizadores] Pedido simulado GET /admin/utilizadores?empresaId=hortas-norte&tipo=Operador');
assert.equal(count(renderAd(utilizadores), 'PessoaCard'), 2);
esperar(() => find(renderAd(utilizadores), 'PessoaCard', 'nome', 'Tiago Alves').onPress());

const campos = ecraAd('CamposAdminScreen');
const { parcelasMapa } = load(path.join(__dirname, '../src/agricultor/campos/components/MapaParcelas.tsx'));
esperar(() => renderAd(campos), '[Administrador][28 · Campos e detalhe] Pedido simulado GET /admin/campos');
esperar(() => find(renderAd(campos), 'MapaParcelas', 'selecionada', parcelasMapa[0]).onSelecionar(parcelasMapa[2]));
assert.equal(count(renderAd(campos), 'MapaParcelas'), 1);

const perfilAd = ecraAd('PerfilAdministradorScreen');
esperar(() => renderAd(perfilAd), '[Administrador][29 · Perfil] Pedido simulado GET /utilizador/me');
esperar(() => find(renderAd(perfilAd), 'Button', 'label', 'Terminar sessão').onPress());
console.log('Administrador: a consola recebe apenas o DTO dos filtros aplicados e os pedidos simulados.');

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
  const html = renderToStaticMarkup(React.createElement(Prov, null, React.createElement(Screen, propsNavegacao(name, props))));
  assert.ok(html.includes(title), `O ecrã ${name} deve renderizar "${title}".`);
}
console.log('Operador e Administrador: as composições renderizaram com React e React Native Web.');
}
main().catch(erro => { console.error(erro); process.exit(1); });

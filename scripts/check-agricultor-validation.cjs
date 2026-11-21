// Executa os validadores TypeScript reais, sem instalar um framework de testes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');
const cache = new Map();
function load(filePath) {
  const filename = path.resolve(filePath);
  if (cache.has(filename)) return cache.get(filename);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  cache.set(filename, exports);
  vm.runInNewContext(compiled, {
    exports,
    require: relative => {
      if (!relative.startsWith('.')) throw new Error('São esperados apenas imports locais.');
      return load(path.resolve(path.dirname(filename), relative + '.ts'));
    },
  }, { filename });
  return exports;
}
const root = path.join(__dirname, '../src/agricultor');
const { validarCriarTarefa, dataParaISO } = load(path.join(root, 'validators/validarCriarTarefa.ts'));
const { validarRegistarOperador } = load(path.join(root, 'validators/validarRegistarOperador.ts'));
const { empresa, catalogo, tarefaDemonstracao, tarefaFormularioVazio, tarefas, notificacoesIniciais } = load(path.join(root, 'constants/demonstracao.ts'));
const keys = obj => Object.keys(obj).sort();
const validar = form => validarCriarTarefa(form, empresa.id, catalogo);
const tarefa = { ...tarefaDemonstracao };

assert.deepEqual(keys(validar(tarefa)), []);
assert.deepEqual(keys(validar(tarefaFormularioVazio)), ['campoId', 'data', 'hora', 'operadorId', 'parcelaId', 'titulo']);
assert.deepEqual(keys(validar({ ...tarefa, ambito: 'campo', parcelaId: '', plantacaoId: '' })), []);
assert.deepEqual(keys(validar({ ...tarefa, ambito: 'plantacao', plantacaoId: 'batatas-p01' })), []);
assert.ok(validar({ ...tarefa, campoId: 'inexistente' }).campoId);
assert.ok(validar({ ...tarefa, campoId: 'horta-ribeiro' }).parcelaId);
assert.ok(validar({ ...tarefa, operadorId: 'inexistente' }).operadorId);
assert.ok(validarCriarTarefa(tarefa, 'outra-empresa', catalogo).campoId);
assert.ok(validarCriarTarefa(tarefa, 'outra-empresa', catalogo).operadorId);
assert.ok(validar({ ...tarefa, ambito: 'plantacao', plantacaoId: 'cebolas-p02' }).plantacaoId);
assert.ok(validar({ ...tarefa, ambito: 'plantacao', parcelaId: 'p04', plantacaoId: '' }).plantacaoId);
assert.deepEqual(keys(validar({ ...tarefa, parcelaId: 'p04' })), []);
assert.deepEqual(keys(validar({ ...tarefa, ambito: 'plantacao', campoId: 'horta-ribeiro', parcelaId: 'r01', plantacaoId: 'alfaces-r01' })), []);
for (const tipoAcao of ['regar', 'adubar', 'semear', 'tratar', 'colher', 'inspecionar']) assert.deepEqual(keys(validar({ ...tarefa, tipoAcao })), []);
for (const prioridade of ['alta', 'normal', 'baixa']) assert.deepEqual(keys(validar({ ...tarefa, prioridade })), []);
assert.ok(validar({ ...tarefa, titulo: '  ' }).titulo);
assert.ok(validar({ ...tarefa, tipoAcao: 'desconhecida' }).tipoAcao);
assert.ok(validar({ ...tarefa, ambito: 'outro' }).ambito);
assert.ok(validar({ ...tarefa, prioridade: '' }).prioridade);
assert.equal(dataParaISO(' 29/02/2024 '), '2024-02-29');
assert.equal(dataParaISO('29/02/2000'), '2000-02-29');
assert.equal(dataParaISO('01/01/0001'), '0001-01-01');
for (const data of ['', '31/04/2026', '29/02/2026', '29/02/1900', '00/01/2026', '01/00/2026', '32/12/2026', '01/13/2026', '01/01/0000', '2026-10-11', '1/1/2026']) {
  assert.equal(dataParaISO(data), undefined);
  assert.ok(validar({ ...tarefa, data }).data);
}
// Não há bloqueio de datas passadas nem dependência do relógio do computador.
assert.deepEqual(keys(validar({ ...tarefa, data: '01/01/2000', hora: '00:00', instrucoes: '' })), []);
assert.deepEqual(keys(validar({ ...tarefa, hora: '23:59' })), []);
for (const hora of ['', '24:00', '12:60', '9:00', '12:0', '-1:00']) assert.ok(validar({ ...tarefa, hora }).hora);

const operador = { nomeCompleto: ' Sofia Almeida ', email: ' sofia@example.com ', telemovel: '+351 914 567 890', palavraPasseInicial: ' Exemplo123 ', confirmarPalavraPasse: ' Exemplo123 ' };
assert.deepEqual(keys(validarRegistarOperador(operador)), []);
assert.deepEqual(keys(validarRegistarOperador({ nomeCompleto: '', email: '', telemovel: '', palavraPasseInicial: '', confirmarPalavraPasse: '' })), ['confirmarPalavraPasse', 'email', 'nomeCompleto', 'palavraPasseInicial', 'telemovel']);
for (const email of ['sem-arroba.pt', 'a@b', 'a b@exemplo.pt']) assert.ok(validarRegistarOperador({ ...operador, email }).email);
for (const telemovel of ['123', '+351abcdefghi', '1'.repeat(16)]) assert.ok(validarRegistarOperador({ ...operador, telemovel }).telemovel);
for (const palavraPasseInicial of ['abc123', 'abcdefgh', '12345678']) assert.ok(validarRegistarOperador({ ...operador, palavraPasseInicial, confirmarPalavraPasse: palavraPasseInicial }).palavraPasseInicial);
assert.ok(validarRegistarOperador({ ...operador, confirmarPalavraPasse: operador.palavraPasseInicial.trim() }).confirmarPalavraPasse);
assert.ok(validarRegistarOperador({ ...operador, confirmarPalavraPasse: '' }).confirmarPalavraPasse);

// As contagens exibidas devem corresponder aos dados demonstrativos.
assert.equal(tarefas.filter(t => t.estado === 'pendente').length, 3);
assert.equal(tarefas.filter(t => t.estado === 'emCurso').length, 1);
assert.equal(tarefas.filter(t => t.estado === 'concluida').length, 8);
for (const pessoa of catalogo.operadores) {
  for (const [estado, chave] of [['pendente', 'pendentes'], ['emCurso', 'emCurso'], ['concluida', 'concluidas']]) {
    assert.equal(tarefas.filter(t => t.operadorId === pessoa.id && t.estado === estado).length, pessoa[chave]);
  }
}
assert.equal(notificacoesIniciais.filter(n => !n.lida && n.empresaId === empresa.id).length, 2);
console.log('Agricultor: validações, vínculos, datas/horas, senhas e contagens passaram.');

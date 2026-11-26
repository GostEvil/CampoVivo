// Formato e mascaramento dos registos de consola (DTOs, ações e pedidos simulados).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const linhas = [];
const consola = { log: (...args) => linhas.push(args) };
const cache = new Map();
function load(filename) {
  if (cache.has(filename)) return cache.get(filename);
  const exports = {};
  cache.set(filename, exports);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  vm.runInNewContext(compiled, {
    exports, console: consola, encodeURIComponent,
    require: relativo => load(path.resolve(path.dirname(filename), `${relativo}.ts`)),
  }, { filename });
  return exports;
}
const utils = path.join(__dirname, '../src/utils');
const { mascarar, registarDTONaConsola } = load(path.join(utils, 'registarDTONaConsola.ts'));
const { registarAcaoNaConsola, registarPedidoNaConsola, rotaComQuery } = load(path.join(utils, 'registarAcaoNaConsola.ts'));

// Palavras-passe mascaradas em qualquer nível, sem alterar o original.
const original = { email: 'a@b.pt', palavraPasse: 'Segredo123', dados: [{ palavraPasseInicial: 'x1' }, { senha: 'y' }], password: 'z' };
const mascarado = mascarar(original);
assert.equal(mascarado.palavraPasse, '***');
assert.equal(mascarado.dados[0].palavraPasseInicial, '***');
assert.equal(mascarado.dados[1].senha, '***');
assert.equal(mascarado.password, '***');
assert.equal(mascarado.email, 'a@b.pt');
assert.equal(original.palavraPasse, 'Segredo123');

registarDTONaConsola('Operador', 'observacaoTarefa', { tarefaId: 'o1' });
assert.equal(linhas.at(-1)[0], '[Operador] DTO "observacaoTarefa":');

registarAcaoNaConsola('Operador', '22 · Ler QR', 'lanterna', { ligada: true });
assert.equal(linhas.at(-1)[0], '[Operador][22 · Ler QR] Ação "lanterna":');
assert.equal(JSON.stringify(linhas.at(-1)[1]), '{"ligada":true}');
registarAcaoNaConsola('Administrador', '29 · Perfil', 'Terminar sessão');
assert.equal(linhas.at(-1).length, 1);
assert.equal(linhas.at(-1)[0], '[Administrador][29 · Perfil] Ação "Terminar sessão"');
registarAcaoNaConsola('Operador', '24 · Concluir e observar', 'escrever', { confirmarPalavraPasse: 'abc12345' });
assert.equal(linhas.at(-1)[1].confirmarPalavraPasse, '***');

// Pedidos: query params sem valores vazios e corpo identificado pelo nome do DTO.
assert.equal(rotaComQuery({ rota: '/admin/utilizadores', query: { empresaId: 'hortas-norte', tipo: undefined } }), '/admin/utilizadores?empresaId=hortas-norte');
assert.equal(rotaComQuery({ rota: '/admin/empresas', query: { localidade: 'Bragança' } }), '/admin/empresas?localidade=Bragan%C3%A7a');
assert.equal(rotaComQuery({ rota: '/admin/campos', query: {} }), '/admin/campos');
registarPedidoNaConsola('Operador', '25b · Alertas', { metodo: 'PATCH', rota: '/operadores/joao/notificacoes/lidas', corpo: 'leituraAlertas' });
assert.equal(linhas.at(-1)[0], '[Operador][25b · Alertas] Pedido simulado PATCH /operadores/joao/notificacoes/lidas · corpo: DTO "leituraAlertas"');

assert.ok(!JSON.stringify(linhas).includes('Segredo123'));
console.log('Consola: formato de DTOs, ações e pedidos simulados, e mascaramento de palavras-passe passaram.');

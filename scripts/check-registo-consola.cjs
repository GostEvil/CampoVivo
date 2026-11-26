// Formato e mascaramento dos registos de consola (DTOs e pedidos simulados).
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
const { registarDTONaConsola } = load(path.join(utils, 'registarDTONaConsola.ts'));
const { registarPedidoNaConsola, rotaComQuery } = load(path.join(utils, 'registarPedidoNaConsola.ts'));

// Palavras-passe mascaradas em qualquer nível, sem alterar o original.
const original = { email: 'a@b.pt', palavraPasse: 'Segredo123', dados: [{ palavraPasseInicial: 'x1' }, { senha: 'y' }], password: 'z', confirmarPalavraPasse: 'abc12345' };
registarDTONaConsola('Operador', 'observacaoTarefa', original);
assert.equal(linhas.at(-1)[0], '[Operador] DTO "observacaoTarefa":');
const mascarado = linhas.at(-1)[1];
assert.equal(mascarado.palavraPasse, '***');
assert.equal(mascarado.confirmarPalavraPasse, '***');
assert.equal(mascarado.dados[0].palavraPasseInicial, '***');
assert.equal(mascarado.dados[1].senha, '***');
assert.equal(mascarado.password, '***');
assert.equal(mascarado.email, 'a@b.pt');
assert.equal(original.palavraPasse, 'Segredo123');

// Pedidos: query params sem valores vazios e corpo identificado pelo nome do DTO.
assert.equal(rotaComQuery({ rota: '/admin/utilizadores', query: { empresaId: 'hortas-norte', tipo: undefined } }), '/admin/utilizadores?empresaId=hortas-norte');
assert.equal(rotaComQuery({ rota: '/admin/empresas', query: { localidade: 'Bragança' } }), '/admin/empresas?localidade=Bragan%C3%A7a');
assert.equal(rotaComQuery({ rota: '/admin/campos', query: {} }), '/admin/campos');
registarPedidoNaConsola('Operador', '25b · Alertas', { metodo: 'PATCH', rota: '/operadores/joao/notificacoes/lidas', corpo: 'leituraAlertas' });
assert.equal(linhas.at(-1)[0], '[Operador][25b · Alertas] Pedido simulado PATCH /operadores/joao/notificacoes/lidas · corpo: DTO "leituraAlertas"');

assert.ok(!JSON.stringify(linhas).includes('Segredo123'));
console.log('Consola: formato de DTOs e pedidos simulados, e mascaramento de palavras-passe passaram.');

// Verifica as regras dos DTOs sem instalar um framework de testes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');
// Carrega os validadores TypeScript e seus imports locais sem gerar arquivos.
const cache = new Map();
function loadValidator(filePath) {
  const filename = path.resolve(filePath);
  if (cache.has(filename)) return cache.get(filename);
  const source = fs.readFileSync(filename, 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const exports = {};
  cache.set(filename, exports);
  vm.runInNewContext(compiled, {
    exports,
    require: relativePath => {
      if (!relativePath.startsWith('.')) throw new Error('Somente imports locais são esperados nos validadores.');
      return loadValidator(path.resolve(path.dirname(filename), relativePath + '.ts'));
    },
  }, { filename });
  return exports;
}
const validators = path.join(__dirname, '../src/acesso/validators');
const { validarLogin } = loadValidator(path.join(validators, 'validarLogin.ts'));
const { validarRecuperacao } = loadValidator(path.join(validators, 'validarRecuperacao.ts'));
const { validarDadosPessoais } = loadValidator(path.join(validators, 'validarDadosPessoais.ts'));
const { validarEmpresa } = loadValidator(path.join(validators, 'validarEmpresa.ts'));
const keys = obj => Object.keys(obj).sort();
assert.deepEqual(keys(validarLogin({ email: '', palavraPasse: '' })), ['email', 'palavraPasse']);
assert.deepEqual(keys(validarLogin({ email: 'ana@example.com', palavraPasse: 'x' })), []);
assert.deepEqual(keys(validarRecuperacao({ email: 'invalido' })), ['email']);
assert.deepEqual(keys(validarRecuperacao({ email: ' ana@example.com ' })), []);
const person = { nomeCompleto: 'Ana Rodrigues', email: 'ana@example.com', telemovel: '+351 912 345 678', palavraPasse: 'Exemplo123' };
assert.deepEqual(keys(validarDadosPessoais(person)), []);
for (const senha of ['abc123', 'abcdefgh', '12345678']) assert.ok(validarDadosPessoais({ ...person, palavraPasse: senha }).palavraPasse);
for (const telefone of ['123', '+351abcdefghi', '1'.repeat(16)]) assert.ok(validarDadosPessoais({ ...person, telemovel: telefone }).telemovel);
const company = { nomeEmpresa: 'Veiga Verde', nif: '509 123 456', morada: 'Rua do Lameiro, 18', codigoPostal: '5300-001', localidade: 'Bragança', localizacao: 'Bragança, Portugal', aceitouTermos: true };
assert.deepEqual(keys(validarEmpresa(company)), []);
assert.ok(validarEmpresa({ ...company, aceitouTermos: false }).aceitouTermos);
assert.ok(validarEmpresa({ ...company, nif: '123' }).nif);
assert.ok(validarEmpresa({ ...company, codigoPostal: '5300001' }).codigoPostal);
for (const key of ['nomeEmpresa', 'morada', 'localidade', 'localizacao']) assert.ok(validarEmpresa({ ...company, [key]: ' ' })[key]);
console.log('Validações de Acesso: cenários válidos e inválidos passaram.');

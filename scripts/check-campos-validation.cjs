const assert = require('node:assert/strict');
const path = require('node:path');
const { loadValidator } = require('./load-validator.cjs');

const validators = path.join(__dirname, '../src/agricultor/campos/validators');
const { validarCampo } = loadValidator(path.join(validators, 'validarCampo.ts'));
const { validarCoordenadas } = loadValidator(path.join(validators, 'validarCoordenadas.ts'));

const campo = { nome: ' Quinta da Veiga ', localizacao: ' Bragança ', areaHectares: '12,4' };
const vazio = validarCampo({ nome: ' ', localizacao: '', areaHectares: '' });
assert.deepEqual(Object.keys(vazio.erros), ['nome', 'localizacao', 'areaHectares']);

for (const areaHectares of ['12,4', ' 12.4 ']) {
  const { dto } = validarCampo({ ...campo, areaHectares });
  assert.deepEqual({ ...dto }, { nome: 'Quinta da Veiga', localizacao: 'Bragança', areaHectares: 12.4 });
}
for (const areaHectares of ['0', '-12', '12,4 ha', '1e4', '12,4.0']) {
  assert.ok(validarCampo({ ...campo, areaHectares }).erros.areaHectares);
}

const triangulo = ['41,806; -6,757', '41.807; -6.756', '41,809; -6,757'];
const resultado = validarCoordenadas(triangulo);
assert.ok(resultado.valido);
assert.deepEqual(Array.from(resultado.pontos, ponto => ({ ...ponto })), [
  { latitude: 41.806, longitude: -6.757 },
  { latitude: 41.807, longitude: -6.756 },
  { latitude: 41.809, longitude: -6.757 },
]);
assert.ok(validarCoordenadas([...triangulo, '']).valido);
assert.equal(validarCoordenadas([...triangulo, '42; -6']).pontos.length, 4);
assert.ok(validarCoordenadas(['90; 180', '-90; -180', '90; -180']).valido);
assert.equal(validarCoordenadas(triangulo.slice(0, 2)).valido, false);
assert.ok(validarCoordenadas(['0; 0', '1; 1', '2; 2']).erroArea);
assert.ok(validarCoordenadas(['41,806; -6,757', '41,807; -6,756', '41,808; -6,755']).erroArea);
for (const ponto of ['', '41,80, -6,75', '91; 0', '0; -181', triangulo[0]]) {
  const invalido = validarCoordenadas([triangulo[0], triangulo[1], ponto]);
  assert.equal(invalido.valido, false);
  assert.ok(invalido.erros[2]);
}
assert.equal(validarCoordenadas([...triangulo, 'texto']).valido, false);

console.log('Validações de Campos: cenários válidos e inválidos passaram.');

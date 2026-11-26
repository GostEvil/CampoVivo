const assert = require('node:assert/strict');
const path = require('node:path');
const { loadValidator } = require('./load-validator.cjs');

const { filtrarEmpresas, filtrarCampos, filtrarUtilizadores } = loadValidator(path.join(__dirname, '../src/administrador/validators/filtrarConsulta.ts'));
const { empresasAdmin, camposAdmin, utilizadoresAdmin, localidadesAdmin } = loadValidator(path.join(__dirname, '../src/administrador/constants/demonstracao.ts'));
const ids = lista => lista.map(item => item.id).join(',');

// Empresas: nome sem acentos/maiúsculas, NIF com ou sem espaços e localidade.
assert.equal(filtrarEmpresas(empresasAdmin, '', {}).length, 3);
assert.equal(ids(filtrarEmpresas(empresasAdmin, '  VEIGA ', {})), 'veiga-verde');
assert.equal(ids(filtrarEmpresas(empresasAdmin, '508765', {})), 'hortas-norte');
assert.equal(ids(filtrarEmpresas(empresasAdmin, '507 654 321', {})), 'terra-douro');
assert.equal(ids(filtrarEmpresas(empresasAdmin, '', { localidade: 'Chaves' })), 'hortas-norte');
assert.equal(filtrarEmpresas(empresasAdmin, 'veiga', { localidade: 'Chaves' }).length, 0);
assert.equal(localidadesAdmin.join(','), 'Bragança,Chaves,Vila Real');

// Campos: empresa e pesquisa por nome ou localidade.
assert.equal(ids(filtrarCampos(camposAdmin, '', { empresaId: 'terra-douro' })), 'quinta-do-rio');
assert.equal(ids(filtrarCampos(camposAdmin, 'braganca', {})), 'quinta-da-veiga');
assert.equal(filtrarCampos(camposAdmin, 'ribeira', { empresaId: 'veiga-verde' }).length, 0);

// Utilizadores: tipo, empresa e pesquisa por nome ou email combinam-se.
assert.equal(filtrarUtilizadores(utilizadoresAdmin, '', {}).length, 10);
assert.equal(filtrarUtilizadores(utilizadoresAdmin, '', { tipo: 'Operador' }).length, 7);
assert.equal(filtrarUtilizadores(utilizadoresAdmin, '', { tipo: 'Agricultor' }).length, 3);
assert.equal(ids(filtrarUtilizadores(utilizadoresAdmin, '', { empresaId: 'hortas-norte', tipo: 'Operador' })), 'carla,tiago');
assert.equal(ids(filtrarUtilizadores(utilizadoresAdmin, 'INES ROCHA', {})), 'ines');
assert.equal(ids(filtrarUtilizadores(utilizadoresAdmin, '@terradodouro', { tipo: 'Agricultor' })), 'sofia');

console.log('Administrador: pesquisa, filtros de empresas, campos e utilizadores passaram.');

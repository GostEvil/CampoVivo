const assert = require('node:assert/strict');
const path = require('node:path');
const { loadValidator } = require('./load-validator.cjs');

const pasta = path.join(__dirname, '../src/agricultor/parcelas/validators');
const { validarParcela } = loadValidator(path.join(pasta, 'validarParcela.ts'));
const { validarTipoCultivo, validarEliminacaoCultivo } = loadValidator(path.join(pasta, 'validarTipoCultivo.ts'));
const { validarPlantacao } = loadValidator(path.join(pasta, 'validarPlantacao.ts'));

const parcela = { campoId: 'quinta', nome: ' P05 ', areaHectares: '2,1', localizacaoLimites: ' Nascente ' };
assert.deepEqual({ ...validarParcela(parcela, 'quinta', 3.2).dto }, {
  campoId: 'quinta', nome: 'P05', areaHectares: 2.1, localizacaoLimites: 'Nascente',
});
assert.equal(validarParcela({ ...parcela, areaHectares: '3.2' }, 'quinta', 3.2).dto.areaHectares, 3.2);
assert.ok(validarParcela({ ...parcela, areaHectares: '3,2001' }, 'quinta', 3.2).erros.areaHectares);
assert.equal(validarParcela({ ...parcela, localizacaoLimites: ' ' }, 'quinta', 3.2).dto.localizacaoLimites, undefined);
const errosParcela = validarParcela({ campoId: '', nome: ' ', areaHectares: '0', localizacaoLimites: '' }, 'quinta', 3.2).erros;
assert.deepEqual(Object.keys(errosParcela), ['campoId', 'nome', 'areaHectares']);

const tipos = [{ id: 'batata', nome: 'Batáta', parcelaId: 'P01' }, { id: 'couve', nome: 'Couve' }];
assert.ok(validarTipoCultivo(' batata ', tipos).erro);
assert.ok(validarTipoCultivo(' ', tipos).erro);
assert.equal(validarTipoCultivo(' Batáta ', tipos, 'batata').dto.nome, 'Batáta');
assert.equal(validarTipoCultivo(' Salsa ', tipos).dto.nome, 'Salsa');
assert.ok(validarEliminacaoCultivo(tipos[0]));
assert.equal(validarEliminacaoCultivo(tipos[1]), undefined);

const parcelas = [{ id: 'P01', plantacaoId: 'act-p01' }, { id: 'P02', plantacaoId: 'act-p02' }, { id: 'P04' }];
const opcoes = { parcelas, tipos };
const plantacao = {
  parcelaId: 'P04', tipoCultivoId: 'batata', dataPlantacao: '29/02/2028', previsaoColheita: '10/06/2028',
  estadoCrescimento: 'Plantação', estadoSaude: 'Saudável', notas: ' Regar de manhã ',
};
assert.deepEqual({ ...validarPlantacao(plantacao, opcoes).dto }, {
  parcelaId: 'P04', tipoCultivoId: 'batata', dataPlantacao: '2028-02-29', previsaoColheita: '2028-06-10',
  estadoCrescimento: 'Plantação', estadoSaude: 'Saudável', notas: 'Regar de manhã',
});
const semOpcionais = validarPlantacao({ ...plantacao, previsaoColheita: '', notas: ' ' }, opcoes).dto;
assert.ok(!('previsaoColheita' in semOpcionais) && !('notas' in semOpcionais));
assert.ok(validarPlantacao({ ...plantacao, parcelaId: 'P01' }, opcoes).erros.parcelaId);
assert.ok(validarPlantacao({ ...plantacao, parcelaId: 'P01' }, { ...opcoes, plantacaoId: 'act-p01' }).dto);
assert.ok(validarPlantacao({ ...plantacao, parcelaId: 'P02' }, { ...opcoes, plantacaoId: 'act-p01' }).erros.parcelaId);
assert.ok(validarPlantacao({ ...plantacao, dataPlantacao: '29/02/2027' }, opcoes).erros.dataPlantacao);
assert.ok(validarPlantacao({ ...plantacao, previsaoColheita: '31/04/2028' }, opcoes).erros.previsaoColheita);
assert.ok(validarPlantacao({ ...plantacao, previsaoColheita: '28/02/2028' }, opcoes).erros.previsaoColheita);
assert.ok(validarPlantacao({ ...plantacao, tipoCultivoId: 'externo' }, opcoes).erros.tipoCultivoId);

console.log('Validações de Parcelas e plantações: cenários válidos e inválidos passaram.');

const assert = require('node:assert/strict');
const path = require('node:path');
const { loadValidator } = require('./load-validator.cjs');

const root = path.join(__dirname, '../src/operador/validators');
const { validarObservacao } = loadValidator(path.join(root, 'validarObservacao.ts'));
const { validarConclusao } = loadValidator(path.join(root, 'validarConclusao.ts'));
const { dataParaISO } = loadValidator(path.join(__dirname, '../src/agricultor/validators/validarCriarTarefa.ts'));

const valido = {
  confirmouConclusao: true, estadoCrescimento: 'Floração', estadoSaude: 'Saudável',
  condicaoSolo: 'Seco', dataColheita: '', observacoes: 'Tudo em ordem.',
};

// Formulário vazio: todos os obrigatórios falham; a data é opcional.
const vazio = validarObservacao({ confirmouConclusao: false, estadoCrescimento: '', estadoSaude: '', condicaoSolo: '', dataColheita: '', observacoes: '   ' });
assert.equal(JSON.stringify(Object.keys(vazio).sort()), JSON.stringify(['condicaoSolo', 'confirmouConclusao', 'estadoCrescimento', 'estadoSaude', 'observacoes']));
assert.equal(Object.keys(validarObservacao(valido)).length, 0);

// Datas: dias impossíveis e anos bissextos.
for (const data of ['31/02/2026', '29/02/2026', '29/02/1900', '31/04/2026', '00/01/2026', '12/13/2026', '1/2/2026', '2026-02-01', 'amanhã']) {
  assert.ok(validarObservacao({ ...valido, dataColheita: data }).dataColheita, `Data inválida aceite: ${data}`);
}
for (const data of ['29/02/2028', '29/02/2000', '31/12/2026', ' 01/01/2027 ']) {
  assert.equal(validarObservacao({ ...valido, dataColheita: data }).dataColheita, undefined, `Data válida rejeitada: ${data}`);
}
// O DTO leva a data em YYYY-MM-DD.
assert.equal(dataParaISO('29/02/2028'), '2028-02-29');
assert.equal(dataParaISO(' 05/11/2026 '), '2026-11-05');
assert.equal(dataParaISO('31/02/2026'), undefined);

assert.ok(validarConclusao({ confirmouConclusao: false }).confirmouConclusao);
assert.equal(Object.keys(validarConclusao({ confirmouConclusao: true })).length, 0);

// Leitor QR: formato campovivo:parcela:P01 e só parcelas conhecidas.
const { lerCodigoParcela, acessoCamera } = loadValidator(path.join(root, 'lerCodigoParcela.ts'));
const parcelas = ['P01', 'P02', 'P03', 'P04'];
assert.equal(lerCodigoParcela('campovivo:parcela:P01', parcelas), 'P01');
assert.equal(lerCodigoParcela('  campovivo:parcela:P04\n', parcelas), 'P04');
for (const conteudo of ['campovivo:parcela:P05', 'campovivo:parcela:p01', 'CAMPOVIVO:PARCELA:P01', 'campovivo:campo:P01', 'campovivo:parcela:P01:extra', 'P01', '', 'https://campovivo.pt/P01']) {
  assert.equal(lerCodigoParcela(conteudo, parcelas), undefined, `Código aceite indevidamente: ${conteudo}`);
}
assert.equal(acessoCamera(null, false), 'aCarregar');
assert.equal(acessoCamera({ granted: true, canAskAgain: true, status: 'granted' }, true), 'concedida');
assert.equal(acessoCamera({ granted: false, canAskAgain: true, status: 'undetermined' }, false), 'porPedir');
assert.equal(acessoCamera({ granted: false, canAskAgain: true, status: 'undetermined' }, true), 'recusada');
assert.equal(acessoCamera({ granted: false, canAskAgain: true, status: 'denied' }, false), 'recusada');
assert.equal(acessoCamera({ granted: false, canAskAgain: false, status: 'denied' }, false), 'definitiva');

// Código manual: o código impresso (P01) ou o conteúdo completo do QR.
const { lerCodigoManual } = loadValidator(path.join(root, 'lerCodigoParcela.ts'));
for (const texto of ['P03', ' p03 ', 'campovivo:parcela:P03']) assert.equal(lerCodigoManual(texto, parcelas), 'P03', `Código manual rejeitado: ${texto}`);
for (const texto of ['', '   ', 'P05', 'P3', '03', 'P03 extra']) assert.equal(lerCodigoManual(texto, parcelas), undefined, `Código manual aceite: ${texto}`);

console.log('Operador: validações de observação, conclusão, datas reais, anos bissextos e leitor QR passaram.');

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

console.log('Operador: validações de observação, conclusão, datas reais e anos bissextos passaram.');

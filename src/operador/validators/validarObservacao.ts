import type { ErrosFormulario } from '../../agricultor/types/ErrosFormulario';
import { dataParaISO } from '../../agricultor/validators/validarCriarTarefa';
import type { ObservacaoFormulario } from '../types/ObservacaoFormulario';

// dataParaISO (partilhado com Criar tarefa) rejeita dias impossíveis, como 31/02, e trata os anos bissextos.
export function validarObservacao(form: ObservacaoFormulario): ErrosFormulario<ObservacaoFormulario> {
  const erros: ErrosFormulario<ObservacaoFormulario> = {};
  if (!form.confirmouConclusao) erros.confirmouConclusao = 'Confirme que concluiu a tarefa.';
  if (!form.estadoCrescimento) erros.estadoCrescimento = 'Selecione o estado de crescimento.';
  if (!form.estadoSaude) erros.estadoSaude = 'Selecione o estado de saúde.';
  if (!form.condicaoSolo) erros.condicaoSolo = 'Selecione a condição do solo.';
  if (form.dataColheita.trim() && !dataParaISO(form.dataColheita)) erros.dataColheita = 'Indique uma data válida no formato DD/MM/AAAA.';
  if (!form.observacoes.trim()) erros.observacoes = 'Descreva o que observou.';
  return erros;
}

import type { ErrosFormulario } from '../../agricultor/types/ErrosFormulario';
import type { ObservacaoFormulario } from '../types/ObservacaoFormulario';

const dataValida = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

export function validarObservacao(form: ObservacaoFormulario): ErrosFormulario<ObservacaoFormulario> {
  const erros: ErrosFormulario<ObservacaoFormulario> = {};
  if (!form.confirmouConclusao) erros.confirmouConclusao = 'Confirme que concluiu a tarefa.';
  if (!form.estadoCrescimento) erros.estadoCrescimento = 'Selecione o estado de crescimento.';
  if (!form.estadoSaude) erros.estadoSaude = 'Selecione o estado de saúde.';
  if (!form.condicaoSolo) erros.condicaoSolo = 'Selecione a condição do solo.';
  if (form.dataColheita.trim() && !dataValida.test(form.dataColheita.trim())) erros.dataColheita = 'Use o formato DD/MM/AAAA.';
  if (!form.observacoes.trim()) erros.observacoes = 'Descreva o que observou.';
  return erros;
}

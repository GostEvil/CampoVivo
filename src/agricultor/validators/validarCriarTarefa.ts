import type { CriarTarefaFormulario } from '../types/CriarTarefaFormulario';
import type { CatalogoAgricultor } from '../types/DadosAgricultor';
import type { ErrosFormulario } from '../types/ErrosFormulario';

export function dataParaISO(data: string): string | undefined {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data.trim());
  if (!partes) return;
  const [, dia, mes, ano] = partes;
  const d = Number(dia), m = Number(mes), a = Number(ano);
  if (a < 1 || m < 1 || m > 12 || d < 1) return;
  const bissexto = a % 4 === 0 && (a % 100 !== 0 || a % 400 === 0);
  const dias = [31, bissexto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (d > dias[m - 1]) return;
  return `${ano}-${mes}-${dia}`;
}

export function validarCriarTarefa(form: CriarTarefaFormulario, empresaId: string, catalogo: CatalogoAgricultor): ErrosFormulario<CriarTarefaFormulario> {
  const erros: ErrosFormulario<CriarTarefaFormulario> = {};
  if (!form.titulo.trim()) erros.titulo = 'Indique o título da tarefa.';
  if (!['regar', 'adubar', 'semear', 'tratar', 'colher', 'inspecionar'].includes(form.tipoAcao)) erros.tipoAcao = 'Selecione o tipo de ação.';
  if (!['campo', 'parcela', 'plantacao'].includes(form.ambito)) erros.ambito = 'Selecione o âmbito da tarefa.';
  const campo = catalogo.campos.find(c => c.id === form.campoId && c.empresaId === empresaId);
  if (!campo) erros.campoId = 'Selecione um campo da sua empresa.';
  const parcela = catalogo.parcelas.find(p => p.id === form.parcelaId && p.campoId === campo?.id);
  if (form.ambito !== 'campo' && !parcela) erros.parcelaId = 'Selecione uma parcela do campo escolhido.';
  if (form.ambito === 'plantacao' && !catalogo.plantacoes.some(p => p.id === form.plantacaoId && p.parcelaId === parcela?.id)) erros.plantacaoId = 'Selecione uma plantação da parcela escolhida.';
  if (!catalogo.operadores.some(o => o.id === form.operadorId && o.empresaId === empresaId)) erros.operadorId = 'Selecione um operador da sua empresa.';
  if (!dataParaISO(form.data)) erros.data = 'Indique uma data válida no formato DD/MM/AAAA.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(form.hora.trim())) erros.hora = 'Indique uma hora válida no formato HH:mm.';
  if (!['alta', 'normal', 'baixa'].includes(form.prioridade)) erros.prioridade = 'Selecione a prioridade.';
  return erros;
}

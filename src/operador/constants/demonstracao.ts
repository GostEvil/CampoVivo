import { agricultora, catalogo, empresa } from '../../agricultor/constants/demonstracao';
import type { NotificacaoOperador, TarefaOperador } from '../types/DadosOperador';

export const operador = catalogo.operadores[0];
export { agricultora, empresa };
export const subtituloOperador = `${operador.nome} · Operador · ${empresa.nome}`;
export const dataExtensoDemonstracao = '11 outubro';

export const tarefasOperador: readonly TarefaOperador[] = [
  { id: 'o1', tipo: 'regar', titulo: 'Regar', destino: 'P01 · Batatas', campo: 'Quinta da Veiga', estado: 'pendente', prioridade: 'alta', prazo: 'Hoje, 16:00', descricao: 'Regar durante 30 minutos. Verificar o gotejamento e registar a condição do solo no final.' },
  { id: 'o2', tipo: 'verificarSolo', titulo: 'Verificar solo', destino: 'P03 · Cenouras', campo: 'Quinta da Veiga', estado: 'pendente', prioridade: 'normal', prazo: '12 out., 09:00' },
  { id: 'o3', tipo: 'inspecionar', titulo: 'Inspecionar P01', destino: 'P01 · Batatas', campo: 'Quinta da Veiga', estado: 'emCurso', prioridade: 'normal', prazo: 'Hoje, 12:00', descricao: 'Verificar folhas e registar crescimento.' },
  { id: 'o4', tipo: 'inspecionar', titulo: 'Inspecionar gotejamento', destino: 'P02 · Cebolas', campo: 'Quinta da Veiga', estado: 'concluida', prioridade: 'normal', prazo: 'Hoje, 08:30' },
];
export const totalTarefasDia = 3;

export const notificacoesOperador: readonly NotificacaoOperador[] = [
  { id: 'n1', categoria: 'Nova tarefa', titulo: 'Regar P01 · Batatas', descricao: 'Atribuída por Ana Rodrigues · Prazo hoje, 16:00 · Prioridade alta.', detalhe: '08:12 · Quinta da Veiga', dia: 'Hoje', lida: false },
  { id: 'n2', categoria: 'Tarefa alterada', titulo: 'Verificar solo em P03', descricao: 'O prazo passou para 12 out., 09:00. As instruções foram atualizadas.', detalhe: '07:40 · Quinta da Veiga', dia: 'Hoje', lida: false },
  { id: 'n3', categoria: 'Tarefa validada', titulo: 'Inspeção de gotejamento em P02', descricao: 'Ana Rodrigues confirmou a conclusão e a observação registada.', detalhe: 'Ontem · 18:05 · Quinta da Veiga', dia: 'Ontem', lida: true },
];

import { agricultora, catalogo, empresa } from '../../agricultor/constants/demonstracao';
import type { ObservacaoFormulario } from '../types/ObservacaoFormulario';
import type { NotificacaoOperador, ParcelaOperador, TarefaOperador } from '../types/DadosOperador';

export const operador = catalogo.operadores[0];
export { agricultora, empresa };
export const subtituloOperador = `${operador.nome} · Operador · ${empresa.nome}`;
export const dataExtensoDemonstracao = '11 outubro';
export const versaoApp = 'CampoVivo · Versão 1.0 · Dados ilustrativos';

export const tarefasOperador: readonly TarefaOperador[] = [
  { id: 'o1', tipo: 'regar', titulo: 'Regar', parcelaId: 'P01', destino: 'P01 · Batatas', campo: 'Quinta da Veiga', estado: 'pendente', prioridade: 'alta', prazo: 'Hoje, 16:00', prazoCompleto: '11 out. 2026, 16:00', descricao: 'Regar durante 30 minutos. Verificar o gotejamento e registar a condição do solo no final.' },
  { id: 'o2', tipo: 'verificarSolo', titulo: 'Verificar solo', parcelaId: 'P03', destino: 'P03 · Cenouras', campo: 'Quinta da Veiga', estado: 'pendente', prioridade: 'normal', prazo: '12 out., 09:00' },
  { id: 'o3', tipo: 'inspecionar', titulo: 'Inspecionar P01', parcelaId: 'P01', destino: 'P01 · Batatas', campo: 'Quinta da Veiga', estado: 'emCurso', prioridade: 'normal', prazo: 'Hoje, 12:00', descricao: 'Verificar folhas e registar crescimento.' },
  { id: 'o4', tipo: 'inspecionar', titulo: 'Inspecionar gotejamento', parcelaId: 'P02', destino: 'P02 · Cebolas', campo: 'Quinta da Veiga', estado: 'concluida', prioridade: 'normal', prazo: 'Hoje, 08:30' },
];
export const totalTarefasDia = 3;

// P01 segue o Figma (ecrãs 22b e 23); P02 a P04 são fixtures ilustrativas para a leitura de outros códigos QR.
export const parcelasOperador: readonly ParcelaOperador[] = [
  { id: 'P01', cultura: 'Batatas', campo: 'Quinta da Veiga', area: '3,2 ha', estado: 'Saudável', tom: 'success', resumo: 'Crescimento vegetativo 65%',
    plantacao: { crescimento: 'Crescimento vegetativo · 65%', plantadaEm: '12 ago. 2026', colheitaPrevista: '20 nov. 2026' },
    medicoes: { humidade: '42%', temperatura: '18 °C', ultimaLeitura: '09:30' } },
  { id: 'P02', cultura: 'Cebolas', campo: 'Quinta da Veiga', area: '2,4 ha', estado: 'Cultivada', tom: 'success', resumo: 'Plantação de cebolas',
    plantacao: { crescimento: 'Crescimento vegetativo · 40%', plantadaEm: '2 set. 2026', colheitaPrevista: '15 dez. 2026' },
    medicoes: { humidade: '38%', temperatura: '18 °C', ultimaLeitura: '09:30' } },
  { id: 'P03', cultura: 'Cenouras', campo: 'Quinta da Veiga', area: '2,9 ha', estado: 'Cultivada', tom: 'success', resumo: 'Plantação de cenouras',
    plantacao: { crescimento: 'Germinação · 20%', plantadaEm: '20 set. 2026', colheitaPrevista: '10 jan. 2027' },
    medicoes: { humidade: '45%', temperatura: '17 °C', ultimaLeitura: '09:30' } },
  { id: 'P04', cultura: 'Livre', campo: 'Quinta da Veiga', area: '1,8 ha', estado: 'Livre', tom: 'neutral', resumo: 'Parcela disponível para plantação',
    medicoes: { humidade: '35%', temperatura: '18 °C', ultimaLeitura: '09:30' } },
];

export const notificacoesOperador: readonly NotificacaoOperador[] = [
  { id: 'n1', categoria: 'Nova tarefa', titulo: 'Regar P01 · Batatas', descricao: 'Atribuída por Ana Rodrigues · Prazo hoje, 16:00 · Prioridade alta.', detalhe: '08:12 · Quinta da Veiga', dia: 'Hoje', lida: false },
  { id: 'n2', categoria: 'Tarefa alterada', titulo: 'Verificar solo em P03', descricao: 'O prazo passou para 12 out., 09:00. As instruções foram atualizadas.', detalhe: '07:40 · Quinta da Veiga', dia: 'Hoje', lida: false },
  { id: 'n3', categoria: 'Tarefa validada', titulo: 'Inspeção de gotejamento em P02', descricao: 'Ana Rodrigues confirmou a conclusão e a observação registada.', detalhe: 'Ontem · 18:05 · Quinta da Veiga', dia: 'Ontem', lida: true },
];

// Formulários 24 e 24b: começam vazios; os valores do Figma só aparecem com a prop demonstrarPreenchido.
export const observacaoVazia: ObservacaoFormulario = {
  confirmouConclusao: false, estadoCrescimento: '', estadoSaude: '', condicaoSolo: '', dataColheita: '', observacoes: '',
};
export const observacaoDemonstracao: ObservacaoFormulario = {
  confirmouConclusao: true,
  estadoCrescimento: 'Crescimento vegetativo · 65%',
  estadoSaude: 'Saudável',
  condicaoSolo: 'Húmido e sem encharcamento',
  dataColheita: '',
  observacoes: 'Rega concluída. Solo húmido e folhas saudáveis. Sem falhas no gotejamento.',
};
export const conclusaoDemonstracao = { confirmou: true, observacao: 'Solo húmido, gotejamento a funcionar.' };
export const resumoTarefaObservacao = 'Rega de 30 minutos e gotejamento verificado.';

// Ecrã 22: código preenchido por omissão na introdução manual, para testes sem câmara.
export const codigoManualDemonstracao = 'P01';

// Ecrãs 24d e 24e: resumo ilustrativo da conclusão.
export const resultadoConclusao = {
  titulo: 'Regar · P01 · Batatas',
  notificacao: 'Ana Rodrigues foi notificada e a observação ficou no histórico de P01 · Batatas.',
  dados: [
    { label: 'Concluída', valor: 'Hoje, 16:05' },
    { label: 'Estado do crescimento', valor: 'Vegetativo · 65%' },
    { label: 'Condição do solo', valor: 'Húmido' },
    { label: 'Fotografias', valor: '1 anexada' },
  ],
  proxima: 'Tem mais 2 tarefas pendentes hoje. A próxima é Verificar solo em P03.',
} as const;
export const resultadoOffline = {
  descricao: 'A conclusão e a observação de P01 ficaram guardadas. Vão ser enviadas automaticamente quando houver rede.',
  pendentes: [
    { label: 'Regar · P01 concluída', valor: '16:05' },
    { label: 'Observação + 1 fotografia', valor: '16:05' },
  ],
  aviso: 'Ana Rodrigues só será notificada depois da sincronização.',
} as const;

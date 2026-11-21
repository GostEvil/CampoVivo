import type { CatalogoAgricultor, Notificacao, Tarefa } from '../types/DadosAgricultor';
import type { CriarTarefaFormulario } from '../types/CriarTarefaFormulario';

export const empresa = {
  id: 'empresa-veiga-verde', nome: 'Veiga Verde, Lda.', nif: '509 123 456',
  morada: 'Rua do Lameiro, 18 · 5300-001 Bragança',
};
export const agricultora = { nome: 'Ana Rodrigues', email: 'ana@veigaverde.pt', telemovel: '+351 912 345 678' };
export const hojeDemonstracao = '2026-10-11';
export const catalogo: CatalogoAgricultor = {
  campos: [
    { id: 'quinta-veiga', empresaId: empresa.id, nome: 'Quinta da Veiga' },
    { id: 'horta-ribeiro', empresaId: empresa.id, nome: 'Horta do Ribeiro' },
    { id: 'vale-sabor', empresaId: empresa.id, nome: 'Vale do Sabor' },
  ],
  parcelas: [
    { id: 'p01', campoId: 'quinta-veiga', nome: 'P01 · Batatas', descricao: 'Plantação ativa · Crescimento vegetativo' },
    { id: 'p02', campoId: 'quinta-veiga', nome: 'P02 · Cebolas', descricao: 'Plantação ativa · Formação de bolbos' },
    { id: 'p03', campoId: 'quinta-veiga', nome: 'P03 · Cenouras', descricao: 'Plantação ativa · Crescimento' },
    { id: 'p04', campoId: 'quinta-veiga', nome: 'P04 · Livre', descricao: 'Sem plantação · Disponível para nova plantação' },
    { id: 'r01', campoId: 'horta-ribeiro', nome: 'R01 · Alfaces', descricao: 'Plantação ativa · Crescimento' },
    { id: 's01', campoId: 'vale-sabor', nome: 'S01 · Livre', descricao: 'Sem plantação' },
  ],
  plantacoes: [
    { id: 'batatas-p01', parcelaId: 'p01', nome: 'Batatas · Crescimento vegetativo · 65%' },
    { id: 'cebolas-p02', parcelaId: 'p02', nome: 'Cebolas · Formação de bolbos' },
    { id: 'cenouras-p03', parcelaId: 'p03', nome: 'Cenouras · Crescimento' },
    { id: 'alfaces-r01', parcelaId: 'r01', nome: 'Alfaces · Crescimento' },
  ],
  operadores: [
    { id: 'joao', empresaId: empresa.id, nome: 'João Martins', iniciais: 'JM', email: 'joao@veigaverde.pt', telemovel: '+351 913 456 789', pendentes: 2, emCurso: 1, concluidas: 2, resumo: 'Regar P01 hoje · Verificar solo P03 amanhã' },
    { id: 'maria', empresaId: empresa.id, nome: 'Maria Lopes', iniciais: 'ML', email: 'maria@veigaverde.pt', telemovel: '+351 914 567 890', pendentes: 1, emCurso: 0, concluidas: 2, resumo: 'Adubar P02 hoje' },
    { id: 'pedro', empresaId: empresa.id, nome: 'Pedro Costa', iniciais: 'PC', email: 'pedro@veigaverde.pt', telemovel: '+351 915 678 901', pendentes: 0, emCurso: 0, concluidas: 4, resumo: 'Inspeção de P02 concluída' },
  ],
};
export const tarefas: readonly Tarefa[] = [
  { id: 't1', titulo: 'Regar', destino: 'P01 · Batatas', campoId: 'quinta-veiga', operadorId: 'joao', estado: 'pendente', prioridade: 'alta', data: hojeDemonstracao, hora: '16:00' },
  { id: 't2', titulo: 'Adubar', destino: 'P02 · Cebolas', campoId: 'quinta-veiga', operadorId: 'maria', estado: 'pendente', prioridade: 'normal', data: hojeDemonstracao, hora: '17:30' },
  { id: 't3', titulo: 'Verificar solo', destino: 'P03 · Cenouras', campoId: 'quinta-veiga', operadorId: 'joao', estado: 'pendente', prioridade: 'normal', data: '2026-10-12', hora: '09:00' },
  { id: 't4', titulo: 'Inspecionar a rega', destino: 'P01 · Batatas', campoId: 'quinta-veiga', operadorId: 'joao', estado: 'emCurso', prioridade: 'normal', data: hojeDemonstracao, hora: '12:00' },
  ...Array.from({ length: 8 }, (_, i): Tarefa => ({
    id: `concluida-${i + 1}`, titulo: i === 0 ? 'Inspeção de P02' : i === 4 ? 'Limpeza de P03' : ['Regar', 'Adubar', 'Inspecionar'][i % 3],
    destino: i % 2 ? 'P03 · Cenouras' : 'P02 · Cebolas', campoId: 'quinta-veiga',
    operadorId: i < 4 ? 'pedro' : i < 6 ? 'maria' : 'joao', estado: 'concluida', prioridade: 'normal',
    data: i === 0 ? hojeDemonstracao : '2026-10-10', hora: i === 0 ? '09:10' : '17:20',
  })),
];
export const notificacoesIniciais: readonly Notificacao[] = [
  { id: 'n1', empresaId: empresa.id, categoria: 'Tarefa concluída', titulo: 'Pedro concluiu a inspeção de P02', descricao: 'Inspeção de pragas e doenças · Quinta da Veiga', detalhe: '09:10 · Pedro Costa · Agricultor', data: hojeDemonstracao, lida: false },
  { id: 'n2', empresaId: empresa.id, categoria: 'Plantação atualizada', titulo: 'P01 mantém crescimento saudável', descricao: 'João registou crescimento vegetativo a 65% na plantação de batatas.', detalhe: '08:45 · Quinta da Veiga', data: hojeDemonstracao, lida: false },
  { id: 'n3', empresaId: empresa.id, categoria: 'Tarefa concluída', titulo: 'Maria concluiu a limpeza de P03', detalhe: '10 out., 17:20 · Quinta da Veiga', data: '2026-10-10', lida: true },
];
export const tarefaFormularioVazio: CriarTarefaFormulario = {
  titulo: '', tipoAcao: 'regar', ambito: 'parcela', campoId: '', parcelaId: '', plantacaoId: '',
  operadorId: '', data: '', hora: '', prioridade: 'alta', instrucoes: '',
};
export const tarefaDemonstracao: CriarTarefaFormulario = {
  titulo: 'Rega da manhã · P01', tipoAcao: 'regar', ambito: 'parcela', campoId: 'quinta-veiga', parcelaId: 'p01', plantacaoId: '',
  operadorId: 'joao', data: '11/10/2026', hora: '16:00', prioridade: 'alta',
  instrucoes: 'Regar durante 30 minutos. Verificar o gotejamento e registar a condição do solo no final.',
};
export const operadoraDemonstracao = { nome: 'Sofia Almeida', email: 'sofia@veigaverde.pt' };

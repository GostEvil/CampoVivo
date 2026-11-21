import type { CriarTarefaDTO } from '../dtos/CriarTarefaDTO';
import type { RegistarOperadorDTO } from '../dtos/RegistarOperadorDTO';
import type { MarcarNotificacoesLidasDTO } from '../dtos/MarcarNotificacoesLidasDTO';

export type AgricultorDTOs = {
  criacaoTarefa: CriarTarefaDTO;
  registoOperador: RegistarOperadorDTO;
  leituraNotificacoes: MarcarNotificacoesLidasDTO;
};

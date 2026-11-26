import type { ConcluirTarefaDTO } from '../dtos/ConcluirTarefaDTO';
import type { LerAlertasDTO } from '../dtos/LerAlertasDTO';
import type { LerCodigoQrDTO } from '../dtos/LerCodigoQrDTO';
import type { RegistarObservacaoDTO } from '../dtos/RegistarObservacaoDTO';

export type OperadorDTOs = {
  conclusaoTarefa: ConcluirTarefaDTO;
  observacaoTarefa: RegistarObservacaoDTO;
  leituraAlertas: LerAlertasDTO;
  leituraQr: LerCodigoQrDTO;
};

// Leitura de um código QR de parcela (ecrã 22). Só é criado quando o conteúdo é reconhecido.
export type LerCodigoQrDTO = {
  operadorId: string;
  parcelaId: string;
  conteudo: string;
};

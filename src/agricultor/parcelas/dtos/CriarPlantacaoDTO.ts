export type EstadoCrescimento = 'Plantação' | 'Germinação' | 'Crescimento vegetativo' | 'Maturação';
export type EstadoSaude = 'Saudável' | 'Em observação' | 'Com alerta';

export type CriarPlantacaoDTO = {
  parcelaId: string;
  tipoCultivoId: string;
  dataPlantacao: string;
  previsaoColheita?: string;
  estadoCrescimento: EstadoCrescimento;
  estadoSaude: EstadoSaude;
  notas?: string;
};

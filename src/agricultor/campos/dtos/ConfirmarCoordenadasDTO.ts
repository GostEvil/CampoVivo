export type Coordenada = { latitude: number; longitude: number };

export type ConfirmarCoordenadasDTO = {
  campoId: string;
  pontos: Coordenada[];
};

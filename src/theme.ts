export const colors = {
  primaryDark: '#1E4D2B',
  primaryMain: '#2E7D32',
  primaryTint: '#E8F5E9',
  orange: '#E67E22',
  red: '#E53935',
  blue: '#29B6F6',
  background: '#F8FAF8',
  surface: '#FFFFFF',
  text: '#1A201C',
  secondary: '#6E7972',
  divider: '#E0E6E1',
  dangerText: '#A9201C',
  dangerTint: '#FCEBE9',
  infoText: '#075675',
  infoTint: '#E1F4FD',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, screen: 20, xl: 24 };
export const radius = { input: 12, button: 14, card: 16 };
export const control = { touch: 44, button: 50 };

export const typography = {
  title: { fontFamily: 'InterBold', fontSize: 24, lineHeight: 32 },
  subtitle: { fontFamily: 'InterSemibold', fontSize: 18, lineHeight: 24 },
  body: { fontFamily: 'InterRegular', fontSize: 14, lineHeight: 20 },
  action: { fontFamily: 'InterSemibold', fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: 'InterMedium', fontSize: 12, lineHeight: 16 },
};

export type TextVariant = keyof typeof typography;

export const statusTones = {
  success: { background: colors.primaryTint, text: colors.primaryDark },
  warning: { background: '#FFF1E1', text: '#934609' },
  danger: { background: colors.dangerTint, text: colors.dangerText },
  info: { background: colors.infoTint, text: colors.infoText },
  neutral: { background: colors.background, text: '#4A5750' },
};

export type StatusTone = keyof typeof statusTones;

// Leitor QR (ecrã 22): sobreposição escura sobre a câmara.
export const leitorQr = {
  fundo: '#1A201C',
  textoSecundario: '#D9E9DA',
  textoAcao: '#E8EEE9',
  // Mais leve do que a fotografia do Figma (0.62) para a imagem real da câmara continuar legível.
  escurecerCamara: 'rgba(15, 25, 18, 0.35)',
  linha: '#BFE3C4',
  brilhoLinha: 'rgba(191, 227, 196, 0.9)',
  linhaInativa: 'rgba(255, 255, 255, 0.55)',
  etiqueta: 'rgba(26, 32, 28, 0.6)',
};

// Diálogo de permissão com o aspeto do sistema (ecrã 22a).
export const dialogoSistema = {
  azul: '#0A7AFF',
  fundo: 'rgba(246, 246, 248, 0.97)',
  separador: 'rgba(60, 60, 67, 0.29)',
  sobreposicao: 'rgba(0, 0, 0, 0.4)',
};

/** Paleta Lume compartilhada pelo aplicativo. */
export const colors = {
  fundo: '#FAFCFB',
  superficie: '#EFF5F1',
  superficieAlta: '#DCEAE2',
  borda: '#AFC3B8',
  primaria: '#087858',
  chama: '#A84B25',
  texto: '#192B24',
  textoSuave: '#52675D',
  sucesso: '#246B45',
  textoNoBotao: '#FFFFFF',
} as const;

export type ColorToken = keyof typeof colors;

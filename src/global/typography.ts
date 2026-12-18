import { TextStyle } from 'react-native';

/** Famílias da identidade visual. Configure os arquivos das fontes customizadas no app para habilitá-las. */
export const fontFamilies = {
  titulo: 'Fraunces',
  corpo: 'DM Sans',
} as const;

export const fontSizes = {
  legenda: 11,
  corpoPequeno: 13,
  corpo: 15,
  botao: 16,
  tituloMedio: 18,
  tituloGrande: 24,
  tituloExtraGrande: 32,
} as const;

export const typography = {
  tituloXL: { fontFamily: fontFamilies.titulo, fontSize: fontSizes.tituloExtraGrande, fontWeight: '700' },
  tituloG: { fontFamily: fontFamilies.titulo, fontSize: fontSizes.tituloGrande, fontWeight: '600' },
  tituloM: { fontFamily: fontFamilies.titulo, fontSize: fontSizes.tituloMedio, fontWeight: '600' },
  corpo: { fontFamily: fontFamilies.corpo, fontSize: fontSizes.corpo, fontWeight: '400' },
  corpoS: { fontFamily: fontFamilies.corpo, fontSize: fontSizes.corpoPequeno, fontWeight: '400' },
  botao: { fontFamily: fontFamilies.corpo, fontSize: fontSizes.botao, fontWeight: '700' },
  legenda: { fontFamily: fontFamilies.corpo, fontSize: fontSizes.legenda, fontWeight: '500' },
} satisfies Record<string, TextStyle>;

/** Pesos e tamanhos usados no catálogo visual de referência. */
export const fontCatalog = {
  tituloXL: { family: fontFamilies.titulo, weight: 'Bold', size: 32 },
  tituloG: { family: fontFamilies.titulo, weight: 'SemiBold', size: 24 },
  tituloM: { family: fontFamilies.titulo, weight: 'SemiBold', size: 18 },
  corpo: { family: fontFamilies.corpo, weight: 'Regular', size: 15 },
  corpoS: { family: fontFamilies.corpo, weight: 'Regular', size: 13 },
  botao: { family: fontFamilies.corpo, weight: 'Bold', size: 16 },
  legenda: { family: fontFamilies.corpo, weight: 'Medium', size: 11 },
} as const;

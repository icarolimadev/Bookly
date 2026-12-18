import { TextStyle } from 'react-native';

/** Faces explícitas carregadas pelo app para manter o mesmo peso em cada plataforma. */
export const fontFamilies = {
  tituloBold: 'Fraunces_700Bold',
  tituloSemiBold: 'Fraunces_600SemiBold',
  corpoRegular: 'DMSans_400Regular',
  corpoMedium: 'DMSans_500Medium',
  corpoBold: 'DMSans_700Bold',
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
  tituloXL: { fontFamily: fontFamilies.tituloBold, fontSize: fontSizes.tituloExtraGrande, fontWeight: '700' },
  tituloG: { fontFamily: fontFamilies.tituloSemiBold, fontSize: fontSizes.tituloGrande, fontWeight: '600' },
  tituloM: { fontFamily: fontFamilies.tituloSemiBold, fontSize: fontSizes.tituloMedio, fontWeight: '600' },
  corpo: { fontFamily: fontFamilies.corpoRegular, fontSize: fontSizes.corpo, fontWeight: '400' },
  corpoS: { fontFamily: fontFamilies.corpoRegular, fontSize: fontSizes.corpoPequeno, fontWeight: '400' },
  botao: { fontFamily: fontFamilies.corpoBold, fontSize: fontSizes.botao, fontWeight: '700' },
  legenda: { fontFamily: fontFamilies.corpoMedium, fontSize: fontSizes.legenda, fontWeight: '500' },
} satisfies Record<string, TextStyle>;

/** Pesos e tamanhos usados no catálogo visual de referência. */
export const fontCatalog = {
  tituloXL: { family: 'Fraunces', weight: 'Bold', size: 32 },
  tituloG: { family: 'Fraunces', weight: 'SemiBold', size: 24 },
  tituloM: { family: 'Fraunces', weight: 'SemiBold', size: 18 },
  corpo: { family: 'DM Sans', weight: 'Regular', size: 15 },
  corpoS: { family: 'DM Sans', weight: 'Regular', size: 13 },
  botao: { family: 'DM Sans', weight: 'Bold', size: 16 },
  legenda: { family: 'DM Sans', weight: 'Medium', size: 11 },
} as const;

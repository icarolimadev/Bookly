import { StyleSheet } from 'react-native';
import { colors, fontFamilies, fontSizes } from '../../../global';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.fundo },
  content: { paddingTop: 52, paddingHorizontal: 24, paddingBottom: 20 },
  collection: { marginBottom: 18 },
  sectionTitle: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: fontSizes.tituloMedio + 2, fontWeight: '600', marginBottom: 12 },
});

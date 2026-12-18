import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../../global';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.fundo },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 30 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  title: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 21, fontWeight: '700' },
  message: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 14, marginTop: 24 },
});

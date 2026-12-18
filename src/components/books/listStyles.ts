import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../global';

export const styles = StyleSheet.create({
  row: { minHeight: 84, flexDirection: 'row', alignItems: 'center', gap: 14 },
  coverAccent: { position: 'absolute', left: 8, top: 8, width: 18, height: 3, borderRadius: 2, backgroundColor: '#F5B25C' },
  rank: { width: 34, textAlign: 'center', color: colors.primaria, fontFamily: fontFamilies.tituloBold, fontSize: 29, fontWeight: '700' },
  details: { flex: 1, gap: 3 },
  title: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: 16, fontWeight: '600' },
  author: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 12 },
});

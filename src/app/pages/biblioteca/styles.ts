import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../../global';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.fundo },
  content: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 50, paddingBottom: 24 },
  title: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 23, fontWeight: '700', marginBottom: 11 },
  filters: { flexDirection: 'row', gap: 8, paddingBottom: 9 },
  filter: { height: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.superficie, paddingHorizontal: 15, borderRadius: 24 },
  filterLabel: { color: colors.texto, fontFamily: fontFamilies.corpoRegular, fontSize: 12 },
  activeFilter: { backgroundColor: colors.primaria },
  activeFilterLabel: { color: colors.textoNoBotao, fontFamily: fontFamilies.corpoBold, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  empty: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 14, marginTop: 20 },
});

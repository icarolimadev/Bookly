import { StyleSheet } from 'react-native';
import { colors, fontFamilies, fontSizes } from '../../../global';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.fundo },
  content: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 48, paddingBottom: 24 },
  pageTitle: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 30, fontWeight: '700', marginBottom: 12 },
  searchField: { height: 51, borderRadius: 28, borderWidth: 1, borderColor: colors.borda, backgroundColor: colors.superficie, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  searchInput: { flex: 1, paddingVertical: 0, color: colors.texto, fontFamily: fontFamilies.corpoRegular, fontSize: 14 },
  booksHeader: { minHeight: 25, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  sectionTitle: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: fontSizes.tituloMedio, fontWeight: '600' },
  bookList: { gap: 15 },
  feedback: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 13, lineHeight: 19, paddingVertical: 16 },
  genreHeading: { marginTop: 17, marginBottom: 10 },
  genreGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  genreChip: { width: '48.5%', minHeight: 49, borderRadius: 26, backgroundColor: colors.primaria, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 10 },
  genreChipSelected: { backgroundColor: colors.sucesso, borderWidth: 2, borderColor: colors.textoNoBotao },
  genreLabel: { color: colors.textoNoBotao, fontFamily: fontFamilies.corpoBold, fontSize: 14, fontWeight: '700' },
});

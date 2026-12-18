import { StyleSheet } from 'react-native';
import { colors, fontFamilies, fontSizes, radii, spacing } from '../../../global';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.fundo },
  formContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 30, paddingBottom: 28 },
  backButton: { flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 22 },
  headerTitle: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 22, fontWeight: '700' },
  bookSummary: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 20 },
  bookCover: { width: 66, height: 94, borderRadius: 9, padding: 8, justifyContent: 'flex-end' },
  coverTitle: { color: '#FFF8EE', fontFamily: fontFamilies.tituloSemiBold, fontSize: 10, fontWeight: '600', lineHeight: 13 },
  bookDetails: { flex: 1, gap: 4 },
  bookTitle: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: 17, fontWeight: '600' },
  previousPage: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 12 },
  fieldLabel: { color: colors.textoSuave, fontFamily: fontFamilies.corpoMedium, fontSize: 10, fontWeight: '500', marginBottom: 7 },
  pageInput: { height: 49, borderRadius: 15, borderWidth: 1, borderColor: colors.borda, backgroundColor: colors.superficie, paddingHorizontal: 14, color: colors.texto, fontFamily: fontFamilies.corpoRegular, fontSize: 15, marginBottom: 14 },
  readingSummary: { backgroundColor: colors.superficie, borderRadius: radii.md, padding: spacing.md, marginBottom: 14 },
  pagesRead: { color: colors.sucesso, fontFamily: fontFamilies.tituloBold, fontSize: 21, fontWeight: '700', marginBottom: 5 },
  summaryText: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 13, lineHeight: 19 },
  primaryButton: { minHeight: 52, borderRadius: 28, backgroundColor: colors.primaria, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, width: '100%', marginTop: 2 },
  primaryButtonText: { color: colors.textoNoBotao, fontFamily: fontFamilies.corpoBold, fontSize: fontSizes.botao, fontWeight: '700' },
  successContent: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 28 },
  successTitle: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 29, fontWeight: '700', textAlign: 'center', marginBottom: 14 },
  successDescription: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 14, lineHeight: 21, textAlign: 'center', maxWidth: 310 },
});

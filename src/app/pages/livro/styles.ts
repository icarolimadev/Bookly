import { StyleSheet } from 'react-native';
import { colors, fontFamilies, fontSizes, radii } from '../../../global';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.fundo },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 30, paddingBottom: 28 },
  backButton: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 17 },
  headerTitle: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 21, fontWeight: '700' },
  bookSummary: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14 },
  coverTitleShade: { position: 'absolute', bottom: 0, left: 0, right: 0, minHeight: 24, paddingHorizontal: 7, justifyContent: 'center', backgroundColor: 'rgba(20, 30, 25, 0.15)' },
  coverTitle: { color: '#FFF8EE', fontFamily: fontFamilies.corpoRegular, fontSize: 10 },
  bookInfo: { flex: 1, gap: 5 },
  bookTitle: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: 17, fontWeight: '600' },
  author: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 12 },
  progressTrack: { height: 7, width: '100%', borderRadius: 6, backgroundColor: colors.superficieAlta, overflow: 'hidden', marginTop: 3 },
  progressValue: { height: '100%', backgroundColor: colors.primaria, borderRadius: 6 },
  progressLabel: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 11 },
  sectionTitle: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: 16, fontWeight: '600', marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 1, marginBottom: 10 },
  fieldLabel: { color: colors.textoSuave, fontFamily: fontFamilies.corpoMedium, fontSize: 9, fontWeight: '500', marginBottom: 5 },
  descriptionInput: { minHeight: 72, borderWidth: 1, borderColor: colors.borda, borderRadius: radii.md, backgroundColor: colors.superficie, paddingHorizontal: 13, paddingTop: 12, color: colors.texto, fontFamily: fontFamilies.corpoRegular, fontSize: 13, marginBottom: 11 },
  commentInput: { minHeight: 86, borderWidth: 1, borderColor: colors.borda, borderRadius: radii.md, backgroundColor: colors.superficie, paddingHorizontal: 13, paddingTop: 12, color: colors.texto, fontFamily: fontFamilies.corpoRegular, fontSize: 13, marginBottom: 12 },
  primaryButton: { minHeight: 51, borderRadius: 28, backgroundColor: colors.primaria, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginBottom: 9 },
  primaryButtonText: { color: colors.textoNoBotao, fontFamily: fontFamilies.corpoBold, fontSize: fontSizes.botao, fontWeight: '700' },
  secondaryButton: { minHeight: 49, borderWidth: 1.5, borderColor: colors.borda, borderRadius: 28, backgroundColor: colors.fundo, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  secondaryButtonText: { color: colors.texto, fontFamily: fontFamilies.corpoBold, fontSize: fontSizes.botao, fontWeight: '700' },
});

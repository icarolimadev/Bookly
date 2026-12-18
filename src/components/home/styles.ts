import { StyleSheet } from 'react-native';
import { colors, fontFamilies, fontSizes, radii, spacing } from '../../global';

export const styles = StyleSheet.create({
  header: { flex: 1, minHeight: 56, flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  brand: { width: 48, height: 48, borderRadius: 16, backgroundColor: colors.primaria, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  brandLetter: { color: '#fff', fontFamily: fontFamilies.tituloBold, fontSize: 23, fontWeight: '700' },
  greeting: { flex: 1, color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: fontSizes.tituloGrande, fontWeight: '700' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  bellWrap: { position: 'relative' },
  notificationDot: { position: 'absolute', right: 0, top: 1, width: 8, height: 8, backgroundColor: colors.chama, borderRadius: 5 },
  goalCard: { backgroundColor: '#E3F3EB', borderColor: colors.borda, borderWidth: 1, borderRadius: radii.lg, padding: spacing.md, marginBottom: 19 },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 14 },
  streakTitle: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 21, fontWeight: '700' },
  streakSubtitle: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 14, fontWeight: '400', marginTop: 2 },
  goalLabel: { color: colors.texto, fontFamily: fontFamilies.corpoMedium, fontSize: 14, fontWeight: '500', marginBottom: 10 },
  goalTrack: { height: 9, backgroundColor: '#D5E5DC', borderRadius: 8, overflow: 'hidden' },
  goalProgress: { height: '100%', width: '40%', backgroundColor: colors.chama, borderRadius: 8 },
  goalAction: { color: colors.primaria, fontFamily: fontFamilies.corpoBold, fontSize: 16, fontWeight: '700', marginTop: 17 },
});

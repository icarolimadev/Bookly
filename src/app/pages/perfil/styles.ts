import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../../global';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.fundo },
  content: { flexGrow: 1, paddingHorizontal: 18, paddingTop: 42, paddingBottom: 20, overflow: 'hidden' },
  decorationTop: { position: 'absolute', top: 8, right: -18, width: 175, height: 45, borderBottomWidth: 1, borderColor: '#D7C9EB', borderBottomLeftRadius: 90, transform: [{ rotate: '-8deg' }] },
  decorationTopInner: { position: 'absolute', top: 18, right: -10, width: 150, height: 35, borderBottomWidth: 1, borderColor: '#E6DDF1', borderBottomLeftRadius: 90, transform: [{ rotate: '-6deg' }] },
  decorationBottom: { position: 'absolute', bottom: 35, left: -35, width: '120%', height: 62, borderTopWidth: 1, borderColor: '#D7C9EB', borderTopRightRadius: 120, transform: [{ rotate: '-8deg' }] },
  decorationBottomInner: { position: 'absolute', bottom: 25, left: -25, width: '115%', height: 50, borderTopWidth: 1, borderColor: '#E6DDF1', borderTopRightRadius: 120, transform: [{ rotate: '-8deg' }] },
  sparkle: { position: 'absolute', color: '#C7A7EA', fontSize: 14 },
  header: { marginBottom: 8 },
  title: { color: colors.texto, fontFamily: fontFamilies.tituloBold, fontSize: 20, fontWeight: '700' },
  stats: { flexDirection: 'row', gap: 6 },
  stat: { flex: 1, minHeight: 46, borderRadius: 13, backgroundColor: colors.superficie, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  statNumber: { color: colors.primaria, fontFamily: fontFamilies.tituloBold, fontSize: 18, fontWeight: '700' },
  statLabel: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 8, marginTop: -2 },
  favoritesHeading: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: 15, fontWeight: '600', marginTop: 8, marginBottom: 8 },
  favoriteRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
});

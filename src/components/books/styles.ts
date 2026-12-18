import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../global';

export const styles = StyleSheet.create({
  container: { width: 140, marginRight: 16 },
  coverContent: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, padding: 12, justifyContent: 'space-between' },
  accent: { width: 24, height: 4, borderRadius: 3, backgroundColor: '#F5B25C' },
  metadata: { gap: 3 },
  title: { color: '#FFF8EE', fontFamily: fontFamilies.tituloBold, fontSize: 16, fontWeight: '700', lineHeight: 20 },
  author: { color: '#F1E8DC', fontFamily: fontFamilies.corpoMedium, fontSize: 12, fontWeight: '500' },
  progressTrack: { height: 9, borderRadius: 8, backgroundColor: '#DCEAE2', marginTop: 9, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 8, backgroundColor: colors.primaria },
});

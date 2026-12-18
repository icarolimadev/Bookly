import { StyleSheet } from 'react-native';
import { fontFamilies } from '../../global';

export const styles = StyleSheet.create({
  item: { width: '31%', alignItems: 'center', marginBottom: 12 },
  titleShade: { position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 25, justifyContent: 'center', paddingHorizontal: 7, backgroundColor: 'rgba(20, 30, 25, 0.12)' },
  coverTitle: { color: '#FFF8EE', fontFamily: fontFamilies.corpoRegular, fontSize: 10 },
  rating: { width: '100%', flexDirection: 'row', justifyContent: 'center', gap: 1, marginTop: 4 },
});

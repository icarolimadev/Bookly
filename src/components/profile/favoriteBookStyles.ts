import { StyleSheet } from 'react-native';
import { fontFamilies } from '../../global';

export const styles = StyleSheet.create({
  caption: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 6, paddingVertical: 5, backgroundColor: 'rgba(20, 30, 25, 0.3)' },
  title: { color: '#FFF8EE', fontFamily: fontFamilies.corpoRegular, fontSize: 9 },
});

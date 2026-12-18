import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../global';

export const styles = StyleSheet.create({
  row: { minHeight: 39, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 10, borderRadius: 15, backgroundColor: colors.superficie, marginTop: 8 },
  label: { flex: 1, color: colors.texto, fontFamily: fontFamilies.corpoRegular, fontSize: 11 },
});

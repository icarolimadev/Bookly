import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../global';

export const styles = StyleSheet.create({
  bar: { minHeight: 76, backgroundColor: '#EDF4F0', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#DCE8E1', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingBottom: 5 },
  item: { alignItems: 'center', justifyContent: 'center', minWidth: 58, gap: 1 },
  label: { color: colors.textoSuave, fontFamily: fontFamilies.corpoMedium, fontSize: 12, fontWeight: '500' },
  active: { color: colors.primaria },
});

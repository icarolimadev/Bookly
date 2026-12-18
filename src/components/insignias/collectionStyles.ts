import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '../../global';

export const styles = StyleSheet.create({
  container: { width: '100%', marginTop: 22, alignItems: 'flex-start', gap: 10 },
  title: { color: colors.texto, fontFamily: fontFamilies.tituloSemiBold, fontSize: 18, fontWeight: '600' },
  row: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  item: { width: '23%', alignItems: 'center', gap: 5 },
  label: { color: colors.textoSuave, fontFamily: fontFamilies.corpoRegular, fontSize: 9, textAlign: 'center' },
});

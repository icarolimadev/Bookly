import { Pressable, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../global';
import { styles } from './actionStyles';

type Props = { icon: keyof typeof MaterialIcons.glyphMap; label: string; onPress?: () => void };

export function ProfileAction({ icon, label, onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.row}>
      <MaterialIcons name={icon} size={18} color={colors.primaria} />
      <Text style={styles.label}>{label}</Text>
      <MaterialIcons name="chevron-right" size={22} color={colors.textoSuave} />
    </Pressable>
  );
}

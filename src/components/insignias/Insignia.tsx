import { Image, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './styles';

export const insignias = {
  assis: { label: 'Assis', left: 0, top: 0 },
  montes: { label: 'Montes', left: -1, top: 0 },
  hoover: { label: 'Hoover', left: 0, top: -1 },
  ferreira: { label: 'Ferreira', left: -1, top: -1 },
} as const;

export type InsigniaId = keyof typeof insignias;

type Props = { id: InsigniaId; size?: number; locked?: boolean };

/** Exibe uma das quatro insígnias da arte fornecida, recortada em seu próprio quadro. */
export function Insignia({ id, size = 112, locked = false }: Props) {
  const badge = insignias[id];
  return (
    <View accessible accessibilityLabel={`Insígnia ${badge.label}`} style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image
        source={require('../../../assets/insignias/autores.jpeg')}
        resizeMode="stretch"
        style={{ width: size * 2, height: size * 2, left: badge.left * size, top: badge.top * size }}
      />
      {locked && (
        <View style={styles.lockOverlay}>
          <MaterialIcons name="lock" size={Math.max(16, size * 0.32)} color="#52675D" />
        </View>
      )}
    </View>
  );
}

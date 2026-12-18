import { Text, View } from 'react-native';
import { Insignia, insignias, type InsigniaId } from './Insignia';
import { styles } from './collectionStyles';

export type InsigniaState = { id: InsigniaId; unlocked: boolean };

export const sampleInsigniaStates: InsigniaState[] = (Object.keys(insignias) as InsigniaId[])
  .map((id) => ({ id, unlocked: false }));

type Props = { items?: InsigniaState[] };

/** Coleção visual sem ordem de desbloqueio definida. */
export function InsigniaCollection({ items = sampleInsigniaStates }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Insígnias</Text>
      <View style={styles.row}>
        {items.map(({ id, unlocked }) => (
          <View key={id} style={styles.item}>
            <Insignia id={id} size={48} locked={!unlocked} />
            <Text style={styles.label}>{insignias[id].label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

import { Pressable, SafeAreaView, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../../global';
import { styles } from './recursoStyles';

export type ProfileResource = 'wallpapers' | 'music';

const resourceLabels: Record<ProfileResource, string> = {
  wallpapers: 'Papéis de parede',
  music: 'Músicas',
};

type Props = { resource: ProfileResource; onBack: () => void };

/** Destino provisório dos atalhos do perfil até as coleções serem implementadas. */
export function PerfilRecurso({ resource, onBack }: Props) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Pressable accessibilityRole="button" accessibilityLabel="Voltar ao perfil" onPress={onBack} style={styles.back}>
          <MaterialIcons name="arrow-back-ios-new" size={20} color={colors.texto} />
          <Text style={styles.title}>{resourceLabels[resource]}</Text>
        </Pressable>
        <Text style={styles.message}>Esta coleção poderá ser adicionada aqui.</Text>
      </View>
    </SafeAreaView>
  );
}

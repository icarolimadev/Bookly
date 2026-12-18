import { Pressable, SafeAreaView, ScrollView, Text } from 'react-native';
import { Insignia } from '../../../components/insignias/Insignia';
import { styles } from './styles';

type Props = { onContinue: () => void };

/** Confirmação visual de uma conquista; a regra de desbloqueio será definida depois. */
export function ConquistaLeitura({ onContinue }: Props) {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.successContent}>
        <Insignia id="ferreira" size={162} />
        <Text style={styles.successTitle}>10 dias seguidos!</Text>
        <Text style={styles.successDescription}>Você ganhou a insígnia Faísca. A próxima é a Chama, com 30 dias.</Text>
        <Pressable accessibilityRole="button" onPress={onContinue} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Continuar</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

import { Image, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './styles';

export function Header({ name }: { name: string }) {
  return (
    <View style={styles.header}>
      <Image source={require('../../../assets/img/ericafodona.jpeg')} style={{ width: 42, height: 42, borderRadius: 15, marginLeft: 1 }} accessibilityLabel="Foto da Érica" />
      <Text style={styles.greeting}>Oi, {name}!</Text>
      <View style={styles.headerActions}>
        <MaterialIcons accessibilityLabel="Preferências" name="tune" size={25} color="#192B24" />
        <View style={styles.bellWrap}>
          <MaterialIcons accessibilityLabel="Notificações" name="notifications-none" size={27} color="#192B24" />
          <View style={styles.notificationDot} />
        </View>
      </View>
    </View>
  );
}

export function ReadingGoal({ streak = 0, pagesToday = 0 }: { streak?: number; pagesToday?: number }) {
  const goalReached = pagesToday >= 10;
  return (
    <View style={styles.goalCard}>
      <View style={styles.streakRow}>
        <MaterialIcons name="local-fire-department" size={34} color="#A84B25" />
        <View>
          <Text style={styles.streakTitle}>{streak} {streak === 1 ? 'dia seguido' : 'dias seguidos'}</Text>
          <Text style={styles.streakSubtitle}>{goalReached ? 'Meta de hoje concluída!' : `Faltam ${10 - pagesToday} páginas para a sequência de hoje`}</Text>
        </View>
      </View>
      <Text style={styles.goalLabel}>Meta de hoje · {pagesToday} de 10 páginas</Text>
      <View style={styles.goalTrack}><View style={[styles.goalProgress, { width: `${Math.min(pagesToday / 10, 1) * 100}%` }]} /></View>
      <Text style={styles.goalAction}>Registrar leitura  ›</Text>
    </View>
  );
}

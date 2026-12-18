import { Pressable, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './styles';

const items = [
  { label: 'Início', icon: 'home', tab: 'home' },
  { label: 'Buscar', icon: 'search', tab: 'search' },
  { label: 'Biblioteca', icon: 'library-books', tab: 'library' },
  { label: 'Perfil', icon: 'person-outline', tab: 'profile' },
] as const;

export type AppTab = typeof items[number]['tab'];

type Props = { activeTab: AppTab; onNavigate?: (tab: AppTab) => void };

export function BottomNavigation({ activeTab, onNavigate }: Props) {
  return (
    <View style={styles.bar}>
      {items.map((item) => (
        <Pressable key={item.label} accessibilityRole="button" onPress={() => onNavigate?.(item.tab)} style={styles.item}>
          <MaterialIcons name={item.icon as keyof typeof MaterialIcons.glyphMap} size={27} color={activeTab === item.tab ? '#087858' : '#52675D'} />
          <Text style={[styles.label, activeTab === item.tab && styles.active]}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

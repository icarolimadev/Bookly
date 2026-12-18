import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import type { Book } from '../../../data/books';
import type { ProfileStats } from '../../../data/profile';
import type { InsigniaState } from '../../../components/insignias/InsigniaCollection';
import { InsigniaCollection } from '../../../components/insignias/InsigniaCollection';
import { FavoriteBookCard } from '../../../components/profile/FavoriteBookCard';
import { ProfileAction } from '../../../components/profile/ProfileAction';
import { BottomNavigation, type AppTab } from '../../../components/navigation/BottomNavigation';
import { styles } from './styles';

type Props = {
  stats: ProfileStats;
  favoriteBooks: Book[];
  insignias: InsigniaState[];
  onSelectBook: (book: Book) => void;
  onShowReadBooks: () => void;
  onOpenResource?: (resource: 'wallpapers' | 'music') => void;
  onNavigate?: (tab: AppTab) => void;
};

export default function Perfil({ stats, favoriteBooks, insignias, onSelectBook, onShowReadBooks, onOpenResource, onNavigate }: Props) {
  const { width } = useWindowDimensions();
  const favoriteWidth = Math.floor((width - 36 - 20) / 3);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View pointerEvents="none" style={styles.decorationTop} />
        <View pointerEvents="none" style={styles.decorationTopInner} />
        <View pointerEvents="none" style={styles.decorationBottom} />
        <View pointerEvents="none" style={styles.decorationBottomInner} />
        <MaterialIcons pointerEvents="none" name="auto-awesome" size={14} color="#C7A7EA" style={{ position: 'absolute', right: 76, top: 24 }} />
        <MaterialIcons pointerEvents="none" name="auto-awesome" size={13} color="#C7A7EA" style={{ position: 'absolute', left: 58, bottom: 31 }} />

        <View style={styles.header}>
          <Text style={styles.title}>Erica</Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{stats.booksRead}</Text>
            <Text style={styles.statLabel}>livros lidos</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{stats.consecutiveDays}</Text>
            <Text style={styles.statLabel}>dias seguidos</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{stats.pagesRead.toLocaleString('pt-BR')}</Text>
            <Text style={styles.statLabel}>páginas</Text>
          </View>
        </View>

        <InsigniaCollection items={insignias} />

        <Text style={styles.favoritesHeading}>Top 3 favoritos</Text>
        <View style={styles.favoriteRow}>
          {favoriteBooks.slice(0, 3).map((book, index) => (
            <FavoriteBookCard key={book.id} book={book} rank={index + 1} width={favoriteWidth} onPress={onSelectBook} />
          ))}
        </View>

        <ProfileAction icon="library-books" label="Ver todos os livros lidos" onPress={onShowReadBooks} />
        <ProfileAction icon="image" label="Papéis de parede" onPress={() => onOpenResource?.('wallpapers')} />
        <ProfileAction icon="music-note" label="Músicas" onPress={() => onOpenResource?.('music')} />
      </ScrollView>
      <BottomNavigation activeTab="profile" onNavigate={onNavigate} />
    </View>
  );
}

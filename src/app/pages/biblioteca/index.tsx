import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { BookGridItem } from '../../../components/books/BookGridItem';
import { BottomNavigation, type AppTab } from '../../../components/navigation/BottomNavigation';
import type { Book } from '../../../data/books';
import { styles } from './styles';

export type LibraryFilter = 'all' | 'reading' | 'read' | 'want-to-read';

const filters: { id: LibraryFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'reading', label: 'Lendo' },
  { id: 'read', label: 'Lidos' },
  { id: 'want-to-read', label: 'Quero ler' },
];

type Props = {
  books: Book[];
  filter: LibraryFilter;
  onFilterChange: (filter: LibraryFilter) => void;
  onSelectBook: (book: Book) => void;
  onNavigate?: (tab: AppTab) => void;
};

export default function Biblioteca({ books, filter, onFilterChange, onSelectBook, onNavigate }: Props) {
  const { width } = useWindowDimensions();
  const coverWidth = Math.floor((width - 44 - 22) / 3);
  const visibleBooks = filter === 'all' ? books : books.filter((book) => book.shelfStatus === filter);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Minha biblioteca</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {filters.map((item) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === item.id }}
              onPress={() => onFilterChange(item.id)}
              style={[styles.filter, filter === item.id && styles.activeFilter]}
            >
              <Text style={[styles.filterLabel, filter === item.id && styles.activeFilterLabel]}>{item.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
        {visibleBooks.length > 0 ? (
          <View style={styles.grid}>
            {visibleBooks.map((book) => (
              <BookGridItem key={book.id} book={book} coverWidth={coverWidth} onPress={onSelectBook} />
            ))}
          </View>
        ) : (
          <Text style={styles.empty}>Ainda não há livros nesta lista.</Text>
        )}
      </ScrollView>
      <BottomNavigation activeTab="library" onNavigate={onNavigate} />
    </View>
  );
}

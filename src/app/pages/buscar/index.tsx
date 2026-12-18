import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { BookListItem } from '../../../components/books/BookListItem';
import { BottomNavigation, type AppTab } from '../../../components/navigation/BottomNavigation';
import { colors } from '../../../global';
import type { Book } from '../../../data/books';
import type { BookCatalog, BookGenre } from '../../../data/catalog/types';
import { styles } from './styles';
import { googleBooks } from '../../../services/googleBooks';

const genres: { id: BookGenre; label: string; icon: keyof typeof MaterialIcons.glyphMap }[] = [
  { id: 'classicos', label: 'Clássicos', icon: 'library-books' },
  { id: 'romance', label: 'Romance', icon: 'favorite-border' },
  { id: 'aventura', label: 'Aventura', icon: 'local-fire-department' },
  { id: 'fantasia', label: 'Fantasia', icon: 'star-border' },
];

type Props = {
  catalog: BookCatalog;
  onSelectBook?: (book: Book) => void;
  onNavigate?: (tab: AppTab) => void;
};

/** Tela pronta para receber um catálogo remoto que implemente BookCatalog. */
export default function Buscar({ catalog, onSelectBook, onNavigate }: Props) {
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<BookGenre | undefined>();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const hasFilters = Boolean(query.trim() || selectedGenre);

  useEffect(() => {
    let isCurrentRequest = true;
    const timeout = setTimeout(async () => {
      setLoading(true);
      setHasError(false);
      try {
        // A busca digitada começa logo, sem esperar as várias chamadas da lista curada.
        const nextBooks = hasFilters
          ? await googleBooks.searchBooks(query.trim(), selectedGenre)
          : await googleBooks.getTopBooks();
        if (isCurrentRequest) setBooks(nextBooks);
      } catch {
        if (isCurrentRequest) setHasError(true);
      } finally {
        if (isCurrentRequest) setLoading(false);
      }
    }, hasFilters ? 300 : 0);

    return () => {
      isCurrentRequest = false;
      clearTimeout(timeout);
    };
  }, [hasFilters, query, selectedGenre]);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Buscar</Text>

        <View style={styles.searchField}>
          <MaterialIcons name="search" size={23} color={colors.textoSuave} />
          <TextInput
            accessibilityLabel="Buscar no catálogo"
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar no catálogo"
            placeholderTextColor={colors.textoSuave}
            returnKeyType="search"
            autoCorrect={false}
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <Pressable accessibilityRole="button" accessibilityLabel="Limpar busca" onPress={() => setQuery('')}>
              <MaterialIcons name="close" size={20} color={colors.textoSuave} />
            </Pressable>
          )}
        </View>

        <View style={styles.booksHeader}>
          <Text style={styles.sectionTitle}>{hasFilters ? 'Resultados' : 'Top livros'}</Text>
          {loading && <ActivityIndicator size="small" color={colors.primaria} />}
        </View>

        {hasError ? (
          <Pressable accessibilityRole="button" onPress={() => { setHasError(false); setQuery((value) => `${value} `); }}>
            <Text style={styles.feedback}>Não foi possível carregar os livros. Toque para tentar novamente.</Text>
          </Pressable>
        ) : !loading && books.length === 0 ? (
          <Text style={styles.feedback}>Nenhum livro encontrado. Tente outro título ou gênero.</Text>
        ) : (
          <View style={styles.bookList}>
            {books.map((book, index) => (
              <BookListItem key={book.id} book={book} rank={!hasFilters ? index + 1 : undefined} onPress={onSelectBook} />
            ))}
          </View>
        )}

        <Text style={[styles.sectionTitle, styles.genreHeading]}>Explore por gênero</Text>
        <View style={styles.genreGrid}>
          {genres.map((genre) => {
            const selected = selectedGenre === genre.id;
            return (
              <Pressable
                key={genre.id}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setSelectedGenre(selected ? undefined : genre.id)}
                style={[styles.genreChip, selected && styles.genreChipSelected]}
              >
                <MaterialIcons name={genre.icon} size={19} color={colors.textoNoBotao} />
                <Text style={styles.genreLabel}>{genre.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <BottomNavigation activeTab="search" onNavigate={onNavigate} />
    </View>
  );
}

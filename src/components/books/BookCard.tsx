import { Pressable, Text, View } from 'react-native';
import type { Book } from '../../data/books';
import { styles } from './styles';
import { BookCover } from './BookCover';

type Props = { book: Book; variant?: 'cover' | 'progress'; onPress?: (book: Book) => void };

/** Capa reutilizável, pronta para receber dados de um catálogo externo. */
export function BookCard({ book, variant = 'cover', onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Abrir ${book.title}`} onPress={() => onPress?.(book)} style={styles.container}>
      <BookCover book={book} width={140} height={200} borderRadius={12}>
        <View style={styles.coverContent}>
          {!book.coverUrl && <View style={styles.accent} />}
          <View style={styles.metadata}>
            <Text numberOfLines={2} style={styles.title}>{book.title}</Text>
            <Text numberOfLines={1} style={styles.author}>{book.author}</Text>
          </View>
        </View>
      </BookCover>
      {variant === 'progress' && (
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round((book.progress ?? 0) * 100)}%` }]} />
        </View>
      )}
    </Pressable>
  );
}

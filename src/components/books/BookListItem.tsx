import { Pressable, Text, View } from 'react-native';
import type { Book } from '../../data/books';
import { BookCover } from './BookCover';
import { styles } from './listStyles';

type Props = { book: Book; rank?: number; onPress?: (book: Book) => void };

/** Linha compacta de catálogo, pronta para capas por URL fornecidas pela API. */
export function BookListItem({ book, rank, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir ${book.title}, de ${book.author}`}
      onPress={() => onPress?.(book)}
      style={styles.row}
    >
      <BookCover book={book} width={58} height={84} borderRadius={9}>
        {!book.coverUrl && <View style={styles.coverAccent} />}
      </BookCover>
      {rank !== undefined && <Text style={styles.rank}>{rank}</Text>}
      <View style={styles.details}>
        <Text numberOfLines={1} style={styles.title}>{book.title}</Text>
        <Text numberOfLines={1} style={styles.author}>{book.author}</Text>
      </View>
    </Pressable>
  );
}

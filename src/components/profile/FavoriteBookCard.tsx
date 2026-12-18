import { Pressable, Text, View } from 'react-native';
import type { Book } from '../../data/books';
import { BookCover } from '../books/BookCover';
import { styles } from './favoriteBookStyles';

type Props = { book: Book; rank: number; width: number; onPress?: (book: Book) => void };

export function FavoriteBookCard({ book, rank, width, onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Abrir ${book.title}, favorito número ${rank}`} onPress={() => onPress?.(book)}>
      <BookCover book={book} width={width} height={88} borderRadius={9}>
        <View style={styles.caption}>
          <Text numberOfLines={1} style={styles.title}>{rank}. {book.title}</Text>
        </View>
      </BookCover>
    </Pressable>
  );
}

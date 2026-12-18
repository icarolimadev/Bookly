import { Pressable, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { Book } from '../../data/books';
import { BookCover } from './BookCover';
import { styles } from './gridStyles';

type Props = { book: Book; coverWidth?: number; onPress?: (book: Book) => void };

export function BookGridItem({ book, coverWidth = 100, onPress }: Props) {
  const coverHeight = Math.round(coverWidth * 1.4);

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Ver detalhes de ${book.title}`} onPress={() => onPress?.(book)} style={styles.item}>
      <BookCover book={book} width={coverWidth} height={coverHeight} borderRadius={10}>
        <View style={styles.titleShade}>
          <Text numberOfLines={1} style={styles.coverTitle}>{book.title}</Text>
        </View>
      </BookCover>
      <View accessibilityLabel={`Nota: ${book.rating ?? 0} de 5`} style={styles.rating}>
        {Array.from({ length: 5 }, (_, index) => (
          <MaterialIcons key={index} name={index < (book.rating ?? 0) ? 'star' : 'star-outline'} size={15} color={index < (book.rating ?? 0) ? '#087858' : '#98A89F'} />
        ))}
      </View>
    </Pressable>
  );
}

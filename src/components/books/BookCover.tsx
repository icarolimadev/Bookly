import type { ReactNode } from 'react';
import { Image, Text, View } from 'react-native';
import type { Book } from '../../data/books';
import { styles } from './coverStyles';

type Props = {
  book: Book;
  width: number;
  height: number;
  borderRadius?: number;
  children?: ReactNode;
};

/** Base de capa compartilhada entre cards, listas e detalhes do livro. */
export function BookCover({ book, width, height, borderRadius = 0, children }: Props) {
  return (
    <View style={[styles.cover, { width, height, borderRadius, backgroundColor: book.coverColor }]}>
      {book.coverUrl ? <Image source={{ uri: book.coverUrl }} resizeMode="cover" style={styles.image} /> : <View style={{ position: 'absolute', top: 8, left: 8, right: 8 }}><Text numberOfLines={3} style={{ color: 'white', fontSize: 12, fontWeight: '700' }}>{book.title}</Text><Text numberOfLines={2} style={{ color: 'white', fontSize: 9, marginTop: 5 }}>{book.author}</Text></View>}
      {children}
    </View>
  );
}

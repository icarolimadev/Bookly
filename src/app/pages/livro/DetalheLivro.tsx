import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BookCover } from '../../../components/books/BookCover';
import type { Book } from '../../../data/books';
import { colors } from '../../../global';
import { styles } from './styles';

type Props = {
  book: Book;
  onBack: () => void;
  onRegisterReading: (book: Book) => void;
  onMarkAsRead: (book: Book) => void;
};

/** Detalhe reutilizável para livros da busca, biblioteca ou recomendações. */
export function DetalheLivro({ book, onBack, onRegisterReading, onMarkAsRead }: Props) {
  const [rating, setRating] = useState(book.rating ?? 0);
  const [description, setDescription] = useState(book.description ?? '');
  const [comment, setComment] = useState(book.reviewComment ?? '');
  const progressPercent = Math.round((book.progress ?? 0) * 100);

  const markAsRead = () => onMarkAsRead({
    ...book,
    rating,
    description,
    reviewComment: comment,
    shelfStatus: 'read',
  });

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Pressable accessibilityRole="button" accessibilityLabel="Voltar" onPress={onBack} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios-new" size={20} color={colors.texto} />
          <Text style={styles.headerTitle}>Detalhes</Text>
        </Pressable>

        <View style={styles.bookSummary}>
          <BookCover book={book} width={94} height={141} borderRadius={9}>
            <View style={styles.coverTitleShade}>
              <Text numberOfLines={1} style={styles.coverTitle}>{book.title}</Text>
            </View>
          </BookCover>
          <View style={styles.bookInfo}>
            <Text numberOfLines={2} style={styles.bookTitle}>{book.title}</Text>
            <Text numberOfLines={1} style={styles.author}>{book.author}</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressValue, { width: `${progressPercent}%` }]} />
            </View>
            <Text style={styles.progressLabel}>{progressPercent}% lido · página {book.currentPage ?? 0}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Tua nota</Text>
        <View style={styles.ratingRow}>
          {Array.from({ length: 5 }, (_, index) => {
            const value = index + 1;
            return (
              <Pressable key={value} accessibilityRole="button" accessibilityLabel={`Dar ${value} estrelas`} accessibilityState={{ selected: rating === value }} onPress={() => setRating(value)}>
                <MaterialIcons name={value <= rating ? 'star' : 'star-outline'} size={32} color={value <= rating ? colors.primaria : '#87988F'} />
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.fieldLabel}>DESCRIÇÃO</Text>
        <TextInput
          accessibilityLabel="Descrição do livro"
          value={description}
          onChangeText={setDescription}
          placeholder="Do que se trata o livro..."
          placeholderTextColor="#7C8F85"
          multiline
          textAlignVertical="top"
          style={styles.descriptionInput}
        />

        <Text style={styles.fieldLabel}>TEU COMENTÁRIO</Text>
        <TextInput
          accessibilityLabel="Comentário sobre o livro"
          value={comment}
          onChangeText={setComment}
          placeholder="O que tu achou? Capitu traiu?"
          placeholderTextColor="#7C8F85"
          multiline
          textAlignVertical="top"
          style={styles.commentInput}
        />

        <Pressable accessibilityRole="button" onPress={() => onRegisterReading({ ...book, rating, description, reviewComment: comment })} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Registrar leitura</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={markAsRead} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Marcar como lido</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

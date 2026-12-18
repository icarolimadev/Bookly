import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { Book } from '../../../data/books';
import { colors } from '../../../global';
import { styles } from './styles';

type Props = {
  book: Book;
  previousPage?: number;
  initialPage?: number;
  onBack: () => void;
  onSave: (pagesRead: number, currentPage: number) => void;
};

/** Formulário visual e reutilizável para registrar a leitura de qualquer livro. */
export function RegistrarLeitura({ book, previousPage = 0, initialPage, onBack, onSave }: Props) {
  const [page, setPage] = useState(String(initialPage ?? previousPage));
  const currentPage = Number.parseInt(page, 10) || 0;
  const pagesRead = Math.max(0, currentPage - previousPage);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.formContent} keyboardShouldPersistTaps="handled">
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Voltar" style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios-new" size={22} color={colors.texto} />
          <Text style={styles.headerTitle}>Registrar leitura</Text>
        </Pressable>

        <View style={styles.bookSummary}>
          <View style={[styles.bookCover, { backgroundColor: book.coverColor }]}>
            <Text numberOfLines={2} style={styles.coverTitle}>{book.title}</Text>
          </View>
          <View style={styles.bookDetails}>
            <Text numberOfLines={2} style={styles.bookTitle}>{book.title}</Text>
            <Text style={styles.previousPage}>Parou na página {previousPage}</Text>
          </View>
        </View>

        <Text style={styles.fieldLabel}>PÁGINA ONDE PAROU HOJE</Text>
        <TextInput
          accessibilityLabel="Página atual"
          keyboardType="number-pad"
          value={page}
          onChangeText={setPage}
          style={styles.pageInput}
        />

        <View style={styles.readingSummary}>
          <Text style={styles.pagesRead}>+{pagesRead} páginas</Text>
          <Text style={styles.summaryText}>{pagesRead >= 10 ? 'Meta diária concluída.' : `Leia mais ${10 - pagesRead} páginas para completar a meta diária.`}</Text>
        </View>

        <Pressable accessibilityRole="button" onPress={() => onSave(pagesRead, currentPage)} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Salvar leitura</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

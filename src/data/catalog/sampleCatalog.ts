import { bookCollections, topBooks, type Book } from '../books';
import type { BookCatalog, BookGenre } from './types';

const sampleBooks = [...topBooks, ...bookCollections.continueReading, ...bookCollections.classics]
  .filter((book, index, books) => books.findIndex((candidate) => candidate.id === book.id) === index);

/** Fonte local temporária. Uma implementação de API futura pode seguir o mesmo contrato. */
export const sampleCatalog: BookCatalog = {
  async getTopBooks() {
    return topBooks;
  },
  async searchBooks(query: string, genre?: BookGenre): Promise<Book[]> {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR');
    return sampleBooks.filter((book) => {
      const matchesQuery = !normalizedQuery
        || book.title.toLocaleLowerCase('pt-BR').includes(normalizedQuery)
        || book.author.toLocaleLowerCase('pt-BR').includes(normalizedQuery);
      const matchesGenre = !genre || book.genres?.includes(genre);
      return matchesQuery && matchesGenre;
    });
  },
};

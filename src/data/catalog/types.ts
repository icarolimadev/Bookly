import type { Book } from '../books';

export type BookGenre = 'classicos' | 'romance' | 'aventura' | 'fantasia';

/** Contrato normalizado entre a interface e a futura integração com o catálogo externo. */
export interface BookCatalog {
  getTopBooks(): Promise<Book[]>;
  searchBooks(query: string, genre?: BookGenre): Promise<Book[]>;
  getClassics?(): Promise<Book[]>;
}

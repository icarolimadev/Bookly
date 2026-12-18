/** Modelo dos livros fornecidos pela API. */
export type Book = {
  id: string;
  title: string;
  author: string;
  coverColor: string;
  coverUrl?: string;
  progress?: number;
  genres?: string[];
  shelfStatus?: 'reading' | 'read' | 'want-to-read';
  rating?: number;
  currentPage?: number;
  description?: string;
  reviewComment?: string;
  pageCount?: number;
  publishedYear?: string;
  language?: string;
};

export const bookCollections: {
  continueReading: Book[];
  classics: Book[];
} = {
  continueReading: [],
  classics: [],
};

export const topBooks: Book[] = [];

export const libraryBooks: Book[] = [];

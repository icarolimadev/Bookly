import type { Book } from '../data/books';
import type { BookCatalog } from '../data/catalog/types';
import { classicTitles, genreSubjects, topTitles } from '../data/catalog/curatedBooks';

const BASE = 'https://www.googleapis.com/books/v1';
const detailsCache = new Map<string, Book>();
const curatedCache = new Map<string, Book[]>();
type Volume = { id?: string; volumeInfo?: { title?: string; authors?: string[]; description?: string; pageCount?: number; categories?: string[]; publishedDate?: string; language?: string; imageLinks?: { thumbnail?: string; smallThumbnail?: string } } };

// Converte a resposta externa para o formato que as telas já usam.
export function normalizeBook(item: Volume): Book | null {
  const info = item.volumeInfo ?? {};
  if (!item.id || !info.title?.trim()) return null;
  const rawCover = info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail;
  const coverUrl = rawCover?.replace(/^http:/, 'https:').replace('&edge=curl', '').replace(/zoom=\d+/, 'zoom=2');
  return { id: item.id, title: info.title.trim(), author: info.authors?.join(', ') || 'Autor desconhecido', coverColor: '#70432F', coverUrl, description: info.description?.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(), genres: info.categories, pageCount: info.pageCount, publishedYear: info.publishedDate?.slice(0,4), language: info.language } as Book;
}

async function request(path: string, params: Record<string,string>, signal?: AbortSignal) {
  const url = new URL(`${BASE}${path}`);
  Object.entries(params).forEach(([key,value]) => url.searchParams.set(key,value));
  // A chave no APK é extraível: restrinja-a no Google Cloud à Books API.
  const key = process.env.EXPO_PUBLIC_GOOGLE_BOOKS_KEY;
  if (key) url.searchParams.set('key', key);
  try {
    const response = await fetch(url.toString(), { signal });
    if (!response.ok) { const error = new Error(response.status === 404 ? 'Livro não encontrado.' : response.status === 429 ? 'Muitas buscas agora. Tente novamente em instantes.' : 'Não foi possível carregar os livros.'); (error as Error & {status?:number}).status=response.status; throw error; }
    return await response.json();
  } catch (error) { if (error instanceof TypeError) throw new Error('Sem conexão com a internet. Verifique sua rede.'); throw error; }
}

export async function searchBooks(query: string, options: {startIndex?:number; maxResults?:number; signal?:AbortSignal} = {}) {
  const data = await request('/volumes', { q: query, printType:'books', maxResults:String(Math.min(options.maxResults ?? 20,40)), startIndex:String(options.startIndex ?? 0), langRestrict:'pt', fields:'totalItems,items(id,volumeInfo(title,authors,description,pageCount,categories,publishedDate,language,imageLinks,averageRating,ratingsCount))' }, options.signal);
  return (data.items ?? []).map(normalizeBook).filter((book: Book | null): book is Book => Boolean(book)).filter((book: Book, index: number, all: Book[]) => all.findIndex((other) => other.id === book.id) === index);
}
export async function getBookById(id:string, options:{signal?:AbortSignal}={}) {
  if (detailsCache.has(id)) return detailsCache.get(id)!;
  const item = await request(`/volumes/${encodeURIComponent(id)}`, {}, options.signal);
  const book=normalizeBook(item); if (!book) throw new Error('Livro não encontrado.'); detailsCache.set(id,book); return book;
}
export async function getBooksBySubject(subject:string, options:{startIndex?:number;maxResults?:number}={}) { return searchBooks(`subject:${subject}`,options); }
export async function getCuratedBooks(titles: string[][], cacheName:string) {
  if (curatedCache.has(cacheName)) return curatedCache.get(cacheName)!;
  const books = await Promise.all(titles.map(async ([title, author]) => (await searchBooks(`intitle:${title} inauthor:${author}`,{maxResults:5}))[0]).filter(Boolean));
  curatedCache.set(cacheName,books); return books;
}
export const googleBooks: BookCatalog & {getBooksBySubject:typeof getBooksBySubject;getTopBooks:()=>Promise<Book[]>;getClassics:()=>Promise<Book[]>} = {
  async getTopBooks(){return getCuratedBooks(topTitles,'top');},
  async getClassics(){return getCuratedBooks(classicTitles,'classics');},
  async searchBooks(query,genre){return genre ? getBooksBySubject(genreSubjects[genre]) : searchBooks(query);},
  getBooksBySubject,
};

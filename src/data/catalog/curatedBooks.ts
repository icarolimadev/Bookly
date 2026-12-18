import type { BookGenre } from './types';

// Estas listas são fáceis de editar; o serviço resolve cada título na API.
export const topTitles = [
  ['Dom Casmurro', 'Machado de Assis'], ['Capitães da Areia', 'Jorge Amado'], ['Frankenstein', 'Mary Shelley'],
  ['O Pequeno Príncipe', 'Antoine de Saint-Exupéry'], ['1984', 'George Orwell'], ['O Hobbit', 'J. R. R. Tolkien'],
  ['Grande Sertão: Veredas', 'João Guimarães Rosa'], ['Memórias Póstumas de Brás Cubas', 'Machado de Assis'],
  ['A Hora da Estrela', 'Clarice Lispector'], ['Orgulho e Preconceito', 'Jane Austen'],
];
export const classicTitles = [['Iracema','José de Alencar'], ['O Cortiço','Aluísio Azevedo'], ['Frankenstein','Mary Shelley'], ['Senhora','José de Alencar'], ['O Alienista','Machado de Assis']];
export const genreSubjects: Record<BookGenre, string> = { classicos: 'classical literature', romance: 'romance fiction', aventura: 'adventure stories', fantasia: 'fantasy fiction' };

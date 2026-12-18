export type ProfileStats = {
  booksRead: number;
  consecutiveDays: number;
  pagesRead: number;
};

/** Resumo temporário; depois pode ser fornecido pelo serviço de perfil. */
export const sampleProfileProgress = {
  consecutiveDays: 10,
  pagesRead: 3480,
};

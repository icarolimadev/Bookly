import AsyncStorage from '@react-native-async-storage/async-storage';
const KEY = 'lume:reading-progress';
type Progress = { days: Record<string, number>; streak: number };
const today = () => new Date().toLocaleDateString('en-CA');
export async function getReadingProgress(): Promise<Progress> {
  try { return JSON.parse(await AsyncStorage.getItem(KEY) ?? '{"days":{},"streak":0}'); }
  catch { return { days: {}, streak: 0 }; }
}
export async function recordPagesRead(pages: number): Promise<Progress> {
  const current = await getReadingProgress(); const date = today();
  const days = { ...current.days, [date]: (current.days[date] ?? 0) + Math.max(0, pages) };
  let streak = current.streak;
  if (days[date] >= 10 && current.days[date] === undefined) {
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    const key = yesterday.toLocaleDateString('en-CA');
    streak = days[key] >= 10 ? streak + 1 : 1;
  }
  const next = { days, streak }; await AsyncStorage.setItem(KEY, JSON.stringify(next)); return next;
}

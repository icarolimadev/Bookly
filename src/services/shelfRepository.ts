import AsyncStorage from '@react-native-async-storage/async-storage';
const KEY='lume:shelf';
export type ShelfStatus='quero_ler'|'lendo'|'lido';
export type ShelfEntry={bookId:string;status:ShelfStatus;rating:number;description:string;comment:string;currentPage:number;addedAt:string;finishedAt:string|null;snapshot:{title:string;author:string;coverUrl?:string;pageCount?:number}};
async function all():Promise<ShelfEntry[]>{return JSON.parse(await AsyncStorage.getItem(KEY)??'[]');}
async function save(items:ShelfEntry[]){await AsyncStorage.setItem(KEY,JSON.stringify(items));}
export async function getShelf(status?:ShelfStatus){const items=await all();return status?items.filter(x=>x.status===status):items;}
export async function getShelfItem(bookId:string){return (await all()).find(x=>x.bookId===bookId)??null;}
export async function addToShelf(entry:ShelfEntry){const items=await all();await save([entry,...items.filter(x=>x.bookId!==entry.bookId)]);}
export async function updateShelfItem(bookId:string,patch:Partial<ShelfEntry>){await save((await all()).map(x=>x.bookId===bookId?{...x,...patch}:x));}
export async function removeFromShelf(bookId:string){await save((await all()).filter(x=>x.bookId!==bookId));}

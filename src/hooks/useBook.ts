import { useCallback, useEffect, useState } from 'react';
import type { Book } from '../data/books';
import { getBookById } from '../services/googleBooks';
export function useBook(id:string){const [book,setBook]=useState<Book|null>(null);const [loading,setLoading]=useState(true);const [error,setError]=useState<string|null>(null);const retry=useCallback(async()=>{setLoading(true);setError(null);try{setBook(await getBookById(id));}catch(e){setError(e instanceof Error?e.message:'Não foi possível carregar o livro.');}finally{setLoading(false);}},[id]);useEffect(()=>{const timer=setTimeout(()=>{void retry();},0);return()=>clearTimeout(timer);},[retry]);return{book,loading,error,retry};}

import { useCallback, useEffect, useState } from 'react';
import type { Book } from '../data/books';
import { searchBooks } from '../services/googleBooks';

export function useBookSearch(query: string) {
  const [books,setBooks]=useState<Book[]>([]); const [loading,setLoading]=useState(false); const [error,setError]=useState<string|null>(null); const [page,setPage]=useState(0);
  const load=useCallback(async (reset=true)=>{ if(!query.trim()){setBooks([]);setLoading(false);return;} setLoading(true);setError(null);try{const next: Book[]=await searchBooks(query,{startIndex:reset?0:(page+1)*20});setBooks((old)=>reset?next:[...old,...next.filter((book:Book)=>!old.some((existing:Book)=>existing.id===book.id))]);setPage(reset?0:page+1);}catch(e){setError(e instanceof Error?e.message:'Não foi possível carregar os livros.');}finally{setLoading(false);} },[query,page]);
  useEffect(()=>{const timer=setTimeout(()=>{if(query.trim()) void load(true); else {setBooks([]);setLoading(false);}},300);return()=>clearTimeout(timer);},[query,load]);
  return {books,loading,error,loadMore:()=>load(false),retry:()=>load(true)};
}

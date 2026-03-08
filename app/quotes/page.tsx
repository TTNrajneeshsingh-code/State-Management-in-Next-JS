// app/quotes/page.tsx
'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuotes } from '@/store/quotesSlice';
import type { RootState, AppDispatch } from '@/store/store';

export default function QuotesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { quotes, status, error } = useSelector((state: RootState) => state.quotes);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchQuotes());
    }
  }, [status, dispatch]);

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex justify-between items-baseline mb-10 border-b-4 border-black dark:border-[#33ff00] pb-6">
        <h1 className="text-5xl font-black uppercase tracking-tighter">QUOTES_DATABASE</h1>
      </div>

      {status === 'loading' && (
        <div className="w-full py-24 flex flex-col items-center justify-center border-4 border-black dark:border-[#33ff00] bg-white dark:bg-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00]">
          <p className="text-6xl mb-6 animate-pulse">⏳</p>
          <p className="text-3xl font-black uppercase tracking-widest animate-pulse">CONNECTING_TO_API...</p>
        </div>
      )}

      {status === 'failed' && (
        <div className="w-full py-24 text-center border-4 border-black dark:border-[#33ff00] shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00] bg-[#ff3333] text-white">
          <p className="text-4xl mb-6">❌</p>
          <p className="text-2xl font-bold uppercase mb-8">ERROR_FETCHING_DATA</p>
          <p className="font-mono">{error}</p>
        </div>
      )}

      {status === 'succeeded' && (
        <div className="space-y-8 mb-12">
          {quotes.slice(0, 15).map((quote) => (
            <div
              key={quote.id}
              className="flex flex-col gap-4 border-4 border-black dark:border-[#33ff00] bg-white dark:bg-black p-8 shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00]"
            >
              <p className="text-2xl font-bold italic">"{quote.quote}"</p>
              <p className="text-xl font-black text-right uppercase mt-4">
                - {quote.author}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

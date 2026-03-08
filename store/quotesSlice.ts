// store/quotesSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

interface QuotesState {
  quotes: Quote[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: QuotesState = {
  quotes: [],
  status: 'idle',
  error: null,
};

export const fetchQuotes = createAsyncThunk('quotes/fetchQuotes', async () => {
  const response = await fetch('https://dummyjson.com/quotes');
  if (!response.ok) {
    throw new Error('Failed to fetch quotes');
  }
  const data = await response.json();
  return data.quotes as Quote[];
});

const quotesSlice = createSlice({
  name: 'quotes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuotes.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchQuotes.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.quotes = action.payload;
      })
      .addCase(fetchQuotes.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch quotes';
      });
  },
});

export default quotesSlice.reducer;

// store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import quotesReducer from './quotesSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    quotes: quotesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
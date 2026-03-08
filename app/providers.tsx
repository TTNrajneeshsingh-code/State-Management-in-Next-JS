
"use client";

import { Provider } from "react-redux";
import { store } from "@/store/store";
import { ThemeProvider } from "@/context/ThemeContext";
import { LoaderProvider } from "@/context/LoaderContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <LoaderProvider>
          {children}
        </LoaderProvider>
      </ThemeProvider>
    </Provider>
  );
}


'use client';

import Link from 'next/link';
import { useSelector } from 'react-redux';
import { useTheme } from '@/context/ThemeContext';
import type { RootState } from '@/store/store';

export default function Header() {
  const cartCount = useSelector((state: RootState) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b-4 border-black dark:border-[#33ff00] bg-[#f4f0cb] dark:bg-black">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="text-3xl font-black tracking-tighter uppercase focus:outline-none">
          SHOPCART_
        </Link>

        <nav className="flex items-center gap-8 text-lg font-bold">
          <Link href="/" className="uppercase hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black px-2 py-1 transition-none focus:outline-none">SHOP</Link>
          <Link href="/quotes" className="uppercase hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black px-2 py-1 transition-none focus:outline-none">QUOTES</Link>
          <Link href="/cart" className="flex items-center gap-2 uppercase hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black px-2 py-1 transition-none focus:outline-none">
            CART
            {cartCount > 0 && (
              <span className="bg-black text-[#f4f0cb] dark:bg-[#33ff00] dark:text-black text-xs px-2 py-1">
                [{cartCount}]
              </span>
            )}
          </Link>

          <button
            onClick={toggleTheme}
            className="px-3 py-2 border-2 border-black dark:border-[#33ff00] hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black transition-none uppercase text-sm font-bold shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#33ff00] active:translate-y-1 active:translate-x-1 active:shadow-none focus:outline-none"
          >
            {theme === 'light' ? 'NIGHT_MODE' : 'DAY_MODE'}
          </button>
        </nav>
      </div>
    </header>
  );
}
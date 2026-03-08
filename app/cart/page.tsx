// app/cart/page.tsx
'use client';

import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '@/store/cartSlice';
import type { RootState } from '@/store/store';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex justify-between items-baseline mb-10 border-b-4 border-black dark:border-[#33ff00] pb-6">
        <h1 className="text-5xl font-black uppercase tracking-tighter">INVENTORY</h1>
        <Link href="/" className="hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black px-2 py-1 text-lg font-bold uppercase transition-none focus:outline-none">
          &lt; RETURN_TO_SHOP
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-24 border-4 border-black dark:border-[#33ff00] shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00] bg-white dark:bg-black">
          <p className="text-4xl mb-6">⚠️</p>
          <p className="text-2xl font-bold uppercase mb-8">INVENTORY_EMPTY</p>
          <Link
            href="/"
            className="inline-block border-2 border-black dark:border-[#33ff00] hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black px-10 py-4 uppercase font-bold text-lg shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#33ff00] active:translate-y-1 active:translate-x-1 active:shadow-none focus:outline-none"
          >
            BROWSE_CATALOG
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-8 mb-12">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-8 border-4 border-black dark:border-[#33ff00] bg-white dark:bg-black p-8 shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00]"
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-bold uppercase">{item.name}</h3>
                  <p className="text-3xl font-black mt-2">
                    ${item.price}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    className="w-12 h-12 flex items-center justify-center text-3xl font-bold border-2 border-black dark:border-[#33ff00] hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#33ff00] active:translate-y-1 active:translate-x-1 active:shadow-none focus:outline-none"
                  >
                    -
                  </button>
                  <span className="text-3xl font-black w-16 text-center bg-black text-[#f4f0cb] dark:bg-[#33ff00] dark:text-black py-2">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className="w-12 h-12 flex items-center justify-center text-3xl font-bold border-2 border-black dark:border-[#33ff00] hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#33ff00] active:translate-y-1 active:translate-x-1 active:shadow-none focus:outline-none"
                  >
                    +
                  </button>
                </div>

                <div className="text-right min-w-[140px]">
                  <p className="text-3xl font-black">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="px-4 py-2 text-xl font-bold border-2 border-black dark:border-[#33ff00] hover:bg-red-600 hover:text-white dark:hover:text-black dark:hover:bg-red-500 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#33ff00] active:translate-y-1 active:translate-x-1 active:shadow-none focus:outline-none"
                  title="Remove"
                >
                  X
                </button>
              </div>
            ))}
          </div>

          <div className="border-4 border-black dark:border-[#33ff00] bg-white dark:bg-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00] p-10 flex justify-between items-center">
            <div>
              <p className="text-xl font-bold uppercase mb-2">TOTAL_AMOUNT</p>
              <p className="text-5xl font-black">${total.toFixed(2)}</p>
            </div>
            <button className="border-2 border-black dark:border-[#33ff00] hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black text-xl font-bold px-12 py-6 uppercase shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#33ff00] active:translate-y-1 active:translate-x-1 active:shadow-none focus:outline-none">
              EXECUTE_CHECKOUT
            </button>
          </div>
        </>
      )}
    </main>
  );
}
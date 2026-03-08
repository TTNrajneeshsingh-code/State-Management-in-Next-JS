
'use client';

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/cartSlice';
import { useLoader } from '@/context/LoaderContext';

const mockProducts = [
  { id: 1, name: 'DISKETTE_DRIVE', price: 99.99, icon: '💾' },
  { id: 2, name: 'CRT_MONITOR', price: 249.99, icon: '📺' },
  { id: 3, name: 'MECH_KEYBOARD', price: 129.99, icon: '⌨️' },
  { id: 4, name: 'DIAL_UP_MODEM', price: 89.99, icon: '📞' },
  { id: 5, name: 'ZIP_CABLE', price: 49.99, icon: '🔌' },
  { id: 6, name: 'TRACKBALL_MOUSE', price: 149.99, icon: '🖱️' },
];

type Product = typeof mockProducts[0];

export default function Home() {
  const dispatch = useDispatch();
  const { isLoading, setIsLoading } = useLoader();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setProducts(mockProducts);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [setIsLoading]);

  const handleAdd = (product: Product) => {
    dispatch(addToCart(product));
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-16 border-4 border-black dark:border-[#33ff00] p-8 shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00] bg-white dark:bg-black">
        <h1 className="text-5xl font-black mb-4 uppercase tracking-tighter">Featured Hardware</h1>
        <p className="text-xl font-bold uppercase">
          Context-powered loader • Redux-powered cart
        </p>
      </div>

      {isLoading ? (
        <div className="w-full py-24 flex flex-col items-center justify-center border-4 border-black dark:border-[#33ff00] bg-white dark:bg-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00]">
          <p className="text-6xl mb-6 animate-pulse">⏳</p>
          <p className="text-3xl font-black uppercase tracking-widest animate-pulse">FETCHING_DATA...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="border-4 border-black dark:border-[#33ff00] bg-white dark:bg-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#33ff00] flex flex-col group"
            >
              <div className="h-64 border-b-4 border-black dark:border-[#33ff00] flex items-center justify-center text-8xl bg-[#f4f0cb] dark:bg-[#111] group-hover:bg-black group-hover:dark:bg-[#33ff00] transition-none group-hover:text-[#f4f0cb] group-hover:dark:text-black">
                {product.icon}
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2 uppercase">{product.name}</h3>
                  <p className="text-4xl font-black mb-8">
                    ${product.price}
                  </p>
                </div>

                <button
                  onClick={() => handleAdd(product)}
                  className="w-full border-2 border-black dark:border-[#33ff00] hover:bg-black hover:text-[#f4f0cb] dark:hover:bg-[#33ff00] dark:hover:text-black font-bold py-4 uppercase transition-none text-lg shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#33ff00] active:translate-y-1 active:translate-x-1 active:shadow-none focus:outline-none"
                >
                  ADD_TO_CART
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
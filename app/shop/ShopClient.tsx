'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ProductCard from '../../components/ProductCard';
import MountainRidgeDivider from '../../components/MountainRidgeDivider';
import ScrollReveal from '../../components/ScrollReveal';
import { PRODUCT_CATEGORIES } from '../../types/product';
import type { Product } from '../../types/product';

interface ShopClientProps {
  initialProducts: Product[];
  initialCategory: string;
}

export default function ShopClient({ initialProducts, initialCategory }: ShopClientProps) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const categories = ['All', ...PRODUCT_CATEGORIES];

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    const params = new URLSearchParams(window.location.search);
    if (category === 'All') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    const query = params.toString();
    router.replace(query ? `/shop?${query}` : '/shop', { scroll: false });
  };

  const filteredProducts = activeCategory === 'All'
    ? initialProducts
    : initialProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-storeWhite min-h-screen pb-24">
      <section className="bg-midnightNavy py-16 md:py-20 text-center px-4">
        <h1 className="font-display text-5xl md:text-8xl text-summitGold uppercase tracking-wide mb-4">The Collection</h1>
        <p className="text-storeWhite/60 text-sm font-medium tracking-widest uppercase max-w-2xl mx-auto">
          Curated premium streetwear collections.
        </p>
      </section>

      <MountainRidgeDivider />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 md:mt-12">
        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 md:mb-16 border-b border-borderGray pb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`text-xs font-bold tracking-widest uppercase transition-colors ${
                  activeCategory === category
                    ? 'text-summitGoldDark border-b-2 border-summitGold pb-1'
                    : 'text-midnightNavy/40 hover:text-midnightNavy'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 md:gap-y-12 min-h-[40vh]">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full flex items-center justify-center">
              <p className="text-midnightNavy/50 font-bold uppercase tracking-widest">No products found in this category yet.</p>
            </div>
          ) : (
            filteredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={(index % 4) * 80}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

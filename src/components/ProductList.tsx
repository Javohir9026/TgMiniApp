// =============================================
// ProductList sahifasi - asosiy sahifa
// Barcha mahsulotlar grid ko'rinishida ko'rsatiladi
// =============================================

import { useState, useMemo } from 'react';
import { Product } from '../types';
import { products, getCategories } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';

interface ProductListProps {
  onProductClick: (product: Product) => void; // Mahsulot tanlanganda chaqiriladi
}

export default function ProductList({ onProductClick }: ProductListProps) {
  // Tanlangan kategoriya holati
  const [selectedCategory, setSelectedCategory] = useState<string>('Barchasi');
  // Qidiruv matni holati
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Kategoriyalar ro'yxatini bir marta hisoblaymiz
  const categories = useMemo(() => getCategories(), []);

  // Filtrlangan mahsulotlar - kategoriya va qidiruvga qarab
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Kategoriya filtri
      const catMatch = selectedCategory === 'Barchasi' || p.category === selectedCategory;
      // Qidiruv filtri (nom bo'yicha, katta-kichik harfga sezgir emas)
      const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="max-w-2xl mx-auto px-4 pt-4 pb-8">

      {/* Qidiruv maydoni */}
      <div className="relative mb-4">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
        <input
          type="text"
          placeholder="Mahsulot qidirish..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="
            w-full pl-10 pr-4 py-2.5 rounded-2xl
            bg-white border border-gray-200
            text-sm text-gray-700 placeholder-gray-400
            focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100
            transition-all duration-200
          "
        />
      </div>

      {/* Kategoriya filtri */}
      <div className="mb-5">
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {/* Natijalar soni */}
      <p className="text-xs text-gray-400 mb-3 font-medium">
        {filteredProducts.length} ta mahsulot topildi
      </p>

      {/* Mahsulotlar gridi yoki bo'sh holat */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductClick}
            />
          ))}
        </div>
      ) : (
        // Bo'sh holat - hech narsa topilmasa
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="text-5xl mb-4">🔦</span>
          <h3 className="font-display font-bold text-gray-700 text-lg">Topilmadi</h3>
          <p className="text-gray-400 text-sm mt-1">
            Boshqa kalit so'z bilan qidirib ko'ring
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('Barchasi'); }}
            className="mt-4 px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-sm font-medium hover:bg-orange-100 transition-colors"
          >
            Filtrni tozalash
          </button>
        </div>
      )}
    </main>
  );
}

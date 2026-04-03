// =============================================
// ProductCard komponenti - mahsulot kartochkasi
// Har bir mahsulot uchun alohida karta ko'rsatiladi
// =============================================

import { Product } from '../types';

interface ProductCardProps {
  product: Product;                  // Mahsulot ma'lumotlari
  onClick: (product: Product) => void; // Bosishda chaqiriladigan funksiya
}

// Narxni chiroyli formatga o'tkazish (1000 ajratgich bilan)
const formatPrice = (price: number): string => {
  return price.toLocaleString('uz-UZ') + " so'm";
};

// Reyting yulduzchalarini ko'rsatish
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-xs ${star <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`}
        >
          ★
        </span>
      ))}
      <span className="text-xs text-gray-400 ml-1">{rating}</span>
    </div>
  );
};

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    // Kartochka - bosish va hover effektlari bilan
    <div
      onClick={() => onClick(product)}
      className="
        bg-white rounded-2xl shadow-card overflow-hidden
        cursor-pointer group
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        active:scale-95
      "
    >
      {/* Mahsulot rasmi */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Mavjud emas belgisi */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
              Tugagan
            </span>
          </div>
        )}

        {/* Kategoriya belgisi */}
        <div className="absolute top-2 left-2">
          <span className="bg-white/90 backdrop-blur-sm text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-full">
            {product.category}
          </span>
        </div>
      </div>

      {/* Mahsulot ma'lumotlari */}
      <div className="p-3">
        {/* Reyting */}
        <StarRating rating={product.rating} />

        {/* Mahsulot nomi */}
        <h3 className="font-display font-semibold text-gray-900 text-sm mt-1 leading-tight line-clamp-2">
          {product.name}
        </h3>

        {/* Narx */}
        <p className="mt-2 font-bold text-orange-500 text-sm">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
}

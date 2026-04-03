// =============================================
// ProductModal komponenti - mahsulot tafsilotlari modali
// Mahsulotni bosganда to'liq ma'lumot ko'rsatiladi
// =============================================

import { useEffect } from 'react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;      // Ko'rsatiladigan mahsulot (null bo'lsa modal yopiq)
  onClose: () => void;          // Modalni yopish funksiyasi
}

// Narxni formatlash
const formatPrice = (price: number): string =>
  price.toLocaleString('uz-UZ') + " so'm";

export default function ProductModal({ product, onClose }: ProductModalProps) {

  // Modal ochilganda body skrollini to'xtatish
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    // Komponent o'chirilganda tozalash
    return () => { document.body.style.overflow = ''; };
  }, [product]);

  // Klaviatura ESC tugmasi bilan modalni yopish
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Mahsulot yo'q bo'lsa hech narsa ko'rsatilmaydi
  if (!product) return null;

  return (
    // Qoraytirilgan fon - bosish bilan yopiladi
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      {/* Fon qoraytirish animatsiyasi */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in" />

      {/* Modal oynasi - ichini bosish fon eventini to'xtatadi */}
      <div
        className="
          relative w-full sm:max-w-md bg-white
          rounded-t-3xl sm:rounded-3xl shadow-modal
          overflow-hidden max-h-[92vh] flex flex-col
          animate-in slide-in-from-bottom-4 duration-300
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Yopish tugmasi */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/20 hover:bg-black/30 rounded-full flex items-center justify-center transition-colors"
          aria-label="Yopish"
        >
          <span className="text-white text-lg leading-none">×</span>
        </button>

        {/* Mahsulot rasmi */}
        <div className="relative bg-gray-100 aspect-video sm:aspect-square flex-shrink-0 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {/* Tugagan belgisi */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-gray-700 font-semibold px-4 py-1.5 rounded-full">
                Omborda mavjud emas
              </span>
            </div>
          )}
        </div>

        {/* Ma'lumotlar qismi - skroll bilan */}
        <div className="flex-1 overflow-y-auto p-5">

          {/* Kategoriya va reyting */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-orange-500 bg-orange-50 px-2.5 py-1 rounded-full">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-amber-400 text-sm">★</span>
              <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            </div>
          </div>

          {/* Mahsulot nomi */}
          <h2 className="font-display font-bold text-gray-900 text-xl leading-snug mt-1">
            {product.name}
          </h2>

          {/* Narx */}
          <p className="text-2xl font-bold text-orange-500 mt-3">
            {formatPrice(product.price)}
          </p>

          {/* Tavsif (o'zbekcha) */}
          <div className="mt-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Tavsif
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Mavjudlik holati */}
          <div className="flex items-center gap-2 mt-4 p-3 bg-gray-50 rounded-xl">
            <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-400'}`} />
            <span className="text-sm text-gray-600">
              {product.inStock ? 'Omborda mavjud' : 'Omborda yo\'q'}
            </span>
          </div>
        </div>

        {/* Harid tugmasi */}
        <div className="p-4 border-t border-gray-100 flex-shrink-0">
          <button
            disabled={!product.inStock}
            className={`
              w-full py-3.5 rounded-2xl font-display font-bold text-base
              transition-all duration-200
              ${product.inStock
                ? 'bg-orange-500 text-white hover:bg-orange-600 active:scale-95 shadow-lg shadow-orange-200'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {product.inStock ? '🛒 Savatga qo\'shish' : '😔 Mavjud emas'}
          </button>
        </div>
      </div>
    </div>
  );
}

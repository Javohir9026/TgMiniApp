// =============================================
// App komponenti - asosiy ilova komponenti
// Barcha sahifalar va modal shu yerda boshqariladi
// =============================================

import { useState } from 'react';
import { Product } from './types';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';
import { useTelegram } from './hooks/useTelegram';

function App() {
  // Tanlangan mahsulot holati (modal uchun)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Telegram ma'lumotlari
  const { isTelegram } = useTelegram();

  // Mahsulot bosilganda modalni ochish
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  // Modalni yopish
  const handleModalClose = () => {
    setSelectedProduct(null);
  };

  return (
    // Asosiy konteyner - Telegram Mini App uchun moslashtirilgan
    <div className="min-h-screen bg-gray-50 font-body">

      {/* Telegram bildirishnomasi (faqat oddiy brauzerda) */}
      {!isTelegram && (
        <div className="bg-blue-500 text-white text-xs text-center py-1.5 px-4">
          💬 Bu ilova Telegram Mini App sifatida ishlab chiqilgan
        </div>
      )}

      {/* Yuqori navigatsiya */}
      <Navbar cartCount={0} />

      {/* Asosiy kontent */}
      <ProductList onProductClick={handleProductClick} />

      {/* Mahsulot tafsilotlari modali */}
      <ProductModal
        product={selectedProduct}
        onClose={handleModalClose}
      />
    </div>
  );
}

export default App;

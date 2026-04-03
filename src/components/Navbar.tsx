// =============================================
// Navbar komponenti - yuqori navigatsiya paneli
// Foydalanuvchi nomi va do'kon nomi ko'rsatiladi
// =============================================

import { useTelegram } from '../hooks/useTelegram';

interface NavbarProps {
  cartCount: number; // Savatdagi mahsulotlar soni (kelajak uchun)
}

export default function Navbar({ cartCount }: NavbarProps) {
  const { user, isTelegram } = useTelegram();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-orange-100 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo va do'kon nomi */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🛍️</span>
          <div>
            <h1 className="font-display text-lg font-bold text-gray-900 leading-none">
              Mini Do'kon
            </h1>
            <p className="text-[10px] text-orange-500 font-medium tracking-wide uppercase">
              Telegram Shop
            </p>
          </div>
        </div>

        {/* O'ng tomon - foydalanuvchi va savat */}
        <div className="flex items-center gap-3">

          {/* Foydalanuvchi ismi (faqat Telegram ichida) */}
          {isTelegram && user && (
            <div className="text-right hidden sm:block">
              <p className="text-xs text-gray-500">Salom,</p>
              <p className="text-sm font-semibold text-gray-800">{user.first_name}</p>
            </div>
          )}

          {/* Savat tugmasi */}
          <button className="relative p-2 rounded-full bg-orange-50 hover:bg-orange-100 transition-colors">
            <span className="text-xl">🛒</span>
            {/* Savatdagi mahsulotlar soni */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

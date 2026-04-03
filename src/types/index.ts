// =============================================
// Mahsulot turi - har bir mahsulotning tuzilishi
// =============================================

export interface Product {
  id: number;
  name: string;         // Mahsulot nomi
  price: number;        // Narxi (so'm)
  image: string;        // Rasm URL manzili
  description: string;  // Tavsifi (o'zbekcha)
  category: string;     // Kategoriyasi
  rating: number;       // Reytingi (1-5)
  inStock: boolean;     // Mavjudligi
}

// Telegram WebApp turi - global window obyektiga qo'shiladi
export interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  close: () => void;
  initDataUnsafe: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
    };
  };
  colorScheme: 'light' | 'dark';
  MainButton: {
    text: string;
    show: () => void;
    hide: () => void;
    onClick: (fn: () => void) => void;
  };
}

// Window obyektiga Telegram qo'shish
declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

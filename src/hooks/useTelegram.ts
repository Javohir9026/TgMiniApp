// =============================================
// Telegram WebApp bilan ishlash uchun maxsus hook
// Bu hook Telegram'dan foydalanuvchi ma'lumotlarini
// va boshqa funksiyalarni oladi
// =============================================

import { useEffect, useState } from 'react';
import { TelegramWebApp } from '../types';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
}

interface UseTelegramReturn {
  tg: TelegramWebApp | null;   // Telegram WebApp obyekti
  user: TelegramUser | null;    // Joriy foydalanuvchi
  isTelegram: boolean;          // Telegram ichida ochilganmi?
}

export const useTelegram = (): UseTelegramReturn => {
  const [tg, setTg] = useState<TelegramWebApp | null>(null);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    // Telegram WebApp mavjudligini tekshirish
    const webApp = window.Telegram?.WebApp;

    if (webApp) {
      // Telegram ilovasini tayyor holatga o'tkazish
      webApp.ready();
      // Ilovani to'liq ekranga yoyish
      webApp.expand();

      setTg(webApp);

      // Foydalanuvchi ma'lumotlarini olish
      const tgUser = webApp.initDataUnsafe?.user;
      if (tgUser) {
        setUser(tgUser);
      }
    }
  }, []);

  return {
    tg,
    user,
    isTelegram: !!tg,
  };
};

# 🛍️ Mini Do'kon — Telegram Mini App

React + TypeScript + Tailwind CSS bilan qurilgan Telegram Mini App.

---

## 📦 O'rnatish va Ishga tushirish

```bash
# 1. Loyihani klonlash yoki papkaga kirish
cd mini-dokon

# 2. Kerakli paketlarni o'rnatish
npm install

# 3. Ishlab chiqish serverini ishga tushirish
npm run dev

# 4. Brauzerda ochish
# http://localhost:5173
```

### Production build

```bash
npm run build
npm run preview
```

---

## 📁 Loyiha Tuzilmasi

```
mini-dokon/
├── index.html                  # HTML kirish fayli
├── package.json
├── vite.config.ts              # Vite konfiguratsiyasi
├── tailwind.config.js          # Tailwind konfiguratsiyasi
├── tsconfig.json
├── tsconfig.node.json
└── src/
    ├── main.tsx                # React kirish nuqtasi
    ├── App.tsx                 # Asosiy ilova komponenti
    ├── index.css               # Global stillar
    ├── types/
    │   └── index.ts            # TypeScript turlari
    ├── data/
    │   └── products.ts         # Mock mahsulotlar ma'lumotlari
    ├── hooks/
    │   └── useTelegram.ts      # Telegram WebApp hook
    └── components/
        ├── Navbar.tsx          # Navigatsiya paneli
        ├── CategoryFilter.tsx  # Kategoriya filtri
        ├── ProductCard.tsx     # Mahsulot kartochkasi
        ├── ProductList.tsx     # Mahsulotlar ro'yxati sahifasi
        └── ProductModal.tsx    # Mahsulot tafsilotlari modali
```

---

## ✨ Xususiyatlar

- 📱 **Mobile-first** — Telegram Mini App uchun optimallashtirilgan
- 🔍 **Qidiruv** — Mahsulot nomi bo'yicha qidirish
- 🏷️ **Kategoriya filtri** — Kategoriya bo'yicha filtrlash
- 🪟 **Modal** — Mahsulot tafsilotlarini modal oynada ko'rish
- 💬 **Telegram integratsiyasi** — `window.Telegram.WebApp` orqali
- 🌐 **O'zbekcha** — Barcha kontent va izohlar o'zbekcha

---

## 🔧 Telegram Mini App sifatida ulash

1. `npm run build` buyrug'ini bajaring
2. `dist/` papkasini web serverga joylang (yoki GitHub Pages, Vercel, Netlify)
3. [@BotFather](https://t.me/BotFather) orqali bot yarating
4. `/newapp` buyrug'i bilan Mini App yarating
5. Web App URL sifatida o'z domeningizni kiriting

---

## 🛠️ Texnologiyalar

| Texnologiya | Versiya |
|-------------|---------|
| React       | 18.x    |
| TypeScript  | 5.x     |
| Tailwind CSS| 3.x     |
| Vite        | 5.x     |

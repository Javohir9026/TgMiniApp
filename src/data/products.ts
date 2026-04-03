// =============================================
// MOCK DATA - Barcha mahsulotlar ro'yxati
// Bu yerda haqiqiy ma'lumotlar o'rniga
// to'g'ridan-to'g'ri yozilgan ma'lumotlar ishlatiladi
// =============================================

import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro",
    price: 14_500_000,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400&q=80",
    description:
      "Apple kompaniyasining eng yangi flagman smartfoni. Titanium korpus, A17 Pro protsessori va professional kamera tizimi bilan jihozlangan. Fotosurat va video yozish uchun ideal tanlov.",
    category: "Smartfonlar",
    rating: 4.9,
    inStock: true,
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 11_200_000,
    image: "https://images.unsplash.com/photo-1706220987535-b09d5e39b9e7?w=400&q=80",
    description:
      "Samsung'ning eng zamonaviy Android smartfoni. Sunʼiy intellekt yordamida ishlatiladigan kamerasi va uzoq davom etadigan batareyasi bilan ajralib turadi.",
    category: "Smartfonlar",
    rating: 4.7,
    inStock: true,
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    price: 4_200_000,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80",
    description:
      "Dunyodagi eng yaxshi shovqinni bosuvchi quloqchinlardan biri. 30 soatlik batareya quvvati va kristall toza ovoz sifati bilan diqqatni jalb etadi.",
    category: "Audio",
    rating: 4.8,
    inStock: true,
  },
  {
    id: 4,
    name: "MacBook Air M3",
    price: 22_000_000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
    description:
      "Apple M3 chipi bilan ishlaydigan yengil va tez noutbuk. Grafik dizayn, dasturlash va kundalik ishlarga juda mos keladi. Batareya 18 soatgacha chidaydi.",
    category: "Noutbuklar",
    rating: 4.9,
    inStock: true,
  },
  {
    id: 5,
    name: "iPad Pro 12.9\"",
    price: 16_800_000,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80",
    description:
      "Kuchli M2 chipi va OLED ekrani bilan jihozlangan professional planshet. Rasm chizish, video tahrirlash va professional ishlar uchun mukammal qurilma.",
    category: "Planshetlar",
    rating: 4.8,
    inStock: false,
  },
  {
    id: 6,
    name: "Logitech MX Master 3",
    price: 1_350_000,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
    description:
      "Dasturchilar va dizaynerlar uchun eng qulay simsiz sichqoncha. Ergonomik dizayni va aniq harakati bilan uzoq ish saatlarida ham charchatmaydi.",
    category: "Aksessuarlar",
    rating: 4.7,
    inStock: true,
  },
  {
    id: 7,
    name: "Apple Watch Series 9",
    price: 6_500_000,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80",
    description:
      "Sog'liq monitoringi, GPS va to'lov imkoniyatlari bilan to'liq jihozlangan smart soat. Yurak urishi, qon kislorod darajasi va uyquingizni kuzatib boradi.",
    category: "Smart soatlar",
    rating: 4.6,
    inStock: true,
  },
  {
    id: 8,
    name: "DJI Mini 4 Pro",
    price: 9_800_000,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80",
    description:
      "Professional sifatli 4K video va rasmlar oladigan yengil drone. 34 daqiqalik uchish vaqti va kuchli shamolga chidamliligi bilan ajralib turadi.",
    category: "Dronlar",
    rating: 4.8,
    inStock: true,
  },
  {
    id: 9,
    name: "LG 27\" 4K Monitor",
    price: 5_600_000,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80",
    description:
      "IPS panel texnologiyasi va 4K UHD o'lchamida aniq va yorqin rang beruvchi monitor. Grafik dizayn va video tahrirlash uchun ideal tanlov.",
    category: "Monitorlar",
    rating: 4.5,
    inStock: true,
  },
  {
    id: 10,
    name: "Anker 65W GaN Charger",
    price: 380_000,
    image: "https://images.unsplash.com/photo-1609252926812-4a96d59f0f55?w=400&q=80",
    description:
      "GaN texnologiyasi asosida ishlaydigan kuchli va ixcham zaryadlovchi. Bir vaqtning o'zida uchta qurilmani tez zaryadlash imkonini beradi.",
    category: "Aksessuarlar",
    rating: 4.6,
    inStock: true,
  },
  {
    id: 11,
    name: "Keychron K2 Klaviatura",
    price: 1_800_000,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&q=80",
    description:
      "Mechanical tus beruvchi tugmachalar bilan jihozlangan simsiz klaviatura. Mac va Windows tizimlarida bir xil yaxshi ishlaydi, RGB yoritish mavjud.",
    category: "Aksessuarlar",
    rating: 4.7,
    inStock: true,
  },
  {
    id: 12,
    name: "JBL Charge 5",
    price: 1_150_000,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    description:
      "Suv o'tkazmaydigan korpusu va kuchli basi bilan mashhur portativ kolonka. 20 soatgacha musiqa tinglash va smartfonlarni zaryadlash imkoniyati mavjud.",
    category: "Audio",
    rating: 4.6,
    inStock: true,
  },
  {
    id: 13,
    name: "Nintendo Switch OLED",
    price: 5_200_000,
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&q=80",
    description:
      "Uyda va tashqarida o'ynash uchun universal o'yin konsoli. 7 dyuymlik OLED ekrani yorqin va aniq tasvirni ta'minlaydi. Yuzlab o'yinlar mavjud.",
    category: "O'yinlar",
    rating: 4.7,
    inStock: false,
  },
  {
    id: 14,
    name: "GoPro Hero 12",
    price: 4_800_000,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",
    description:
      "Har qanday sarguzasht uchun kichik va chidamli action kamera. 5.3K video yozish, 27 megapikselli foto va avtomatik stabilizatsiya xususiyatlari mavjud.",
    category: "Kameralar",
    rating: 4.7,
    inStock: true,
  },
  {
    id: 15,
    name: "Xiaomi Redmi Buds 5",
    price: 420_000,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
    description:
      "Arzon narxda yuqori sifatli TWS quloqchinlar. Aktiv shovqin bosish, 38 soatlik umumiy batareya va qulay fit bilan musiqa tajribasini yangi darajaga olib chiqadi.",
    category: "Audio",
    rating: 4.3,
    inStock: true,
  },
];

// =============================================
// Kategoriyalar ro'yxatini chiqarish funksiyasi
// =============================================
export const getCategories = (): string[] => {
  const cats = products.map((p) => p.category);
  return ['Barchasi', ...Array.from(new Set(cats))];
};

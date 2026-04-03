/** @type {import('tailwindcss').Config} */
// Tailwind CSS konfiguratsiyasi - qaysi fayllarni skanerlashni belgilaydi
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Maxsus ranglar va fontlar
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#fff7ed',
          100: '#ffedd5',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
      },
      boxShadow: {
        card: '0 2px 16px 0 rgba(0,0,0,0.08)',
        modal: '0 8px 48px 0 rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
}

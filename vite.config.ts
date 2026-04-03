import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite konfiguratsiyasi
export default defineConfig({
  plugins: [react()],
  base: './',
})

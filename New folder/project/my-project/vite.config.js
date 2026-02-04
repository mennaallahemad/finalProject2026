import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ده الإعداد اللي هيخلي الـ CSS يفهم الـ Classes بتاعة Tailwind v4
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
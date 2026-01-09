import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use repository name as base path for GitHub Pages
  // Change 'haram_clear' to your actual repository name if different
  base: process.env.NODE_ENV === 'production' ? '/haram_clear/' : '/',
})
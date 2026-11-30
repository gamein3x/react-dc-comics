import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serve il sito da /<nome-repo>/
  base: '/react-dc-comics/',
  plugins: [react()],
})

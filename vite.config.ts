import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://elicondigital.github.io/viotv-website/
export default defineConfig({
  plugins: [react()],
  base: '/viotv-website/',
})

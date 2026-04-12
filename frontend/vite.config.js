import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import spaFallback from './vite-plugin-spa.js'

export default defineConfig({
  plugins: [react(), spaFallback()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})

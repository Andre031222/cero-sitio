import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API = process.env.CERO_API ?? 'http://127.0.0.1:8181'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../backend/src/main/resources/front',
    emptyOutDir: true,
  },
  server: {
    port: 5180,
    strictPort: true,
    proxy: { '/api': API },
  },
})

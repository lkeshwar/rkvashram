import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ['feracious-lila-marshiest.ngrok-free.dev'],
    proxy: {
      '/static': 'http://localhost:8000',
      '/api': 'http://localhost:8000',
    }
  }
})
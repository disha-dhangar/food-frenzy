import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy /api calls to the Spring Boot backend so we don't get CORS errors
    // when we swap out mock data for real API calls later
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }
    }
  },
  build: {
    // Output the built files directly into Spring Boot's static resource folder
    // so App.java can serve the whole app at http://localhost:8080
    outDir: '../resources/static',
    emptyOutDir: true,
  }
})

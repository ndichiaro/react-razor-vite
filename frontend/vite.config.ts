import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../backend/ReactRazorTemplate/wwwroot',
    manifest: true,
    rollupOptions: {
      input: '/src/main.tsx'
    }
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'https://localhost:7057',
        changeOrigin: true,
        secure: false,
      },
      // Additional proxy rules can be added here as needed
    },
  },
})

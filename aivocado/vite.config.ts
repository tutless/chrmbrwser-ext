import { defineConfig } from 'vite'
import { resolve } from 'path'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        serviceWorker: resolve(__dirname, "src/service-worker.ts")
      },
      output: {
        entryFileNames: (chunk) => {
          if (chunk.name === 'serviceWorker') {
            return 'service-worker.js';
          }
          return 'assets/[name]-[hash].js';
        }
    }
  }
}
})

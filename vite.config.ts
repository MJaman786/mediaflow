import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react()
  ],
  resolve: {
    alias: {
      'media-core': fileURLToPath(new URL('./packages/media-core/src/index.ts', import.meta.url)),
      'media-react': fileURLToPath(new URL('./packages/media-react/src/index.tsx', import.meta.url)),
      'media-native': fileURLToPath(new URL('./packages/media-native/src/index.tsx', import.meta.url)),
      'media-ui-react': fileURLToPath(new URL('./packages/media-ui-react/src/index.tsx', import.meta.url)),
      'media-ui-native': fileURLToPath(new URL('./packages/media-ui-native/src/index.tsx', import.meta.url)),
    },
  },
})

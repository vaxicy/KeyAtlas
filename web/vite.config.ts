import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // Do not wipe dist on every build: it holds ~500 generated pages, and a
    // bulk delete trips the host's safe-delete confirmation prompt. Stale
    // hashed assets are harmless; prune manually when needed.
    emptyOutDir: false,
  },
})

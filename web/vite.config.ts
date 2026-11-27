import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// Local build date, injected into the bundle so the homepage "更新于" line
// always matches the deploy without anyone remembering to edit it.
const now = new Date();
const BUILD_DATE = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

export default defineConfig({
  plugins: [react()],
  define: {
    __DATA_UPDATED__: JSON.stringify(BUILD_DATE),
  },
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

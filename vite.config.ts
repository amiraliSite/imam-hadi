import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// خروجی build در پوشهٔ docs/ قرار می‌گیرد تا GitHub Pages از همان شاخهٔ main سرو کند
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
  },
})

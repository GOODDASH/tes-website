import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rolldownOptions: {
      input: ['index.html', 'collect/index.html', 'analysis/index.html', 'model/index.html']
        .map((page) => fileURLToPath(new URL(page, import.meta.url))),
    },
  },
})

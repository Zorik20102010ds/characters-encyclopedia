import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/characters-encyclopedia/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})

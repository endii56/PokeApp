import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:3001',
    },
  },
  test: {
    coverage: {
      exclude: ['server/index.js', 'src/main.jsx', 'src/pokemonTypes.js'],
      include: ['server/**/*.js', 'src/**/*.{js,jsx}'],
      provider: 'v8',
      reporter: ['text', 'html'],
      thresholds: {
        lines: 60,
        statements: 60,
      },
    },
  },
})

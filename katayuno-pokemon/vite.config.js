import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      exclude: ['src/main.jsx', 'src/pokemonTypes.js'],
      include: ['src/**/*.{js,jsx}'],
      provider: 'v8',
      reporter: ['text', 'html'],
      thresholds: {
        lines: 60,
        statements: 60,
      },
    },
  },
})

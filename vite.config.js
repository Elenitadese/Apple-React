import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  base: '/Apple-React/', // <-- Add this for GitHub Pages
  plugins: [react()],
})

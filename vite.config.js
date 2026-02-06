import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/hamlet-sim/', // Change this to match your GitHub repo name
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})

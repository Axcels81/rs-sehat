import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' supaya aset tetap ketemu di subpath GitHub Pages (/nama-repo/)
export default defineConfig({ plugins: [react()], base: './' })

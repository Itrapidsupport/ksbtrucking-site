import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // KSB_LAUNCH=1 -> production build for https://ksbtrucking.com/ (base '/'); default = preview
  base: process.env.KSB_LAUNCH === '1' ? '/' : '/ksb-trucking-preview/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsDir: 'a',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
        },
      },
    },
  },
})

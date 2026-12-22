import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from 'tailwindcss'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Pre-bundle libraries that only lazily loaded pages import. Without this,
  // Vite finds them the first time such a page opens, re-optimises its deps
  // mid-session and the open tab fails with "504 Outdated Optimize Dep" /
  // "Failed to fetch dynamically imported module".
  optimizeDeps: {
    include: [
      '@emailjs/browser',
      '@vis.gl/react-google-maps',
      'leaflet',
      'react-leaflet',
      'react-icons/fa',
      'react-icons/fa6',
      'react-icons/gi',
      'react-icons/lu',
      'react-icons/md',
    ],
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      output: {
        // Put large libraries in their own files. They change rarely, so
        // browsers keep them cached between deploys, and the map libraries
        // load only on the pages that use them.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'react-vendor'
          if (/[\\/](leaflet|react-leaflet|@react-leaflet)[\\/]/.test(id)) return 'leaflet'
          if (/[\\/](@vis\.gl|@googlemaps)[\\/]/.test(id)) return 'google-maps'
          return undefined
        },
      },
    },
  },
})

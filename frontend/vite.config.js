import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// Pratinjau tautan butuh alamat lengkap. Vercel mengisinya sendiri; di tempat lain isi SITE_URL.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = process.env.SITE_URL ?? (host ? `https://${host}` : '')

const siteUrlPlugin = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl.replace(/\/$/, ''))
}

// Alamat /api diteruskan ke Laravel (php artisan serve).
const proxy = { '^/api/': process.env.API_URL ?? 'http://127.0.0.1:8000' }

export default defineConfig({
  server: { proxy },
  preview: { proxy },
  plugins: [vue(), siteUrlPlugin],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.js']
  }
})

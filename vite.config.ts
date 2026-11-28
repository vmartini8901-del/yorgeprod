import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { PAGES_BASE_PATH, PAGES_URL } = loadEnv(mode, '.', 'PAGES_')
  const base = PAGES_BASE_PATH ? PAGES_BASE_PATH.replace(/\/?$/, '/') : '/'
  const site = PAGES_URL ? new URL(PAGES_URL.replace(/\/?$/, '/')) : undefined

  return {
    base,
    plugins: [
      react(),
      tailwind(),
      {
        name: 'portfolio-social-metadata',
        transformIndexHtml() {
          const image = site ? new URL('media/hero.webp', site).href : base + 'media/hero.webp'
          const tags = [{ tag: 'meta', attrs: { property: 'og:image', content: image } }]
          return site ? [
            ...tags,
            { tag: 'link', attrs: { rel: 'canonical', href: site.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: site.href } },
          ] : tags
        },
      },
    ],
  }
})

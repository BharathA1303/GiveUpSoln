import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { fileURLToPath } from 'node:url'

/** Dev only: serve every sub-page route (e.g. /services/web-app-development/) from sub.html. */
function subPages(): Plugin {
  return {
    name: 'giveup-sub-pages',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? ''
        if (/^\/(services|work|team|about|faq|privacy|lets-cook)(\/|$)/.test(url) && !/\.[a-z0-9]+(\?|$)/i.test(url)) req.url = '/sub.html'
        next()
      })
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), subPages()],
  ssr: { noExternal: true },
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          input: {
            main: fileURLToPath(new URL('./index.html', import.meta.url)),
            sub: fileURLToPath(new URL('./sub.html', import.meta.url)),
          },
        },
      },
}))

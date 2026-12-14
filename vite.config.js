import { cellarSheet } from './tools/plan.mjs'
import { routeSheet } from './tools/route.mjs'

const plans = { 'cellar.svg': cellarSheet, 'route.svg': routeSheet }
export default {
  base: './',
  build: { target: 'esnext', chunkSizeWarningLimit: 600 },
  server: { allowedHosts: ['.preview.chatgpt.site'] },
  plugins: [
    {
      name: 'walking-plans',
      configureServer(server) {
        for (const [name, draw] of Object.entries(plans))
          server.middlewares.use('/' + name, (_, res) => {
            res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
            res.end(draw())
          })
      },
      generateBundle() {
        for (const [fileName, draw] of Object.entries(plans))
          this.emitFile({ type: 'asset', fileName, source: draw() })
      },
    },
  ],
}

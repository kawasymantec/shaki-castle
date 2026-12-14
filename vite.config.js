import { cellarSheet } from './tools/plan.mjs'

export default {
  base: './',
  build: { target: 'esnext', chunkSizeWarningLimit: 600 },
  server: { allowedHosts: ['.preview.chatgpt.site'] },
  plugins: [
    {
      name: 'cellar-plan',
      configureServer(server) {
        server.middlewares.use('/cellar.svg', (_, res) => {
          res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
          res.end(cellarSheet())
        })
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'cellar.svg', source: cellarSheet() })
      },
    },
  ],
}

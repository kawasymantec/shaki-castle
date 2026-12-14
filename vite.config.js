import { cellarSheet } from './tools/plan.mjs'
import { routeSheet } from './tools/route.mjs'

const plans = { 'cellar.svg': cellarSheet, 'route.svg': routeSheet }
export default ({ mode }) => ({
  base: './',
  // Allow the large Three.js library to stay cached across room edits.
  // The standalone HTML packer needs a single JS entry with no imports.
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: mode === 'offline' ? 650 : 600,
    rollupOptions: {
      output:
        mode === 'offline'
          ? { inlineDynamicImports: true }
          : { manualChunks: (id) => (id.includes('/node_modules/three/') ? 'three' : undefined) },
    },
  },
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
})

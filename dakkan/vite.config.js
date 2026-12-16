export default {
  base: './',
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 900,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
}

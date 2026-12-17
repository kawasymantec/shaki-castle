import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
const uri = (path, type) => 'data:' + type + ';base64,' + readFileSync('dist/' + path).toString('base64')
const embedded = {}
for (const f of readdirSync('dist/art')) {
  const ext = f.split('.').pop()
  embedded[f] = uri('art/' + f, { webp: 'image/webp', jpg: 'image/jpeg', h: 'application/octet-stream' }[ext])
}
const html = readFileSync('dist/index.html', 'utf8')
  .replace(/<link rel="(?:manifest|apple-touch-icon)"[^>]*>/g, '')
  .replaceAll('./crest.svg', uri('crest.svg', 'image/svg+xml'))
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)".*?>/, (_, src) => {
    const css = readFileSync('dist/' + src, 'utf8').replace(
      /url\(["']?([^"')]+\.woff2)["']?\)/g,
      (_, font) => 'url(' + uri(join(dirname(src), font), 'font/woff2') + ')',
    )
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module"[^>]*src="([^"]+)".*?><\/script>/, (_, src) => {
    const code = readFileSync('dist/' + src, 'utf8').replaceAll('</script>', '<\\/script>')
    return (
      '<script type="text/plain" id="licenses">\n' +
      readFileSync('public/THREE-LICENSE.txt', 'utf8') +
      '\nFacial mesh topology adapted from Google MediaPipe canonical_face_model.obj. Coordinates and UVs replaced.\n' +
      readFileSync('public/MEDIAPIPE-LICENSE.txt', 'utf8') +
      '\n' +
      readFileSync('public/NotoSansJP-OFL.txt', 'utf8') +
      '\n' +
      readFileSync('public/Rajdhani-OFL.txt', 'utf8') +
      '</script>\n<script type="module">globalThis.shakiArt=' +
      JSON.stringify(embedded) +
      ';\n' +
      code +
      '</script>'
    )
  })
writeFileSync('Dakkan-Sakusen-3D.html', html)

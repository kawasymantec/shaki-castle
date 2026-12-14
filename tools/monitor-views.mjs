// Optional asset authoring step. Run from the repository root after editing
// the model. The deployed walkthrough only reads the finished WebP.
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { writeFileSync } from 'node:fs'
import { worldPoint } from '../src/approach-plan.js'

import { axis, gate, junction, jailPoint } from '../src/descent-plan.js'
function prison(x, y, z) {
  const [gx, gz] = jailPoint(x, z)
  return [gx, y, gz]
}
function street(u, y, d) {
  const [x, z] = worldPoint(u, d)
  return [x, y, z]
}

const views = [
  ['VILLAGE', street(-1.47, 1.61, 64.73), street(0.55, -0.72, 55.1)],
  ['GATE', street(3.85, 3.6, 41), street(-0.4, 2.6, 29.8)],
  ['COURT', [-8.7, 5.28, 16.8], [0, 1.45, 4.9]],
  ['NORTH', [0.56, 3.32, -6.83], [0, 1.68, -14.41]],
  ['HALL', street(-1.89, 3.69, 28.22), street(0.5, 0.95, 24.9)],
  ['ARCADE', [11.79, 2.53, 16.32], [11.92, 1.32, 8.46]],
  ['PASSAGE', [axis, 2.53, gate.z - 0.955], [axis, 1.43, junction]],
  ['CELLS', prison(2.28, -1.65, -43.95), prison(8.5, -2.74, -43.55)],
]

const server = await createServer({ server: { host: '127.0.0.1', open: false } })
let browser
try {
  await server.listen()
  browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
  })
  const page = await browser.newPage({ viewport: { width: 1024, height: 576 } })
  page.on('pageerror', (e) => {
    throw e
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('body[data-ready]', { timeout: 60000 })
  await page.addStyleTag({ content: '#hud{display:none!important}' })
  await page.locator('[data-quality=high]').evaluate((b) => b.click())
  await page.locator('[data-t="12"]').evaluate((b) => b.click())
  const shots = []
  for (const [name, eye, aim] of views) {
    await page.evaluate(
      async ([[x, y, z], [u, v, w]]) => {
        const { player } = await import('/src/navigation.js')
        const { state } = await import('/src/ui.js')
        Object.assign(player, {
          x,
          z,
          floor: y - 1.64,
          yaw: Math.atan2(u - x, z - w),
          pitch: Math.atan2(v - y, Math.hypot(x - u, z - w)),
        })
        state.instant = state.moved = true
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
      },
      [eye, aim],
    )
    const shot = await page.screenshot()
    shots.push([name, shot.toString('base64')])
    console.log('Captured', name)
  }

  const webp = await page.evaluate(async (shots) => {
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 576
    const c = canvas.getContext('2d')
    c.imageSmoothingQuality = 'high'
    for (const [i, [name, data]] of shots.entries()) {
      const img = new Image()
      img.src = 'data:image/png;base64,' + data
      await img.decode()
      c.save()
      c.translate((i % 4) * 512, Math.floor(i / 4) * 288)
      c.filter = 'saturate(.52) contrast(1.1) brightness(1.12)'
      c.drawImage(img, 64, 36, 896, 504, 0, 0, 512, 288)
      c.filter = 'none'
      c.fillStyle = 'rgba(5,42,60,.14)'
      c.fillRect(0, 0, 512, 288)
      c.fillStyle = 'rgba(9,15,17,.75)'
      c.fillRect(16, 15, 160, 31)
      c.font = 'bold 20px monospace'
      c.fillStyle = '#ecfcff'
      c.fillText('0' + (i + 1) + '  ' + name, 26, 38)
      c.strokeStyle = 'rgba(255,255,255,.75)'
      c.lineWidth = 2
      c.stroke(new Path2D('M18 240v30h30M464 18h30v29M464 270h30v-30'))
      c.fillStyle = '#ff3e36'
      c.beginPath()
      c.arc(472, 39, 7, 0, Math.PI * 2)
      c.fill()
      c.restore()
    }
    return canvas.toDataURL('image/webp', 0.86).split(',')[1]
  }, shots)
  writeFileSync(process.argv[2] || 'public/art/monitors.webp', Buffer.from(webp, 'base64'))
} finally {
  await browser?.close()
  await server.close()
}

// Run against a build directory. No instrumentation is shipped in the viewer.
import { chromium } from 'playwright-core'
import { resolve, sep } from 'node:path'
import { stat } from 'node:fs/promises'
import assert from 'node:assert/strict'
const root = resolve(process.argv[2] || 'docs')
await stat(resolve(root, 'index.html'))
const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/chromium',
  headless: true,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.stack))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 600))
  })
  await page.route('http://localhost/**', async (r) => {
    const path = new URL(r.request().url()).pathname
    const file = resolve(root, path === '/' ? 'index.html' : path.slice(1))
    if (!file.startsWith(root + sep)) return r.abort()
    await r.fulfill({ path: file })
  })
  await page.addInitScript(() => {
    const proto = WebGL2RenderingContext.prototype
    const draw = proto.drawElements
    // Sample the final canvas before the browser discards its backbuffer.
    // No readback runs inside the timed section.
    window.capture = false
    window.tris = 0
    proto.drawElements = function (mode, n, ...args) {
      if (mode === this.TRIANGLES) window.tris += n / 3
      draw.call(this, mode, n, ...args)
      if (window.capture && this.getParameter(this.DRAW_FRAMEBUFFER_BINDING) === null) {
        const w = this.drawingBufferWidth,
          h = this.drawingBufferHeight
        const pixels = new Uint8Array(w * h * 4)
        this.readPixels(0, 0, w, h, this.RGBA, this.UNSIGNED_BYTE, pixels)
        let hash = 2166136261
        for (const v of pixels) hash = Math.imul(hash ^ v, 16777619)
        window.capture = { w, h, hash }
      }
    }
    const instanced = proto.drawElementsInstanced
    proto.drawElementsInstanced = function (mode, n, type, offset, instances) {
      if (mode === this.TRIANGLES) window.tris += (n / 3) * instances
      return instanced.call(this, mode, n, type, offset, instances)
    }
    document.addEventListener('pointerdown', (e) => {
      window.dragId = e.pointerId
    })
  })
  const mode = process.env.QUALITY || 'auto'
  assert.ok(['auto', 'light', 'high'].includes(mode))
  await page.addInitScript((mode) => localStorage.setItem('shaki-quality', mode), mode)
  const start = Date.now()
  await page.goto('http://localhost/#garden')
  await page.waitForSelector('body[data-ready]', { timeout: 60000 })
  const sync = () =>
    page.evaluate(() => {
      const c = document.querySelector('#scene'),
        gl = c.getContext('webgl2')
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
      return [c.width, c.height]
    })
  const size = await sync()
  console.log('Initial frame', mode, size, Date.now() - start, 'ms')
  async function spin() {
    await page.mouse.move(640, 400)
    await page.mouse.down()
    const result = await page.evaluate(async () => {
      const c = document.querySelector('#scene'),
        dial = document.querySelector('#dial')
      const results = []
      const angles = new Set()
      const sizes = new Set([c.width + 'x' + c.height])
      for (let i = 0; i < 32; i++) {
        const start = performance.now()
        window.tris = 0
        c.dispatchEvent(
          new PointerEvent('pointermove', {
            pointerId: window.dragId,
            clientX: 640 + Math.sin(i * 0.4) * 28,
            clientY: 400,
            buttons: 1,
          }),
        )
        await new Promise(requestAnimationFrame)
        const ms = performance.now() - start
        if (i >= 6) results.push({ ms, tris: window.tris, pixels: c.width * c.height })
        sizes.add(c.width + 'x' + c.height)
        angles.add(dial.getAttribute('transform'))
      }
      const percentile = (key, p) =>
        Math.round(results.map((r) => r[key]).sort((a, b) => a - b)[Math.floor((results.length - 1) * p)])
      const avg = results.reduce((t, i) => t + i.ms, 0) / results.length
      return {
        sizes: [...sizes],
        views: angles.size,
        meanMs: Math.round(avg),
        medianMs: percentile('ms', 0.5),
        p95ms: percentile('ms', 0.95),
        fps: +(1000 / avg).toFixed(1),
        pixels: percentile('pixels', 0.5),
        tris: percentile('tris', 0.5),
      }
    })
    await page.mouse.up()
    assert.ok(result.views > 24 && result.tris > 0)
    console.log(await page.locator('#area').textContent(), result)
    await page.waitForTimeout(950)
    const resting = await sync()
    assert.deepEqual(result.sizes, [resting.join('x')])
    console.log('Resting', resting)
  }
  await spin()
  await page.evaluate(() => {
    window.tris = 0
  })
  await page.waitForTimeout(300)
  assert.equal(await page.evaluate(() => window.tris), 0, 'static software rendering should not repaint')
  await page.locator('#mapBtn').click()
  await page.locator('[data-floor="0"]').click()
  await page.locator('#places [data-to="jail"]').click()
  await sync()
  await spin()
  await page.goto('http://localhost/#passage')
  await page.setViewportSize({ width: 800, height: 500 })
  for (const mode of ['light', 'auto', 'high']) {
    await page.locator('[data-quality="' + mode + '"]').evaluate((button) => button.click())
    await sync()
    await page.mouse.move(400, 250)
    await page.mouse.down()
    const hold = async (x) =>
      page.evaluate(async (x) => {
        const c = document.querySelector('#scene')
        window.capture = true
        c.dispatchEvent(
          new PointerEvent('pointermove', { pointerId: window.dragId, clientX: x, clientY: 250, buttons: 1 }),
        )
        await new Promise(requestAnimationFrame)
        const result = window.capture
        window.capture = false
        window.tris = 0
        return result
      }, x)
    const start = await hold(400)
    const offset = await hold(430)
    const back = await hold(400)
    await page.mouse.up()
    assert.notEqual(start.hash, offset.hash, 'drag should change the rendered image')
    assert.deepEqual(back, start, 'same view, same pixels in ' + mode)
    await page.waitForTimeout(800)
    assert.equal(await page.evaluate(() => window.tris), 0, 'no delayed redraw in ' + mode)
    assert.deepEqual(await sync(), [start.w, start.h])
    console.log(mode, 'stable size, pixel match and no delayed repaint on SwiftShader')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}

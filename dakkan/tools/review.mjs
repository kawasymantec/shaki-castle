import { chromium } from 'playwright-core'
import { readFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
const dev = process.argv[2] === 'scenes'
const browser = await chromium.launch({
  headless: true,
  executablePath: '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
})
const errors = []
let server
try {
  const p = await browser.newPage({ viewport: { width: 1190, height: 710 } })
  p.on('pageerror', (e) => {
    console.log('error', e.message.slice(0, 350))
    errors.push(e.message)
  })
  p.on('console', (e) => {
    if (e.type() === 'error') {
      console.log(e.text().slice(0, 260))
      errors.push(e.text())
    }
  })
  p.setDefaultTimeout(24000)
  if (dev) {
    server = await createServer({ server: { host: '127.0.0.1', port: 5067 } })
    await server.listen()
    await p.goto(server.resolvedUrls.local[0])
  } else {
    await p.context().setOffline(true)
    await p.setContent(readFileSync('Dakkan-Sakusen-3D.html', 'utf8'))
  }
  await p.waitForSelector('body[data-ready]', { timeout: 60000 })
  const fonts = await p.evaluate(async () => {
    await document.fonts.ready
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, ''))
  })
  assert.ok(fonts.includes('Noto Sans JP') && fonts.includes('Rajdhani'), 'Both bundled fonts loaded')
  mkdirSync('proof', { recursive: true })
  const shot = async (n) => {
    await p.waitForTimeout(550)
    await p.screenshot({ path: 'proof/' + n + '.jpg', quality: 92 })
    console.log(n)
  }
  if (!dev) {
    const fullscreen = (active) =>
      p.waitForFunction(
        (expected) =>
          (document.fullscreenElement === document.documentElement) === expected &&
          document.querySelector('#fullscreen').classList.contains('expanded') === expected,
        active,
      )
    await shot('intro')
    await p.click('#fullscreen')
    await fullscreen(true)
    await p.evaluate(() => document.exitFullscreen())
    await fullscreen(false)
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('intro-phone')
    await p.setViewportSize({ width: 1190, height: 710 })
    await p.click('#help')
    await p.click('#back')
    await p.click('#begin')
    await p.keyboard.press('f')
    await fullscreen(true)
    assert.ok(await p.locator('#hud #fullscreen').isVisible())
    await p.click('#fullscreen')
    await fullscreen(false)
    assert.ok(await p.locator('#hud').isVisible())
    await p.keyboard.down('KeyW')
    await p.waitForTimeout(900)
    await p.keyboard.up('KeyW')
    await p.keyboard.press('KeyC')
    await p.waitForFunction(() => document.querySelector('#low').textContent.includes('立つ'))
    await shot('start')
    await p.keyboard.press('Escape')
    await shot('pause')
    await p.click('#fullscreen')
    await fullscreen(true)
    await p.keyboard.press('f')
    await fullscreen(false)
    assert.ok(await p.locator('#resume').isVisible())
    await p.click('#resume')
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('phone')
    await p.click('#pause')
    await p.click('#again')
    await p.click('#fresh')
    assert.ok(await p.locator('#hud').isVisible())
  } else {
    await p.evaluate(async () => {
      window.m = await import('/src/mission.js')
      window.n = await import('/src/navigation.js')
      window.ui = await import('/src/ui.js')
      window.d = await import('/src/descent-plan.js')
    })
    await p.click('#begin')
    async function scene(name, x, z, yaw, level = 1, pitch = -0.07, t = 0) {
      await p.evaluate(
        ({ x, z, yaw, pitch, level, t }) => {
          n.teleport({ x, z, yaw, pitch, level })
          m.run.grace = 60
          m.run.seconds = t
          ui.state.instant = true
        },
        { x, z, yaw, pitch, level, t },
      )
      await shot(name)
    }
    await scene('west', -11.82, 10.9, 0)
    await scene('north', -0.9, -19.28, 1.57)
    await scene('hall', 3.175, -23.27, 0, 5, -0.07, 122)
    await scene('beam', -7.55, -34.55, -1.57, 5, -0.25, 130)
    await scene('dark', -11.66, -34.55, -1.57, 5, -0.11, 131)
    await scene(
      'jail',
      ...(await p.evaluate(() => d.jailPoint(3.42, -43.3))),
      Math.PI / 2 - 2.618,
      0,
      -0.13,
      170,
    )
    await scene('nagi', ...(await p.evaluate(() => d.jailPoint(15.12, -45.02))), -2.618, 0, -0.22, 180)
    await p.click('#use')
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('escort')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  if (server) await server.close()
}

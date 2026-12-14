import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/chromium',
  headless: true,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
})
try {
  const errors = []
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, hasTouch: true })
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(e.message.slice(0, 500))
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text())
      console.log(m.text().slice(0, 500))
    }
  })
  const url = process.env.URL
  if (!url) {
    await page.context().setOffline(true)
    await page.setContent(readFileSync('Shaki-Castle.html', 'utf8'))
  } else await page.goto(url)
  await page.waitForSelector('body[data-ready]', { timeout: 35000 })
  await page.waitForTimeout(700)
  console.log('ready', url || 'embedded HTML')
  const click = (key) => page.locator(key).click({ timeout: 15000 })
  const place = () => page.locator('#area').innerText()
  const frame = async (path) => {
    await page.waitForTimeout(560)
    await page.screenshot({ path: '/tmp/' + path + '.jpg', quality: 95 })
  }
  await page.keyboard.press('KeyH')
  await frame('garden')
  await page.keyboard.press('KeyH')
  await click('#sound')
  assert.equal(await page.locator('#sound').getAttribute('aria-pressed'), 'true')
  await click('#sound')
  await click('#help')
  for (const level of ['light', 'high', 'auto']) {
    const button = '[data-quality="' + level + '"]'
    await click(button)
    assert.equal(await page.locator(button).getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('#quality [aria-pressed=true]').count(), 1)
  }
  await click('.back')
  await click('#mapBtn')
  await click('#places [data-to="stairs"]')
  await frame('stair')
  await page.keyboard.down('w')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '地下牢', null, {
    timeout: 20000,
  })
  await page.keyboard.up('w')
  await frame('jail')
  console.log('walked to', await place())
  await page.keyboard.press('KeyM')
  await click('#places [data-to="cell"]')
  await frame('cell')
  assert.equal(await place(), '牢室')
  await click('#mapBtn')
  await click('[data-floor="2"]')
  await click('#places [data-to="north"]')
  await click('[data-t="21"]')
  await frame('balcony')
  await click('#flow')
  await page.waitForFunction(() => document.querySelector('time').textContent !== '21:00')
  await click('#flow')
  console.log('clock running')
  await click('#mapBtn')
  await click('[data-floor="1"]')
  await click('#places [data-to="garden"]')
  await click('[data-t="17"]')
  await page.setViewportSize({ width: 393, height: 844 })
  await frame('touch')
  const bar = await page.locator('#stick').boundingBox()
  assert.ok(bar?.height > 0)
  await page.mouse.move(bar.x + 42, bar.y + 33)
  await page.mouse.down()
  await page.mouse.move(bar.x + 42, bar.y + 14, { steps: 3 })
  await page.waitForTimeout(570)
  await page.mouse.up()
  await page.mouse.move(307, 410)
  await page.mouse.down()
  await page.mouse.move(130, 430, { steps: 3 })
  await page.mouse.up()
  await frame('touchAfter')
  assert.deepEqual(errors, [])
  console.log('OK')
} finally {
  await browser.close()
}

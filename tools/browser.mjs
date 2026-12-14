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
  const pin = (id) =>
    page.locator('#drawing [data-to="' + id + '"]').evaluate((el) => ({
      x: parseFloat(el.style.left),
      y: parseFloat(el.style.top),
    }))
  const frame = async (path) => {
    await page.waitForTimeout(560)
    await page.screenshot({ path: '/tmp/' + path + '.jpg', quality: 95 })
  }
  await page.keyboard.press('KeyH')
  await frame('entrance')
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
  assert.equal(await place(), '城門前')
  assert.ok(await page.locator('#outsideNote').isVisible())
  await click('#places [data-to="village"]')
  await page.waitForFunction(() => document.querySelector('#area').textContent === 'オルコ村の坂道')
  await click('#tourBtn')
  await page.waitForSelector('#tourBtn:has-text("自動歩行を止める")')
  await page.keyboard.press('Escape')
  await page.waitForSelector('#tourBtn:has-text("自動で地下牢へ")')
  await click('#mapBtn')
  await click('[data-floor="1"]')
  assert.ok(await page.locator('#insideNote').isVisible())
  // Capture both long axes with the same time, viewport and quality.
  for (const [floor, id, title] of [
    [1, 'arch', '石の回廊'],
    [2, 'view', '二階の回廊'],
  ]) {
    await click('[data-floor="' + floor + '"]')
    await click('#places [data-to="' + id + '"]')
    await page.waitForFunction((label) => document.querySelector('#area').textContent === label, title)
    await click('[data-t="12"]')
    await page.keyboard.press('KeyH')
    await frame('gallery-' + id)
    await page.keyboard.press('KeyH')
    await click('#mapBtn')
  }
  await click('[data-floor="1"]')
  const terrace = await pin('water')
  const start = await pin('garden')
  assert.ok(start.y > terrace.y && terrace.y > 50, 'terrace in the southern part of the courtyard')
  await click('#places [data-to="water"]')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '水盤のテラス')
  await click('#help')
  assert.equal(await page.isChecked('#fillPool'), false)
  await page.check('#fillPool')
  await click('.back')
  await frame('terrace-wet')
  await click('#help')
  await page.uncheck('#fillPool')
  await click('.back')
  await frame('terrace-dry')
  await page.keyboard.down('w')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '中庭の石階段', null, {
    timeout: 28000,
  })
  await page.waitForFunction(() => document.querySelector('#area').textContent === '北のバルコニー')
  await page.keyboard.up('w')
  await click('#mapBtn')
  assert.ok(await page.locator('#upperNote').isVisible())
  await click('[data-floor="1"]')
  console.log('Pool fill, central path and stone stair to upper balcony passed')
  const gate = await pin('gate')
  assert.ok(gate.x > 0 && gate.x < 25 && gate.y > 75 && gate.y < 100, 'gate in southwest of ground floor')
  await click('#drawing [data-to="gate"]')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '大門の間')
  await frame('gate')
  await click('#mapBtn')
  await click('#places [data-to="dome"]')
  assert.equal(await place(), '大門の間')
  await frame('dome')
  await click('#mapBtn')
  await click('#places [data-to="passage"]')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '中庭へのアーチ')
  await frame('passage')
  await click('#mapBtn')
  await click('#places [data-to="stairs"]')
  await frame('stair')
  await page.keyboard.down('w')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '地下通路', null, {
    timeout: 20000,
  })
  await page.keyboard.up('w')
  await frame('corridor')
  await page.keyboard.down('w')
  await page.waitForSelector('#peek:visible', { timeout: 15000 })
  await page.keyboard.up('w')
  await page.keyboard.press('KeyF')
  await frame('peek')
  assert.equal(await page.locator('#peek span').innerText(), '離れる')
  await page.keyboard.press('KeyE')
  await page.waitForSelector('#openDoor:has-text("扉を閉じる")')
  await page.keyboard.down('w')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '地下牢')
  await page.keyboard.up('w')
  await frame('jail')
  console.log('Walked down the stairs, along the corridor and through the door to', await place())
  await page.keyboard.press('KeyM')
  assert.equal(await page.locator('#places [data-to]').count(), 6)
  assert.ok(await page.locator('#cellarNote').isVisible())
  await frame('basement-map')
  await click('#places [data-to="cell"]')
  await frame('cell')
  assert.equal(await place(), '牢室')
  for (const [id, title] of [
    ['wada', '和田の牢'],
    ['chamber', '拷問室'],
  ]) {
    await click('#mapBtn')
    await click('#drawing [data-to="' + id + '"]')
    await frame(id)
    assert.equal(await place(), title)
  }
  await click('#mapBtn')
  await click('[data-floor="2"]')
  assert.ok(await page.locator('#cellarNote').isHidden())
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
  if (url) {
    await page.evaluate(() => {
      location.hash = 'cellar-map'
    })
    await page.waitForSelector('#map[open].cellar')
    await page.waitForFunction(() => document.querySelector('#area').textContent === '地下通路')
  } else {
    await click('#mapBtn')
    await click('[data-floor="0"]')
  }
  await frame('touch-map')
  const fits = await page
    .locator('#map')
    .evaluate((e) => e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight)
  assert.ok(fits, 'mobile map should fit the screen')
  await page.locator('#drawing [data-to="wada"]').tap()
  await page.waitForFunction(() => document.querySelector('#area').textContent === '和田の牢')
  await frame('touch-wada')
  await click('#mapBtn')
  await page.locator('#places [data-to="door"]').tap()
  await page.locator('#peek').tap()
  await frame('touch-peek')
  await page.locator('#openDoor').tap()
  await page.waitForSelector('#openDoor:has-text("扉を閉じる")')
  await frame('touch-open')
  console.log('Six basement destinations, mobile map, peephole and door passed')
  await click('#mapBtn')
  await click('[data-floor="4"]')
  assert.equal(await page.locator('#places [data-to]').count(), 5)
  assert.ok(await page.locator('#overviewNote').isVisible())
  assert.ok(
    await page
      .locator('#map')
      .evaluate((e) => e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight),
  )
  const road = await pin('village')
  const portal = await pin('gate')
  assert.ok(road.x > 0 && road.x < portal.x && road.y < 100 && road.y > portal.y, 'village southwest of gate')
  await page.locator('#fromVillage').tap()
  await page.waitForSelector('#tourBtn:has-text("自動歩行を止める")')
  await page.waitForFunction(() => document.querySelector('#area').textContent === 'オルコ村の坂道')
  await page.locator('#tourBtn').tap()
  await page.waitForSelector('#tourBtn:has-text("自動で地下牢へ")')
  console.log('Overview and guided walk on mobile passed')
  await click('#mapBtn')
  await click('[data-floor="1"]')
  await page.locator('#places [data-to="watchdoor"]').tap()
  await page.waitForSelector('#openDoor:has-text("監視室の扉を開ける")')
  assert.ok(await page.locator('#peek').isHidden())
  await page.locator('#openDoor').tap()
  await page.waitForSelector('#openDoor:has-text("閉じる")')
  await page.keyboard.down('w')
  await page.waitForFunction(() => document.querySelector('#area').textContent === '監視室')
  await page.keyboard.up('w')
  await click('#mapBtn')
  await page.locator('#places [data-to="monitor"]').tap()
  await frame('watch-room')
  assert.equal(await place(), '監視室')
  console.log('South arcade door, walk into the room and mobile monitor shortcut passed')
  assert.deepEqual(errors, [])
  console.log('OK')
} finally {
  await browser.close()
}

import assert from 'node:assert/strict'
import { createQuality } from '../src/quality.js'

for (const [software, touch] of [
  [false, false],
  [false, true],
  [true, false],
]) {
  const quality = createQuality(software, touch)
  let time = 0
  const active = (delta) => quality(true, 'auto', (time += delta))
  const first = active(0)
  let q
  for (let i = 0; i < 7; i++) assert.equal(active(65).pixels, first.pixels)
  q = active(65)
  assert.ok(q.pixels < first.pixels)
  assert.equal(q.detail, 2)
  for (let i = 0; i < 80; i++) q = active(60)
  const floor = q.pixels
  assert.ok(floor > 0)
  assert.equal(active(1000).pixels, floor)
  for (let i = 0; i < 200; i++) q = active(16)
  assert.ok(q.pixels > floor)
  assert.equal(q.msaa, false)
  const idle = quality(false, 'auto', (time += 600))
  assert.ok(idle.pixels > first.pixels && idle.fullEffects)
  assert.equal(idle.detail, 0)
  assert.equal(idle.msaa, false)
  assert.equal(quality(true, 'light', (time += 10)).pixels, floor)
  assert.equal(quality(false, 'high', (time += 600)).msaa, !software)
  assert.equal(quality(true, 'high', (time += 10)).msaa, false)
  assert.equal(active(10000).pixels, first.pixels)
}
console.log('Motion budget, recovery, quality switches and still-frame settings passed.')

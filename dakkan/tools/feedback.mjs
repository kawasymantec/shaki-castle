import assert from 'node:assert/strict'
import { detectionSignal } from '../src/audio.js'
import { guards, reset, run } from '../src/mission.js'
import { patrol, initializeGuard } from '../src/patrol.js'
import { axis } from '../src/descent-plan.js'
import { head } from '../src/heads.js'
import { tailor } from '../src/rig.js'
import { nagiExpression } from '../src/people.js'

for (const hz of [10, 30, 60, 120]) {
  for (const companion of [false, true]) {
    reset()
    run.back = companion
    run.mode = 'play'
    const g = guards[3]
    Object.assign(g, { x: axis, z: -28.45, yaw: 0, dir: 1 })
    initializeGuard(g)
    const visitor = { x: axis, z: -30.04, floor: g.floor }
    const player = companion ? { ...visitor, x: axis + 50 } : visitor
    const detect = detectionSignal()
    const events = []
    for (let i = 0; i < hz && run.mode === 'play'; i++) {
      run.seconds += 1 / hz
      patrol(g, 1 / hz, run, player, visitor, [g], false)
      const signal = detect([g], run.seconds)
      if (signal) events.push(signal)
      if (!i) assert.equal(signal, 'sight')
    }
    assert.equal(g.visibleTarget, companion ? 'ナギ' : '自分')
    assert.deepEqual(events, ['sight', 'danger'])
  }
}

const detect = detectionSignal()
const check = { visibleTarget: '', alert: 0.62 }
const sight = { visibleTarget: '自分', alert: 0.09 }
assert.equal(detect([check], 0), undefined)
assert.equal(detect([check, sight], 0.1), 'sight')
assert.equal(detect([check], 0.2), undefined)
assert.equal(detect([sight, sight], 0.3), undefined)
assert.equal(detect([sight], 1.2), 'sight')
assert.equal(detect([{ ...sight, alert: 1 }], 2), 'danger')

const mood = (seconds, alert = 0, walking = false) =>
  nagiExpression({ walking, rescuedAt: 7 }, { back: true, seconds, alert })
const saved = mood(8.1)
const waiting = mood(17)
const danger = mood(8.1, 0.67)
assert.ok(saved.smile > 0.92 && saved.nod > 0)
assert.ok(waiting.smile < saved.smile && waiting.smile > mood(17, 0, true).smile)
assert.ok(danger.smile === 0 && danger.brow > waiting.brow && danger.nod === 0)
assert.ok(nagiExpression({ rescuedAt: null }, { back: true, seconds: 8.1, alert: 0 }).smile < 0.7)

for (const who of [0, 5]) {
  const r = tailor()
  head(r, who)
  const mesh = r.mesh([])
  const shapes = mesh.geometry.morphAttributes.position
  assert.equal(shapes.length, who === 5 ? 3 : 2)
  for (const shape of shapes) assert.ok(shape.array.every(Number.isFinite))
  if (who === 5) {
    const smile = shapes[2]
    for (const lip of [61, 291]) assert.ok(smile.getY(lip) > smile.getY(13) + 0.004)
    for (const cheek of [205, 425]) assert.ok(smile.getY(cheek) > 0.002)
  }
  mesh.geometry.dispose()
}
console.log('OK: sight, danger, re-acquisition, rescue and companion expressions')

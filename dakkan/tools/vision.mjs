import assert from 'node:assert/strict'
import { reset, run, guards } from '../src/mission.js'
import { initializeGuard, observe, patrol, sightRange } from '../src/patrol.js'
import { angle, clear, distance, reach } from '../src/field.js'
import { axis, gate, doubleDoor, jailPoint } from '../src/descent-plan.js'
import { jailY } from '../src/cellar-plan.js'
import { test, doorState } from '../src/navigation.js'

const jail = (x, z) => {
  const [a, b] = jailPoint(x, z)
  return { x: a, z: b, floor: jailY }
}
function lateral(deg, hz = 60, assist = false) {
  reset()
  run.mode = 'play'
  run.assist = assist
  const g = guards[4],
    p = jail(10.65, -45.95),
    start = jail(10.65, -40.95)
  Object.assign(g, start, { yaw: angle(start, p) - (deg * Math.PI) / 180 })
  initializeGuard(g)
  for (const at of [g, p]) assert.ok(test(at.x, at.z, at.floor) !== undefined)
  assert.equal(clear(g, p), true)
  const contact = observe(g, p, false, false)
  if (Math.abs(deg) >= 110) {
    assert.equal(contact, undefined)
    return
  }
  assert.ok(contact.score > 0)
  assert.equal(contact.edge, Math.abs(deg) > 59)
  assert.ok(sightRange(g, false, (Math.abs(deg) * Math.PI) / 180) >= distance(g, p))
  for (let i = 0; i < 2 * hz && run.mode === 'play'; i++) {
    run.seconds += 1 / hz
    patrol(g, 1 / hz, run, p, {}, [g], false)
    assert.equal(g.visibleTarget, '自分')
  }
  assert.equal(run.mode, 'lost')
  return run.seconds
}
for (const hz of [10, 15, 24, 30, 60, 90, 120]) {
  for (const angle of [-180, -110, -100, -90, -65, -50, 0, 50, 65, 90, 100, 110, 180]) {
    const seconds = lateral(angle, hz)
    if (seconds) assert.ok(seconds <= 0.74 && seconds >= 0.4)
  }
}
const t = lateral(90)
assert.ok(lateral(90, 60, true) > t)
console.log(
  'Five metre lateral encounter at 60 Hz:',
  t.toFixed(3),
  'seconds. Left/right checks at 7 frame rates passed.',
)
reset()
function bay(u, z) {
  return { x: axis + u, z, floor: Math.abs(u) > 1.21 ? 0.774 : 0.36 }
}
for (const z of [-27.15, -27.35, -27.48, -27.925, -28.45, -28.55]) {
  const p = bay(-2.96, z),
    g = bay(0, z)
  assert.ok(test(p.x, p.z, p.floor) !== undefined)
  assert.ok(clear(g, p) && clear(g, p, true))
}
assert.ok(!clear(bay(0, -29.26), bay(-2.96, -29.26)))
assert.ok(!clear(bay(0, -27.925), bay(2.96, -27.925)))
assert.ok(clear(bay(0, -25.98), bay(2.96, -25.98)))
assert.ok(!clear(bay(0, -25.98), bay(2.96, -25.98), true))
const doorClear = () => clear(bay(0, gate.z - 2), bay(0, gate.z + 1))
const outside = jail(0.81, -43.2),
  inside = jail(5, -43.2)
for (const door of [doubleDoor, doorState]) {
  const open = door === doubleDoor ? doorClear : () => clear(outside, inside)
  Object.assign(door, { open: false, progress: 0 })
  assert.equal(open(), false)
  door.open = true
  assert.equal(open(), false)
  door.progress = 1
  assert.equal(open(), true)
}
assert.ok(!clear(bay(0, -26), jail(8, -42)))
// Guard follows the last observed motion, without being given the player's
// new location after the player has left view.
reset()
run.mode = 'play'
const g = guards[3]
Object.assign(g, bay(0, -30.72), { yaw: Math.PI })
initializeGuard(g)
const p = bay(0.02, -27.82)
const step = () => {
  run.seconds += 1 / 60
  patrol(g, 1 / 60, run, p, {}, [g], false)
}
for (let i = 0; i < 11; i++) {
  p.z += 0.027
  step()
}
const remembered = { ...p }
p.x += 30
step()
assert.equal(g.task, 'check')
assert.ok(g.probe && g.probe.z > remembered.z)
assert.equal(distance(g.mark, remembered), 0)
const d = distance(g, g.mark)
for (let i = 0; i < 80; i++) step()
assert.ok(distance(g, g.mark) < d)
assert.equal(distance(g.mark, remembered), 0)
for (let i = 0; i < 630; i++) step()
assert.equal(g.task, 'patrol')
assert.equal(g.alert, 0)
console.log('Bays, pillar, cargo, closed and open doors, projected search and return passed.')

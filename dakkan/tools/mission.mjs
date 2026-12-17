import assert from 'node:assert/strict'
import {
  motion,
  tick,
  run,
  guards,
  route,
  interact,
  guide,
  crouch,
  reset,
  restart,
  nagi,
  wait,
  lure,
} from '../src/mission.js'
import { player as p, advanceDoor, test } from '../src/navigation.js'
import { axis, advanceGate, jailPoint, junction } from '../src/descent-plan.js'
import { beam, clear, distance, insideCrate } from '../src/field.js'
const dt = 1 / 30
const xy = ([x, z]) => ({ x, z })
const toJail = (...v) => xy(jailPoint(...v))
const col = [
  { x: axis + 0.655, z: -24.5 },
  { x: axis + 0.655, z: -27.65 },
  { x: axis - 0.655, z: -28.28 },
  { x: axis - 0.655, z: -32.6 },
]
const lane = [toJail(3.04, -43.2), toJail(3.04, -45.77), toJail(15.12, -45.77)]
const garden = [
  { x: -7.79, z: 15.95 },
  { x: -7.79, z: -14.83 },
  { x: -11.82, z: -14.83 },
]
const path = [
  ...route.slice(3, 12),
  ...garden,
  ...route.slice(12, 16),
  ...col,
  ...route.slice(16, 31),
  ...lane,
]
const original = [...path, ...path.slice(0, -1).reverse(), ...route.slice(0, 3).reverse()]
const step = (offset, z) => ({ x: axis + offset, z })
const viaBays = [...original]
// Use the whole raised aisle in both directions. The piles of cargo
// screen a crouched player but leave the two end arches passable.
const aisle = [
  step(0.65, -24.85),
  step(2.93, -24.85),
  step(2.93, -27.92),
  step(2.93, -30.97),
  step(0.64, -30.97),
  step(-0.63, -31.29),
  step(-0.63, -32.6),
]
viaBays.splice(16, 4, ...aisle)
viaBays.splice(58, 4, ...aisle.slice().reverse())
function play(pauses = {}, { use = false, oldRoute = false, resumeAt = 0, stopAt } = {}) {
  const both = oldRoute ? original : viaBays
  if (!resumeAt) reset()
  run.mode = 'play'
  run.assist = false
  let index = resumeAt,
    frame = 0,
    waitIndex = -1,
    pause = 0,
    maxAlert = 0
  for (; frame < 12000; frame++) {
    const dst = both[index]
    if (waitIndex !== index) {
      waitIndex = index
      pause = pauses[index] || 0
    }
    if (
      run.near &&
      (!['save', 'escape'].includes(run.near[0]) || (run.near[0] === 'escape' && use && run.alert > 0.56))
    )
      interact()
    const low =
      run.lowGate ||
      (!oldRoute &&
        ((index >= 13 && index <= 21) || (index >= 38 && index <= 43) || (index >= 58 && index <= 68)))
    if (low !== run.crouch) crouch()
    if (use && run.alert > 0.24 && run.bells && run.watch.kind !== 0) lure()
    advanceDoor(dt)
    advanceGate(dt)
    const x = p.x,
      z = p.z
    const d = distance(dst, p)
    const step = Math.min(d, (run.crouch ? 1.71 : 3.06) * dt)
    if (d > 0.001 && pause <= 0) motion(((dst.x - p.x) * step) / d, ((dst.z - p.z) * step) / d)
    pause -= dt
    tick(dt, Math.hypot(p.x - x, p.z - z))
    maxAlert = Math.max(maxAlert, run.alert)
    if (run.mode !== 'play' || run.check === stopAt) break
    if (distance(p, dst) < 0.02 && pause <= 0) {
      if (dst === path.at(-1)) interact()
      if (index < both.length - 1) index++
    }
  }
  return { index, completed: run.mode === 'won', maxAlert }
}
// Walk the actual collision floor at the in-game speeds. No teleports,
// removed enemies or forced success states along either round trip.
const rush = play({ 11: 9 }, { oldRoute: true })
assert.equal(run.mode, 'lost')
assert.match(run.reason, /西の巡回兵/)
assert.ok(run.seconds < 20 && rush.index === 11)
console.log('Previous rush caught by the west patrol at', run.seconds)
const shelter = { 9: 4.2, 37: 12.8, 56: 7.6 }
const silent = play(shelter)
assert.ok(silent.completed)
assert.ok(run.back && run.check === 9 && distance(nagi, route[0]) < 2.12)
assert.equal(run.escapes + run.diversions + run.retries, 0)
console.log('Both returned without distraction or contact', silent, run.seconds)
const alternate = play({ 9: 4.2, 37: 3.6, 56: 52.3, 69: 8.7 }, { use: true })
assert.ok(alternate.completed && run.diversions > 0)
console.log('Alternate return using a bell', alternate)
const caught = play({ 9: 4.2, 37: 27, 56: 29.4, 69: 8.7 })
assert.match(run.reason, /ナギ/)
assert.ok(!caught.completed && run.mode === 'lost' && run.back)
const last = run.check
restart()
assert.equal(run.mode, 'play')
assert.ok(run.check === last && run.back && distance(nagi, p) < 1.4)
console.log('Restart after rescue', last)

// Wait and regroup after rescue.
wait()
const here = { ...nagi }
for (let i = 0; i < 24; i++) {
  motion(0.086, 0)
  tick(dt, 0.086)
}
assert.ok(distance(here, nagi) < 0.01 && distance(p, nagi) > 1.9)
wait()
for (let i = 0; i < 50; i++) tick(dt, 0)
assert.ok(distance(p, nagi) < 1.2)
const before = run.seconds
run.mode = 'pause'
tick(1, 0)
assert.equal(run.seconds, before)
reset()
Object.assign(p, { x: beam.x + 0.98, z: junction, floor: beam.y })
motion(-1, 0)
assert.ok(p.x > beam.x + 0.45)
crouch()
motion(-0.54, 0)
assert.ok(p.x < beam.x + 0.05)
crouch()
assert.ok(run.crouch)
const from = { x: -9, z: 10, floor: 0 },
  to = { x: -9, z: 12.5, floor: 0 }
assert.equal(clear(from, to, false), true)
assert.equal(clear(from, to, true), false)
assert.equal(guards.length, 5)
console.log('Pause, regrouping, crouching and occlusion OK')

// Reach every save by walking the route. Wait through a full patrol cycle,
// checking actual sight and suspicion rather than just surviving grace.
for (let id = 0; id <= 9; id++) {
  play(shelter, { stopAt: id })
  assert.equal(run.check, id)
  const { bells, charge, back } = run
  restart()
  assert.deepEqual([run.bells, run.charge, run.back], [bells, charge, back])
  assert.equal(run.eye, Number(run.crouch))
  if (back) assert.equal(nagi.low, run.crouch)
  for (const a of back ? [p, nagi] : [p]) {
    assert.equal(test(a.x, a.z, a.floor), a.floor)
    assert.ok(!insideCrate(a.x, a.z, a.floor))
  }
  for (let i = 0; i < 600; i++) {
    tick(0.1, 0)
    assert.equal(run.alert, 0, 'alert at checkpoint ' + id)
    assert.equal(run.mode, 'play')
  }
  assert.equal(run.check, id)
}
console.log('All 10 restarts stay undetected for 60 seconds.')

// Stop in the doorway on the way out. After being caught, recover in
// cover and follow the ordinary route west, with no bell or push needed.
const west = viaBays.lastIndexOf(route[12])
play({ ...shelter, [west - 1]: 20 })
assert.equal(run.mode, 'lost')
assert.equal(run.check, 8)
restart()
assert.ok(run.crouch && nagi.low && run.back)
assert.equal(guide().id, 12)
for (let i = 0; i < 4 / dt; i++) tick(dt, 0)
assert.equal(run.alert, 0)
const escape = play({}, { resumeAt: west })
assert.ok(escape.completed && distance(nagi, route[0]) < 2.12)
assert.equal(run.escapes + run.diversions, 0)
console.log('Caught at the north gallery, restarted and returned together to the well.')

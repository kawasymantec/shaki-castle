import assert from 'node:assert/strict'
import { patrol, initializeGuard, distract, stagger } from '../src/patrol.js'
import { axis } from '../src/descent-plan.js'
import { clear, distance } from '../src/field.js'
import { guards, reset, run } from '../src/mission.js'

function scene() {
  reset()
  run.mode = 'play'
  run.assist = false
  const g = guards[3]
  Object.assign(g, { x: axis, z: -28.45, yaw: 0, dir: 1 })
  initializeGuard(g)
  return { g, p: { x: axis, z: -30.04, floor: g.floor }, guards: [g] }
}
function step({ g, p, guards }, n = 1, moving = false, hz = 30) {
  for (let i = 0; i < n && run.mode === 'play'; i++) {
    run.seconds += 1 / hz
    patrol(g, 1 / hz, run, p, {}, guards, moving)
  }
}
for (const hz of [10, 24, 30, 60, 120]) {
  const s = scene()
  step(s, hz, false, hz)
  assert.equal(run.mode, 'lost')
  assert.ok(run.seconds <= 0.5)
}
{
  const s = scene()
  s.p.z = s.g.z + 1.54
  step(s, 1, true)
  assert.equal(s.g.task, 'check')
  assert.ok(!s.g.visibleTarget)
  step(s, 35)
  assert.equal(run.mode, 'lost')
  const quiet = scene()
  quiet.p.z = quiet.g.z + 1.54
  run.crouch = true
  step(quiet, 20, true)
  assert.equal(quiet.g.alert, 0)
}
{
  const s = scene(),
    { g, p } = s
  const home = { ...g }
  step(s, 4)
  assert.equal(g.task, 'track')
  const last = { ...p }
  p.x += 12
  step(s)
  assert.equal(g.task, 'check')
  assert.equal(distance(g.mark, last), 0)
  const alert = g.alert
  step(s, 8)
  assert.equal(g.alert, alert)
  step(s, 34)
  assert.ok(distance(g, last) < distance(home, last))
  step(s, 190)
  assert.equal(g.task, 'patrol')
  assert.equal(g.alert, 0)
}
{
  const s = scene(),
    { g, p } = s
  // The front view stays active during a distraction.
  distract(g, p)
  assert.equal(g.task, 'bait')
  step(s, 1)
  assert.equal(g.task, 'track')
  step(s, 20)
  assert.equal(run.mode, 'lost')
  const other = scene()
  other.p.z = other.g.z + 3
  distract(other.g, other.p)
  step(other, 32)
  assert.ok(other.g.walking && other.g.divert)
  stagger(other.g)
  const here = { ...other.g }
  step(other, 60)
  assert.equal(distance(here, other.g), 0)
  assert.equal(other.g.alert, 0)
}
{
  const s = scene(),
    { g, p } = s
  const other = { ...g, x: g.x + 0.44, z: g.z + 0.7 }
  initializeGuard(other)
  s.guards.push(other)
  step(s, 6)
  assert.equal(other.task, 'check')
  assert.equal(other.intent, '応援')
  const location = { ...other.mark }
  p.z -= 2
  step(s, 2)
  assert.equal(distance(location, other.mark), 0)
}
{
  // Solid cover, even when the actor on the far side is running.
  const s = scene(),
    { g, p } = s
  Object.assign(g, { x: -8.81, z: 5.44, floor: 0, kind: 2 })
  Object.assign(p, { x: -8.81, z: 3.48, floor: 0 })
  assert.equal(clear(g, p), false)
  step(s, 10, true)
  assert.equal(g.alert, 0)
}
console.log('Attention, hearing, search, reports, returning to patrol, cover and distractions OK')

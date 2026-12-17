import assert from 'node:assert/strict'
import { Vector4 } from 'three'
import { detectionSignal } from '../src/audio.js'
import { guards, reset, run } from '../src/mission.js'
import { patrol, initializeGuard } from '../src/patrol.js'
import { axis } from '../src/descent-plan.js'
import { head } from '../src/heads.js'
import { tailor } from '../src/rig.js'
import { nagiExpression, lookAtRescuer } from '../src/nagi.js'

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
const breath = mood(7.65)
assert.equal(mood(7).jaw, 0)
assert.ok(mood(7.17).brow < mood(7).brow && mood(7.17).breath > 0)
assert.equal(mood(7.4).blink, 1)
assert.ok(breath.breath < 0 && breath.jaw > 0.8 && breath.smile > breath.cheek)
assert.ok(mood(8.35).jaw === 0 && mood(9).jaw > 0.25 && waiting.jaw === 0)
assert.ok(saved.smile > 0.92 && saved.nod > 0)
assert.ok(waiting.smile < saved.smile && waiting.smile > mood(17, 0, true).smile)
assert.ok(danger.smile === 0 && danger.brow > waiting.brow && danger.nod === 0)
assert.ok(nagiExpression({ rescuedAt: null }, { back: true, seconds: 8.1, alert: 0 }).smile < 0.7)

// A sideways step should shift gaze before the head catches up. The
// nearest threat takes precedence, even mid-smile.
const gaze = new Vector4()
const partner = { x: 0, z: 0, floor: 0, stride: 0, rescuedAt: 7 }
const player = { x: 0, z: -1, floor: 0 }
const mission = { seconds: 8.25, eye: 0, back: true, alert: 0 }
const look = lookAtRescuer(mission, player, gaze)
const track = (fresh = false) =>
  look(partner, nagiExpression(partner, mission), {
    bodyYaw: 0,
    d: 1,
    bend: 0,
    walking: 0,
    dt: 1 / 60,
    fresh,
  })
track(true)
player.x = 0.56
const step = track()
const firstGlance = gaze.x
for (let i = 0; i < 42; i++) track()
assert.ok(step.yaw < track().yaw && firstGlance > gaze.x && gaze.x > 0)
mission.watch = { x: -2, z: -1, visibleTarget: 'ナギ' }
assert.ok(nagiExpression(partner, mission).smile < 0.25)
assert.ok(track(true).yaw < 0 && gaze.x < 0)

for (const who of [0, 5]) {
  const r = tailor(who === 5)
  head(r, who)
  const mesh = r.mesh([])
  const shapes = mesh.geometry.morphAttributes.position
  assert.equal(shapes.length, who === 5 ? 5 : 2)
  assert.equal(mesh.geometry.groups.length, who === 5 ? 4 : 3)
  for (const shape of shapes) assert.ok(shape.array.every(Number.isFinite))
  if (who === 5) {
    const [blink, , smile, cheeks, jaw] = shapes
    for (const lip of [61, 291]) assert.ok(smile.getY(lip) > smile.getY(13) + 0.004)
    for (const cheek of [205, 425]) assert.ok(cheeks.getY(cheek) > 0.002)
    const gap = (jaw.getY(13) - jaw.getY(14)) * breath.jaw
    assert.ok(gap > 0.0045 && gap < 0.006 && jaw.getY(152) < 0)
    // The chin travels back farther than the lower lip. Points near
    // the mandibular angles move less, and the temples stay fixed.
    assert.ok(jaw.getZ(152) > jaw.getZ(14) && jaw.getZ(14) > 0)
    for (const id of [172, 397]) {
      assert.ok(jaw.getY(152) < jaw.getY(id) && jaw.getY(id) < 0)
      assert.ok(jaw.getZ(id) > 0 && jaw.getZ(id) < jaw.getZ(152))
    }
    for (const id of [127, 356]) assert.equal(Math.hypot(jaw.getY(id), jaw.getZ(id)), 0)
    const rest = mesh.geometry.attributes.position
    for (const strength of [0, 0.5, 1]) {
      const y = (id) => rest.getY(id) + blink.getY(id) * (1 - 0.18 * strength) + cheeks.getY(id) * strength
      for (const [top, bottom] of r.lids) assert.ok(Math.abs(y(top) - y(bottom)) < 1e-6)
    }
  }
  mesh.geometry.dispose()
}
console.log('OK: sight, danger, re-acquisition, rescue and companion expressions')

import assert from 'node:assert/strict'
import { FogExp2 } from 'three'
import {
  addLamp,
  face,
  finish,
  inApproach,
  inCellar,
  inGate,
  mats,
  outdoorFixtures,
  outdoorLights,
  scene,
  setDetail,
  surface,
} from '../src/build.js'
import { gate } from '../src/descent-plan.js'
import { light, outdoorLevel } from '../src/light.js'

// Match the displayed minute during playback, slider jumps and midnight wrap.
const lastMinute = 22 + 59 / 60
assert.equal(outdoorLevel(lastMinute), 1)
assert.equal(outdoorLevel(23 - 0.4 / 60), 0)
for (const hour of [23, 23.9, 24, 0, 5.99, 6]) assert.equal(outdoorLevel(hour), 0)
assert.equal(outdoorLevel(6.5), 0.5)
for (const hour of [7, 12, 21]) assert.equal(outdoorLevel(hour), 1)

scene.fog = new FogExp2()
const fixtures = ['lit', 'glass']
for (const name of ['rock', 'skylight', ...fixtures]) surface(name, 1, {})
function samples() {
  for (const name of ['rock', ...fixtures]) face(name, 0, 1, 0, 1, 1)
}
// Identical receivers in the village, court and hall. The hall should
// stay lit when the street goes dark, without light passing through walls.
samples()
inApproach(() => {
  samples()
  addLamp(0, 1, 1, 3)
})
inGate(() => {
  samples()
  addLamp(0, 1, 1, 2)
})
const empty = () => {}
inCellar(
  () => {
    addLamp(gate.x, 1, gate.z - 1, 2)
    for (const side of [1, -1]) face('rock', gate.x, 1, gate.z + side * 0.05, 1, 1)
  },
  empty,
  empty,
  () => face('rock', 0, -2, -40, 1, 1),
  empty,
)
finish()
function mesh(name, layer) {
  return scene.children.find((m) => m.name === name && m.layers.isEnabled(layer))
}
for (const level of [0, 1, 2, 0]) {
  setDetail(level)
  for (const layer of [0, 3, 5]) {
    const rock = mesh('rock', layer)
    const lamp = rock.geometry.attributes.lamp
    assert.equal(lamp.itemSize * lamp.array.BYTES_PER_ELEMENT, 4)
    assert.ok(lamp.getX(0) > lamp.getY(0))
    assert.equal(lamp.getY(0) > 0, layer === 5)
    if (level === 2) assert.equal(rock.material.uniforms.outdoorLights, outdoorLights)
    for (const name of fixtures)
      assert.equal(mesh(name, layer).material, layer === 5 ? mats[name] : outdoorFixtures[name])
  }
  const door = mesh('rock', 1).geometry.attributes.lamp
  assert.equal(door.getY(0), 0)
  // The interior face uses the negative cellar encoding with a 0.36 ambient term.
  assert.ok(door.getY(4) < -0.36)
  const cellar = mesh('rock', 2).geometry.attributes.lamp
  assert.ok(cellar.getX(0) < 0 && cellar.getX(0) === cellar.getY(0))
}
const renderer = { shadowMap: {} }
for (const hour of [lastMinute, 23, 0, 4, 21, 23, lastMinute]) {
  light(hour, renderer, 0)
  assert.equal(outdoorLights.value, outdoorLevel(hour))
  for (const name of fixtures) {
    assert.ok(mats[name].emissiveIntensity > 0)
    assert.equal(outdoorFixtures[name].emissiveIntensity, mats[name].emissiveIntensity * outdoorLights.value)
  }
}
console.log('Exterior light schedule, door occlusion and interior lighting passed at all detail levels.')

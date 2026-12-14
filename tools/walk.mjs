import assert from 'node:assert/strict'
import { player as p, move, teleport, places, currentLevel, placeName } from '../src/navigation.js'
import { high } from '../src/court.js'
import { jailY } from '../src/cells.js'

function equal(a, b) {
  assert.ok(Math.abs(a - b) < 0.0001, a + ' does not match ' + b)
}
for (const x of places) {
  teleport(x)
  assert.equal(currentLevel(), x.level)
  move(0.01, 0)
  equal(p.x, x.x + 0.01)
}
teleport(places.find((d) => d.id === 'stairs'))
move(0, -13.1)
equal(p.floor, jailY)
move(4, 0)
equal(p.x, 4)
assert.equal(placeName(), '牢室')
move(-4, 0)
move(0, -1.25)
move(3, 0)
assert.ok(p.x < 1.69, 'closed bars must block passage')
move(-p.x, 0)
move(0, 19)
equal(p.floor, 0)
teleport({ ...places[0], x: -8, z: -9 })
move(0, -11)
equal(p.floor, high)
move(24, 0)
equal(p.x, 16)
move(0, 40)
move(-8, 0)
equal(p.z, 20)
move(0, -11)
equal(p.floor, 0)
teleport(places.find((d) => d.id === 'gate'))
move(0, -23)
equal(p.floor, 0.53)
move(0, -19)
equal(p.floor, 0.36)
move(0, 19)
move(6, 0)
equal(p.x, 6)
move(0, 4)
assert.ok(p.z < 0.72, 'the pond edge must stop the player')
console.log('All nine destinations, both staircases, cellar, bars, front gate and terrace passed.')

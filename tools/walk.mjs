import assert from 'node:assert/strict'
import {
  player as p,
  move,
  teleport,
  places,
  currentLevel,
  placeName,
  doorState,
  atPeephole,
  toggleDoor,
  advanceDoor,
  peek,
} from '../src/navigation.js'
import { high } from '../src/court.js'
import { cells, route, chair, roomAt, hall, door, desk, seat, openDoor } from '../src/cellar-plan.js'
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
function walkTo(x, z) {
  move(x - p.x, z - p.z)
  equal(p.x, x)
  equal(p.z, z)
}
// Follow the complete path on foot. Test both sides of the swinging door.
walkTo(...route[0])
equal(p.floor, jailY)
assert.equal(placeName(), '地下通路')
assert.equal(toggleDoor(), false)
assert.ok(route[0][1] - door.z > 10, 'approach corridor should extend past the foot of the stairs')
walkTo(...route[1])
assert.ok(door.x > p.x, 'door must be on the right while heading north')
move(5, 0)
assert.ok(p.x < door.x && p.x > door.x - 0.4, 'closed panel must stop the player')
assert.equal(peek(), true)
equal(p.yaw, Math.PI / 2)
equal(p.z, door.z)
assert.ok(atPeephole())
peek()
assert.ok(!atPeephole())
peek()
assert.equal(toggleDoor(), true)
advanceDoor(0.15)
move(2, 0)
assert.ok(p.x < door.x, 'wait for the door to open')
advanceDoor(1)
equal(doorState.progress, 1)
walkTo(openDoor.x, door.z)
assert.equal(toggleDoor(), false, 'do not close onto a visitor')
move(0, 2)
assert.ok(p.z < openDoor.z && p.z > openDoor.z - 0.4, 'open panel blocks passage through the leaf')
walkTo(openDoor.x, door.z)
walkTo(...route[2])
assert.equal(placeName(), '拷問室')
move(6, 0)
assert.ok(p.x < chair.x && p.x > chair.x - 0.62, 'chair must stop the player')
walkTo(...route[2])
walkTo(21.43, -45.56)
move(-4, 0)
assert.ok(p.x > 19.6, 'rear room must be separated from the cells')
walkTo(21.43, door.z)
walkTo(4.7, door.z)
assert.equal(placeName(), '地下牢')
assert.ok(
  cells.length >= 5 &&
    cells.every((c) => c.z < hall.z && Math.abs(c.front.z - (hall.z - hall.d / 2)) < 0.0001),
)
assert.equal(cells.filter((c) => c.wada).length, 1)
for (const c of cells) {
  walkTo(c.bars.x, hall.z)
  move(0, -4)
  assert.equal(placeName(), '地下牢')
  const stop = p.z - c.bars.z
  assert.ok(stop > 0.28 && stop < 0.38, 'stop in front of bars')
  walkTo(c.bars.x, hall.z)
  walkTo(c.opening.x, hall.z)
  walkTo(c.opening.x, c.z)
  walkTo(c.x, c.z)
  assert.equal(placeName(), c.wada ? '和田の牢' : '牢室')
  move(0, -6)
  assert.equal(roomAt(p.x, p.z), c, 'do not cross the rear wall')
  walkTo(c.x, c.z)
  walkTo(c.opening.x, c.z)
  walkTo(c.opening.x, hall.z)
}
for (const [object, x] of [
  [desk, desk.x + 0.91],
  [seat, seat.x],
]) {
  assert.ok(object.z > hall.z, 'watch desk and chair belong on the right on entry')
  walkTo(x, hall.z)
  move(0, 4)
  assert.ok(Math.abs(p.z - (object.z - object.d / 2 - 0.23)) < 0.07)
  walkTo(x, hall.z)
}
walkTo(4.24, hall.z)
assert.equal(toggleDoor(), true)
advanceDoor(1)
move(-6, 0)
assert.ok(p.x > door.x && p.x < door.x + 0.4)
walkTo(4.24, hall.z)
assert.equal(toggleDoor(), true)
advanceDoor(1)
walkTo(...route[1])
walkTo(...route[0])
walkTo(0, -13)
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
console.log(
  places.length,
  'destinations, all five cells, grilles, chamber route both ways, stairs, gate and terrace passed.',
)

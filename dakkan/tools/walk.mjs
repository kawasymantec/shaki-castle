import assert from 'node:assert/strict'
import { createNightVision } from '../src/night-vision.js'
import {
  player as p,
  move,
  createWalkBob,
  tour,
  startTour,
  advanceTour,
  byDoor,
  teleport,
  domeView,
  passageView,
  watchEntrance,
  watchViews,
  courtDetails,
  descentDetails,
  places,
  currentLevel,
  placeName,
  doorState,
  atPeephole,
  toggleDoor,
  advanceDoor,
  peek,
} from '../src/navigation.js'
import {
  path,
  worldPoint,
  localPoint,
  corner,
  well,
  wicket,
  basin,
  hall as vestibule,
  hallSides,
  hallExit,
  vestibulePath,
  passage,
  octagon,
  approachWalkable,
  forecourt,
  squareHeight,
} from '../src/approach-plan.js'
import { high, low } from '../src/court.js'
import {
  halfWidth,
  halfLength,
  pool,
  wings,
  gallery,
  passages,
  supports,
  galleryX,
  galleryZ,
  mouth,
  flight,
  lawn,
  palms,
  trees,
} from '../src/court-plan.js'
import { cells, route, chair, roomAt, hall, door, desk, seat, openDoor } from '../src/cellar-plan.js'
import {
  axis,
  gate,
  doubleDoor,
  toggleGate,
  advanceGate,
  columns,
  bayCenters,
  galleryBay,
  junction,
  joinNorth,
  eastEnd,
  front,
  farWalk,
  landing,
  levels,
  sideRoom,
  foot,
  elbow,
  bend,
  arc,
  turn,
  tunnelHalf,
  descentPath,
  jailPoint,
  jailLocal,
  jailAngle,
} from '../src/descent-plan.js'
import { jailY } from '../src/cells.js'
import {
  room as watch,
  watchBay,
  watchDoor,
  advanceWatchDoor,
  byWatchDoor,
  toggleWatchDoor,
  frontDesk as watchDesk,
  teaDesk,
  videoDesk,
} from '../src/watch-plan.js'

function equal(a, b) {
  assert.ok(Math.abs(a - b) < 0.0001, a + ' does not match ' + b)
}
// A quarter cycle reaches the original 2.2 cm peak, independent of the
// number of frames. At rest the camera returns to eye level and stays put.
const bob = createWalkBob()
const quarter = Math.PI / (2 * 7.6)
equal(bob(quarter, 0.1), 0.022)
for (let i = 0; i < 3; i++) bob(quarter / 2, 0.04)
equal(bob(quarter / 2, 0.04), -0.022)
equal(bob(0, 0.06), -0.011)
assert.equal(bob(0, 0.06), 0)
assert.equal(bob(0, 1), 0)
equal(bob(quarter, 0.05), 0.011)
assert.equal(bob(0, 0.01, true), 0)
const vision = createNightVision()
for (const x of [...places, ...watchViews, ...courtDetails, ...descentDetails, watchEntrance]) {
  teleport(x)
  vision.update(p, 0, true)
  assert.equal(
    vision.night,
    Number(['dark', 'sash', 'elbow', 'after-turn', 'bend', 'corridor'].includes(x.id)),
    x.id,
  )
  assert.equal(vision.flare, 0, 'Teleport must not fire an exposure transition')
  assert.equal(currentLevel(), x.level)
  move(0.01, 0)
  equal(p.x, x.x + 0.01)
}
function walkTo(x, z) {
  move(x - p.x, z - p.z)
  equal(p.x, x)
  equal(p.z, z)
}
const go = (id) => teleport(places.find((d) => d.id === id))
// Read clockwise, as seen from the court. The lower north wall is solid
// beneath the stair landing and the small opening to its right.
const elevations = {
  north: ['LL-L-L', 'LLsLsL'],
  east: ['sLsLLLLLLsL', 'sLsLLLLLLsL'],
  south: ['LLLLL', 'LLLLL'],
  west: ['LsLLLLLLLL', 'LsLLLLLLLL'],
}
for (const wing of wings) {
  const { name, piers, bays, angle } = wing
  const tangent = Math.round(Math.cos(angle)),
    normal = Math.round(Math.sin(angle))
  equal(piers[0], -wing.length / 2)
  equal(piers.at(-1), wing.length / 2)
  for (const [level, passage] of passages.entries()) {
    const profile = bays.map((b) => (b.solidBelow && !level ? '-' : b.small ? 's' : 'L')).join('')
    assert.equal(profile, elevations[name][level], name + ' elevation, floor ' + (level + 1))
    const parts = supports(wing, level)
    const ratio = passage.width / (passage.spring + passage.rise)
    assert.ok(ratio >= 0.63 && ratio <= 0.68)
    for (const u of piers) {
      const front = parts.find((q) => q.kind === 'front' && q.x === u)
      const back = parts.find((q) => q.kind === 'back' && q.x === u)
      equal(back.near - front.far, passage.width)
      equal((front.far + back.near) / 2, gallery.axis)
      const x = wing.x + tangent * u - normal * gallery.axis
      const z = wing.z - normal * u - tangent * gallery.axis
      for (const sign of [-1, 1]) {
        teleport({ x, z, level: level + 1 })
        move(normal * sign, tangent * sign)
        const hit = Math.hypot(p.x - x, p.z - z) + 0.23
        assert.ok(
          hit <= passage.width / 2 + 1e-5 && hit > passage.width / 2 - 0.061,
          name + ' pier at ' + u + ' on floor ' + (level + 1),
        )
      }
    }
  }
}
// The arcade bookmarks face down their clear centrelines.
for (const id of ['west', 'arch', 'view']) {
  go(id)
  equal(p.x, id === 'arch' ? galleryX : -galleryX)
  equal(p.yaw, 0)
  walkTo(p.x, -galleryZ)
  assert.equal(currentLevel(), id === 'view' ? 2 : 1)
}
console.log('Checked four elevations, 36 transverse arches per floor, both jambs and both walking axes.')
// The village must face the southwest corner without mirroring the road.
equal(corner.x, -galleryX)
equal(corner.z, galleryZ)
const [gateX, gateZ] = worldPoint(0, wicket.z)
const [openingX, openingZ] = worldPoint(wicket.x, wicket.z)
const [wellX, wellZ] = worldPoint(well.x, well.z)
go('village')
assert.ok(p.x < gateX && gateX < corner.x && p.z > gateZ && gateZ > corner.z)
equal(p.yaw, Math.PI / 4)
const rightOfGate = (x, z) => (x - gateX) * Math.cos(p.yaw) + (z - gateZ) * Math.sin(p.yaw)
assert.ok(rightOfGate(wellX, wellZ) > 0 && rightOfGate(openingX, openingZ) < 0)
const distance = Math.hypot(openingX - p.x, openingZ - p.z)
move(Math.sin(p.yaw) * distance, -Math.cos(p.yaw) * distance)
equal(p.x, openingX)
equal(p.z, openingZ)
assert.equal(placeName(), 'くぐり戸')
go('village')
let previousHeight = p.floor
for (const [x, z] of path) {
  if (z === gate.z) {
    assert.ok(toggleGate(p))
    advanceGate(1)
  }
  walkTo(x, z)
  const [, v] = localPoint(x, z)
  if (v >= wicket.z) {
    assert.ok(p.floor >= previousHeight, 'no drop on the approach')
    if (v >= forecourt.top + forecourt.tread * forecourt.count && v < 48) equal(p.floor, squareHeight)
    previousHeight = p.floor
  }
  if (z > 0 && v < corner.join - 0.1) assert.equal(currentLevel(), 1)
}
assert.ok(byDoor())
for (const point of [...path].reverse()) walkTo(...point)
assert.equal(currentLevel(), 3)
function pushAt(u, v) {
  const [x, z] = worldPoint(u, v)
  move(x - p.x, z - p.z)
  return localPoint(p.x, p.z)
}
// The edge midpoints in the map must coincide with the planes supporting
// the balcony. Only the two ends of the entrance axis are passages.
const rim = octagon(vestibule.apothem)
assert.equal(rim.length, 8)
for (const [i, [x, z]] of rim.entries()) {
  const { nx, nz, shop } = hallSides[i]
  const [x2, z2] = rim[(i + 1) % 8]
  equal((x + x2) / 2, -vestibule.apothem * nx)
  equal((z + z2) / 2, vestibule.z - vestibule.apothem * nz)
  assert.equal(approachWalkable(x * 0.97, vestibule.z + (z - vestibule.z) * 0.97), false)
  if (shop) {
    const radial = (depth) => approachWalkable(-depth * nx, vestibule.z - depth * nz)
    assert.ok(radial(vestibule.apothem - vestibule.stairDepth - 0.27))
    assert.ok(!radial(vestibule.apothem - vestibule.stairDepth - 0.19))
  }
}
teleport(domeView)
assert.equal(placeName(), '大門の間')
assert.ok(p.pitch > Math.PI / 4 && approachWalkable(...localPoint(p.x, p.z)))
console.log('Octagonal gallery, six thresholds and upward view passed.')
// The path slopes down under the wood ceiling. Crossing directly into
// the court stays at grade. Only the two galleries are a step above it.
teleport(passageView)
assert.equal(placeName(), '中庭へのアーチ')
walkTo(...worldPoint(0.12, hallExit - 0.59))
const mid = worldPoint(0.25, (hallExit + passage.archDepth) / 2)
walkTo(...mid)
assert.ok(p.floor > 0 && p.floor < low)
walkTo(...worldPoint(...vestibulePath.at(-1)))
walkTo(-galleryX, mouth.center)
const levelFloor = p.floor
assert.ok(levelFloor < 0.02)
for (const x of [-halfWidth - 0.15, -halfWidth, -halfWidth + 0.18, -halfWidth + 1.36]) {
  walkTo(x, mouth.center)
  assert.ok(p.floor <= levelFloor + 0.001, 'no raised plinth across exit')
}
assert.equal(placeName(), '中庭')
walkTo(-galleryX, mouth.center)
for (const z of [mouth.north - 0.75, mouth.south + 0.75]) {
  walkTo(-galleryX, z)
  equal(p.floor, low)
  walkTo(-galleryX, mouth.center)
  equal(p.floor, levelFloor)
}
for (const side of [-1, 1]) {
  teleport(passageView)
  walkTo(...mid)
  const [u] = pushAt(side * 3, (hallExit + passage.archDepth) / 2)
  assert.ok(side * u > 1 && side * u < 1.98, 'stair recesses remain outside the walk')
}
// The first southern room reached from the west passage is a real
// walkable doorway. Walking straight through the furniture must fail.
assert.equal(watchBay, wings.find((w) => w.name === 'south').bays.at(-1))
equal(watch.x, -halfWidth + watchBay.span / 2)
teleport(passageView)
walkTo(...mid)
walkTo(...worldPoint(...vestibulePath.at(-1)))
walkTo(-galleryX, mouth.center)
walkTo(-galleryX, galleryZ)
walkTo(watch.x, galleryZ)
p.yaw = Math.PI
assert.ok(byWatchDoor(p) && !byDoor())
move(0, 8)
assert.ok(p.z < watch.front && byWatchDoor(p))
assert.ok(toggleWatchDoor(p))
advanceWatchDoor(0.3)
assert.ok(!toggleWatchDoor(p))
move(0, 8)
assert.ok(p.z < watch.front)
advanceWatchDoor(1)
assert.equal(watchDoor.progress, 1)
walkTo(watch.x, watch.front + 1.68)
move(-3, 0)
equal(currentLevel(), 1)
const right = watch.x - videoDesk.u + videoDesk.w / 2 + 0.23
assert.ok(p.x >= right && p.x < right + 0.061)
move(5, 0)
const left = watch.x - teaDesk.u - teaDesk.w / 2 - 0.23
assert.ok(p.x <= left && p.x > left - 0.061)
walkTo(watch.x + 0.36, watch.front + 1.68)
move(0, 8)
const limit = watch.front + watchDesk.d - watchDesk.depth / 2 - 0.23
assert.ok(p.z <= limit && p.z > limit - 0.061)
assert.equal(placeName(), '監視室')
assert.equal(currentLevel(), 1)
walkTo(watch.x, watch.front + 1.75)
p.yaw = 0
assert.ok(toggleWatchDoor(p))
advanceWatchDoor(1)
move(0, -5)
assert.ok(p.z > watch.front)
assert.equal(toggleWatchDoor(p), false)
walkTo(watch.x, watch.front + 1.75)
assert.ok(toggleWatchDoor(p))
advanceWatchDoor(1)
walkTo(watch.x, galleryZ)
walkTo(watch.x + 0.89, galleryZ)
move(0, 7)
assert.ok(p.z < watch.front - 0.34, 'no entering through stone')
teleport({ ...watchEntrance, level: 2 })
assert.ok(!byWatchDoor(p))
move(0, 9)
assert.ok(p.z < watch.front - 0.34)
go('monitor')
assert.ok(watchDoor.open && !doorState.open)
walkTo(watch.x, p.z)
walkTo(watch.x, galleryZ)
console.log('West room on south arcade, both sides of the door, desk and upper wall passed.')
// Both sides of the basin and both galleries open onto the same arch.
go('gate')
for (const [x, z] of [
  [1.78, 28.3],
  [1.78, basin.z - 0.95],
  [0, basin.z - 2.93],
  [0.12, hallExit - 0.59],
  vestibulePath.at(-1),
])
  walkTo(...worldPoint(x, z))
walkTo(-galleryX, mouth.center)
walkTo(-galleryX, -galleryZ)
walkTo(-galleryX, galleryZ)
walkTo(galleryX, galleryZ)
assert.equal(placeName(), '南回廊')
move(5, 5)
assert.ok(p.x <= halfWidth + 3.23 && p.z <= halfLength + 3.25, 'the old southeast corner must be closed')
walkTo(galleryX, galleryZ)
walkTo(galleryX, -galleryZ)
assert.equal(placeName(), '北回廊')
go('entrance')
walkTo(...worldPoint(1.46, 31.32))
assert.ok(pushAt(1.46, 28.8)[1] > 30.2, 'walk only through the open wicket')
go('entrance')
const [u, v] = pushAt(well.x, well.z)
assert.ok(Math.abs(u - well.x) > well.w / 2 || Math.abs(v - well.z) > well.d / 2, 'the stone well is solid')
go('gate')
const [a, b] = pushAt(basin.x, basin.z)
assert.ok(Math.hypot(a - basin.x, b - basin.z) > basin.r, 'the fountain has to be walked around')
for (const [start, dt] of [
  ['entrance', 1 / 60],
  ['village', 0.21],
  ['passage', 0.05],
]) {
  startTour(start)
  const sequence = []
  let west = false,
    north = false
  for (let t = 0; t < 110 && tour.active; t += dt) {
    const { x, z, yaw } = p
    advanceTour(dt)
    assert.ok(Math.hypot(p.x - x, p.z - z) <= dt * 2.85 + 0.00001, 'guided walk must be continuous')
    if (currentLevel() === 1 && p.z < mouth.center - 0.001) {
      assert.ok(Math.abs(p.yaw - yaw) < 2.6 * dt, 'smooth turns through the west and north galleries')
      if (p.z > -galleryZ + 0.001) {
        equal(p.x, -galleryX)
        if (z > 0 && p.z <= 0) {
          equal(p.yaw, 0)
          west = true
        }
      } else if (x < 0 && p.x >= 0) {
        assert.ok(west, 'cross the west arcade before turning east')
        equal(p.z, -galleryZ)
        equal(p.yaw, Math.PI / 2)
        north = true
      }
    }
    if (sequence.at(-1) !== placeName()) sequence.push(placeName())
  }
  assert.ok(west && north, 'head north on the west side, then turn right at the northwest corner')
  const expected = [
    '城門前',
    '門前の石段',
    'くぐり戸',
    '大門の間',
    '中庭へのアーチ',
    '西回廊',
    '北回廊',
    '地下への両開き扉',
    '地下への柱廊',
    '柱廊の分岐',
    '左の下り階段',
    '踊り場',
    '左の下り階段',
    '暗い地下通路',
    '地下通路',
  ]
  if (start === 'village') expected.unshift('オルコ村の坂道')
  if (start === 'passage') expected.splice(0, expected.indexOf('中庭へのアーチ'))
  assert.deepEqual(sequence, expected)
  assert.ok(!tour.active && byDoor() && !doorState.open)
  equal(p.yaw, Math.PI / 2 - jailAngle)
  equal(jailLocal(p.x, p.z)[1], door.z)
  equal(p.floor, jailY)
}
startTour('village')
go('stairs')
assert.ok(!tour.active)
startTour('stairs')
for (let t = 0; t < 40 && tour.active; t += 0.05) {
  const before = p.yaw
  advanceTour(0.05)
  assert.ok(Math.abs(p.yaw - before) < 0.12, 'No camera jumps on either turn')
}
assert.ok(!tour.active && byDoor() && doubleDoor.open)
// Both the normal and the slow software clocks must pass through a
// single bright interval and settle before the camera turns to the door.
for (const dt of [1 / 60, 0.21]) {
  startTour('landing')
  vision.update(p, 0, true)
  let flashes = 0,
    peak = 0,
    dark = false
  for (let i = 0; i * dt < 25 && tour.active; i++) {
    advanceTour(dt)
    const before = vision.flare
    vision.update(p, dt)
    if (p.x > foot) equal(vision.night, 0)
    if (vision.night === 1) dark = true
    if (vision.flare > 0 && !before) {
      assert.ok(dark && placeName() === '地下通路')
      flashes++
    }
    peak = Math.max(peak, vision.flare)
    if (byDoor()) equal(vision.night + vision.flare, 0)
  }
  assert.ok(!tour.active && byDoor() && flashes === 1 && peak > 0.9)
}
go('stairs')
const northBays = wings.find((w) => w.name === 'north').bays
equal(axis, northBays[northBays.findIndex((b) => b.landing) + 1].center)
walkTo(0, -galleryZ)
move(0, -6)
assert.ok(p.z > gate.z, 'old entrance is closed')
walkTo(0, -galleryZ)
walkTo(axis, -galleryZ)
move(0, -5)
assert.ok(p.z > gate.z && toggleGate(p))
advanceGate(0.35)
move(0, -1.5)
assert.ok(p.z > gate.z, 'both leaves must clear before walking')
advanceGate(1)
walkTo(axis, gate.z - 0.65)
assert.ok(!toggleGate(p), 'no closing inside the swing')
assert.equal(columns.length, 4)
for (const z of columns) {
  walkTo(axis, z)
  equal(p.floor, low)
  for (const side of [-1, 1]) {
    move(side * 2, 0)
    assert.ok(Math.abs(p.x - axis) < 1, 'solid piers on both sides')
    walkTo(axis, z)
  }
}
for (const side of [-1, 1]) {
  const x = axis + side * 2.55
  for (const z of bayCenters) {
    walkTo(axis, z)
    walkTo(x, z)
    equal(p.floor, low + galleryBay.rise)
    move(side * 2, 0)
    assert.ok(Math.abs(p.x - axis) < galleryBay.wall - 0.22, 'Wall behind raised gallery must be solid')
    walkTo(axis, z)
    equal(p.floor, low)
  }
  walkTo(x, bayCenters.at(-1))
  walkTo(x, bayCenters[0])
  walkTo(axis, bayCenters[0])
}
walkTo(axis, junction)
move(14, 0)
assert.ok(p.x < eastEnd && p.x > eastEnd - 0.32)
assert.equal(placeName(), '右の袋小路')
for (const branch of [farWalk, front]) {
  walkTo(branch.x, junction)
  walkTo(branch.x, joinNorth - 3.875)
  equal(p.floor, branch === front ? low - levels[2] / 2 : low + farWalk.rise * farWalk.steps)
  move(0, -9)
  equal(p.floor, branch === front ? jailY : low + farWalk.rise * farWalk.steps)
  assert.ok(Math.abs(p.z - branch.end) < 1)
  walkTo(branch.x, junction)
}
walkTo(axis, junction)
walkTo(landing, junction)
equal(p.floor, low - levels[1])
walkTo(landing, sideRoom.z)
assert.equal(placeName(), '踊り場の小部屋')
equal(p.floor, low - levels[1])
move(0, 4)
assert.ok(p.z < sideRoom.z + sideRoom.depth / 2)
walkTo(landing, junction)
walkTo(foot, junction)
equal(p.floor, jailY)
walkTo(foot - 2, junction)
move(0, 1.7)
assert.ok(p.z - junction < tunnelHalf - 0.22 && p.z - junction > tunnelHalf - 0.31)
walkTo(foot - 2, junction)
// The end wall forces a left turn first. From south, the gentle
// right turn must finish facing south-west, with the door on our right.
walkTo(...elbow)
equal(p.z, junction)
move(-1, 0)
assert.ok(p.x > elbow[0] - tunnelHalf && p.x < elbow[0] - 0.32)
walkTo(...elbow)
walkTo(...bend)
equal(bend[0], elbow[0])
assert.ok(bend[1] > elbow[1] + 7)
for (const point of arc.slice(1)) walkTo(...point)
const [doorX, doorZ] = jailPoint(...route[1])
equal(Math.atan2(p.x - doorX, doorZ - p.z), Math.PI / 6)
equal(currentLevel(), 0)
equal(jailAngle, Math.PI - turn)
const jx = () => jailLocal(p.x, p.z)[0],
  jz = () => jailLocal(p.x, p.z)[1]
const jailWalk = (x, z) => walkTo(...jailPoint(x, z))
function jailMove(dx, dz) {
  const c = Math.cos(jailAngle),
    s = Math.sin(jailAngle)
  move(c * dx + s * dz, c * dz - s * dx)
}
// Walk up to the bright arch. The exposure should recover while standing
// still and never oscillate if the player takes a single step backwards.
vision.update(p, 0, true)
const along = (distance, dt) => {
  jailWalk(route[0][0], door.z + distance)
  vision.update(p, dt)
}
along(4.5, 0.1)
equal(vision.night, 1)
along(4.1, 0.1)
assert.ok(vision.flare > 0)
for (let i = 0; i < 10; i++) vision.update(p, 0.1)
assert.ok(!vision.update(p, 0.1))
equal(vision.flare + vision.night, 0)
for (const d of [4.6, 4.1, 4.6]) {
  along(d, 0.1)
  equal(vision.flare + vision.night, 0)
}
for (const d of [6, 6.4, 6.9]) along(d, 0.1)
equal(vision.night, 1)
equal(vision.flare, 0)
// Sprint straight at the window. The peephole must be in normal colour.
for (let i = 1; i <= 6; i++) along(6.9 - i * 5.4 * 0.21, 0.21)
equal(vision.flare + vision.night, 0)
console.log('Night vision, high window, stationary exposure, backtracking and sprint passed.')
// Follow the complete path on foot. Test both sides of the swinging door.
jailWalk(...route[0])
equal(p.floor, jailY)
assert.equal(placeName(), '地下通路')
assert.equal(toggleDoor(), false)
assert.ok(route[0][1] - door.z > 9, 'approach corridor should extend past the foot of the stairs')
jailWalk(...route[1])
assert.ok(door.x > jx(), 'door must be on the right after the gentle bend')
jailMove(5, 0)
assert.ok(jx() < door.x && jx() > door.x - 0.4, 'closed panel must stop the player')
assert.equal(peek(), true)
equal(p.yaw, Math.PI / 2 - jailAngle)
equal(jz(), door.z)
assert.ok(atPeephole())
peek()
assert.ok(!atPeephole())
peek()
assert.equal(toggleDoor(), true)
advanceDoor(0.15)
jailMove(2, 0)
assert.ok(jx() < door.x, 'wait for the door to open')
advanceDoor(1)
equal(doorState.progress, 1)
jailWalk(openDoor.x, door.z)
assert.equal(toggleDoor(), false, 'do not close onto a visitor')
jailMove(0, 2)
assert.ok(jz() < openDoor.z && jz() > openDoor.z - 0.4, 'open panel blocks passage through the leaf')
jailWalk(openDoor.x, door.z)
jailWalk(...route[2])
assert.equal(placeName(), '拷問室')
jailMove(6, 0)
assert.ok(jx() < chair.x && jx() > chair.x - 0.62, 'chair must stop the player')
jailWalk(...route[2])
jailWalk(21.43, -45.56)
jailMove(-4, 0)
assert.ok(jx() > 19.6, 'rear room must be separated from the cells')
jailWalk(21.43, door.z)
jailWalk(4.7, door.z)
assert.equal(placeName(), '地下牢')
assert.ok(
  cells.length >= 5 &&
    cells.every((c) => c.z < hall.z && Math.abs(c.front.z - (hall.z - hall.d / 2)) < 0.0001),
)
assert.equal(cells.filter((c) => c.wada).length, 1)
for (const c of cells) {
  jailWalk(c.bars.x, hall.z)
  jailMove(0, -4)
  assert.equal(placeName(), '地下牢')
  const stop = jz() - c.bars.z
  assert.ok(stop > 0.28 && stop < 0.38, 'stop in front of bars')
  jailWalk(c.bars.x, hall.z)
  jailWalk(c.opening.x, hall.z)
  jailWalk(c.opening.x, c.z)
  jailWalk(c.x, c.z)
  assert.equal(placeName(), c.wada ? '和田の牢' : '牢室')
  jailMove(0, -6)
  assert.equal(roomAt(jx(), jz()), c, 'do not cross the rear wall')
  jailWalk(c.x, c.z)
  jailWalk(c.opening.x, c.z)
  jailWalk(c.opening.x, hall.z)
}
for (const [object, x] of [
  [desk, desk.x + 0.91],
  [seat, seat.x],
]) {
  assert.ok(object.z > hall.z, 'watch desk and chair belong on the right on entry')
  jailWalk(x, hall.z)
  jailMove(0, 4)
  assert.ok(Math.abs(jz() - (object.z - object.d / 2 - 0.23)) < 0.07)
  jailWalk(x, hall.z)
}
jailWalk(4.24, hall.z)
assert.equal(toggleDoor(), true)
advanceDoor(1)
jailMove(-6, 0)
assert.ok(jx() > door.x && jx() < door.x + 0.4)
jailWalk(4.24, hall.z)
assert.equal(toggleDoor(), true)
advanceDoor(1)
jailWalk(...route[1])
jailWalk(...route[0])
for (const point of [...descentPath].reverse()) walkTo(...point)
walkTo(axis, -galleryZ)
console.log(
  'North double doors, four pairs of piers, both stairways, side room, dead end and curved passage passed.',
)
// The north gallery is usable below the upper landing, from either side.
walkTo(0, -galleryZ)
equal(p.floor, low)
move(0, 6)
assert.ok(p.z < flight.top, 'no walking through the back of the upper stair')
walkTo(0, -galleryZ)
walkTo(-galleryX, -galleryZ)
// The pier beside the west bridge obscures the old straight shortcut.
walkTo(-galleryX, pool.z)
move(2, 0)
assert.ok(p.x < -halfWidth, 'the bridge is behind the edge of a pier')
const bayZ = -wings[3].bays[3].center
walkTo(-galleryX, pool.z)
walkTo(-galleryX, bayZ)
walkTo(-8.38, bayZ)
walkTo(-8.38, pool.z)
walkTo(0, pool.z)
equal(p.floor, pool.rise)
assert.ok(Math.abs(halfLength / halfWidth - 342 / 201) < 0.02)
assert.ok(Math.abs((halfLength - pool.z) / (2 * halfLength) - 94 / 342) < 0.01)
assert.ok(lawn.south < pool.z - pool.rz && lawn.north > flight.foot)
assert.ok(palms.length === 2 && palms.every(([, z]) => z < lawn.south && z > lawn.north))
assert.ok(trees.every(([x, z]) => z < flight.foot && Math.abs(x) > flight.half))
// Each bridge works in both directions. The rim and pier rails remain solid.
for (const s of [-1, 1]) {
  walkTo(s * 8.38, pool.z)
  equal(p.floor, 0)
  walkTo(s * 5, pool.z)
  move(0, 3 * s)
  assert.ok(Math.abs(p.z - pool.z) < pool.bridge)
  walkTo(0, pool.z)
  walkTo(0, pool.z + 7.8 * s)
  equal(p.floor, 0)
  walkTo(0, pool.z + 5 * s)
  move(3 * s, 0)
  assert.ok(Math.abs(p.x) < pool.bridge)
  walkTo(0, pool.z)
}
walkTo(0, pool.z + 8.02)
walkTo(-3, p.z)
move(0, -5)
assert.ok(p.z > pool.z + pool.rz)
walkTo(-3, pool.z + 8.02)
walkTo(0, p.z)
walkTo(0, -5)
move(3, 0)
assert.ok(p.x < lawn.inner)
walkTo(0, -5)
// The only upper flight is ahead on the path, between the two trees.
walkTo(flight.x, -galleryZ)
equal(p.floor, high)
assert.equal(currentLevel(), 2)
for (const [x, z] of [
  [galleryX, -galleryZ],
  [galleryX, galleryZ],
  [8, galleryZ],
  [-galleryX, galleryZ],
  [-galleryX, -galleryZ],
  [flight.x, -galleryZ],
]) {
  walkTo(x, z)
  equal(p.floor, high)
  if (x === 8) {
    move(0, -6)
    assert.ok(p.z > halfLength, 'no opening where the southeast stair was removed')
    walkTo(x, z)
  }
}
walkTo(flight.x, -10.6)
equal(p.floor, 0)
walkTo(0, pool.z)
equal(p.floor, pool.rise)
go('water')
equal(p.floor, pool.rise)
assert.equal(placeName(), '水盤のテラス')
console.log(
  places.length,
  'destinations, all five cells, grilles, chamber route both ways, stairs, guided walk, both directions through the southwest gate and terrace passed.',
)

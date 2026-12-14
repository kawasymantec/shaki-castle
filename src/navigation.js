import {
  approachWalkable,
  clearsWalls,
  inPassage,
  passageY,
  outsideY,
  path,
  wicket,
  street,
  stepEnd,
  corner,
  hall,
  hallExit,
  localPoint,
  worldPoint,
} from './approach-plan.js'
import { barriers, roomAt, door, openDoor } from './cellar-plan.js'
import { clamp, min, max, abs, PI, cos, sin } from './build.js'
import { low, high } from './court.js'
import { room as watch, videoDesk, watchDoor, watchWalkable, insideWatch } from './watch-plan.js'
import {
  wings,
  mouth,
  supports,
  halfWidth,
  halfLength,
  galleryX,
  pool,
  lawn,
  insetAt,
  trees,
  lights,
  flight,
} from './court-plan.js'

function approachPlace(id, title, coords, yaw, pitch, level = 3) {
  const [x, z] = coords
  return { id, level, title, x, z, yaw: yaw - corner.angle, pitch }
}
// Two close-up views share the gate marker on the floor plan.
export const domeView = approachPlace('dome', 'ドーム天井', worldPoint(0, hall.z + 2.67), 0, 0.826, 1)
export const passageView = approachPlace(
  'passage',
  '中庭へのアーチ',
  worldPoint(-0.39, hallExit + 1.44),
  0.138,
  -0.011,
  1,
)
export const watchEntrance = {
  id: 'watchdoor',
  level: 1,
  title: '監視室の前',
  x: watch.x,
  z: watch.front - 2.79,
  yaw: PI,
  pitch: -0.16,
}
export const watchViews = [
  { id: 'watch', level: 1, title: '監視室の入口', x: watch.x, z: watch.front + 0.36, yaw: PI, pitch: -0.177 },
  {
    id: 'mixer',
    level: 1,
    title: 'ミキサーと無線機',
    x: watch.x + 0.12,
    z: watch.front + 2.43,
    yaw: PI - 0.088,
    pitch: -0.36,
  },
  {
    id: 'tea',
    level: 1,
    title: 'やかんとグラス',
    x: watch.x + 0.34,
    z: watch.front + 2.54,
    yaw: PI / 2,
    pitch: -0.56,
  },
]
export const places = [
  approachPlace('entrance', '城門前', path[1], 0, 0.16),
  approachPlace('village', 'オルコ村の坂道', path[0], 0, 0.093),
  approachPlace('well', '井戸の前', worldPoint(1.08, 49.98), 0.62, -0.025),
  { id: 'garden', level: 1, title: '中庭', x: -8.97, z: 16.19, yaw: 0.711, pitch: -0.045 },
  { id: 'water', level: 1, title: '水盤のテラス', x: 0, z: pool.z + 1.87, yaw: 0, pitch: 0.014 },
  { id: 'arch', level: 1, title: '石の回廊', x: galleryX, z: 17.49, yaw: 0, pitch: -0.093 },
  approachPlace('gate', '大門の間', worldPoint(-0.42, 28.94), 0.066, 0.11, 1),
  { id: 'stairs', level: 1, title: '地下への階段', x: 0, z: -18.9, yaw: 0, pitch: -0.29 },
  {
    id: 'monitor',
    level: 1,
    title: '監視室',
    x: watch.x + 0.68,
    z: watch.front + videoDesk.d,
    yaw: -PI / 2,
    pitch: -0.2,
  },
  { id: 'view', level: 2, title: '二階の回廊', x: -galleryX, z: 17.43, yaw: 0, pitch: -0.107 },
  { id: 'north', level: 2, title: '北のバルコニー', x: -8.25, z: -18.48, yaw: PI - 0.446, pitch: -0.246 },
  { id: 'corridor', level: 0, title: '地下通路', x: 0, z: -30.85, yaw: 0.035, pitch: -0.04 },
  { id: 'door', level: 0, title: '牢屋の扉', x: -0.79, z: door.z, yaw: PI / 2, pitch: -0.084 },
  { id: 'jail', level: 0, title: '地下牢', x: 3.06, z: -43.48, yaw: 1.55, pitch: -0.087 },
  { id: 'cell', level: 0, title: '牢室', x: 10.43, z: -49, yaw: 3.42, pitch: -0.085 },
  { id: 'wada', level: 0, title: '和田の牢', x: 17.45, z: -48.72, yaw: 3.58, pitch: -0.1 },
  { id: 'chamber', level: 0, title: '拷問室', x: 20.39, z: -43.68, yaw: 1.78, pitch: -0.204 },
]
export const player = { ...places[0], floor: outsideY(localPoint(places[0].x, places[0].z)[1]) }
export const doorState = { open: false, progress: 0 }
export function byDoor() {
  const dx = player.x - door.x
  return Math.abs(player.z - door.z) < 2.4 && Math.abs(dx) < 3.55 && (dx <= -0.3 || dx > door.d + 0.34)
}
const peepholeX = door.x - 0.395
export function atPeephole() {
  return !doorState.open && player.x === peepholeX && player.z === door.z
}
export function peek() {
  if (!byDoor() || player.x > door.x || doorState.open || doorState.progress > 0) return false
  if (atPeephole()) teleport(places.find((d) => d.id === 'door'))
  else Object.assign(player, { x: peepholeX, z: door.z, yaw: PI / 2, pitch: -0.012 })
  return true
}
export function toggleDoor() {
  if (!byDoor() || doorState.progress !== Number(doorState.open)) return false
  doorState.open = !doorState.open
  return true
}
export function advanceDoor(dt) {
  const target = Number(doorState.open)
  if (doorState.progress === target) return false
  doorState.progress = clamp(doorState.progress + Math.sign(target - doorState.progress) * dt * 1.86)
  return true
}
function hitsDoor(x, z) {
  // Keep clear of the swing until the panel rests against the inner wall.
  if (doorState.progress !== Number(doorState.open)) {
    return x > door.x - 0.31 && x < door.x + door.d + 0.32 && abs(z - door.z) < door.d / 2 + 0.33
  }
  const panel = doorState.open ? openDoor : door
  return abs(x - panel.x) < panel.w / 2 + 0.23 && abs(z - panel.z) < panel.d / 2 + 0.23
}
const solids = []
function block(x, z, w, d, target = solids) {
  target.push([x - w / 2 - 0.23, x + w / 2 + 0.23, z - d / 2 - 0.23, z + d / 2 + 0.23])
}
// The piers are long returns, not square posts. Keep the recessed space
// outside each room usable and collide with both sides of every arch.
const gallerySolids = [0, 1].map((level) => {
  const result = []
  for (const wing of wings) {
    const c = Math.round(cos(wing.angle)),
      s = Math.round(sin(wing.angle))
    for (const { x, width, near, far } of supports(wing, level)) {
      const d = (near + far) / 2
      block(
        wing.x + c * x - s * d,
        wing.z - s * x - c * d,
        s ? far - near : width,
        s ? width : far - near,
        result,
      )
    }
  }
  return result
})
for (const [x, z] of lights) for (const s of [-1, 1]) block(s * x, z, 0.28, 0.28)
for (const [x, z] of trees) block(x, z, 1.12, 1.12)
for (const { x, z, w, d } of barriers) block(x, z, w, d)

function stairs(x, z) {
  return abs(x - flight.x) < flight.half + 0.21 && z >= flight.top && z <= flight.foot
}
function floorHeight(x, z) {
  if (x < -halfWidth + 0.74 || z > corner.z) {
    const [, depth] = localPoint(x, z)
    if (depth >= hallExit) return outsideY(depth)
    if (x < mouth.returnX && inPassage(x, z)) return passageY(depth)
    if (x >= mouth.returnX && x < -halfWidth + 0.74 && z >= mouth.north && z <= mouth.south) {
      // The flagstones sit flush with the garden. Only a turn into a
      // transverse arch takes the walker up onto a gallery.
      const toStep = min(z - mouth.north, mouth.south - z)
      const across = clamp((-halfWidth + 0.74 - x) / 0.52)
      return across * (0.014 + (low - 0.014) * clamp(1 - toStep / 0.36))
    }
  }
  if (z < -21.94) return low - clamp((-z - 22.07) / 7.75) * 4.35
  if (stairs(x, z)) return high * clamp((flight.foot - z) / (flight.foot - flight.top))
  const a = abs(x),
    b = abs(z - pool.z)
  const dist = min(halfWidth - a, halfLength - abs(z))
  if (dist < 0.74) return low * clamp((0.74 - dist) / 0.52)
  if (a < pool.bridge || b < pool.bridge || (a < pool.deckX && b < pool.deckZ)) {
    return pool.rise * clamp(1 - max(a - pool.rx, b - pool.rz) / pool.run)
  }
  return 0
}

function gardenWalkable(x, z) {
  const a = abs(x),
    b = abs(z - pool.z)
  if (z >= lawn.north - 0.23 && z <= lawn.south + 0.23) {
    const inset = insetAt(max(z, lawn.north))
    if (a > lawn.inner + inset - 0.23 && a < lawn.outer - inset + 0.23) return false
  }
  // Keep both the open and the filled basin off limits. All four bridges
  // lead to the same platform through gaps in the stone balustrade.
  if (a < pool.rx + 0.2 && b < pool.rz + 0.2) {
    return (
      a < pool.bridge - 0.19 || b < pool.bridge - 0.19 || (a < pool.deckX - 0.37 && b < pool.deckZ - 0.37)
    )
  }
  return true
}

function blocked(parts, x, z) {
  for (const [x1, x2, z1, z2] of parts) if (x > x1 && x < x2 && z > z1 && z < z2) return true
  return false
}

function test(x, z, current) {
  const a = abs(x),
    b = abs(z)
  if (current < 1 && z > halfLength + 3.25 && abs(x - watch.x) < watch.half)
    return watchWalkable(x, z) ? low : undefined
  if (z < -21.25) {
    if (current > 1 || (z > -29.9 ? a > 1.109 : !roomAt(x, z) || hitsDoor(x, z))) return
  } else {
    const [u, v] = localPoint(x, z)
    if (current < 1 && v >= hallExit) {
      if (!approachWalkable(u, v)) return
    } else if (current < 1 && x < mouth.returnX + 0.46) {
      if (!clearsWalls(x, z)) return
      if (!inPassage(x, z) && (z > mouth.south || a > halfWidth + 3.23)) return
    } else if (a > halfWidth + 3.23 || z > halfLength + 3.25) return
  }
  let y = floorHeight(x, z)
  if (stairs(x, z)) {
    if (abs(x - flight.x) > flight.half - 0.35) return
  } else if (current > 2) {
    // Cross the two storeys at the landing only. Ground-floor visitors
    // walk behind this stair to reach the independent cellar entrance.
    const landing = z < flight.top && abs(x - flight.x) < flight.half - 0.35
    if (!landing && a < halfWidth + 0.4 && b < halfLength + 0.39) return
    y = high
  } else if (!gardenWalkable(x, z)) return
  if (abs(y - current) > 0.48) return
  if (blocked(solids, x, z)) return
  if (
    (a > halfWidth - 0.7 || b > halfLength - 0.7) &&
    b < halfLength + 4.1 &&
    a < halfWidth + 4.1 &&
    blocked(gallerySolids[y > 2 ? 1 : 0], x, z)
  )
    return
  return y
}
export function teleport(place) {
  tour.active = false
  // Approaching from the stairs starts with the door closed. An interior
  // shortcut starts with the door open so visitors can also walk back out.
  doorState.open = place.level === 0 && place.x > door.x
  doorState.progress = Number(doorState.open)
  Object.assign(player, place)
  player.floor = place.level === 2 ? high : floorHeight(place.x, place.z)
  watchDoor.open = insideWatch(player)
  watchDoor.progress = Number(watchDoor.open)
}
// Advance the step only by distance actually covered after collisions.
// Fade the last offset to zero without continuing to step in place.
export function createWalkBob() {
  let phase = 0,
    weight = 0
  return (distance, dt, reset = false) => {
    if (reset) phase = weight = 0
    if (distance > 0) {
      phase += distance * 7.6
      weight = min(1, weight + dt / 0.1)
    } else {
      weight = max(0, weight - dt / 0.12)
      if (!weight) phase = 0
    }
    return weight ? 0.022 * weight * sin(phase) : 0
  }
}

export function move(dx, dz) {
  const p = player
  const steps = Math.ceil(Math.hypot(dx, dz) / 0.06)
  for (let i = 0; i < steps; i++) {
    for (let axis = 0; axis < 2; axis++) {
      const x = p.x + (axis ? 0 : dx / steps),
        z = p.z + (axis ? dz / steps : 0)
      // Use the current position after sliding on the first axis.
      const y = test(x, z, p.floor)
      if (y !== undefined) Object.assign(p, { x, z, floor: y })
    }
  }
}
export function placeName() {
  const { x, z, floor: y } = player
  if (insideWatch(player)) return '監視室'
  if (z < -29.56) return roomAt(x, z)?.title ?? '地下通路'
  if (z < -21.42 || (z < -18.7 && abs(x) < 1.17 && y < 2)) return '地下への階段'
  const [u, v] = localPoint(x, z)
  if ((v >= street.start && u > 0.8 && v < 51.5) || (v > 43 && v < street.start && u > 2.15))
    return '井戸の前'
  if (v >= street.start) return 'オルコ村の坂道'
  if (v > stepEnd) return '城門前'
  if (v > 30.12) return '門前の石段'
  if (v > 29.35) return 'くぐり戸'
  if (v > hallExit + 1.55 || (v > hallExit && abs(u) > 1.56)) return '大門の間'
  if (y < 1 && x < -halfWidth && (v > hallExit || inPassage(x, z))) return '中庭へのアーチ'
  if (stairs(x, z)) return '中庭の石階段'
  if (y > 3) return z < -18.2 && abs(x) < halfWidth ? '北のバルコニー' : '二階の回廊'
  if (abs(x) > halfWidth - 0.36 || abs(z) > halfLength - 0.46) return '石の回廊'
  if (abs(x) < pool.rx + 0.16 && abs(z - pool.z) < pool.rz + 0.16) return '水盤のテラス'
  return '中庭'
}
export function currentLevel() {
  return localPoint(player.x, player.z)[1] > wicket.z ? 3 : player.z < -22 ? 0 : player.floor > 2.2 ? 2 : 1
}

// The guided walk uses the same movement and collisions as WASD. Only the
// viewing direction looks ahead around corners. Never jump through a wall.
export const tour = { active: false, distance: 0, segment: 0 }
const lengths = [0]
for (let i = 1; i < path.length; i++) {
  const [x, z] = path[i]
  lengths.push(lengths[i - 1] + Math.hypot(x - path[i - 1][0], z - path[i - 1][1]))
}
function sample(distance) {
  if (distance <= 0) return path[0]
  if (distance >= lengths.at(-1)) return path.at(-1)
  const i = lengths.findIndex((d) => d >= distance)
  const ratio = (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1])
  return path[i - 1].map((coord, k) => coord + (path[i][k] - coord) * ratio)
}
function ease(t) {
  const f = clamp(t)
  return f * f * (3 - 2 * f)
}
export function startTour(fromVillage = false) {
  teleport(places.find((d) => d.id === (fromVillage ? 'village' : 'entrance')))
  tour.segment = fromVillage ? 0 : 1
  tour.distance = lengths[tour.segment]
  tour.active = true
}
export function advanceTour(dt) {
  if (!tour.active) return
  const p = player
  const remaining = lengths.at(-1) - tour.distance
  const v = localPoint(p.x, p.z)[1]
  const slow = (v < 36 && v > 17) || (p.z < -20 && p.z > -30) || remaining < 4
  const target = min(lengths.at(-1), tour.distance + dt * (slow ? 1.75 : 2.85))
  while (tour.distance < target) {
    const next = lengths[tour.segment + 1]
    tour.distance = min(target, next)
    const [x, z] = sample(tour.distance)
    move(x - p.x, z - p.z)
    if (Math.hypot(x - p.x, z - p.z) > 0.001) {
      tour.active = false
      return
    }
    if (tour.distance === next) tour.segment++
  }
  const [x1, z1] = sample(tour.distance - 2.35)
  const [x2, z2] = sample(tour.distance + 2.35)
  const heading = Math.atan2(x2 - x1, z1 - z2)
  const turn = ease(1 - (lengths.at(-1) - tour.distance) / 3.2)
  const glanceAtWell = 0.51 * ease((58 - v) / 7) * ease((v - 45) / 5.2)
  const glanceUp = ease((29.4 - v) / 2.9) * ease((v - hallExit) / 4.5)
  p.yaw = heading + (PI / 2 - heading) * turn + glanceAtWell + glanceUp * 0.24
  // Look up to the portal and down at the treads, level with the peephole on arrival.
  p.pitch =
    0.035 +
    0.62 * glanceUp +
    0.058 * ease((v - 33) / 6) +
    0.067 * ease((v - 32) / 10) * ease((53 - v) / 9) -
    0.24 * glanceAtWell -
    0.16 * ease((34 - v) / 5) * ease((v - 21) / 4) -
    0.416 * ease((-p.z - 18.6) / 4) * ease((31 + p.z) / 3) -
    0.073 * ease((-p.z - 28) / 3) -
    0.046 * turn
  if (tour.distance === lengths.at(-1)) tour.active = false
}

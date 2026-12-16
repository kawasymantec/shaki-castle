import {
  approachWalkable,
  clearsWalls,
  inPassage,
  passageY,
  outsideY,
  path,
  vestibulePath,
  wicket,
  street,
  stepEnd,
  corner,
  hall,
  hallExit,
  localPoint,
  worldPoint,
} from './approach-plan.js'
import {
  levels,
  axis,
  bayCenters,
  gate,
  gateSide,
  doubleDoor,
  advanceGate,
  depthBelow,
  descentName,
  junction,
  landing,
  foot,
  sideRoom,
  front,
  farWalk,
  eastEnd,
  jailPoint,
  jailLocal,
  jailAngle,
  passageX,
  passageZ,
  elbow,
  bend,
  arc,
  turn,
} from './descent-plan.js'
import { barriers, roomAt, door, openDoor, prisonRoom } from './cellar-plan.js'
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
  galleryZ,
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
function prisonView(id, title, x, z, yaw, pitch) {
  const [wx, wz] = jailPoint(x, z)
  return { id, title, level: 0, x: wx, z: wz, yaw: yaw - jailAngle, pitch }
}
export const descentViews = [
  {
    id: 'fork',
    pin: [axis, junction],
    level: 5,
    title: '柱廊の分岐',
    x: axis,
    z: junction + 1.83,
    yaw: 0,
    pitch: -0.102,
  },
  {
    id: 'landing',
    pin: [landing, junction - 0.31],
    level: 5,
    title: '踊り場',
    x: landing,
    z: junction,
    yaw: -2.328,
    pitch: -0.19,
  },
  {
    id: 'side-room',
    pin: [landing, sideRoom.z + 0.64],
    level: 5,
    title: '踊り場の小部屋',
    x: sideRoom.x,
    z: sideRoom.z - 0.58,
    yaw: PI - 0.39,
    pitch: -0.13,
  },
  {
    id: 'dead-end',
    pin: [eastEnd - 1.7, junction],
    level: 5,
    title: '右の袋小路',
    x: axis + 2.48,
    z: junction,
    yaw: PI / 2,
    pitch: -0.095,
  },
  {
    id: 'ahead',
    pin: [front.x - 0.32, front.end + 3.79],
    level: 5,
    title: '正面の階段',
    x: front.x,
    z: junction,
    yaw: 0,
    pitch: -0.38,
  },
  {
    id: 'beyond',
    pin: [farWalk.x + 0.37, farWalk.end + 2],
    level: 5,
    title: '階段脇の通路',
    x: farWalk.x,
    z: junction,
    yaw: 0,
    pitch: -0.144,
  },
  {
    id: 'dark',
    level: 5,
    title: '暗い地下通路',
    x: foot - 0.512,
    z: junction,
    yaw: -PI / 2 - 0.137,
    pitch: -0.085,
  },
  {
    id: 'bend',
    pin: arc[4],
    level: 5,
    title: '右に曲がる所',
    x: bend[0],
    z: bend[1] - 1.2,
    yaw: -PI + turn * 0.43,
    pitch: -0.102,
  },
]
// Link directly to courtyard details without adding pins to the floor plan.
export const courtDetails = [
  {
    id: 'railing',
    title: '水盤の石の透かし彫り',
    level: 1,
    x: -0.471,
    z: pool.z - pool.deckZ - 1.686,
    yaw: -2.501,
    pitch: -0.464,
  },
  {
    id: 'trees',
    title: '北回廊から見た中庭の木',
    level: 1,
    x: axis - 0.055,
    z: gate.z + 0.34,
    yaw: PI - 0.023,
    pitch: -0.031,
  },
  {
    id: 'paving',
    title: '西回廊の敷石',
    level: 1,
    x: -galleryX + 0.25,
    z: pool.z - 0.65,
    yaw: -0.13,
    pitch: -0.54,
  },
  {
    id: 'stone-stairs',
    title: '中庭の石階段',
    level: 1,
    x: flight.x + 0.39,
    z: flight.foot + 0.94,
    yaw: -0.109,
    pitch: 0.064,
  },
]
export const descentDetails = [
  {
    id: 'after-turn',
    title: '左折後の格子',
    level: 5,
    x: elbow[0],
    z: elbow[1] + 2.364,
    yaw: -PI,
    pitch: -0.109,
  },
  {
    id: 'sash',
    title: '突き当たりのアーチ窓',
    level: 5,
    x: elbow[0] + 3.122,
    z: junction,
    yaw: -PI / 2 - 0.045,
    pitch: -0.092,
  },
  { id: 'north-door', title: '北回廊の扉', level: 1, x: axis - 0.704, z: -18.041, yaw: -0.01, pitch: -0.017 },
  {
    id: 'bays',
    title: '柱廊の三連アーチ',
    level: 5,
    x: axis + 2.36,
    z: bayCenters[1],
    yaw: -PI / 2,
    pitch: -0.138,
  },
  {
    id: 'look-up',
    title: '階段下から見上げる',
    level: 5,
    x: foot + 0.38,
    z: junction,
    yaw: PI / 2,
    pitch: 0.418,
  },
  {
    id: 'flight',
    title: '左階段の上から',
    level: 5,
    x: landing - 0.38,
    z: junction,
    yaw: -PI / 2,
    pitch: -0.315,
  },
  prisonView('window', '明かり取りの窓', passageX, door.z + 1.55, 0, 0.055),
  { id: 'colonnade', level: 5, title: '地下への柱廊', x: axis, z: gate.z - 3.74, yaw: 0, pitch: -0.068 },
  { id: 'left', level: 5, title: '左の下り階段', x: axis, z: junction, yaw: -PI / 2, pitch: -0.34 },
  {
    id: 'elbow',
    level: 5,
    title: '突き当たり',
    x: elbow[0] + 0.967,
    z: elbow[1],
    yaw: -PI * 0.663,
    pitch: -0.108,
  },
]
export const places = [
  approachPlace('entrance', '城門前', path[1], 0, 0.16),
  approachPlace('village', 'オルコ村の坂道', path[0], 0, 0.093),
  approachPlace('well', '井戸の前', worldPoint(1.08, 49.98), 0.62, -0.025),
  { id: 'garden', level: 1, title: '中庭', x: -8.97, z: 16.19, yaw: 0.711, pitch: -0.045 },
  { id: 'water', level: 1, title: '水盤のテラス', x: 0, z: pool.z + 1.87, yaw: 0, pitch: 0.014 },
  { id: 'west', level: 1, title: '西回廊', x: -galleryX, z: pool.z, yaw: 0, pitch: -0.093 },
  { id: 'arch', level: 1, title: '東回廊', x: galleryX, z: 17.49, yaw: 0, pitch: -0.093 },
  approachPlace('gate', '大門の間', worldPoint(-0.42, 28.94), 0.066, 0.11, 1),
  { id: 'stairs', level: 1, title: '地下への両開き扉', x: axis, z: -galleryZ, yaw: 0, pitch: -0.027 },
  ...descentViews,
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
  prisonView('corridor', '地下通路', passageX, passageZ - 0.83, 0, -0.07),
  prisonView('door', '牢屋の扉', passageX, door.z, PI / 2, -0.084),
  prisonView('jail', '地下牢', 3.03, -42.96, 0.957, -0.198),
  prisonView('cell', '牢室', 10.43, -49, 3.42, -0.085),
  prisonView('wada', '和田の牢', 17.45, -48.72, 3.58, -0.1),
  prisonView('chamber', '拷問室', 20.39, -43.68, 1.78, -0.204),
]
export const player = { ...places[0], floor: outsideY(localPoint(places[0].x, places[0].z)[1]) }
export const doorState = { open: false, progress: 0 }
export function byDoor() {
  const [x, z] = jailLocal(player.x, player.z)
  const dx = x - door.x
  return Math.abs(z - door.z) < 2.14 && Math.abs(dx) < 3.55 && (dx <= -0.3 || dx > door.d + 0.34)
}
const peepholeX = door.x - 0.395
export function outsideCell() {
  return jailLocal(player.x, player.z)[0] < door.x
}
export function atPeephole() {
  const [x, z] = jailLocal(player.x, player.z)
  return !doorState.open && Math.hypot(x - peepholeX, z - door.z) < 0.00001
}
export function peek() {
  if (!byDoor() || !outsideCell() || doorState.open || doorState.progress > 0) return false
  if (atPeephole()) teleport(places.find((d) => d.id === 'door'))
  else Object.assign(player, prisonView('door', '牢屋の扉', peepholeX, door.z, PI / 2, -0.012))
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
const prisonSolids = []
for (const { x, z, w, d } of barriers) block(x, z, w, d, prisonSolids)

function stairs(x, z) {
  return abs(x - flight.x) < flight.half + 0.21 && z >= flight.top && z <= flight.foot
}
function below(x, z, collide = false) {
  const [u, v] = jailLocal(x, z)
  if (roomAt(u, v)) {
    if (collide && (hitsDoor(u, v) || blocked(prisonSolids, u, v))) return
    return low - levels[2]
  }
  const depth = depthBelow(x, z)
  if (depth !== undefined) return low - depth
}
export function floorHeight(x, z) {
  if (z < -21.25 || prisonRoom(x, z)) return below(x, z)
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

export function test(x, z, current) {
  const a = abs(x),
    b = abs(z)
  if (current < 1 && z > halfLength + 3.25 && abs(x - watch.x) < watch.half)
    return watchWalkable(x, z) ? low : undefined
  if (z < -21.25 || prisonRoom(x, z)) {
    if (current > 1) return
    const h = below(x, z, true)
    if (h !== undefined && abs(current - h) < 0.48) return h
    return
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
  // Open only the doors that are behind the chosen destination.
  doubleDoor.open = place.level === 0 || place.level === 5
  doubleDoor.progress = Number(doubleDoor.open)
  doorState.open = place.level === 0 && jailLocal(place.x, place.z)[0] > door.x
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

export function move(dx, dz, permitted) {
  const p = player
  const steps = Math.ceil(Math.hypot(dx, dz) / 0.06)
  // Slide along the cell walls in their own axes. This preserves the
  // narrow clearance at the turn, grilles and peephole.
  const c = cos(jailAngle),
    s = sin(jailAngle)
  for (let i = 0; i < steps; i++) {
    const local = prisonRoom(p.x, p.z)
    const du = local ? c * dx - s * dz : dx,
      dv = local ? s * dx + c * dz : dz
    for (const axis of [0, 1]) {
      const u = axis ? 0 : du / steps,
        v = axis ? dv / steps : 0
      const x = p.x + (local ? c * u + s * v : u)
      const z = p.z + (local ? c * v - s * u : v)
      const y = test(x, z, p.floor)
      if (y !== undefined && (!permitted || permitted(x, z, y))) Object.assign(p, { x, z, floor: y })
    }
  }
}
export function placeName() {
  const { x, z, floor: y } = player
  if (insideWatch(player)) return '監視室'
  const prison = prisonRoom(x, z)
  if (prison) return prison.title
  if (z < -21.25) return descentName(x, z)
  if (gateSide(player)) return '地下への両開き扉'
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
  if (abs(z) > halfLength - 0.46) return z < 0 ? '北回廊' : '南回廊'
  if (abs(x) > halfWidth - 0.36) return x < 0 ? '西回廊' : '東回廊'
  if (abs(x) < pool.rx + 0.16 && abs(z - pool.z) < pool.rz + 0.16) return '水盤のテラス'
  return '中庭'
}
export function currentLevel() {
  if (prisonRoom(player.x, player.z)) return 0
  if (player.z < gate.z) return 5
  return localPoint(player.x, player.z)[1] > wicket.z ? 3 : player.floor > 2.2 ? 2 : 1
}

// The guided walk uses the same movement and collisions as WASD. Only the
// viewing direction looks ahead around corners. Never jump through a wall.
export const tour = { active: false, distance: 0, start: 0, segment: 0 }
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
export function startTour(start = 'entrance') {
  if (start === 'passage') {
    // Use the waypoint beneath the timber ceiling so the left turn is visible.
    const [x, z] = worldPoint(...vestibulePath.at(-2))
    teleport({ ...passageView, x, z })
  } else teleport(places.find((d) => d.id === start))
  tour.segment = path.findIndex(([x, z]) => x === player.x && z === player.z)
  tour.start = tour.distance = lengths[tour.segment]
  // The short walk begins one pace outside the arcade. Keep the map
  // destination close enough to operate the doors immediately.
  tour.entering = start === 'stairs'
  if (tour.entering) teleport(descentDetails.find((d) => d.id === 'north-door'))
  tour.active = true
}
export function advanceTour(dt) {
  if (!tour.active) return
  const p = player
  if (tour.entering) {
    const [x, z] = path[tour.segment]
    const distance = Math.hypot(x - p.x, z - p.z)
    const step = Math.min(distance, dt * 1.39)
    if (distance > 0) move(((x - p.x) * step) / distance, ((z - p.z) * step) / distance)
    tour.entering = Math.hypot(x - p.x, z - p.z) > 0.0001
    return
  }
  const remaining = lengths.at(-1) - tour.distance
  const v = localPoint(p.x, p.z)[1]
  if (gateSide(p) && p.z < gate.z + 2.54 && doubleDoor.progress < 1) {
    doubleDoor.open = true
    advanceGate(dt)
    p.yaw *= Math.exp(-dt * 6)
    return
  }
  const slow = (v < 36 && v > 17) || p.z < -18 || remaining < 4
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
  const look = 2.35
  const [x1, z1] = sample(Math.max(tour.distance - look, tour.start))
  const [x2, z2] = sample(tour.distance + look)
  let heading = Math.atan2(x2 - x1, z1 - z2)
  // Finish the turn from the north arcade before pausing at the doors.
  // Otherwise the sample behind us still faces east when the walk resumes.
  if (p.floor >= 0 && p.z < -halfLength && p.z > gate.z) heading *= ease(abs(p.x - axis) / look)
  // The southbound stretch sits between two negative bearings.
  if (heading === PI && p.floor < -3) heading = -PI
  const facingDoor = ease(1 - (lengths.at(-1) - tour.distance) / 2.6)
  const glanceAtWell = 0.51 * ease((58 - v) / 7) * ease((v - 45) / 5.2)
  const glanceUp = ease((29.4 - v) / 2.9) * ease((v - hallExit) / 4.5)
  // Briefly glance through the left opening while crossing the landing.
  const glanceAtRoom = p.z < -30 ? ease(1 - Math.abs(p.x - landing) / 2.22) : 0
  p.yaw =
    heading -
    glanceAtRoom * 0.76 +
    (PI / 2 - jailAngle - heading) * facingDoor +
    glanceAtWell +
    glanceUp * 0.24
  if (tour.distance === lengths.at(-1)) tour.active = false
  if (p.z < -18.6 || p.floor < -3) {
    const drop = p.floor - floorHeight(x2, z2)
    const slope = Number.isFinite(drop) ? clamp(drop / 1.3) : 0
    const glanceAtWindow = ease((9 - remaining) / 5) * (1 - facingDoor)
    p.pitch = -0.086 - 0.32 * slope + 0.16 * glanceAtWindow
    return
  }
  // Look up to the portal before crossing the vestibule.
  p.pitch =
    0.035 +
    0.62 * glanceUp +
    0.058 * ease((v - 33) / 6) +
    0.067 * ease((v - 32) / 10) * ease((53 - v) / 9) -
    0.24 * glanceAtWell -
    0.16 * ease((34 - v) / 5) * ease((v - 21) / 4) -
    0.121 * ease((-p.z - 16.5) / 2.1)
}

import {
  approachWalkable,
  outsideY,
  path,
  wicket,
  street,
  stepEnd,
  corner,
  localPoint,
  worldPoint,
} from './approach-plan.js'
import { barriers, roomAt, door, openDoor } from './cellar-plan.js'
import { clamp, min, max, abs, PI, cos, sin } from './build.js'
import { low, high, step, wings } from './court.js'

function approachPlace(id, title, coords, yaw, pitch, level = 3) {
  const [x, z] = coords
  return { id, level, title, x, z, yaw: yaw - corner.angle, pitch }
}
export const places = [
  approachPlace('entrance', '城門前', path[1], 0, 0.16),
  approachPlace('village', 'オルコ村の坂道', path[0], 0, 0.093),
  approachPlace('well', '井戸の前', worldPoint(1.08, 49.98), 0.62, -0.025),
  { id: 'garden', level: 1, title: '中庭', x: -10.86, z: 5.28, yaw: 1.05, pitch: 0.105 },
  { id: 'water', level: 1, title: '水上テラス', x: 0.03, z: 1.8, yaw: 0.12, pitch: 0.08 },
  { id: 'arch', level: 1, title: '石の回廊', x: 16.03, z: 15.2, yaw: 0, pitch: 0.038 },
  approachPlace('gate', '大門の間', worldPoint(-0.78, 28.93), 0.21, -0.071, 1),
  { id: 'stairs', level: 1, title: '地下への階段', x: 0, z: -18.9, yaw: 0, pitch: -0.29 },
  { id: 'view', level: 2, title: '二階の回廊', x: -14.78, z: 8.26, yaw: 1.08, pitch: -0.195 },
  { id: 'north', level: 2, title: '北のバルコニー', x: 0, z: -18.76, yaw: PI, pitch: -0.29 },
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
function block(x, z, w, d) {
  solids.push([x - w / 2 - 0.23, x + w / 2 + 0.23, z - d / 2 - 0.23, z + d / 2 + 0.23])
}
for (const [x, z, a, n] of wings) {
  const right = cos(a),
    out = sin(a)
  for (let i = -n / 2; i <= n / 2; i++) {
    block(x + right * i * 4, z - out * i * 4, 0.753, 0.753)
    block(x + right * i * 4 - out * 3.55, z - out * i * 4 - right * 3.55, 0.57, 0.57)
  }
}
for (const s of [-1, 1]) {
  for (let j of [-1, 1]) {
    block(7.416 * s, 5.8 * j, 0.28, 0.28)
    block((s === j ? 9.76 : 7.46) * s, 14.92 * j, 0.28, 0.28)
    block(4.2 * s, 10.81 * j, 5.82, 9.26)
    block(2.2 * s, 17.22 * j, 0.65, 0.65)
    block(13.29 * s, 2.23 * j, 0.71, 0.71)
  }
}
for (const { x, z, w, d } of barriers) block(x, z, w, d)

function stairs(x, z) {
  return abs(x - 8 * Math.sign(z)) < 1.4 && abs(z) > 9.96 && abs(z) < 18.47
}
function floorHeight(x, z) {
  const a = abs(x),
    b = abs(z)
  if (z > 19 && x > 14) return outsideY(localPoint(x, z)[1])
  if (z < -21.94) return low - clamp((-z - 22.07) / 7.75) * 4.35
  if (stairs(x, z)) return low + clamp((b - 10.07) / 7.44) * step
  if (a > 13.48 || b > 17.48) return low
  if (a < 7.8 && b < 6.33 && ((a < 3.25 && b < 2.78) || a < 1 || b < 1)) {
    return 0.53 * clamp(min(7.8 - a, 6.33 - b) / 0.956)
  }
  return 0
}

function test(x, z, current) {
  const a = abs(x),
    b = abs(z)
  if (z < -21.25) {
    if (current > 1 || (z > -29.9 ? a > 1.109 : !roomAt(x, z) || hitsDoor(x, z))) return
  } else {
    const [u, v] = localPoint(x, z)
    if (v > corner.join && current < 1) {
      if (!approachWalkable(u, v)) return
    } else if (a > 17.23 || z > 21.25) return
  }
  let y = floorHeight(x, z)
  if (stairs(x, z)) {
    if (abs(x - 8 * Math.sign(z)) > 0.851) return
  } else if (current > 2) {
    if (a < 14.4 && b < 18.39) return
    y = high
  } else {
    if (a < 6.75 && b < 5.3 && a > 0.71 && b > 0.71 && !(a < 2.69 && b < 2.18)) return
    if (a > 2.07 && a < 3.12 && b < 2.66 && b > 0.72) return
  }
  if (abs(y - current) > 0.48) return
  for (const [x1, x2, z1, z2] of solids) {
    if (x > x1 && x < x2 && z > z1 && z < z2) return
  }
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
  if (z < -29.56) return roomAt(x, z)?.title ?? '地下通路'
  if (z < -21.42 || (z < -18.7 && abs(x) < 1.17 && y < 2)) return '地下への階段'
  const [u, v] = localPoint(x, z)
  if ((v >= street.start && u > 0.8 && v < 51.5) || (v > 43 && v < street.start && u > 2.15))
    return '井戸の前'
  if (v >= street.start) return 'オルコ村の坂道'
  if (v > stepEnd) return '城門前'
  if (v > 30.12) return '門前の石段'
  if (v > 29.35) return 'くぐり戸'
  if (v > 22.15) return '大門の間'
  if (v > 18.2 && y < 1) return '中庭へのアーチ'
  if (stairs(x, z)) return '外階段'
  if (y > 3) return z < -18.2 && abs(x) < 3.6 ? '北のバルコニー' : '二階の回廊'
  if (abs(x) > 13.64 || abs(z) > 17.54) return '石の回廊'
  if (abs(x) < 6.75 && abs(z) < 5.34) return '水上テラス'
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
  p.yaw = heading + (PI / 2 - heading) * turn + glanceAtWell
  // Look up to the portal and down at the treads, level with the peephole on arrival.
  p.pitch =
    0.035 +
    0.058 * ease((v - 33) / 6) +
    0.067 * ease((v - 32) / 10) * ease((53 - v) / 9) -
    0.24 * glanceAtWell -
    0.16 * ease((34 - v) / 5) * ease((v - 21) / 4) -
    0.416 * ease((-p.z - 18.6) / 4) * ease((31 + p.z) / 3) -
    0.073 * ease((-p.z - 28) / 3) -
    0.046 * turn
  if (tour.distance === lengths.at(-1)) tour.active = false
}

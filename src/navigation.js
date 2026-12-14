import { barriers, roomAt, door, openDoor } from './cellar-plan.js'
import { clamp, min, max, abs, PI, cos, sin } from './build.js'
import { low, high, step, wings } from './court.js'

export const places = [
  { id: 'garden', level: 1, title: '中庭', x: -10.86, z: 5.28, yaw: 1.05, pitch: 0.105 },
  { id: 'water', level: 1, title: '水上テラス', x: 0.03, z: 1.8, yaw: 0.12, pitch: 0.08 },
  { id: 'arch', level: 1, title: '石の回廊', x: 15.98, z: 15.2, yaw: 0, pitch: 0.038 },
  { id: 'gate', level: 1, title: '大門の間', x: 0, z: 22.91, yaw: PI, pitch: 0.135 },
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
export const player = { ...places[0], floor: 0 }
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
  } else if (z > 21.25) {
    if (current > 1 || z > 29.34 || a > (z > 23.94 ? 4.13 : 1.0)) return
  } else if (a > 17.23) return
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
  if (z > 21.38) return '大門の間'
  if (stairs(x, z)) return '外階段'
  if (y > 3) return z < -18.2 && abs(x) < 3.6 ? '北のバルコニー' : '二階の回廊'
  if (abs(x) > 13.64 || abs(z) > 17.54) return '石の回廊'
  if (abs(x) < 6.75 && abs(z) < 5.34) return '水上テラス'
  return '中庭'
}
export function currentLevel() {
  return player.z < -22 ? 0 : player.floor > 2.2 ? 2 : 1
}

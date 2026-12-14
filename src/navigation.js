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
  { id: 'jail', level: 0, title: '地下牢', x: 0, z: -30.46, yaw: 0.033, pitch: 0.035 },
  { id: 'cell', level: 0, title: '牢室', x: 3.43, z: -32.01, yaw: 0.56, pitch: -0.42 },
]
export const player = { ...places[0], floor: 0 }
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
  for (let i = 0; i < 3; i++) {
    const center = -33.25 - 4.3 * i
    const open = s === -1 ? i === 1 : i !== 1
    block(s * 1.69, center - (open ? 0.659 * s : 0), 0.098, open ? 2.64 : 4.3)
    if (open) block(s * 2.31, center + s * 0.707, 1.27, 0.08)
    block(3.68 * s, center + 2.15, 4.32, 0.39)
    block(4.862 * s, center - 0.75 * s, 1.06, 2.12)
    block(4.46 * s, center + 1.44 * s, 0.34, 0.34)
    block(1.69 * s, center - 2.15, 0.635, 0.57)
    block(1.69 * s, center + 2.15, 0.635, 0.57)
  }
}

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
    if (current > 1 || z < -43.56 || a > (z < -31.14 ? 5.24 : 1.109)) return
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
  if (z < -29.56) return abs(x) > 1.73 ? '牢室' : '地下牢'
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

import { wings, halfLength, gallery } from './court-plan.js'

// X east, -Z north. Keep the upper landing where it is. The two leaves
// belong to the next bay east of the former entrance.
const north = wings.find((w) => w.name === 'north').bays
export const entry = north[north.findIndex((b) => b.landing) + 1]
export const gate = { x: entry.center, z: -halfLength - gallery.wall - 0.34, half: 0.79, height: 2.09 }
export const columns = [-23.92, -26.59, -29.26, -31.93]
// Four stone piers frame three raised, interconnected side bays.
export const galleryBay = { pier: 1.53, thickness: 0.62, wall: 3.54, rise: 0.414, tread: 0.255 }
export const platformEdge = galleryBay.pier - galleryBay.thickness / 2
export const bayCenters = columns.slice(1).map((z, i) => (z + columns[i]) / 2)
export const axis = gate.x
export const junction = -34.55
export const aisle = 2.12,
  reach = 1.25
export const joinSouth = junction + reach,
  joinNorth = junction - reach
export const eastEnd = axis + 9.22
export const westTop = axis - aisle
export const landingStart = westTop - 3.72,
  landingEnd = landingStart - 2.16,
  foot = landingEnd - 4.03
export const landing = (landingStart + landingEnd) / 2
// Both flights and the landing share a clear width, independent of the cross aisle.
const stairScale = 2 / 3
export const westHalf = reach * stairScale
export const roomEntryZ = junction + westHalf
export const sideRoom = { x: landing, z: roomEntryZ + 1.66, half: 1.74, depth: 3.32 }
export const front = { x: axis - 0.89, half: 1.1 * stairScale, end: joinNorth - 7.75 }
export const farWalk = {
  x: axis + 1.01,
  half: 0.89,
  end: joinNorth - 9.25,
  steps: 4,
  rise: 0.147,
  tread: 0.34,
}
export const stairRise = 0.174
export const levels = [0, 12 * stairRise, 25 * stairRise]
export const tunnelHalf = 0.66

// Walk west to the end wall, turn left (south), then follow a 30°
// right-hand arc. Keep all three straight runs and the original radius.
export const elbow = [foot - 5.4, junction]
export const turn = Math.PI / 6
const radius = 3.6
export const bend = [elbow[0], junction + 7.3]
export const arc = Array.from({ length: 9 }, (_, i) => {
  const a = (turn * i) / 8
  return [bend[0] - radius * (1 - Math.cos(a)), bend[1] + radius * Math.sin(a)]
})
export const tunnel = [[foot, junction], elbow, ...arc]
const arcEnd = arc.at(-1)

// Preserve the dimensions of the existing prison. Local +X is now to
// the right of a person walking the last stretch towards its door.
export const jailAngle = Math.PI - turn
const c = Math.cos(jailAngle),
  s = Math.sin(jailAngle)
export const passageX = 0.78,
  passageZ = -33.8
export function jailPoint(x, z) {
  return [
    arcEnd[0] + c * (x - passageX) + s * (z - passageZ),
    arcEnd[1] - s * (x - passageX) + c * (z - passageZ),
  ]
}
export function jailLocal(x, z) {
  const u = x - arcEnd[0],
    v = z - arcEnd[1]
  return [passageX + c * u - s * v, passageZ + s * u + c * v]
}
export const jailOrigin = jailPoint(0, 0)
export const descentPath = [
  [axis, gate.z],
  [axis, junction],
  [westTop, junction],
  [landing, junction],
  ...tunnel,
]

export const doubleDoor = { open: false, progress: 0 }
export function gateSide({ x, z, floor }) {
  if (floor > 1 || Math.abs(x - axis) > 1.48) return false
  const back = gate.z - z
  return back >= -3.36 && back < 2.92
}
export function gateClear(z) {
  const back = gate.z - z
  return back <= -0.315 || back >= gate.half + 0.31
}
export function toggleGate(p) {
  if (!gateSide(p) || !gateClear(p.z) || doubleDoor.progress !== Number(doubleDoor.open)) return false
  doubleDoor.open = !doubleDoor.open
  return true
}
export function advanceGate(dt) {
  const target = Number(doubleDoor.open)
  if (doubleDoor.progress === target) return false
  doubleDoor.progress = Math.min(1, Math.max(0, doubleDoor.progress + ((target ? 1 : -1) * dt) / 0.74))
  return true
}
const within = (value, center, half) => Math.abs(value - center) <= half
const fraction = (t) => Math.max(0, Math.min(1, t))
export function tunnelAt(x, z, margin = 0.23) {
  if (x > foot + margin) return false
  if (within(x, elbow[0], tunnelHalf - margin) && within(z, junction, tunnelHalf - margin)) return true
  for (let i = 1; i < tunnel.length; i++) {
    const [u, v] = tunnel[i - 1],
      dx = tunnel[i][0] - u,
      dz = tunnel[i][1] - v
    const t = fraction(((x - u) * dx + (z - v) * dz) / (dx * dx + dz * dz))
    if (Math.hypot(x - u - dx * t, z - v - dz * t) <= tunnelHalf - margin) return true
  }
  return false
}

// Signed depth below the gallery. Negative values are steps up.
function platformDepth(u, z, r) {
  const { pier, thickness, wall, rise, tread } = galleryBay
  if (u > wall - r || z > columns[0] - thickness / 2 - r || z < columns.at(-1) + thickness / 2 + r) return
  if (u < pier + thickness / 2 + r && columns.some((c) => Math.abs(z - c) < thickness / 2 + r)) return
  if (u >= platformEdge) return -rise
  if (!bayCenters.some((c) => Math.abs(z - c) < 0.52)) return
  return -rise * fraction((u - platformEdge + tread) / tread)
}
export function depthBelow(x, z) {
  const u = Math.abs(x - axis),
    back = gate.z - z,
    r = 0.23
  if (
    z >= columns.at(-1) - galleryBay.thickness / 2 - r &&
    z <= columns[0] + galleryBay.thickness / 2 + r &&
    u > platformEdge - r &&
    u < galleryBay.wall + 0.5
  )
    return platformDepth(u, z, r)
  if (z > joinSouth - r && x > westTop) {
    if (u > aisle - r || (back < r && u > gate.half - r)) return
    if (
      !gateClear(z) &&
      (doubleDoor.progress !== Number(doubleDoor.open) ||
        (!doubleDoor.open && Math.abs(back) < 0.324) ||
        (doubleDoor.open && Math.abs(u - gate.half) < 0.313))
    )
      return
    return 0
  }
  if (z < joinNorth + r && x >= westTop) {
    if (within(x, front.x, front.half - r) && z >= front.end - 0.96)
      return levels[2] * fraction((joinNorth - z) / 7.75)
    if (within(x, farWalk.x, farWalk.half - r) && z >= farWalk.end + 0.55)
      return -farWalk.steps * farWalk.rise * fraction((joinNorth - z) / (farWalk.steps * farWalk.tread))
    return
  }
  if (x >= westTop && x <= eastEnd - r && within(z, junction, reach - r)) {
    if (x < westTop + r && !within(z, junction, westHalf - r)) return
    return 0
  }
  if (x >= foot && x < westTop) {
    if (within(x, landing, 0.69 - r) && z >= roomEntryZ - r && z < roomEntryZ + 0.46) return levels[1]
    if (
      within(x, landing, sideRoom.half - r) &&
      z >= roomEntryZ + 0.46 &&
      z < roomEntryZ + sideRoom.depth - r
    )
      return levels[1]
    const half = x < foot + r ? tunnelHalf : westHalf
    if (!within(z, junction, half - r)) return
    return (
      levels[1] * fraction((westTop - x) / 3.72) + (levels[2] - levels[1]) * fraction((landingEnd - x) / 4.03)
    )
  }
  if (tunnelAt(x, z)) return levels[2]
}

export function descentName(x, z) {
  if (x <= foot) return '暗い地下通路'
  if (z < columns[0] && z > columns.at(-1) && Math.abs(x - axis) < galleryBay.wall) return '地下への柱廊'
  if (z > roomEntryZ && x < westTop) return '踊り場の小部屋'
  if (x <= westTop) {
    if (x <= landingStart && x >= landingEnd) return '踊り場'
    return '左の下り階段'
  }
  if (z < joinNorth) return x < axis + 0.17 ? '正面の下り階段' : '階段脇の通路'
  if (x > axis + aisle) return '右の袋小路'
  if (z < columns.at(-1) - 0.46) return '柱廊の分岐'
  return z > gate.z ? '地下への両開き扉' : '地下への柱廊'
}

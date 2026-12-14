import { galleryX, galleryZ, gallery } from './court-plan.js'
import { door } from './cellar-plan.js'

// +X is east and -Z north in the viewer. The long axis of the courtyard
// stays fixed. Turning UNESCO nomination 1549, fig. 2.11, clockwise to fit
// that axis puts the chamfered main entrance at the southwest junction.
// Shift only the point where the route turns, keeping the street and the
// vestibule fixed in world space as the gallery centreline is refined.
const junction = 17 + Math.SQRT2 * (gallery.axis - 2)
export const corner = { x: -galleryX, z: galleryZ, angle: -Math.PI / 4, join: junction }
const c = Math.cos(corner.angle),
  s = Math.sin(corner.angle)

// The street, steps, wicket and entrance hall share a single rigid transform.
// Local +X is still on the right when walking in from the village.
export function worldPoint(u, v) {
  const depth = v - corner.join
  return [corner.x + c * u + s * depth, corner.z - s * u + c * depth]
}
export function localPoint(x, z) {
  const dx = x - corner.x,
    dz = z - corner.z
  return [c * dx - s * dz, corner.join + s * dx + c * dz]
}
export function inGateFrame(at, fn) {
  const [x, z] = worldPoint(0, 0)
  at(x, 0, z, corner.angle, fn)
}

export const wicket = { x: -0.78, z: 29.76, width: 1.32 }
// Model dimensions, inferred from the entrance photographs. The two
// opposite openings are on the same axis as the existing wicket and vault.
export const hall = { z: 24.97, apothem: 4.28, stairDepth: 0.59, stairWidth: 1.14 }
export const hallExit = hall.z - hall.apothem
export const hallEntry = hall.z + hall.apothem
export const basin = { x: 0, z: hall.z, r: 1.09 }
export const hallSides = Array.from({ length: 8 }, (_, i) => {
  const angle = (-i * Math.PI) / 4
  return { angle, nx: Math.sin(angle), nz: Math.cos(angle), shop: i % 4 !== 0 }
})
export function octagon(apothem) {
  const b = apothem * Math.tan(Math.PI / 8)
  return hallSides.map(({ nx, nz }) => [-apothem * nx - b * nz, hall.z - apothem * nz + b * nx])
}
export const forecourt = { top: 32.1, count: 8, rise: 0.164, tread: 0.38, half: 2.64 }
export const stepEnd = forecourt.top + forecourt.count * forecourt.tread
export const well = { x: 4.52, z: 45.91, w: 3.63, d: 1.82 }
export const street = { start: 48, end: 69.7, half: 3.4, grade: 0.082 }
export const squareHeight = 0.36 - forecourt.count * forecourt.rise
export function outsideY(z) {
  if (z < stepEnd) return 0.36 - (Math.max(0, z - forecourt.top) * forecourt.rise) / forecourt.tread
  return squareHeight - Math.max(0, z - street.start) * street.grade
}
export function approachWalkable(x, z) {
  const a = Math.abs(x)
  if (z < 18.6) return a < 2.36 - (z - 17) * 0.71
  if (z < hallExit + 0.24) return a < 1.22
  if (z < hallEntry - 0.24) {
    if (Math.hypot(x - basin.x, z - basin.z) <= basin.r + 0.24) return false
    if (x < -1.2 && x > -1.82 && z > wicket.z - wicket.width - 0.25) return false
    const dz = z - hall.z
    for (const { nx, nz, shop } of hallSides) {
      if (!shop) continue
      const edge = hall.apothem + x * nx + dz * nz
      const along = Math.abs(x * nz - dz * nx)
      // Raised thresholds and the short stairs in front of each door.
      if (edge < (along < hall.stairWidth / 2 + 0.23 ? hall.stairDepth + 0.23 : 0.59)) return false
    }
    return true
  }
  if (z <= 30.26) return Math.abs(x - wicket.x) < wicket.width / 2 - 0.23
  if (z < forecourt.top) return a < 4.62 && Math.hypot(a - 4.18, z - 30.75) > 0.72
  if (z < stepEnd + 0.21) return a < forecourt.half - 0.24
  if (z > street.end) return false
  if (z >= street.start - 0.31) return a < street.half - 0.83
  if (Math.abs(x - well.x) < well.w / 2 + 0.28 && Math.abs(z - well.z) < well.d / 2 + 0.26) return false
  return a < (z > 39.1 ? 5.82 : 9.56)
}

export const exteriorPath = [
  [wicket.x, 65.5],
  [wicket.x, 45.73],
  [wicket.x, stepEnd],
  [wicket.x, wicket.z],
]
export const vestibulePath = [
  [wicket.x, 28.54],
  [-1.79, basin.z + 1.37],
  [-1.79, basin.z - 0.97],
  [0, basin.z - 2.95],
  [0, hallExit - 0.59],
  [0, corner.join],
]
// Follow the south, east and north sides to keep the courtyard on the left.
export const courtPath = [
  [galleryX, corner.z],
  [galleryX, -galleryZ],
  [0, -galleryZ],
  [0, -22],
]
export const path = [
  ...[...exteriorPath, ...vestibulePath].map(([x, z]) => worldPoint(x, z)),
  ...courtPath,
  [0, -30.55],
  [0, -40.55],
  [-0.79, door.z],
]

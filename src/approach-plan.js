import { door } from './cellar-plan.js'

// Court coordinates use north = -Z. The gate is set into the clipped corner
// where the south and east arcades meet. Model the approach on its own axis.
export const corner = { x: 16, z: 20, angle: Math.PI / 4, join: 17 }
export function worldPoint(x, z) {
  return [corner.x + (x + z - corner.join) * Math.SQRT1_2, corner.z + (z - corner.join - x) * Math.SQRT1_2]
}
export function localPoint(x, z) {
  const a = x - corner.x,
    b = z - corner.z
  return [(a - b) * Math.SQRT1_2, corner.join + (a + b) * Math.SQRT1_2]
}
export function inGateFrame(at, fn) {
  const [x, z] = worldPoint(0, 0)
  at(x, 0, z, corner.angle, fn)
}

export const wicket = { x: -0.78, z: 29.76, width: 1.32 }
export const basin = { x: 0, z: 25.95, r: 1.09 }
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
  if (z < 18.6) return a < 2.36 - (z - corner.join) * 0.71
  if (z < 22.55) return a < 1.22
  if (z < 29.26)
    return (
      a < 3.71 &&
      Math.hypot(x - basin.x, z - basin.z) > basin.r + 0.24 &&
      !(x < -1.2 && x > -1.82 && z > 28.13)
    )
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
  [-1.69, 27.51],
  [-1.69, 25.03],
  [0, 23.11],
  [0, 20.1],
  [0, corner.join],
]
export const courtPath = [
  [16, -20.1],
  [0, -20.1],
  [0, -22],
]
export const path = [
  ...[...exteriorPath, ...vestibulePath].map(([x, z]) => worldPoint(x, z)),
  ...courtPath,
  [0, -30.55],
  [0, -40.55],
  [-0.79, door.z],
]

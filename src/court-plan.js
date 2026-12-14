// Map north is -Z. Use the inner edges of the galleries in the Sheki
// nomination, p.33 fig.2.11 (201:342, basin centre 94/342 from the south).
// Keep the north gallery and cellar at their original Z coordinates.
export const halfWidth = 10.5,
  halfLength = 18
export const galleryX = halfWidth + 2,
  galleryZ = halfLength + 2
export const wings = [
  [0, -halfLength, 0, 5, (2 * halfWidth) / 5],
  [halfWidth, 0, -Math.PI / 2, 9, (2 * halfLength) / 9],
  [0, halfLength, Math.PI, 5, (2 * halfWidth) / 5],
  [-halfWidth, 0, Math.PI / 2, 9, (2 * halfLength) / 9],
]
// Local Z for the platform, bridges and rim is relative to pool.z.
export const pool = { z: 8.1, rx: 6.5, rz: 5.9, deckX: 3.65, deckZ: 3.2, bridge: 0.83, rise: 0.46, run: 0.92 }
// This flight goes up from the garden. The cellar starts behind the
// north arcade and remains accessible across the back of the landing.
export const flight = { x: 0, foot: -11.3, top: -17.54, half: 1.14, steps: 24 }
export const lawn = { inner: 1.04, outer: 6.69, north: -10.02, south: 1.32, bevel: 1.06 }
export const trees = [
  [-2.45, -14.15],
  [2.16, -14.63],
]
export const palms = [
  [-3.74, -3.32, 3.28],
  [3.79, -4.66, 3.92],
]
export const lights = [
  [4.15, 15.46],
  [7.24, 1.61],
  [5.87, -8.53],
]
// Chamfer the two corners at the north end of each lawn for the cross path.
export function insetAt(z) {
  return Math.max(0, lawn.north + lawn.bevel - z)
}

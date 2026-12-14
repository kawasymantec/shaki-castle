// Map north is -Z. Use the inner edges of the galleries in the Sheki
// nomination, p.33 fig.2.11 (201:342, basin centre 94/342 from the south).
// Keep the north gallery and cellar at their original Z coordinates.
export const halfWidth = 10.5,
  halfLength = 18
// Dimensions are in model units. The clear width is measured at a rib,
// not from the balustrade to the recessed door at the middle of a bay.
export const gallery = { axis: 1.32, wall: 3.74, depth: 0.76, pier: 0.76 }
export const passages = [
  { width: 1.64, spring: 1.72, rise: 0.76 },
  { width: 1.58, spring: 1.7, rise: 0.77 },
]
export const galleryX = halfWidth + gallery.axis,
  galleryZ = halfLength + gallery.axis

// Local X runs clockwise around the court. East and west intervals are
// relative spacings of the piers on fig. 2.11, including the half bays.
// Keep the stair aligned with the walk and the independent cellar entrance.
function facade(name, x, z, angle, half, intervals) {
  const length = 2 * half
  const unit = length / intervals.reduce((a, b) => a + b)
  const piers = [-half]
  const bays = intervals.map((weight, index) => {
    const span = weight * unit
    const center = piers[index] + span / 2
    piers.push(piers[index] + span)
    const landing = name === 'north' && index === 2
    const small = span < 3
    // In the north elevation the two small upper openings sit above masonry.
    return { center, span, small, landing, solidBelow: name === 'north' && small }
  })
  return { name, x, z, angle, length, bays, piers }
}
export const wings = [
  facade('north', 0, -halfLength, 0, halfWidth, [4.55, 4.55, 2.8, 3.55, 2, 3.55]),
  facade('east', halfWidth, 0, -Math.PI / 2, halfLength, [19, 38, 18, 35, 37, 35, 37, 37, 35, 18, 38]),
  facade('south', 0, halfLength, Math.PI, halfWidth, [1, 1, 1, 1, 1]),
  facade('west', -halfWidth, 0, Math.PI / 2, halfLength, [39, 18, 34, 36, 36, 36, 36, 36, 33, 39]),
]

// The southmost opening of the west elevation carries the gate passage
// right through to the paving. The transverse ribs lead up to both walks.
export const entryBay = wings.find((wing) => wing.name === 'west').bays[0]
export const mouth = {
  north: halfLength - entryBay.span + gallery.pier / 2,
  south: halfLength - gallery.pier / 2,
  center: -entryBay.center,
  front: -halfWidth - gallery.depth / 2,
  back: -halfWidth - gallery.wall,
  returnX: -halfWidth - 3.02,
}

// The map, the mesh and walking collisions use the same inner edges.
// Depth increases from the courtyard toward the rooms.
export function supports(wing, level) {
  const { axis, depth, pier, wall } = gallery
  const r = passages[level].width / 2
  const parts = []
  const add = (x, width, near, far, kind) => parts.push({ x, width, near, far, kind })
  for (const x of wing.piers) {
    add(x, pier, -depth / 2, axis - r, 'front')
    const besideGate = !level && wing.bays[0] === entryBay && x === wing.piers[0]
    add(x, pier, axis + r, besideGate ? -mouth.returnX - halfWidth : wall, 'back')
  }
  if (!level)
    for (const bay of wing.bays) {
      if (bay.solidBelow) add(bay.center, bay.span - pier, -depth / 2, depth / 2, 'wall')
    }
  return parts
}
// Local Z for the platform, bridges and rim is relative to pool.z.
export const pool = { z: 8.1, rx: 6.5, rz: 5.9, deckX: 3.65, deckZ: 3.2, bridge: 0.83, rise: 0.46, run: 0.92 }
// This flight goes up from the garden. The cellar starts behind the
// north arcade and remains accessible across the back of the landing.
export const flight = { x: 0, foot: -11.3, top: -17.54, half: 1.02, steps: 21 }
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

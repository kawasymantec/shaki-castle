// Visibility follows the physical surfaces, with no clearance for the walker's
// shoulders. A doorway is clipped by its moving leaves, even mid-animation.
import {
  wings,
  supports,
  trees,
  palms,
  lawn,
  flight,
  mouth,
  gallery,
  halfWidth,
  halfLength,
} from './court-plan.js'
import {
  gate,
  doubleDoor,
  axis,
  aisle,
  columns,
  galleryBay,
  joinSouth,
  joinNorth,
  junction,
  westTop,
  westHalf,
  eastEnd,
  farWalk,
  front,
} from './descent-plan.js'
import { door, hingeZ, walls, jambs } from './cellar-plan.js'
import { room, watchDoor, openAngle } from './watch-plan.js'
import { passage, recesses, octagon, hall, worldPoint } from './approach-plan.js'
import { doorState } from './navigation.js'

const castle = [],
  cells = [],
  angled = []
const rect = (set, x, z, w, d, low = false) =>
  set.push({ a: x - w * 0.5, b: x + w * 0.5, c: z - d * 0.5, d: z + d * 0.5, low })
const block = (x, z, w, d, low) => rect(castle, x, z, w, d, low)
const wall = (x, z, X, Z) => block((x + X) / 2, (z + Z) / 2, Math.abs(X - x) || 0.19, Math.abs(Z - z) || 0.19)
for (const wing of wings) {
  const c = Math.round(Math.cos(wing.angle)),
    s = Math.round(Math.sin(wing.angle))
  for (const { x, width, near, far } of supports(wing, 0)) {
    const d = (near + far) / 2
    block(wing.x + c * x - s * d, wing.z - s * x - c * d, s ? far - near : width, s ? width : far - near)
  }
}
const endX = halfWidth + gallery.wall,
  endZ = halfLength + gallery.wall
wall(endX, -endZ, endX, endZ)
wall(-endX, -endZ, -endX, mouth.north)
wall(-endX, -endZ, axis - gate.half, gate.z)
wall(axis + gate.half, -endZ, endX, gate.z)
wall(-endX, endZ, room.x - room.opening / 2, room.front)
wall(room.x + room.opening / 2, endZ, endX, room.front)
wall(room.x - room.half, room.front + room.depth, room.x + room.half, room.front + room.depth)
for (const [x, z] of trees) block(x, z, 0.63, 0.63)
for (const [x, z] of palms) block(x, z, 0.31, 0.31)
for (const s of [-1, 1]) {
  wall(room.x + s * room.half, room.front, room.x + s * room.half, room.front + room.depth)
  block(
    (s * (lawn.inner + lawn.outer)) / 2,
    (lawn.north + lawn.south) / 2,
    lawn.outer - lawn.inner,
    lawn.south - lawn.north,
    true,
  )
  const x = axis + s * aisle,
    { pier, thickness: t, wall: w } = galleryBay
  for (const [i, z] of columns.entries()) {
    const outer = i === 0 || i === columns.length - 1
    const extent = outer ? w - pier + t / 2 : t
    block(axis + s * (pier + (extent - t) / 2), z, extent, t)
  }
  wall(axis + s * w, columns[0], axis + s * w, columns.at(-1))
  wall(x, gate.z, x, columns[0])
  wall(x, columns.at(-1), x, joinSouth)
}
wall(westTop, joinSouth, westTop, junction + westHalf)
wall(westTop, junction - westHalf, westTop, joinNorth)
for (const s of [-1, 1]) wall(westTop, junction + s * westHalf, westTop - 4.6, junction + s * westHalf)
wall(axis + aisle, joinSouth, eastEnd, joinSouth)
wall(axis + aisle, joinNorth, eastEnd, joinNorth)
wall(eastEnd, joinNorth, eastEnd, joinSouth)
for (const strip of [front, farWalk]) {
  for (const s of [-1, 1]) wall(strip.x + s * strip.half, joinNorth, strip.x + s * strip.half, strip.end)
  wall(strip.x - strip.half, strip.end, strip.x + strip.half, strip.end)
}
for (const { x, z, w, d } of [...walls, ...jambs]) rect(cells, x, z, w, d)
const line = ([x, z], [X, Z]) => angled.push([x, z, X - x, Z - z])
for (const [a, b] of recesses) line(a, b)
line(passage.archLeft, passage.rearLeft)
const hallPoints = octagon(hall.apothem).map((q) => worldPoint(...q))
for (let i = 0; i < 8; i++) if (i % 4) line(hallPoints[i], hallPoints[(i + 1) % 8])

// Slab intersections are per ray, not a march along the walkability image.
function trace(list, x, z, dx, dz, limit, low) {
  const ix = 1 / (dx || 1e-10),
    iz = 1 / (dz || 1e-10)
  for (const b of list) {
    if (b.low && !low) continue
    const start = ((ix > 0 ? b.a : b.b) - x) * ix,
      end = ((ix > 0 ? b.b : b.a) - x) * ix
    if (end < 0 || start >= limit) continue
    const near = Math.max(0, start, ((iz > 0 ? b.c : b.d) - z) * iz)
    if (near < limit && near <= end && near <= ((iz > 0 ? b.d : b.c) - z) * iz) limit = near
  }
  return limit
}
function plane(limit, x, z, dx, dz, X, Z, u, v) {
  const det = dx * v - dz * u
  if (Math.abs(det) < 1e-10) return limit
  const t = ((X - x) * v - (Z - z) * u) / det
  if (t < 0 || t >= limit) return limit
  const h = ((X - x) * dz - (Z - z) * dx) / det
  return h >= -0.005 && h <= 1.005 ? t : limit
}
const angle = (t) => (t * t * (3 - 2 * t) * Math.PI) / 2
export function optics(crates) {
  const outside = castle.slice(),
    inside = cells.slice()
  for (const b of crates) rect(b.inside ? inside : outside, b.u, b.v, b.w, b.d, b.h < 1.6)
  return function (x, z, dx, dz, limit, low, prison) {
    if (prison) {
      const k = angle(doorState.progress)
      limit = plane(limit, x, z, dx, dz, door.x, hingeZ, door.d * Math.sin(k), -door.d * Math.cos(k))
      return trace(inside, x, z, dx, dz, limit, low)
    }
    if (Math.abs(z - gate.z) < limit + 1) {
      const k = angle(doubleDoor.progress)
      for (const s of [-1, 1])
        limit = plane(
          limit,
          x,
          z,
          dx,
          dz,
          axis + s * gate.half,
          gate.z,
          -s * gate.half * Math.cos(k),
          -gate.half * Math.sin(k),
        )
    }
    if (z + limit > room.front - 1) {
      const k = watchDoor.progress * openAngle
      limit = plane(
        limit,
        x,
        z,
        dx,
        dz,
        room.x + room.opening / 2,
        room.front,
        -Math.cos(k) * room.opening,
        Math.sin(k) * room.opening,
      )
    }
    if (x - limit < -13 && z + limit > 11) for (const a of angled) limit = plane(limit, x, z, dx, dz, ...a)
    // The main stairs rise through eye level halfway up the flight.
    if (z - limit < flight.foot && z + limit > flight.top && Math.abs(x) < limit + flight.half) {
      const h = low ? -12.94 : -14.1
      limit = plane(limit, x, z, dx, dz, -flight.half, h, 2 * flight.half, 0)
      for (const s of [-1, 1]) limit = plane(limit, x, z, dx, dz, s * flight.half, h, 0, flight.top - h)
    }
    return trace(outside, x, z, dx, dz, limit, low)
  }
}

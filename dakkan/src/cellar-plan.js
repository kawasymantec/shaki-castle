import { passageX, passageZ, tunnelHalf, foot, jailLocal, levels } from './descent-plan.js'
import { low } from './court-plan.js'

// Prison coordinates stay aligned with the grilles. jailPoint() turns
// this drawing into the global frame at the end of the gentle bend.
const rect = (x, z, w, d) => ({ x, z, w, d })
const room = (x1, z1, x2, z2, title) => ({
  ...rect((x1 + x2) / 2, (z1 + z2) / 2, x2 - x1, z2 - z1),
  title,
})
const end = -45.45
export const jailY = low - levels[2]
export const passage = room(passageX - tunnelHalf - 0.16, end, 1.6, passageZ, '地下通路')
export const clerestory = { x: passageX, z: end, w: 0.94, sill: 1.87, top: 2.3, reach: 3.22, drift: 0.04 }
export const hall = room(1.6, -46.4, 19.6, -40, '地下牢')
export const chamber = room(19.6, -46.4, 26.4, -40, '拷問室')
export const door = rect(1.6, -43.2, 0.18, 1.8)
export const hingeZ = door.z + door.d / 2
export const openDoor = rect(door.x + door.d / 2, hingeZ, door.d, door.w)
export const desk = rect(7, -40.83, 2.72, 1.07)
export const seat = rect(6.73, -41.92, 0.68, 0.68)
export const chair = rect(23.54, -43.04, 0.64, 0.64)

// Five is the minimum in the viewer's description. Wada's position is conjectural.
export const cells = Array.from({ length: 5 }, (_, i) => {
  const x = 3.4 + i * 3.6,
    z = -46.4,
    side = i === 4 ? -1 : 1
  return {
    ...rect(x, z - 1.8, 3.6, 3.6),
    title: i === 4 ? '和田の牢' : '牢室',
    wada: i === 4,
    side,
    front: { x, z },
    opening: rect(x + side * 0.92, z, 1.28, 0.14),
    bars: rect(x - side * 0.64, z, 1.84, 0.14),
  }
})
export const rooms = [passage, hall, ...cells, chamber]
export const roomAt = (x, z) =>
  rooms.find((r) => Math.abs(x - r.x) <= r.w / 2 + 1e-6 && Math.abs(z - r.z) <= r.d / 2 + 1e-6)
// The new approach returns south alongside the west gallery. Check
// the actual room footprint instead of assuming it is north of the gate.
export function prisonRoom(x, z) {
  if (x < foot && z < 0) return roomAt(...jailLocal(x, z))
}
const wide = (x1, x2, z) => rect((x1 + x2) / 2, z, x2 - x1, 0.32)
const deep = (x, z1, z2) => rect(x, (z1 + z2) / 2, 0.32, z2 - z1)
export const jambs = Array.from({ length: 6 }, (_, i) => rect(1.6 + i * 3.6, -46.4, 0.48, 0.5))
export const endWall = wide(-0.2, 1.6, end)
export const walls = [
  deep(passageX - tunnelHalf - 0.16, end, passageZ),
  endWall,
  deep(door.x, -46.4, door.z - door.d / 2),
  deep(door.x, hingeZ, passageZ),
  ...jambs.map((j) => deep(j.x, -50, -46.4)),
  wide(1.44, 19.76, -50),
  wide(1.6, 26.56, -40),
  deep(19.6, -46.4, -44.3),
  deep(19.6, -42.1, -40),
  wide(19.6, 26.56, -46.4),
  deep(26.4, -46.4, -40),
]
export const barriers = [...walls, ...jambs, ...cells.map((c) => c.bars), desk, seat, chair]
export const route = [
  [passageX, passageZ],
  [passageX, door.z],
  [21.43, door.z],
]

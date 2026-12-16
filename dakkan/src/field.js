import { floorHeight, test, doorState } from './navigation.js'
import {
  doubleDoor,
  jailPoint,
  jailAngle,
  jailLocal,
  junction,
  foot,
  axis,
  bayCenters,
} from './descent-plan.js'
import { jailY, prisonRoom } from './cellar-plan.js'
import { watchDoor } from './watch-plan.js'
import { optics } from './occlusion.js'

// One floorplan supplies the mini-map, obstacle geometry and character collisions.
const crate = (x, z, w, d, h, inside = false) => {
  const [wx, wz] = inside ? jailPoint(x, z) : [x, z]
  return {
    x: wx,
    z: wz,
    w,
    d,
    h,
    floor: inside ? jailY : floorHeight(wx, wz),
    rot: inside ? jailAngle : 0,
    inside,
    u: x,
    v: z,
  }
}
export const crates = [
  crate(-9.0, 11.2, 1.62, 1.06, 1.3),
  crate(-8.81, 4.45, 1.45, 1.12, 2.18),
  crate(-12.96, 1.05, 1.02, 1.48, 1.28),
  crate(-9.05, -4.1, 1.53, 1.02, 1.32),
  crate(-12.96, -10.7, 1.08, 1.43, 2.12),
  crate(-6.25, -12.5, 1.86, 1.12, 1.27),
  crate(6.45, -13.1, 1.55, 1.26, 2.14),
  crate(9.5, 2.83, 0.89, 1.38, 1.3),
  crate(-3.14, -20.48, 1.24, 1.18, 1.32),
  crate(1.92, -20.26, 0.92, 1.06, 2.05),
  // Storage under the arches. The gaps at both ends of the raised
  // gallery remain open, including space for Nagi on the return.
  crate(4.12, -19.86, 0.82, 1.36, 1.35),
  crate(axis + 1.81, -25.97, 0.78, 0.91, 1.36),
  crate(axis + 1.74, -27.925, 0.91, 2.07, 2.09),
  crate(axis + 1.82, -29.99, 0.8, 0.97, 1.4),
  crate(axis - 0.91, bayCenters[0] - 0.68, 0.52, 1.04, 1.3),
  crate(axis + 0.91, bayCenters[2] + 0.65, 0.52, 0.96, 1.3),
  crate(4.32, -44.35, 1.52, 1.23, 1.32, true),
  crate(9.38, -41.4, 1.18, 1.46, 2.13, true),
  crate(7.83, -44.65, 2.12, 1.31, 1.34, true),
  crate(15.14, -44.58, 1.84, 1.34, 1.32, true),
  crate(12.18, -44.54, 1.52, 1.19, 1.33, true),
  crate(17.72, -42, 1.14, 1.2, 1.27, true),
]
export const beam = { x: foot - 2.45, z: junction, y: jailY }
export const under = (x, z, pad = 0) => Math.abs(z - junction) < 0.83 && Math.abs(x - beam.x) < 0.46 + pad
export function inBox(x, z, box, margin = 0) {
  if (Math.abs(box.x - x) > 2.2 || Math.abs(box.z - z) > 2.2) return false
  const [u, v] = box.inside ? jailLocal(x, z) : [x, z]
  return Math.abs(u - box.u) < box.w / 2 + margin && Math.abs(v - box.v) < box.d / 2 + margin
}
export const insideCrate = (x, z, y) =>
  crates.some((b) => Math.abs(y - b.floor) < 0.65 && inBox(x, z, b, 0.24))
export const chart = { left: -51, top: -47, step: 0.16, w: 430, h: 658 }
const { left, top, step, w, h } = chart
// The walkable footprint supplies the radar background only.
const grid = new Uint8Array(w * h)
export function buildChart() {
  const gates = [doubleDoor, doorState, watchDoor],
    copy = gates.map((d) => ({ ...d }))
  for (const d of gates) {
    d.open = true
    d.progress = 1
  }
  for (let row = 0; row < h; row++) {
    const z = top + row * step
    for (let col = 0; col < w; col++) {
      const x = left + col * step
      let y = floorHeight(x, z)
      if (y === undefined || test(x, z, y) === undefined) continue
      grid[col + row * w] = 1
    }
  }
  gates.forEach((d, i) => Object.assign(d, copy[i]))
  return grid
}
export function tile(x, z) {
  const i = Math.round((x - left) / step),
    j = Math.round((z - top) / step)
  return i < 0 || j < 0 || i >= w || j >= h ? 0 : grid[i + j * w]
}
const ray = optics(crates)
export function reach(g, yaw, limit, low) {
  if (g.floor < -3 && prisonRoom(g.x, g.z)) {
    const [x, z] = jailLocal(g.x, g.z)
    return ray(x, z, Math.sin(yaw + jailAngle), -Math.cos(yaw + jailAngle), limit, low, true)
  }
  return ray(g.x, g.z, Math.sin(yaw), -Math.cos(yaw), limit, low, false)
}
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const angle = (a, b) => Math.atan2(b.x - a.x, a.z - b.z)
export const wrap = (t) => Math.atan2(Math.sin(t), Math.cos(t))
export function clear(a, b, low = false) {
  if (Math.abs(a.floor - b.floor) > 1.25) return false
  const d = distance(a, b)
  return reach(a, angle(a, b), d, low) >= d
}
export const mapGrid = buildChart()

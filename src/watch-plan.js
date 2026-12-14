import { wings, gallery, halfLength } from './court-plan.js'

// The south arcade faces north. Its last bay is the first one from the west.
// Coordinates inside the room are measured rightwards and away from the door.
export const watchBay = wings.find((w) => w.name === 'south').bays.at(-1)
export const room = {
  x: -watchBay.center,
  front: halfLength + gallery.wall + 0.34,
  half: watchBay.span / 2 - 0.18,
  depth: 4.6,
  opening: 1.18,
  height: 2.18,
}
// Worktops are measured from the doorway. The left and right returns
// finish flush against the full-width counter on the far wall.
export const frontDesk = { u: 0, d: 4.16, w: 3.8, depth: 0.8 }
export const videoDesk = { u: 1.43, d: 2.08, w: 0.94, depth: 3.36 }
export const teaDesk = { u: -1.54, d: 2.08, w: 0.72, depth: 3.36 }
export const counters = [frontDesk, videoDesk, teaDesk]
export const chair = { u: 0.64, d: 2.35, w: 0.7, depth: 0.7 }
const furniture = [...counters, chair]
export const watchDoor = { open: false, progress: 0 }
const radius = 0.23
const half = room.opening / 2
export const openAngle = Math.PI / 2 + 0.345
const endDepth = room.opening * Math.sin(openAngle)
function openPanel(d) {
  return -half + Math.min(endDepth, Math.max(0, d)) / Math.tan(openAngle)
}

export function insideWatch({ x, z, floor }) {
  return (
    floor < 1 && Math.abs(x - room.x) < room.half && z >= room.front - 0.17 && z < room.front + room.depth
  )
}

export function byWatchDoor({ x, z, floor, yaw }) {
  const d = z - room.front
  if (floor >= 1 || floor < 0 || Math.abs(x - room.x) > 1.35) return false
  // Allow the door to swing clear on both sides. Hide the indoor prompt
  // when the visitor is looking at the displays.
  return (d > -3.22 && d <= -0.3) || (d > 0.3 && d < 3 && Math.cos(yaw) > 0.18)
}

export function inDoorSwing(x, z) {
  const d = z - room.front
  return d > -0.3 && d < room.opening + 0.29 && room.x - x > openPanel(d) - 0.3 && room.x - x < half + 0.3
}

export function toggleWatchDoor(player) {
  if (
    !byWatchDoor(player) ||
    inDoorSwing(player.x, player.z) ||
    watchDoor.progress !== Number(watchDoor.open)
  )
    return false
  watchDoor.open = !watchDoor.open
  return true
}

export function advanceWatchDoor(dt) {
  const target = Number(watchDoor.open)
  if (watchDoor.progress === target) return false
  watchDoor.progress = Math.max(0, Math.min(1, watchDoor.progress + ((target ? 1 : -1) * dt) / 0.65))
  return true
}

export function watchWalkable(x, z) {
  const u = room.x - x,
    d = z - room.front
  if (Math.abs(u) > room.half - radius || d > room.depth - radius) return false
  if (d < radius && Math.abs(u) > half - radius) return false
  if (watchDoor.progress !== Number(watchDoor.open)) {
    if (inDoorSwing(x, z)) return false
  } else if (!watchDoor.open) {
    if (Math.abs(d) < 0.31) return false
  } else if (d < endDepth + 0.26 && Math.abs(u - openPanel(d)) < 0.32) return false
  return !furniture.some(
    (p) => Math.abs(u - p.u) < p.w / 2 + radius && Math.abs(d - p.d) < p.depth / 2 + radius,
  )
}

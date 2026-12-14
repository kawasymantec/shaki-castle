import {
  gate,
  axis,
  aisle,
  columns,
  junction,
  joinNorth,
  joinSouth,
  westTop,
  westHalf,
  roomEntryZ,
  eastEnd,
  front,
  farWalk,
  landingStart,
  landingEnd,
  landing,
  foot,
  sideRoom,
  tunnelHalf,
  tunnel,
  passageX,
  jailPoint,
  descentPath,
} from './descent-plan.js'
import { door } from './cellar-plan.js'

export const descentView = { w: 41, h: 35, cx: -5, cz: -31.3 }
const wall = '#bea985',
  paving = '#474339',
  gold = '#ffce7d'
const rect = (x, z, w, h, fill = paving) =>
  `<rect x="${x}" y="${z}" width="${w}" height="${h}" fill="${fill}"/>`
const line = (points, color, width, dash = '') =>
  `<polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" ${dash}/>`
const label = (x, z, text, size = 1.13, color = '#f6e8cd') =>
  `<text x="${x}" y="${z}" text-anchor="middle" font-size="${size}" fill="${color}">${text}</text>`

// Draw level passages, steps and the landing on one continuous plan.
// Each rim is laid down before any paving, so shared entrances stay open.
export function descentMarkup(overview = false, print = false) {
  const laneEnd = jailPoint(passageX, door.z)
  const doorCenter = jailPoint(door.x, door.z)
  const shapes = [
    [westTop, joinSouth, 2 * aisle, gate.z - joinSouth],
    [westTop, joinNorth, eastEnd - westTop, joinSouth - joinNorth],
    [foot, junction - westHalf, westTop - foot, 2 * westHalf],
    [front.x - front.half, front.end - 1.41, 2 * front.half, joinNorth - front.end + 1.41],
    [farWalk.x - farWalk.half, farWalk.end, 2 * farWalk.half, joinNorth - farWalk.end],
    [sideRoom.x - sideRoom.half, roomEntryZ + 0.25, sideRoom.half * 2, sideRoom.depth - 0.25],
    [landing - 0.69, roomEntryZ, 1.38, 0.25],
    [axis - gate.half, gate.z, gate.half * 2, 0.43],
  ]
  const lane = overview ? tunnel : [...tunnel, laneEnd]
  let g = '<g stroke="none" stroke-linejoin="round">'
  for (const r of [0.26, 0]) {
    g += line(lane, r ? wall : '#333537', 2 * (tunnelHalf + r))
    for (const [x, z, w, h] of shapes) g += rect(x - r, z - r, w + r * 2, h + r * 2, r ? wall : paving)
  }
  const tread = '#90856f'
  for (const [start, end, count] of [
    [westTop, landingStart, 12],
    [landingEnd, foot, 13],
  ])
    for (let i = 0; i < count; i++)
      g += rect(start - ((i + 0.5) * (start - end)) / count, junction - westHalf, 0.078, 2 * westHalf, tread)
  for (let i = 0; i < 25; i++)
    g += rect(
      front.x - front.half,
      joinNorth - ((i + 0.5) * (joinNorth - front.end)) / 25,
      front.half * 2,
      0.08,
      tread,
    )
  for (const branch of [front, farWalk]) {
    const z = branch === front ? branch.end - 1.41 : branch.end
    for (let i = 0; i < 6; i++)
      g += `<g opacity="${1 - i / 6}">${rect(branch.x - branch.half - 0.27, z - 0.3 + i * 0.61, 2 * branch.half + 0.54, 0.64, '#1c1d19')}</g>`
  }
  for (const s of [-1, 1]) {
    for (const z of columns) g += rect(axis + s * 1.49 - 0.32, z - 0.32, 0.64, 0.64, '#f1d294')
    g += rect(axis + s * gate.half - 0.08, gate.z - gate.half, 0.16, gate.half, gold)
    g += `<path d="M${axis} ${gate.z}a${gate.half} ${gate.half} 0 0 ${s > 0 ? 1 : 0} ${s * gate.half} ${-gate.half}" fill="none" stroke="${gold}" stroke-width=".075"/>`
  }
  if (overview) return g + '</g>'
  const route = [[axis, gate.z + 1.12], ...descentPath, laneEnd, doorCenter]
  g += line(route, gold, 0.21, 'stroke-dasharray=".44 .38" stroke-linecap="round"')
  g += line([jailPoint(door.x, door.z - 0.9), jailPoint(door.x, door.z + 0.9)], gold, 0.34)
  g +=
    label(-20.7, -15.5, '牢屋の扉', 1.19, gold) +
    label(-19.73, -25.6, '右へ約30°') +
    label(-17.15, -35.17, '左折')
  g += label(-19.79, -30.27, '暗い地下通路') + label(axis, gate.z + 2.11, '北側回廊の両開き扉', 1.17, gold)
  g += label(9.95, -27.59, '柱廊') + label(9.95, -26.1, '左右に4本ずつ', 1.01)
  g += label(10.4, -37.42, '行き止まり') + label(3.4, -46.38, 'この先は不明', 1.05, '#d2c2a5')
  g += label(-4.18, -27.92, '小部屋') + label(landing, -37.16, '踊り場')
  g += label(-1.88, -40.5, '階段') + label(9.53, -40.5, '水平な通路')
  g += '<path d="M-12 -46.6l.78 2.1-.78-.45-.78.45Z" fill="#f2d196"/>' + label(-12, -43.3, 'N', 1.06)
  if (print) g += label(-6.5, -17.39, '左の階段を下りて地下牢へ', 1.17, gold)
  return g + '</g>'
}

import { at, grid, world, sin, cos, PI, TAU } from './build.js'
import { grain, pierShaft, wornCourse } from './masonry.js'

// One eighth of a pierced rosette, clockwise. Each petal occupies a
// 45-degree sector. Its outer vertices are shared with the adjacent
// sectors and the diagonal tips leave a four-pointed opening between tiles.
const slope = Math.tan(PI / 8)
const border = [
  [0.061, -0.061 * slope],
  [0.061, 0.061 * slope],
  [0.26, 0.26 * slope],
  [0.5, 0.5 * slope],
  [0.5, 0],
  [0.5, -0.5 * slope],
  [0.26, -0.26 * slope],
]
const petal = [
  [0.117, -0.009],
  [0.117, 0.009],
  [0.26, 0.081],
  [0.363, 0.036],
  [0.421, 0],
  [0.363, -0.036],
  [0.26, -0.081],
]
const halfDepth = 0.031
function rosette(x, w, seed) {
  const center = 0.824,
    h = 0.483
  const offset = grain(seed) * 2
  const tone = 0.9 + grain(seed + 1) * 0.36
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4,
      c = cos(a),
      s = sin(a)
    const k = seed + i * 15
    const nick = grain(k + 4) ** 6
    const damaged = grain(k + 13) < 0.5 ? 3 : 5
    const point = (j, side, rim) => {
      const [r, t] = (rim ? petal : border)[j]
      const chip = rim && j === damaged ? nick : 0
      const loss = rim ? (grain(k + j + 7) - 0.5) * 0.012 + chip * 0.042 : 0
      const corner = i % 2 && j === 4 ? (rim ? 0.052 : 0.086) : 0
      const R = r + (r - 0.26) * loss * 4 + corner
      const T = t + Math.sign(t) * loss
      const dx = (R * c - T * s) * w,
        dy = (R * s + T * c) * h
      const height = rim ? halfDepth - 0.004 - chip * 0.009 : halfDepth
      const shade = (rim ? 0.78 - chip * 0.43 : 1.08) * (1 - 0.36 * (dy / 0.242) ** 6)
      const nr = rim ? 1.96 * (0.26 - R) : 0
      const nt = rim ? -3.7 * T : 0
      return [
        x + dx,
        center + dy,
        side * height,
        dx + offset,
        dy + grain(seed + 5),
        nr * c - nt * s,
        nr * s + nt * c,
        side,
        shade,
      ]
    }
    // Join both faces through each aperture. The recessed edge darkens
    // the reveal even when the sun is behind the panel.
    grid(
      'stone',
      3,
      7,
      (u, v) => {
        const j = Math.round(v * 7) % 7
        return point(j, u < 0.5 ? 1 : -1, u > 0 && u < 1)
      },
      tone,
      { preserveProfile: true },
    )
    // Close the central octagon and the open corners of each rosette.
    const reveal = (start, count, sign) =>
      grid(
        'stone',
        1,
        count,
        (u, v) => {
          const j = start + Math.round(v * count)
          const [xx, y, z] = point(j, 2 * u - 1, false)
          return [xx, y, z, v * 0.14 + offset, z, c * sign, s * sign, 0, 0.46]
        },
        tone,
        { preserveProfile: true },
      )
    reveal(0, 1, -1)
    if (i % 2) reveal(3, 2, 1)
  }
}

function finial(x, seed) {
  const r = 0.077 + grain(seed) * 0.008
  const height = 0.123 + grain(seed + 1) * 0.021
  const chip = Math.floor(grain(seed + 2) * 10)
  grid(
    'stone',
    10,
    5,
    (u, v) => {
      const a = TAU * u
      const j = Math.round(u * 10) % 10
      const angle = -0.62 + v * (PI / 2 + 0.62)
      const scar = j === chip ? grain(seed + 3) ** 2 * sin(PI * v) : 0
      const radius = r * cos(angle) * (0.98 + 0.04 * grain(seed + j) - 0.29 * scar)
      const y = 1.191 + (height * (sin(angle) + 0.58)) / 1.58
      return [
        x + radius * sin(a),
        y,
        radius * cos(a),
        r * a + grain(seed - 1),
        y,
        sin(a) * cos(angle),
        sin(angle),
        cos(a) * cos(angle),
        0.75 + 0.26 * v - 0.44 * scar,
      ]
    },
    1.11,
    { preserveProfile: true, fan: true },
  )
}

// Three carved panels between each bridge and corner. Adjacent runs
// share the post at their intersection, including its base and finial.
export function balustrade(length, side) {
  const span = length / 3
  for (let i = 0; i <= 3; i++) {
    const x = span * (i - 1.5)
    const [X, , Z] = world(x, 0, 0)
    const seed = X * 9.31 + Z * 7.19
    if (i !== 0 || side > 0) {
      at(x, 0.449, 0, 0, () => pierShaft('rock', 0, 0, 0.157, 0.722, 0.157, 1.04, 1))
      wornCourse('stone', x, 1.171, 0, 0.181, 0.068, 0.181, 1.08)
      finial(x, seed)
    }
    if (i === 3) continue
    const middle = x + span / 2
    const width = span - 0.139
    for (const y of [0.538, 1.111]) {
      wornCourse('rock', middle, y, 0, width, 0.11, 0.139, y > 1 ? 1.03 : 0.82)
    }
    rosette(middle - width / 4, width / 2, seed)
    rosette(middle + width / 4, width / 2, seed + 121)
  }
}

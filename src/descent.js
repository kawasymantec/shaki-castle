import { at, box, floor, grid, post, PI, sin, cos } from './build.js'
import { arch, lamp, low, step } from './court.js'
import {
  gate,
  entry,
  axis,
  columns,
  aisle,
  junction,
  joinNorth,
  joinSouth,
  reach,
  eastEnd,
  westTop,
  westHalf,
  landing,
  landingStart,
  landingEnd,
  foot,
  front,
  farWalk,
  sideRoom,
  stairRise,
  levels,
  elbow,
  arc,
  tunnelHalf,
  turn,
} from './descent-plan.js'

const sides = [-1, 1]
const height = 3.36
function paving(x, z, w, d, tint = 0.86) {
  floor('flag', x, 0.002, z, w, d, tint, 0.24)
}
function masonry(x, z, w, d, h = height, tint = 0.86) {
  box('rubble', x, h / 2, z, w, h, d, tint, 0.38)
  box('blocks', x, 0.122, z, w + 0.054, 0.244, d + 0.054, tint * 0.73, 0.46)
  box('rock', x, 0.269, z, w + 0.07, 0.05, d + 0.07, tint * 0.86, 0.53)
}

// North door jambs, with a continuous threshold through the gallery wall.
export function stairwell() {
  at(axis, low, gate.z, 0, () => {
    const { half: r, height: h } = gate
    const jamb = entry.span / 2 - r
    for (const s of sides) {
      box('rubble', s * (r + jamb / 2), step / 2, 0.17, jamb, step, 0.34, 1.19, 0.52)
      box('wood', s * (r + 0.066), h / 2, 0.15, 0.14, h + 0.11, 0.49, 1.16)
      box('blocks', s * (r + 0.094), 0.157, 0.174, 0.188, 0.315, 0.55, 0.93)
      at(s * 1.46, 1.999, 0.69, 0, () => lamp(0, 0, 0, 0.74, 1.14, true))
    }
    box('rubble', 0, (step + h) / 2, 0.17, 2 * r, step - h, 0.34, 1.19, 0.48)
    box('wood', 0, h + 0.071, 0.15, 2 * r + 0.36, 0.181, 0.48, 1.3)
    box('stone', 0, h + 0.21, 0.331, 2 * r + 0.48, 0.101, 0.23, 1.26)
    box('blocks', 0, 0.006, 0.184, 2 * r + 0.22, 0.062, 0.53, 1.1, 0.34)
    for (const s of sides)
      box(
        'rubble',
        (s * (aisle + entry.span / 2)) / 2,
        height / 2,
        0.03,
        aisle - entry.span / 2 + 0.06,
        height,
        0.28,
        0.84,
        0.32,
      )
  })
}

// The centre stile is attached to a leaf, never left blocking the opening.
export function leaf(s) {
  const { half: w, height: h } = gate
  at(axis + (s * w) / 2, low, gate.z, 0, () => {
    box('door', 0, h / 2, 0, w, h, 0.092, 1.25, 0.29)
    for (const face of sides) {
      for (const x of sides)
        box('wood', x * (w / 2 - 0.048), h / 2, face * 0.052, 0.085, h, 0.048, 1.36, 0.42)
      for (const y of [0.151, h - 0.158, 1.323]) {
        box('wood', 0, y, face * 0.06, w - 0.11, 0.151, 0.062, 1.32, 0.32)
        box('iron', 0.169 * s, y, face * 0.103, 0.694, 0.072, 0.036, 1.28)
        for (const i of [-1, 0, 1]) box('gold', (0.17 + 0.282 * i) * s, y, face * 0.125, 0.029, 0.032, 0.016)
      }
      const x = -s * (w / 2 - 0.154)
      box('iron', x, 1.076, face * 0.088, 0.121, 0.298, 0.044, 1.31)
      for (const y of [0.991, 1.163]) box('gold', x, y, face * 0.13, 0.051, 0.049, 0.121, 1.75)
      post('gold', x, 0.995, face * 0.181, 0.022, 0.172, 0.022, 12, 1.64)
    }
    for (const y of [0.18, 1.31, 2.31]) post('iron', (s * w) / 2, y, 0, 0.038, 0.153, 0.038, 10)
  })
}

function colonnade() {
  const span = gate.z - joinSouth,
    mid = (gate.z + joinSouth) / 2
  paving(axis, mid, aisle * 2, span)
  box('brick', axis, height + 0.101, mid, aisle * 2 + 0.1, 0.2, span + 0.02, 0.62, 0.49)
  const leg = 1.49
  for (const s of sides) {
    masonry(axis + s * (aisle + 0.13), mid, 0.26, span + 0.08)
    for (const [i, z] of columns.entries()) {
      const x = axis + s * leg
      box('blocks', x, 0.135, z, 0.566, 0.27, 0.566, 0.99, 0.24)
      box('rock', x, 0.301, z, 0.522, 0.072, 0.521, 1.17)
      for (let k = 0; k < 6; k++)
        box('blocks', x, 0.479 + k * 0.273, z, 0.395, 0.269, 0.399, 1.07 - 0.08 * ((i + k) % 3), 0.22)
      box('rock', x, 1.984, z, 0.46, 0.099, 0.463, 1.27)
      box('blocks', x, 2.071, z, 0.549, 0.083, 0.55, 1.12)
      box('rubble', x, (height + 2.11) / 2, z, 0.398, height - 2.11, 0.4, 0.83, 0.36)
      if (!i) continue
      const c = (columns[i - 1] + z) / 2
      at(x, 0, c, PI / 2, () =>
        arch((columns[i - 1] - z - 0.39) / 2, 2.108, 0.886, height, 0.385, 'rubble', 1.07, 0.112, 'blocks'),
      )
      at(axis + s * 1.846, 1.793, c, (-s * PI) / 2, () => lamp(0, 0, 0, 0.77, i === 2 ? 0.94 : 1.35, true))
    }
  }
  for (const z of columns)
    at(axis, 0, z, 0, () => arch(leg - 0.196, 2.108, 0.935, height, 0.37, 'rubble', 1.19, 0.147, 'blocks'))
  // The continuous brick barrel is visible between the four stone ribs.
  at(axis, 0, mid, 0, () => arch(1.712, 2.15, 1.13, height, span, 'brick', 0.61, 0))
}

function crossAisle() {
  const w = eastEnd - westTop,
    x = westTop + w / 2
  paving(x, junction, w, 2 * reach)
  box('brick', x, height + 0.098, junction, w, 0.196, 2 * reach, 0.77, 0.48)
  const run = eastEnd - axis - aisle
  for (const s of sides) masonry(eastEnd - run / 2, junction + s * (reach + 0.14), run, 0.28)
  masonry(eastEnd + 0.15, junction, 0.3, reach * 2 + 0.51)
  for (let i = 0; i < 3; i++) {
    const x = axis + aisle + i * 2.53
    at(x, 0, junction, PI / 2, () => arch(reach, 1.94, 0.912, height, 0.297, 'wall', 1.02, 0.137, 'blocks'))
  }
  for (const x of [axis + aisle + 1.48, eastEnd - 1.5])
    at(x, 1.85, joinSouth - 0.29, PI, () => lamp(0, 0, 0, 0.77, 1.7, true))
  // Split the forward opening into the descending flight and a level way.
  const left = front.x - front.half,
    right = front.x + front.half
  const passageEdge = farWalk.x - farWalk.half
  const divider = (right + passageEdge) / 2
  masonry((westTop + left) / 2, joinNorth - 0.17, left - westTop, 0.38)
  masonry(divider, joinNorth - 0.17, passageEdge - right, 0.38)
  for (const a of [front, farWalk]) {
    at(a.x, 0, joinNorth - 0.17, 0, () =>
      arch(a.half, 1.92, a === front ? 0.8 : 0.629, height, 0.38, 'rubble', 1.06, 0.112, 'blocks'),
    )
  }
  lamp(divider, 1.91, joinNorth + 0.256, 0.81, 1.82, true)
}

// The stair always descends in local -Z. A sloping soffit over the
// flights leaves headroom all the way down and meets a flat landing.
function flight(half, count, dark = false) {
  const length = count * 0.31,
    drop = count * stairRise
  // The level paving is a plane. Close the riser under its leading edge.
  box('blocks', 0, -0.101, 0.055, 2 * half + 0.012, 0.206, 0.11, 0.89, 0.26)
  for (let i = 0; i < count; i++) {
    const y = -(i + 1) * stairRise,
      z = -(i + 0.5) * 0.31
    const value = dark ? Math.max(0.01, 1 - i / 21) : 1
    box('blocks', 0, y - 0.114, z, 2 * half + 0.015, 0.222, 0.312, 0.93 * value, 0.261)
    box('rock', 0, y - 0.034, z + 0.133, 2 * half, 0.065, 0.055, 1.22 * value, 0.284)
  }
  for (const s of sides) {
    for (let j = 0; j < 2; j++) {
      const h = j ? 0.199 : height + 0.21
      grid(j ? 'blocks' : 'wall', count, 10, (u, v) => {
        const t = s === 1 ? 1 - u : u
        const y = -drop * t + (j ? -0.005 : -0.2) + h * v
        return [
          s * (half - j * 0.04),
          y,
          -length * t,
          t * length * 1.28,
          y * 1.28,
          -s,
          0,
          0,
          dark ? Math.max(0.01, 1 - t * 1.4) : 0.92,
        ]
      })
    }
    if (!dark) {
      for (const step of [3, count - 4])
        at(s * (half - 0.18), 2.04 - step * stairRise, -step * 0.31, (-s * PI) / 2, () =>
          lamp(0, 0, 0, 0.47, 0.96, true),
        )
    }
  }
  grid('brick', 16, count, (u, v) => {
    const a = PI * (u - 0.5)
    return [
      -half * sin(a),
      2.32 + 0.681 * cos(a) - drop * v,
      -length * v,
      u * half * 3.14,
      v * length,
      sin(a),
      -cos(a),
      0.48,
      dark ? Math.max(0.01, 0.79 - v) : 0.72,
    ]
  })
}

function frontWays() {
  at(front.x, 0, joinNorth, 0, () => flight(front.half, 25, true))
  const end = front.end - 1.41
  floor('flag', front.x, -levels[2], end + 0.705, 2 * front.half, 1.41, 0.024, 0.37)
  box('shade', front.x, -levels[2] + 1.5, end, front.half * 2 + 0.4, 3.56, 0.21, 0.014)
  for (const s of sides)
    box('wall', front.x + s * (front.half + 0.09), -levels[2] + 1.5, end + 0.697, 0.18, 3.51, 1.536, 0.01)
  box('shade', front.x, -levels[2] + 2.95, end + 0.69, front.half * 2 + 0.13, 0.31, 1.48, 0.01)
  const width = farWalk.half
  for (let i = 0; i < 5; i++) {
    const d = (joinNorth - farWalk.end) / 5
    const tint = [0.83, 0.39, 0.123, 0.039, 0.008][i]
    at(farWalk.x, 0, joinNorth - d * (i + 0.5), 0, () => {
      paving(0, 0, 2 * width, d, tint)
      for (const s of sides) box('rubble', s * (width + 0.073), 1.64, 0, 0.146, 3.28, d + 0.002, tint, 0.39)
      arch(width, 1.94, 0.658, 3.31, d, 'brick', tint, 0)
    })
  }
  box('shade', farWalk.x, 1.64, farWalk.end, 2 * width + 0.07, 3.31, 0.17, 0.012)
}

function halfway() {
  at(landing, -levels[1], junction, 0, () => {
    const w = landingStart - landingEnd
    paving(0, 0, w, westHalf * 2)
    masonry(0, -westHalf - 0.12, w, 0.24)
    box('brick', 0, 3.078, 0, w, 0.18, westHalf * 2, 0.71, 0.43)
    // Facing west, the south opening is to the walker's left.
    at(0, 0, westHalf + 0.109, PI, () => arch(0.69, 1.72, 0.561, 3, 0.236, 'wall', 1, 0.101, 'blocks'))
    for (const s of sides) masonry((s * (w / 2 + 0.69)) / 2, westHalf + 0.11, w / 2 - 0.69, 0.229, 3)
    lamp(0, 2.04, -westHalf + 0.18, 0.47, 1.14, true)
    const { half, depth } = sideRoom
    at(0, 0, westHalf + depth / 2, 0, () => {
      paving(0, 0, half * 2, depth)
      for (const s of sides) {
        masonry(s * (half + 0.12), 0, 0.24, depth + 0.23, 2.92)
        masonry((s * (half + w / 2)) / 2, -depth / 2 + 0.12, half - w / 2, 0.24, 2.92)
      }
      masonry(0, depth / 2 + 0.113, 2 * half, 0.23, 2.92)
      box('brick', 0, 2.982, 0, 2 * half, 0.15, depth, 0.78, 0.442)
      for (const z of [-0.946, 0, 0.946]) box('door', 0, 2.797, z, half * 2, 0.18, 0.19, 0.69, 0.4)
      at(0.823, 1.87, depth / 2 - 0.325, PI, () => lamp(0, 0, 0, 0.83, 2.35, true))
    })
  })
}

function westWays() {
  at(westTop, 0, junction, PI / 2, () => {
    // Shoulder the narrower stair opening into the full-width cross aisle.
    for (const s of sides) masonry((s * (reach + westHalf)) / 2, 0, reach - westHalf, 0.36, height)
    arch(westHalf, 1.93, 0.89, height, 0.36, 'rubble', 1.02, 0.147, 'blocks')
    flight(westHalf, 12)
  })
  halfway()
  at(landingStart, -levels[1], junction, PI / 2, () =>
    arch(westHalf, 1.87, 0.74, 3.13, 0.19, 'wall', 0.94, 0.104, 'blocks'),
  )
  at(landingEnd, -levels[1], junction, PI / 2, () => {
    arch(westHalf, 1.87, 0.74, 3, 0.296, 'wall', 0.94, 0.104, 'blocks')
    flight(westHalf, 13)
  })
  at(foot, -levels[2], junction, PI / 2, () => {
    arch(tunnelHalf, 1.73, 0.532, 3.03, 0.32, 'blocks', 0.6, 0.101, 'brick')
    for (const s of sides)
      box('wall', (s * (westHalf + tunnelHalf)) / 2, 1.54, 0, westHalf - tunnelHalf, 3.2, 0.314, 0.65, 0.37)
  })
}

// Stop each vault at the edge of the square turn. The solid faces
// are west and north; the openings face the stairs and the south leg.
function narrowWay() {
  const [x, z] = elbow,
    h = tunnelHalf
  const run = foot - x
  vault(
    [
      { x: foot, z, rx: 0, rz: -1 },
      { x: x + h, z, rx: 0, rz: -1 },
    ],
    0,
  )
  at(x, 0, z, 0, () => {
    floor('flag', 0, 0.002, 0, 2 * h, 2 * h, 0.72, 0.22)
    box('wall', -h - 0.12, 1.26, 0, 0.24, 2.58, 2 * h + 0.02, 0.94, 0.31)
    box('wall', 0, 1.26, -h - 0.12, 2 * h + 0.02, 2.58, 0.24, 0.68, 0.31)
    box('brick', 0, 2.4, 0, 2 * h + 0.02, 0.16, 2 * h + 0.02, 0.42, 0.28)
    for (const d of [h, run - 2.6, run - 1.18]) at(d, 0, 0, PI / 2, rib)
    for (const d of [h, 2.94, 5.82]) at(0, 0, d, PI, rib)
  })
  const curve = arc.map(([x, z], i) => {
    const a = (turn * i) / (arc.length - 1)
    return { x, z, rx: -cos(a), rz: -sin(a) }
  })
  vault([{ x, z: z + h, rx: -1, rz: 0 }, ...curve], run + h)
}

function rib() {
  arch(tunnelHalf, 1.745, 0.473, 2.6, 0.131, 'blocks', 0.234, 0.049, 'brick')
}

// Follow the same centreline as the collision bounds and map.
function vault(stations, distance) {
  for (let i = 1; i < stations.length; i++) {
    const p = stations[i - 1],
      q = stations[i]
    const len = Math.hypot(q.x - p.x, q.z - p.z)
    const n = Math.ceil(len / 0.32)
    const point = (t, dx, h) => [
      (p.x + dx * p.rx) * (1 - t) + (q.x + dx * q.rx) * t,
      h,
      (p.z + dx * p.rz) * (1 - t) + (q.z + dx * q.rz) * t,
    ]
    // Reflected light falls off from the two openings. A faint cool
    // edge on the floor gives a bearing through the unlit bend.
    const bounce = (t) => {
      const d = distance + len * t
      return 0.92 + 0.8 * Math.exp(-d * 0.63) + 0.85 * Math.exp((d - 14.58) * 0.63)
    }
    grid(
      'flag',
      6,
      n,
      (u, t) => {
        const dx = (u - 0.5) * tunnelHalf * 2
        return [
          ...point(t, dx, 0.002),
          dx,
          distance + len * t,
          0,
          1,
          0,
          1.23 * bounce(t) * (1 - Math.abs(dx) * 0.83),
        ]
      },
      '#9fccef',
    )
    for (const s of sides)
      grid(
        'wall',
        n,
        9,
        (u, v) => {
          const t = s === 1 ? 1 - u : u
          return [
            ...point(t, s * tunnelHalf, 2.541 * v),
            distance + len * t,
            2.541 * v,
            -s * q.rx,
            0,
            -s * q.rz,
            bounce(t) * (0.46 + 0.54 * (1 - v)),
          ]
        },
        '#93b9df',
      )
    grid(
      'brick',
      14,
      n,
      (u, t) => {
        const a = (u - 0.5) * PI
        return [
          ...point(t, -sin(a) * tunnelHalf, 1.79 + 0.528 * cos(a)),
          2.38 * u,
          distance + len * t,
          sin(a) * q.rx,
          -cos(a),
          sin(a) * q.rz,
          0.42 * bounce(t),
        ]
      },
      '#afbacc',
    )
    distance += len
  }
}

export function descent() {
  at(0, low, 0, 0, () => {
    colonnade()
    crossAisle()
    westWays()
    frontWays()
    at(0, -levels[2], 0, 0, narrowWay)
  })
}

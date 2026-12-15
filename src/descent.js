import { at, box, floor, grid, post, PI, sin, cos, lamps, world } from './build.js'
import { arch, lamp, low } from './court.js'
import { colonnade, sconce } from './north-hall.js'
import { passageDetails } from './dark-passage.js'
import {
  axis,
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
  bend,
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

export { stairwell, leaf } from './north-hall.js'

function crossAisle() {
  const w = eastEnd - westTop,
    x = westTop + w / 2
  paving(x, junction, w, 2 * reach, 2.38)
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
  // One broad opening. The post separates the dark stair on the
  // left from four steps up to the timber-ceilinged passage on the right.
  const left = front.x - front.half,
    right = front.x + front.half
  const edge = farWalk.x - farWalk.half,
    divider = (right + edge) / 2
  // Seat the jambs 10 mm proud of the sloping wall liners. The stair
  // walls keep their full clear width and still meet the landing.
  masonry((westTop + left) / 2, joinNorth - 0.16, left - westTop + 0.02, 0.32)
  masonry(
    (axis + aisle + farWalk.x + farWalk.half) / 2,
    joinNorth - 0.16,
    axis + aisle - farWalk.x - farWalk.half,
    0.32,
  )
  box(
    'door',
    divider,
    height / 2,
    joinNorth - 0.033,
    edge - right + 0.02,
    height,
    0.291,
    1.39,
    0.25,
  )
  for (const y of [0.185, 2.97]) box('wood', divider, y, joinNorth - 0.033, 0.35, 0.157, 0.354, 1.42)
  for (const x of [left + 0.06, right - 0.03]) {
    for (const dz of [0.08, 1.46])
      box('wood', x, 0.51 - dz * 0.293, joinNorth - dz, 0.089, 1.02 + dz * 0.586, 0.091, 1.47)
    for (const y of [0.56, 0.94]) box('door', x, y, joinNorth - 0.96, 0.103, 0.085, 1.91, 1.52, 0.29)
  }
  at(front.x, 0, joinNorth, 0, () => pendant(0, 0.94, -1.72, 1.52, 2.08))
}

function pendant(x, y, z, length, power) {
  post('iron', x, y + 0.126, z, 0.013, length, 0.013, 8)
  post('iron', x, y + 0.093, z, 0.103, 0.091, 0.049, 10)
  post('opal', x, y - 0.095, z, 0.108, 0.19, 0.076, 10)
  post('gold', x, y - 0.13, z, 0.078, 0.036, 0.126, 10)
  for (const s of sides) post('iron', x + s * 0.113, y - 0.116, z, 0.012, 0.221, 0.009, 6)
  lamps.push([...world(x, y, z), power])
}

// Narrow boards and the dark gaps between them follow the slope.
function boards(half, length, drop, top = 3.19) {
  const count = Math.ceil((2 * half) / 0.108),
    width = (2 * half) / count
  const panel = (name, x, w, offset, tint) =>
    grid(
      name,
      1,
      Math.ceil(length / 0.31),
      (u, v) => {
        const dx = x - w * u
        return [dx, top + offset - v * drop, -v * length, dx * 0.74, v * length, 0, -1, drop / length]
      },
      tint,
    )
  panel('shade', half, 2 * half, 0.012, 0.19)
  for (let i = 0; i < count; i++) panel('door', half - i * width, width - 0.008, 0, 1.41 + 0.37 * cos(i * 4))
}

// The stair always descends in local -Z. A sloping soffit over the
// flights leaves headroom all the way down and meets a flat landing.
function flight(half, count, dark = false) {
  const length = count * 0.31,
    drop = count * stairRise
  // The level paving is a plane. Close the riser under its leading edge.
  box('blocks', 0, -0.097, 0.055, 2 * half + 0.012, 0.206, 0.11, 0.89, 0.26)
  for (let i = 0; i < count; i++) {
    const y = -(i + 1) * stairRise,
      z = -(i + 0.5) * 0.31
    const value = dark ? Math.max(0.01, 1 - i / 21) : 1
    box('blocks', 0, y - 0.114, z, 2 * half + 0.015, 0.222, 0.312, 1.54 * value, 0.261)
    box('rock', 0, y - 0.034, z + 0.133, 2 * half, 0.065, 0.055, 1.22 * value, 0.284)
  }
  for (const s of sides) {
    for (let j = 0; j < 2; j++) {
      const h = j ? 0.199 : height + 0.21
      grid(j ? 'blocks' : 'rubble', count, 16, (u, v) => {
        const t = s === 1 ? 1 - u : u
        const y = -drop * t + (j ? -0.005 : -0.2) + h * v
        return [
          s * (half - j * 0.04),
          y,
          -length * t,
          t * length * 1.42,
          (y - 1.6) * 1.42,
          -s,
          0,
          0,
          dark ? Math.max(0.01, 1.47 - t * 2.1) : 1.62,
        ]
      })
    }
  }
  if (!dark) {
    boards(half, length, drop)
    // Each flight has a lit pair and a dark pair, staggered on the two walls.
    for (const s of sides) {
      const step = s < 0 ? 4 : count - 3
      at(s * (half - 0.013), 2.12 - step * stairRise, -step * 0.31, (-s * PI) / 2, () =>
        sconce(s < 0 ? 1.87 : 0),
      )
    }
    // Shallow round-headed recess in the right wall.
    at(half - 0.009, 0, -1.58, -PI / 2, () => {
      const w = 0.234,
        y = 1.01
      box('wall', 0, y - 0.625, 0.013, 2 * w, 1.25, 0.02, 0.34, 0.2)
      grid(
        'wall',
        14,
        2,
        (u, v) => {
          const a = (u - 0.5) * PI
          return [w * sin(a), y + v * 0.32 * cos(a), 0.021, u, v, 0, 0, 1]
        },
        0.3,
      )
      at(0, 0, 0.018, 0, () => arch(w, y, 0.32, y + 0.375, 0.043, 'rubble', 1.04, 0.053, 'brick'))
      for (const s of sides) box('brick', s * (w + 0.028), y - 0.625, 0.033, 0.056, 1.25, 0.075, 1.31, 0.25)
      box('rock', 0, y - 1.26, 0.046, 0.621, 0.055, 0.13, 1.34)
    })
    return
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
  at(front.x, 0, joinNorth, 0, () => {
    arch(front.half, 2.32, 0.681, height, 0.095, 'rubble', 0.39, 0.079, 'brick')
    flight(front.half, 25, true)
  })
  const end = front.end - 1.41
  floor('flag', front.x, -levels[2], end + 0.705, 2 * front.half, 1.41, 0.024, 0.37)
  box('shade', front.x, -levels[2] + 1.5, end, front.half * 2 + 0.4, 3.56, 0.21, 0.014)
  for (const s of sides)
    box('wall', front.x + s * (front.half + 0.09), -levels[2] + 1.5, end + 0.697, 0.18, 3.51, 1.536, 0.01)
  box('shade', front.x, -levels[2] + 2.95, end + 0.69, front.half * 2 + 0.13, 0.31, 1.48, 0.01)
  at(farWalk.x, 0, joinNorth, 0, () => {
    const { half, steps, rise, tread } = farWalk
    const len = joinNorth - farWalk.end,
      podium = steps * rise,
      run = steps * tread
    for (let i = 0; i < steps; i++) {
      const y = (i + 1) * rise,
        z = -(i + 0.5) * tread
      box('blocks', 0, y / 2, z, half * 2, y, tread, 1.86, 0.16)
      box('rock', 0, y - 0.028, z + tread / 2 - 0.026, half * 2, 0.059, 0.091, 1.96, 0.14)
    }
    const bay = 5.04
    floor('flag', 0, podium, -(len + run) / 2, 2 * half, len - run, 1.14, 0.25)
    for (const s of sides) {
      // The right return is already closed by the cross-aisle wall.
      const start = s > 0 ? 0.32 : 0
      box(
        'rubble',
        s * (half + 0.07),
        height / 2,
        -(bay + start) / 2,
        0.144,
        height,
        bay - start,
        1.63,
        0.223,
        1.46,
      )
      box('wall', s * (half + 0.07), height / 2, -(len + bay) / 2, 0.144, height, len - bay, 0.12, 0.38)
    }
    boards(half, len, 0, height - 0.07)
    for (const d of [0, 2.7, bay]) box('wood', 0, height - 0.12, -d, 2 * half, 0.174, 0.147, 1.14)
    pendant(-0.063, 2.721, -1.26, 0.54, 2.95)
    pendant(-0.253, 2.58, -4.158, 0.61, 1.79)
    // Recessed shutter in the right return.
    at(half - 0.031, 1.925, -2.584, -PI / 2, () => {
      box('shade', 0, 0, 0, 0.911, 1.62, 0.032)
      for (let i = -9; i <= 9; i++) box('door', 0, i * 0.08, 0.033, 0.87, 0.051, 0.059, 1.38, 0.274)
      for (const s of sides) box('wood', s * 0.482, 0, 0.041, 0.072, 1.774, 0.107)
    })
    at(0, podium, -bay, 0, () => {
      const w = 0.525
      for (const s of sides) box('rubble', (s * (w + half)) / 2, 1.4, 0, half - w, 2.8, 0.297, 1.53, 0.24)
      arch(w, 1.68, 0.56, 2.8, 0.292, 'rubble', 1.59, 0.122, 'brick')
    })
    box('shade', 0, 1.64, -len, 2 * half + 0.07, 3.53, 0.19, 0.03)
  })
}

function halfway() {
  at(landing, -levels[1], junction, 0, () => {
    const w = landingStart - landingEnd
    paving(0, 0, w, westHalf * 2)
    masonry(0, -westHalf - 0.12, w, 0.24)
    at(w / 2, 0, 0, PI / 2, () => boards(westHalf, w, 0))
    // Facing west, the south opening is to the walker's left.
    at(0, 0, westHalf + 0.109, PI, () => arch(0.69, 1.72, 0.561, 3.22, 0.236, 'wall', 1, 0.101, 'blocks'))
    for (const s of sides) masonry((s * (w / 2 + 0.69)) / 2, westHalf + 0.11, w / 2 - 0.69, 0.229, 3.22)
    at(-0.26, 2.062, -westHalf + 0.012, 0, () => sconce(1.46))
    const { half, depth } = sideRoom
    at(0, 0, westHalf + depth / 2, 0, () => {
      paving(0, 0, half * 2, depth)
      // Behind the stair lining, set the outside of this room back
      // by 12 mm, including the edge of its ceiling.
      for (const s of sides) {
        masonry(s * (half + 0.12), 0, 0.24, depth + 0.23, 2.92)
        masonry((s * (half + w / 2)) / 2, -depth / 2 + 0.126, half - w / 2, 0.228, 2.92)
      }
      masonry(0, depth / 2 + 0.113, 2 * half, 0.23, 2.92)
      box('brick', 0, 2.982, 0.006, 2 * half, 0.15, depth - 0.012, 0.78, 0.442)
      for (const z of [-0.946, 0, 0.946]) box('door', 0, 2.797, z, half * 2, 0.18, 0.19, 0.69, 0.4)
      at(0.823, 1.87, depth / 2 - 0.325, PI, () => lamp(0, 0, 0, 0.83, 2.35, true))
    })
  })
}

function westWays() {
  at(westTop, 0, junction, PI / 2, () => {
    // Shoulder the narrower stair opening into the full-width cross aisle.
    for (const s of sides)
      masonry((s * (reach + westHalf)) / 2, 0, reach - westHalf + 0.02, 0.36, height)
    arch(westHalf, 2.12, 0.94, height, 0.36, 'rubble', 1.63, 0.119, 'brick')
    flight(westHalf, 12)
  })
  halfway()
  at(landingEnd, -levels[1], junction, PI / 2, () => flight(westHalf, 13))
  at(foot, -levels[2], junction, PI / 2, () => {
    arch(tunnelHalf, 1.73, 0.532, 3.26, 0.32, 'blocks', 0.6, 0.101, 'brick')
    for (const s of sides)
      box(
        'wall',
        (s * (westHalf + tunnelHalf)) / 2,
        1.54,
        0,
        westHalf - tunnelHalf + 0.02,
        3.2,
        0.314,
        0.65,
        0.37,
      )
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
  passageDetails()
  at(bend[0], 0, bend[1], PI, rib)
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
    const entry = distance === 0,
      flat = entry || i === 1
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
          (flat ? 0.377 : 1.06) * bounce(t) * (1 - Math.abs(dx) * 0.83),
        ]
      },
      '#9fccef',
    )
    for (const s of sides)
      grid(
        flat ? (entry && s === -1 ? 'stone' : 'rubble') : 'wall',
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
            flat
              ? (entry ? (s === -1 ? 4.42 : 0.846) : 0.38) * (1.27 - 0.53 * v)
              : bounce(t) * (0.46 + 0.54 * (1 - v)),
          ]
        },
        flat ? 1 : '#93b9df',
      )
    if (flat)
      grid('brick', 6, n, (u, t) => [
        ...point(t, (1 - 2 * u) * tunnelHalf, 2.46),
        1.32 * u,
        t * len,
        0,
        -1,
        0,
        0.258,
      ])
    else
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

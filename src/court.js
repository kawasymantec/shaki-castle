import {
  wings,
  flight,
  gallery,
  supports,
  passages,
  entryBay,
  mouth,
  halfWidth,
  low,
  high,
  step,
} from './court-plan.js'
import { entry as cellarEntry } from './descent-plan.js'
import { corner } from './approach-plan.js'
import { grain, pierShaft, stoneStep, wornCourse } from './masonry.js'
import { watchBay, room } from './watch-plan.js'
import {
  PI,
  TAU,
  abs,
  sin,
  cos,
  sqrt,
  max,
  rand,
  clamp,
  at,
  world,
  lamps,
  grid,
  box,
  face,
  post,
  floor,
  pavingPoint,
} from './build.js'
export { low, high, step }
const top = high + step
const side = [-1, 1]

export function lamp(x, y, z, scale = 1, strength = 1.5, wall = false) {
  lamps.push([...world(x, y, z), strength])
  const s = scale
  if (wall) {
    box('iron', x, y - 0.17 * s, z - 0.23 * s, 0.08 * s, 0.08 * s, 0.5 * s)
    box('iron', x, y - 0.17 * s, z - 0.4 * s, 0.18 * s, 0.4 * s, 0.08 * s)
  }
  post('iron', x, y - 0.29 * s, z, 0.07 * s, 0.1 * s, 0.195 * s, 8)
  grid('lit', 8, 1, (u, v) => {
    let a = u * TAU,
      r = (0.136 + 0.042 * v) * s
    return [x + sin(a) * r, y + (0.4 * v - 0.19) * s, z + cos(a) * r, u, v, sin(a), -0.12, cos(a)]
  })
  post('iron', x, y + 0.2 * s, z, 0.235 * s, 0.068 * s, 0.204 * s, 8)
  for (let k of [-0.19, 0.187])
    post('gold', x, y + k * s, z, (0.164 + 0.104 * k) * s, 0.023 * s, (0.164 + 0.104 * k) * s, 8)
  post('iron', x, y + 0.265 * s, z, 0.2 * s, 0.14 * s, 0.042 * s, 8)
  post('gold', x, y + 0.395 * s, z, 0.05 * s, 0.093 * s, 0.014 * s, 8)
  for (let j = 0; j < 4; j++) {
    let a = (TAU * (j + 0.5)) / 4
    post(
      'iron',
      x + 0.155 * s * sin(a),
      y - 0.205 * s,
      z + 0.155 * s * cos(a),
      0.019 * s,
      0.42 * s,
      0.021 * s,
      5,
      1,
      false,
    )
  }
}

export function streetLight(x, y, z) {
  post('iron', x, y, z, 0.155, 0.2, 0.126, 8)
  post('iron', x, y + 0.2, z, 0.09, 2.2, 0.047, 10)
  for (const dy of [0.24, 0.36, 1.68, 2.21]) post('gold', x, y + dy, z, 0.086, 0.035, 0.088, 8)
  lamp(x, y + 2.57, z, 1.17, 3.5)
}

// A vault has two spandrels and a continuously UV-mapped intrados.
export function arch(
  r,
  spring,
  rise,
  height,
  depth,
  material = 'rubble',
  tone = 1,
  ring = 0.19,
  bricks = 'brick',
  both = true,
  courses = 1,
) {
  const count = r > 1.52 ? 20 : 14,
    a0 = rand(0, 5)
  // Use the same cut on the underside, facing and border. The far
  // facing runs in the opposite direction. Keep both spring points fixed.
  const masonry = ring && bricks !== 'iron'
  const loss = (u, side) =>
    !masonry || u === 0 || u === 1 || (!both && side < 0)
      ? 0
      : grain(41 * a0 + Math.round(u * count) + side * 103) ** 8
  const chipDepth = Math.min(0.058, ring * 0.38)
  for (let j of both ? side : [1]) {
    grid(
      material,
      count,
      3,
      (u, v) => {
        const chip = (1 - v) * chipDepth * loss(u, j)
        const a = PI * (u - 0.5),
          x = j * sin(a) * (r + chip),
          h = spring + (rise + chip) * cos(a),
          y = h + (height - h) * v
        return [x, y, (j * depth) / 2, (x + a0) * courses, y * courses, 0, 0, j, 1 - 0.22 * v ** 4]
      },
      tone,
    )
    if (ring) {
      grid(
        bricks,
        count,
        masonry ? 2 : 1,
        (u, v) => {
          const a = PI * (u - 0.5)
          const k = 41 * a0 + u * count + j * 103
          const chip = loss(u, j)
          const edge = v === 0 && masonry
          const offset = edge
            ? chipDepth * chip
            : v === 0.5
              ? Math.min(0.023, ring * 0.18) + ring * 0.57 * chip
              : v * ring * (masonry ? 0.89 + 0.15 * grain(k + 33) : 1)
          const x = sin(a) * (r + offset)
          const y = spring + (rise + offset) * cos(a)
          const z = depth / 2 + (edge ? 0.003 : masonry ? 0.016 + 0.014 * grain(k - 44) : 0.016)
          const bevel = edge ? -0.8 : v === 0.5 ? -0.12 : 0
          const light = edge ? 0.85 - chip * 0.58 : 1 - chip * 0.47
          return [
            j * x,
            y,
            j * z,
            offset * 1.1,
            r * PI * u * 1.36 * courses + a0,
            j * sin(a) * bevel,
            cos(a) * bevel,
            edge ? j * 0.6 : j,
            light,
          ]
        },
        tone.isColor ? tone.clone().multiplyScalar(1.14) : 1.14 * tone,
      )
    }
  }
  grid(
    'brick',
    count,
    Math.ceil(depth / 0.85),
    (u, v) => {
      const a = (u - 0.5) * PI
      const cut = v === 1 ? loss(u, 1) : v === 0 ? loss(1 - u, -1) : 0
      return [
        sin(a) * (r + cut * chipDepth),
        spring + (rise + cut * chipDepth) * cos(a),
        depth * (v - 0.5),
        PI * r * u * courses + a0,
        v * depth * courses,
        -sin(a),
        -cos(a),
        0,
        1 - cut * 0.35,
      ]
    },
    tone.isColor ? tone.clone().multiplyScalar(0.7) : 0.7 * tone,
  )
}

function door(x, y, z, w = 1.3, h = 2.55) {
  at(x, y, z, 0, () => {
    const r = w / 2
    box('shade', 0, h / 2, 0, w + 0.13, h + 0.06, 0.02)
    // The jamb, head and threshold cover the sides of this fixed leaf.
    face('door', 0, h * 0.5, 0.083, w, h, 1.24, 4, 6)
    for (let j of side) {
      box('wood', j * (r + 0.045), h * 0.5, 0.1, 0.105, h + 0.08, 0.16)
      box('wood', j * r * 0.5, 0.2, 0.102, r - 0.02, 0.13, 0.04)
      for (const ht of [0.43, h - 0.49]) {
        box('iron', j * r * 0.66, ht, 0.137, r * 0.68, 0.055, 0.042)
        box('gold', j * r * 0.39, ht, 0.16, 0.05, 0.056, 0.015)
      }
      box('gold', j * 0.092, 1.04, 0.156, 0.068, 0.12, 0.074)
    }
    wornCourse('wood', 0, h, 0.09, w + 0.18, 0.116, 0.14)
    box('wood', 0, h * 0.5, 0.09, 0.044, h, 0.06, 0.65)
    wornCourse('blocks', 0, 0.04, 0.16, w + 0.26, 0.08, 0.37, 1.27)
  })
}
function windowAt(x, y, z) {
  at(x, y, z, 0, () => {
    box('wood', 0, 0, 0.03, 0.85, 1.21, 0.08)
    face('glass', 0, 0, 0.08, 0.74, 1.08)
    for (let i = -2; i <= 2; i++) box('iron', i * 0.136, 0, 0.108, 0.026, 1.07, 0.035)
    for (let k of [-0.36, 0, 0.36]) box('iron', 0, k, 0.108, 0.76, 0.027, 0.034)
    wornCourse('stone', 0, -0.633, 0.08, 0.97, 0.096, 0.27, 0.91)
  })
}
export function rail(span = 4, tint = 1, scale = 1) {
  box('wood', 0, 0.078, 0, span - 0.54, 0.125, 0.18, 0.71 * tint)
  wornCourse('wood', 0, 1.026 * scale, 0, span - 0.5, 0.095, 0.17, tint)
  box('wood', 0, 0.959 * scale, 0, span - 0.5, 0.046, 0.105, 0.71 * tint)
  const count = Math.max(3, Math.round((span - 0.96) / 0.216))
  for (let i = 0; i <= count; i++) {
    const x = (span - 0.96) * (i / count - 0.5)
    post('wood', x, 0.114, 0, 0.041, 0.956 * scale - 0.114, 0.042, 7, rand(0.7, 1.1) * tint, false)
    for (let y of [0.22, 0.77]) post('wood', x, y * scale, 0, 0.057, 0.07, 0.057, 6, tint, false)
    post('wood', x, 0.37 * scale, 0, 0.057, 0.22, 0.04, 7, 0.96 * tint, false)
  }
}
function bay(b, level, i) {
  const { span, center, small, landing, solidBelow } = b
  const { pier, depth, wall } = gallery
  const r = (span - pier) / 2
  const through = !level && b === cellarEntry
  at(center, low + step * level, 0, 0, () => {
    if (level || !solidBelow) {
      arch(
        r,
        small ? 1.9 : 1.56,
        small ? 0.63 : 1.35,
        step,
        depth,
        'rubble',
        1.66,
        0.165,
        'brick',
        true,
        1.25,
      )
      if (level && !landing) rail(span)
      if (level && solidBelow) {
        // Dark round vent over each narrow arch on the north face.
        grid('shade', 16, 1, (u, v) => [
          0.143 * v * sin(TAU * u),
          2.947 + 0.143 * v * cos(TAU * u),
          depth / 2 + 0.01,
          u,
          v,
          0,
          0,
          1,
        ])
      }
    }
    // The gate passage supplies the vault through to this arch.
    if (!level && b === entryBay) return
    if (!level && b === watchBay) {
      const { opening: w, height: h } = room
      for (const s of side) {
        box('rubble', (s * (span + w)) / 4, step / 2, -wall - 0.17, (span - w) / 2, step, 0.34, 1.19, 0.65)
        box('wood', (s * (w + 0.09)) / 2, h / 2, -wall - 0.13, 0.12, h + 0.1, 0.49)
      }
      box('rubble', 0, (h + step) / 2, -wall - 0.17, w, step - h, 0.34, 1.19, 0.65)
      box('wood', 0, h + 0.05, -wall - 0.13, w + 0.25, 0.128, 0.49)
      box('blocks', 0, 0.018, -wall - 0.11, w + 0.23, 0.05, 0.61)
      windowAt(-1.04, 1.34, -wall + 0.02)
    } else if (!through) {
      box(
        level ? 'brick' : 'rubble',
        0,
        step / 2,
        -wall - 0.17,
        span,
        step,
        0.34,
        level ? 1.36 : 1.19,
        0.65,
        level ? 2.05 : 1,
      )
      if (!small || landing) {
        door(0, 0, -wall + 0.02, 1.05, 2.14)
        if (span >= 3.74) windowAt((i + level) % 2 === 0 ? -1.04 : 1.04, 1.34, -wall + 0.02)
      }
    }
    // Each barrel spans the space between the deep transverse ribs.
    // Match the spring of the smaller vaults to their neighbours.
    grid(
      'brick',
      12,
      4,
      (u, v) => {
        const a = (u - 0.5) * PI
        return [
          r * sin(a),
          2.53 + 0.61 * cos(a),
          v * (wall - depth / 2 + 0.06) - wall - 0.03,
          (2 * r + 0.49) * u * 1.9,
          6.55 * v,
          (-sin(a) * 0.61) / r,
          -cos(a),
          0,
          0.79 + v * 0.48,
        ]
      },
      0.83,
    )
    if (level) {
      box('rubble', 0, step + 0.065, 0, span, 0.15, 0.75, 1.26)
      const count = Math.round(span / 0.46)
      for (let k = 0; k < count; k++)
        box('wood', span * ((k + 0.5) / count - 0.5), step + 0.18, 0.41, 0.121, 0.16, 0.84, 0.84)
    }
  })
}
function piers(wing, level) {
  const { pier, depth, axis } = gallery
  const { width, spring, rise } = passages[level]
  for (const { x, width: w, near, far, kind } of supports(wing, level)) {
    // At each corner the short wing already fills the shared square.
    // Only build the return beyond it on the east and west sides.
    const corner = kind === 'front' && wing.x !== 0 && abs(x) > (wing.length - pier) / 2
    const start = corner ? pier / 2 : near
    const d = far - start,
      z = -(start + far) / 2
    if (kind === 'wall') {
      box('rubble', x, step / 2, z, w, step, d, 1.61, 0.4)
      continue
    }
    // The upper piers are brick throughout. The stone piers below have a
    // brick springing course. Run the jamb all the way to the room wall.
    const joint = spring
    pierShaft(level ? 'brick' : 'rubble', x, z, w, joint, d, level ? 1.48 : 1.56, level ? 2.05 : 0.89)
    box('brick', x, (step + joint) / 2, z, w, step - joint, d, 1.36, 0.36, 2.05)
  }
  wing.piers.forEach((x, i) => {
    at(x, 0, -axis, PI / 2, () => {
      arch(width / 2, spring, rise, step, pier, 'brick', 1.27, 0.17, 'brick', true, 2.05)
    })
    // The pale rubble spandrel continues across the face of the pier.
    // Keep the finer courses on the inside of the covered walk.
    const sill = level ? 1.575 : spring
    face('rubble', x, (step + sill) / 2, depth / 2 + 0.005, pier, step - sill, 1.66, 2, 6)
    // Only one wing trims the shared corner pier.
    const cornerPier = i === 0 || i === wing.piers.length - 1
    if (cornerPier && wing.x !== 0) return
    if (level) {
      for (const [h, w] of [
        [1.49, 0.804],
        [1.56, 0.856],
      ])
        box('brick', x, h, 0, w, 0.067, w, 1.52)
    }
    if (!cornerPier && (i + level) % 3 === 1) lamp(x, 1.48, depth / 2 + 0.35, 0.83, 1.56, true)
    else if (!cornerPier && (i + level) % 3 === 2 && !(wing.name === 'north' && abs(x) < 2))
      at(x + pier / 2, 1.82, -axis - 1.35, PI / 2, () => lamp(0, 0, 0.317, 0.74, 1.88, true))
  })
}

function makeGallery(wing) {
  const { length: w, bays } = wing
  const count = bays.length
  for (let level = 0; level <= 1; level++) {
    bays.forEach((b, i) => bay(b, level, i))
    const f = low + step * level
    at(0, f, 0, 0, () => piers(wing, level))
    // Interrupt the raised floor, plinth and fascia at the gate passage.
    const gap = !level && bays[0] === entryBay ? entryBay.span - gallery.pier / 2 : 0
    const run = w - gap
    box('blocks', gap / 2, f - 0.17, -1.7, run, 0.32, 4.18, 0.89, 0.98)
    // Soft shadows under the ribs are baked into the floor vertices once.
    grid('tile', Math.ceil(run / 0.217), 19, (u, v) => {
      const x = (u - 0.5) * run + gap / 2
      const z = 0.38 - 4.2 * v
      let dist = w
      for (const p of wing.piers) dist = Math.min(dist, abs(x - p))
      const light = clamp((dist - 0.22) / 1.05)
      // Dust and contact shade gather beside the post, while the central
      // walking line settles slightly between the two jambs.
      const clear = passages[level].width / 2
      const lateral = abs(z + gallery.axis)
      const contact = clamp(Math.max(dist - gallery.pier / 2, clear - lateral) / 0.28)
      const edge = clamp(Math.min(run * u, run * (1 - u), 4.2 * v, 4.2 * (1 - v)) / 0.25)
      const track = clamp(1 - (lateral / clear) ** 2)
      const shade = (0.78 + light * 0.86) * (1.28 - 0.39 * v) * (0.56 + 0.44 * contact)
      return pavingPoint('tile', x, f - 0.002 * track * edge, z, 0.013 * edge, shade)
    })
    box('wood', gap / 2, f - 0.04, 0.421, run, 0.085, 0.09, 0.93, 0.62)
    if (wing.x === 0) {
      // Corner connections between the long and short wings.
      for (let s of side) {
        // The southwest return follows the side of the vaulted passage.
        const [cx, , cz] = world(s * (w / 2 + gallery.axis), 0, -gallery.axis)
        const gate = level === 0 && abs(cx - corner.x) < 0.01 && abs(cz - corner.z) < 0.01
        const size = gate ? -mouth.returnX - halfWidth : 4
        const x = s * (w / 2 + size / 2)
        box('blocks', x, f - 0.18, -2.07, size, 0.34, 4.16)
        floor('tile', x, f, -2.03, size, 4.08, 1.12, 0.25, 0.013)
        box('rubble', x, f + step * 0.5, -3.96, size + 0.09, step, 0.392, 0.86)
        box('rubble', s * (w / 2 + size - 0.04), f + step * 0.5, -2, 0.4, step, 4, 0.86)
        box('brick', x, f + step - 0.32, -2, size, 0.6, 4, 0.45)
        if (!gate) {
          door(x, f, -3.74, 1.06, 2.13)
          if (level) lamp(x + 1.14, f + 1.84, -3.4, 0.81, 1.67, true)
        }
      }
    }
  }
  box('wood', 0, top + 0.21, 0, w, 0.29, 0.78, 0.66)
  box('wood', 0, top + 0.351, 0.59, w + 1.5, 0.07, 0.77, 0.82)
  box('wood', 0, top + 0.285, 0.873, w + 1.62, 0.24, 0.14)
  box('wood', 0, top + 0.401, 0.928, w + 1.78, 0.054, 0.115, 0.62)
  box('wood', 0, top + 0.166, 0.8, w + 1.57, 0.043, 0.112, 1.4)
  grid(
    'roof',
    count,
    1,
    (u, v) => {
      const x = (u - 0.5) * (w - 1.83 + 12 * v + 3.66)
      return [x, top + 0.386 + v * 3.15, 0.915 - 6 * v, x, 6.77 * v, 0, 0.885, 0.465]
    },
    1.13,
  )
  // Ridge coping.
  box('blocks', 0, top + 3.54, -5.09, w + 10.16, 0.161, 0.24, 0.62)
}

// The parapet climbs in a continuous line beside the treads. The cap
// returns down each side, with the two exposed edges softened by wear.
function stairParapet(run, steps) {
  const sideWidth = 0.1175
  const rise = 0.387
  const [X, , Z] = world(0, 0, 0)
  const seed = X * 3.1 + Z * 2.9
  const lip = [
    [-0.13, -0.004, -1, 0],
    [-0.13, 0.045, -0.98, 0.2],
    [-0.109, 0.069, -0.15, 0.98],
    [0.109, 0.069, 0.15, 0.98],
    [0.13, 0.045, 0.98, 0.2],
    [0.13, -0.004, 1, 0],
  ]
  for (const s of side) {
    grid('rubble', steps, 6, (u, v) => {
      const t = s > 0 ? u : 1 - u
      const z = run * (1 - t)
      const y = (high * t + rise + 0.03) * v - 0.03
      return [s * sideWidth, y, z, -s * z, y, s, 0, 0, 0.91 + 0.33 * v]
    })
    const top = s > 0 ? rise : rise + high
    at(0, 0, s > 0 ? run : 0, s > 0 ? 0 : PI, () => {
      face('rubble', 0, (top - 0.03) / 2, 0, sideWidth * 2, top + 0.03, 1.14)
      grid(
        'rock',
        3,
        1,
        (u, v) => {
          const [x, h] = lip[1 + Math.round(3 * u)]
          return [x, top + h * v, 0, x, h * v, 0, 0, 1]
        },
        '#c2c8a4',
      )
    })
  }
  grid(
    'rock',
    5,
    steps,
    (u, v) => {
      const [x, h, nx, ny] = lip[Math.round(5 * u)]
      const wear = (grain(seed + v * steps * 3 + u) - 0.5) * sin(PI * v)
      const knock = grain(seed + Math.round(v * steps) + (x > 0 ? 42 : 0)) ** 9 * sin(PI * v)
      const chipped = h > 0 && h < 0.06 ? knock : 0
      const z = run * (1 - v)
      return [
        x - Math.sign(x) * chipped * 0.017,
        rise + h + high * v + wear * 0.012 - chipped * 0.038,
        z,
        0.38 * u,
        -z,
        nx,
        ny,
        (ny * high) / run,
        1 + wear * 0.33 - 0.47 * chipped,
      ]
    },
    '#c2c8a4',
    { preserveProfile: true },
  )
}

function stair() {
  const { foot, top, half, steps } = flight
  const run = foot - top,
    tread = run / steps
  for (let i = 0; i < steps; i++) {
    const h = (high * (i + 1)) / steps,
      z = run - (i + 0.5) * tread
    stoneStep(0, h, z, half * 2 - 0.355, tread, h, 1.13)
  }
  for (const s of side) {
    const x = s * (half - 0.06)
    at(x, 0, 0, 0, () => stairParapet(run, steps))
    for (let j = 0; j <= 5; j++) {
      const t = 0.02 + 0.96 * (j / 5)
      box('wood', x, 0.706 + high * t, run * (1 - t), 0.086, 0.618, 0.093, 1.33)
    }
    grid('wood', 8, 1, (u, v) => {
      const a = TAU * u
      return [
        x + 0.059 * sin(a),
        1.04 + v * high + 0.066 * cos(a),
        run * (1 - v),
        u * 0.45,
        v * 7.5,
        sin(a),
        cos(a),
        (cos(a) * high) / run,
      ]
    })
  }
  // The timber sill and the gallery paving already cover this landing.
  // Keep its support below the lowest points of the tile relief.
  box('blocks', 0, high - 0.15, -0.32, half * 2, 0.26, 0.64)
}

export function architecture() {
  for (const wing of wings) at(wing.x, 0, wing.z, wing.angle, () => makeGallery(wing))
  at(flight.x, 0, flight.top, 0, stair)
}

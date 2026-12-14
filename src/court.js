import { wings, flight } from './court-plan.js'
import { inGateFrame, basin, corner } from './approach-plan.js'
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
} from './build.js'
export const low = 0.36,
  step = 4.12,
  high = low + step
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
) {
  const count = r > 1.52 ? 20 : 14,
    a0 = rand(0, 5)
  for (let j of both ? side : [1]) {
    grid(
      material,
      count,
      3,
      (u, v) => {
        let a = PI * (u - 0.5),
          x = j * sin(a) * r,
          h = spring + rise * cos(a),
          y = h + (height - h) * v
        return [x, y, (j * depth) / 2, x + a0, y, 0, 0, j, 1 - 0.22 * v ** 4]
      },
      tone,
    )
    if (ring)
      grid(
        bricks,
        count,
        1,
        (u, v) => {
          const a = PI * (u - 0.5),
            x = sin(a) * (r + ring * v),
            y = spring + (rise + ring * v) * cos(a)
          return [j * x, y, j * (depth / 2 + 0.016), v * ring * 1.1, r * PI * u * 1.36, 0, 0, j]
        },
        1.14 * tone,
      )
  }
  grid(
    'brick',
    count,
    Math.ceil(depth / 0.85),
    (u, v) => {
      const a = (u - 0.5) * PI
      return [
        sin(a) * r,
        spring + rise * cos(a),
        depth * (v - 0.5),
        PI * r * u + a0,
        v * depth,
        -sin(a),
        -cos(a),
        0,
      ]
    },
    0.7 * tone,
  )
}

function door(x, y, z, w = 1.3, h = 2.55) {
  at(x, y, z, 0, () => {
    const r = w / 2
    box('shade', 0, h / 2, 0, w + 0.13, h + 0.06, 0.02)
    box('door', 0, h * 0.5, 0.045, w, h, 0.076, 0.82)
    for (let j of side) {
      box('wood', j * (r + 0.045), h * 0.5, 0.1, 0.105, h + 0.08, 0.16)
      box('wood', j * r * 0.5, 0.2, 0.102, r - 0.02, 0.13, 0.04)
      for (const ht of [0.43, h - 0.49]) {
        box('iron', j * r * 0.66, ht, 0.137, r * 0.68, 0.055, 0.042)
        box('gold', j * r * 0.39, ht, 0.16, 0.05, 0.056, 0.015)
      }
      box('gold', j * 0.092, 1.04, 0.156, 0.068, 0.12, 0.074)
    }
    box('wood', 0, h, 0.09, w + 0.18, 0.116, 0.14)
    box('wood', 0, h * 0.5, 0.09, 0.044, h, 0.06, 0.65)
    box('blocks', 0, 0.04, 0.16, w + 0.26, 0.08, 0.37)
  })
}
function windowAt(x, y, z) {
  at(x, y, z, 0, () => {
    box('wood', 0, 0, 0.03, 0.85, 1.21, 0.08)
    face('glass', 0, 0, 0.08, 0.74, 1.08)
    for (let i = -2; i <= 2; i++) box('iron', i * 0.136, 0, 0.108, 0.026, 1.07, 0.035)
    for (let k of [-0.36, 0, 0.36]) box('iron', 0, k, 0.108, 0.76, 0.027, 0.034)
    box('stone', 0, -0.633, 0.08, 0.97, 0.096, 0.27, 0.78)
  })
}
function rail(span = 4) {
  box('wood', 0, 0.078, 0, span - 0.54, 0.125, 0.18, 0.71)
  box('wood', 0, 1.026, 0, span - 0.5, 0.095, 0.17)
  box('wood', 0, 0.959, 0, span - 0.5, 0.046, 0.105, 0.71)
  for (let i = -7; i <= 7; i++) {
    let x = ((span - 0.96) / 14) * i
    post('wood', x, 0.114, 0, 0.041, 0.842, 0.042, 7, rand(0.7, 1.1), false)
    for (let y of [0.22, 0.77]) post('wood', x, y, 0, 0.057, 0.07, 0.057, 6, 1, false)
    post('wood', x, 0.37, 0, 0.057, 0.22, 0.04, 7, 0.96, false)
  }
}
function bay(index, count, level, wing, span) {
  const through = level === 0 && wing === 0 && index === 0
  const y = low + step * level
  const stairs = wing === 0 && index === 0
  at(index * span, y, 0, 0, () => {
    arch(span / 2 - 0.345, 1.875, 1.74, step, 0.72, 'rubble', 1.53, 0.209)
    if (level > 0 && !stairs) rail(span)
    if (!through) {
      box('rubble', 0, step / 2, -3.91, span, step, 0.34, 0.62, 0.75)
      door(0, 0, -3.72)
      if ((index + level) % 2 === 0) windowAt(-1.26, 1.49, -3.72)
      else windowAt(1.26, 1.49, -3.72)
    }
    // Shallow barrel vault over each gallery bay.
    grid('brick', 12, 4, (u, v) => {
      let a = (u - 0.5) * PI
      return [
        (span / 2) * sin(a),
        3.01 + 0.94 * cos(a),
        v * 3.45 - 3.79,
        3.67 * u,
        3.45 * v,
        -sin(a) * 0.47,
        -cos(a),
        0,
        0.51,
      ]
    })
    if (level === 1) {
      box('rubble', 0, step + 0.065, 0, span, 0.15, 0.75, 1.26)
      for (let j = 0; j < 9; j++)
        box('wood', (span * (j - 4)) / 9, step + 0.18, 0.41, 0.121, 0.16, 0.84, 0.84)
    }
    if (index === -(count - 1) / 2) pillar(-span / 2, y, level, index, wing)
    pillar(span / 2, y, level, index + 1, wing)
  })
}
function pillar(x, y, level, i, wing) {
  at(x, 0, 0, 0, () => {
    box(level ? 'brick' : 'rubble', 0, 0.945, 0, 0.69, 1.89, 0.72, level ? 1.08 : 1.48, 0.36)
    box('rubble', 0, (step + 1.875) / 2, 0, 0.69, step - 1.875, 0.72, 1.53, 0.46)
    box('blocks', 0, 0.108, 0, 0.775, 0.216, 0.797, 0.92)
    box('brick', 0, 0.237, 0, 0.74, 0.063, 0.75, 1.08)
    for (const [h, w, k] of [
      [1.775, 0.734, 0.051],
      [1.846, 0.808, 0.09],
      [1.914, 0.875, 0.065],
    ]) {
      box('brick', 0, h, 0, w, k, w + 0.04, 1.17)
    }
    if ((i + level) % 2 === 0) lamp(0, 1.56, 0.71, 0.87, 1.53, true)
    else lamp(0, 2.31, -3.36, 0.8, 2.25, true)
    at(0, 0, -2.05, PI / 2, () => {
      arch(1.333, 1.97, 1.234, 4.03, 0.47, 'brick', 0.69, 0.164)
      for (const s of side) box('brick', s * 1.533, 0.995, 0, 0.4, 1.99, 0.47, 0.74, 0.65)
    })
  })
}

function gallery(count, wing, span) {
  const w = count * span
  for (let level = 0; level <= 1; level++) {
    for (let i = -(count - 1) / 2; i <= (count - 1) / 2; i++) bay(i, count, level, wing, span)
    const f = low + step * level
    box('blocks', 0, f - 0.17, -1.7, w, 0.32, 4.18, 0.89, 0.98)
    floor('tile', 0, f, -1.72, w, 4.2, 0.87, 0.67)
    box('wood', 0, f - 0.04, 0.421, w, 0.085, 0.09, 0.78)
    if (wing % 2 === 0) {
      // Corner connections between the long and short wings.
      for (let s of side) {
        let x = s * (w / 2 + 2)
        box('blocks', x, f - 0.18, -2.07, 4, 0.34, 4.16)
        floor('tile', x, f, -2.03, 4, 4.08, 1, 0.82)
        // Identify the open corner in world coordinates: the south gallery's
        // local X axis points west. All other corners retain both outer walls.
        const [cx, , cz] = world(x, 0, -2)
        const gate = level === 0 && abs(cx - corner.x) < 0.01 && abs(cz - corner.z) < 0.01
        if (!gate) {
          box('rubble', x, f + step * 0.5, -3.96, 4.09, step, 0.392, 0.86)
          box('rubble', s * (w / 2 + 3.96), f + step * 0.5, -2, 0.4, step, 4, 0.86)
        }
        box('brick', x, f + step - 0.32, -2, 4, 0.6, 4, 0.45)
        if (!gate) lamp(x, f + 2.4, -3.39, 1, 3, true)
      }
    }
  }
  box('wood', 0, top + 0.21, 0, w, 0.29, 0.75, 0.66)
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

function stair() {
  const { foot, top, half, steps } = flight
  const run = foot - top,
    tread = run / steps
  for (let i = 0; i < steps; i++) {
    const h = (high * (i + 1)) / steps,
      z = run - (i + 0.5) * tread
    box('blocks', 0, h / 2, z, half * 2, h, tread + 0.002, 0.96)
    box('stone', 0, h - 0.04, z + tread / 2, half * 2 + 0.02, 0.08, 0.088)
    for (const side of [-1, 1]) {
      const x = side * (half - 0.06)
      box('rubble', x, h / 2 + 0.105, z, 0.235, h + 0.21, tread + 0.003, 1.12)
      box('rock', x, h + 0.21, z, 0.248, 0.058, tread + 0.012, 1.12)
    }
  }
  for (const s of side) {
    for (let j = 0; j <= 10; j++) {
      const t = j / 10
      post('wood', s * (half - 0.06), 0.205 + high * t, run * (1 - t), 0.069, 0.905, 0.063, 8)
    }
    grid('wood', 8, 1, (u, v) => {
      const a = TAU * u
      return [
        s * (half - 0.06) + 0.083 * sin(a),
        1.11 + v * high + 0.085 * cos(a),
        run * (1 - v),
        u * 0.45,
        v * 7.5,
        sin(a),
        cos(a),
        (cos(a) * high) / run,
      ]
    })
    box('wood', s * 1.45, high + 0.53, -0.46, 0.09, 1.04, 0.12)
    for (const offset of [0.1, 1.02]) box('wood', s * 1.39, high + offset, -0.46, 0.66, 0.09, 0.16)
  }
  box('blocks', 0, high - 0.14, -0.32, half * 2, 0.28, 0.64)
}

function gatehouse() {
  // A low brick opening leads into the junction of the two existing galleries.
  floor('pave', 0, low - 0.006, 19.99, 5.68, 5.9, 0.91, 0.46)
  box('wood', 0, 4.14, 19.62, 5.79, 0.35, 4.94, 0.68)
  for (const s of side) {
    at(s * 2.25, 0, 17.79, -s * 0.605, () => box('rubble', 0, 2.32, 0, 0.45, 4, 2.34, 1.11, 0.42))
    box('rubble', s * 1.75, 2.32, 20.04, 0.47, 4, 4.05, 1.13, 0.58)
    box('blocks', s * 1.74, 0.5, 20.05, 0.53, 0.29, 3.98, 0.98)
  }
  at(0, low, 18.88, 0, () => arch(1.527, 1.85, 1.37, 3.8, 0.66, 'brick', 0.96, 0.171))
  at(1.16, 2.51, 20.62, -PI / 2, () => lamp(0, 0, 0, 0.91, 2.8, true))
  // A shallow octagonal basin leaves both sides of the vestibule walkable.
  at(basin.x, low, basin.z, 0, () => {
    post('rock', 0, 0, 0, 1.12, 0.079, 1.1, 8, 1.32)
    post('shade', 0, 0.082, 0, 1.01, 0.106, 1.015, 8, 0.84)
    post('iron', 0, 0.191, 0, 1.007, 0.018, 1.007, 8, 4.18)
    for (let n = 0; n < 8; n++)
      at(0, 0, 0, ((n + 0.5) * PI) / 4, () => {
        box('blocks', 0, 0.206, 0.966, 0.797, 0.34, 0.14, 1.44, 0.28)
        box('rock', 0, 0.364, 0.966, 0.804, 0.066, 0.18, 1.66)
      })
    post('gold', 0, 0.2, 0, 0.027, 0.74, 0.021, 10, 1.1)
    for (const [y, r] of [
      [0.42, 0.27],
      [0.72, 0.158],
      [0.94, 0.078],
    ]) {
      post('gold', 0, y, 0, r * 0.42, 0.075, r, 12, 0.87)
      post('gold', 0, y + 0.074, 0, r, 0.028, r, 12, 1.12)
    }
  })
  // The large timber gate faces a round, brick-domed vestibule.
  at(0, 0, 21.75, 0, () => {
    floor('pave', 0, low, 4.1, 10, 8.4, 1.12, 0.42)
    for (let [z, w] of [
      [0.26, 1.58],
      [7.85, 2.19],
    ]) {
      for (let x of side) box('rubble', (x * (5 + w)) / 2, 2.94, z, 5 - w, 5.2, 0.52, 1.12, 0.64)
      at(0, low, z, 0, () =>
        arch(w, z < 1 ? 1.89 : 2.71, z < 1 ? 1.65 : 2.14, 5.19, 0.52, 'rubble', 1.42, 0.26, 'blocks'),
      )
    }
    for (const s of side) {
      box('rubble', s * 4.8, 2.94, 4.08, 0.42, 5.21, 8.18, 0.97, 0.52)
      at(s * 4.57, low, 4.05, (-s * PI) / 2, () => {
        for (const i of side) {
          at(1.82 * i, 0.3, 0, 0, () => door(0, 0, 0, 2.45, 2.57))
          box('blocks', i * 1.82, 0.154, 0.61, 2.72, 0.32, 0.64, 1.27)
          lamp(3.23 * i, 2.51, 0.41, 1.14, 4.33, true)
        }
        box('wood', 0, 3.78, 0.23, 7.1, 0.21, 0.55)
        for (let j of side) at(j * 1.74, 3.78, 0.48, 0, rail)
      })
    }
    grid(
      'brick',
      56,
      18,
      (u, v) => {
        let a = u * TAU,
          b = (v * PI) / 2,
          r = 6.9 * cos(b)
        return [
          -r * sin(a),
          4.24 + 4.15 * sin(b),
          4 + r * cos(a),
          u * 41,
          8.5 * v,
          sin(a) * cos(b),
          -1.6 * sin(b),
          -cos(a) * cos(b),
        ]
      },
      0.65,
    )
    // Pendentives and cornice seal the dome at the rectangular walls.
    for (let i of side) {
      box('brick', 0, 6.4, i * 3.997 + 3.857, 10, 1.8, 0.48, 0.54)
      box('brick', i * 4.8, 6, 4, 0.44, 2.6, 8.4, 0.54)
    }
    post('iron', 0, 4.42, 4, 0.028, 4, 0.029)
    lamp(0, 4.09, 4, 2, 7)
  })
}
export function architecture() {
  wings.forEach(([x, z, a, count, span], i) =>
    at(x, 0, z, a, () => {
      gallery(count, i, span)
    }),
  )
  at(flight.x, 0, flight.top, 0, stair)
  inGateFrame(at, gatehouse)
}

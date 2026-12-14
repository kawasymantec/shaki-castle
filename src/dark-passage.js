import { at, box, grid, floor, PI, TAU, sin, cos } from './build.js'
import { elbow, bend, foot, tunnelHalf as h } from './descent-plan.js'

// The arched sash faces the stair. Its neighbour is low and boarded,
// on the same wall, just around the corner. Neither opens onto a path.
function sash() {
  const w = 0.465,
    spring = 1.934
  box('rock', 0, 1, 0.014, 2 * w, 1.92, 0.022, 0.106, 0.23)
  for (const [material, r, z, tone] of [
    ['rock', w, 0.033, 0.106],
    ['stone', w + 0.012, 0.055, 4.6],
  ]) {
    grid(
      material,
      20,
      1,
      (u, v) => {
        const a = PI * (u - 0.5),
          rad = r * (material === 'rock' ? v : 0.931 + 0.104 * v)
        return [rad * sin(a), spring + rad * cos(a), z, u, v, 0, 0, 1]
      },
      tone,
    )
  }
  for (const s of [-1, 1]) {
    box('stone', s * w, spring / 2, 0.059, 0.063, spring + 0.028, 0.067, 4.41, 0.32)
    box('stone', s * 0.215, 0.362, 0.038, 0.415, 0.635, 0.034, 2.26, 0.26)
    for (const y of [1.012, 1.39]) box('stone', s * 0.226, y, 0.053, 0.427, 0.018, 0.026, 2.7)
    for (const y of [0.141, 0.601]) box('stone', s * 0.226, y, 0.067, 0.34, 0.028, 0.02, 2.86)
  }
  box('stone', 0, 0.975, 0.06, 0.055, spring, 0.048, 4.56, 0.212)
  for (const y of [0.066, 0.693, 1.68, spring]) box('stone', 0, y, 0.06, 2 * w, 0.061, 0.062, 3.91, 0.26)
  box('rock', 0, 0.025, 0.067, 1.09, 0.053, 0.151, 2.48)
}

function studdedDoor() {
  box('shade', 0, 0.788, 0.024, 1.046, 1.576, 0.045)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.159
    box('stone', x, 0.753, 0.063, 0.154, 1.466, 0.059, 3.7 + 0.81 * cos(i * 2), 0.32)
    for (const y of [0.194, 1.195]) {
      grid(
        'iron',
        10,
        2,
        (u, v) => {
          const angle = TAU * u,
            r = 0.033 * v
          return [x + r * sin(angle), y + r * cos(angle), 0.111 - v * v * 0.018, u, v, 0, 0, 1]
        },
        0.36,
      )
    }
  }
  for (const s of [-1, 1]) box('rock', s * 0.512, 0.757, 0.056, 0.067, 1.515, 0.117, 3.82)
  box('door', 0, 1.593, 0.057, 1.164, 0.152, 0.134, 1.61)
  box('rock', 0, 1.514, 0.095, 1.064, 0.045, 0.063, 3.57)
}

function recess() {
  box('shade', 0, 1.221, 0.014, 0.571, 1.452, 0.027, 0.38)
  for (const j of [-1, 1]) box('rock', j * 0.304, 1.24, 0.038, 0.082, 1.611, 0.076, 2.97)
  for (const y of [0.489, 1.986]) box('stone', 0, y, 0.053, 0.713, 0.08, 0.113, 3.54)
  for (let i = -1; i <= 1; i++) box('iron', i * 0.151, 1.221, 0.041, 0.024, 1.427, 0.027, 0.83)
  for (let i = 0; i < 5; i++) box('iron', 0, 0.61 + i * 0.31, 0.049, 0.567, 0.022, 0.024, 0.83)
}

function screens(s, start, end) {
  // Separate uprights from their dark cross rails so their silhouettes
  // and the wall behind them move independently as the camera turns.
  const d = end - start,
    n = Math.round(d / 0.196)
  const x = s * (h - 0.084)
  for (const y of [0.09, 0.709, 1.481, 2.23])
    box('wood', x + s * 0.033, y, (start + end) / 2, 0.069, 0.067, d + 0.055, 0.52, 0.39)
  for (let i = 0; i <= n; i++) {
    const z = start + (d * i) / n,
      size = i % 8 === 0 ? 0.048 : 0.026
    box('stone', x, 1.155, z, size, 2.18, size, 3.36, 0.49)
  }
}

export function passageDetails() {
  const [x, z] = elbow,
    run = foot - x
  at(x, 0, z, 0, () => {
    floor('flag', 0, 0.002, 0, 2 * h, 2 * h, 0.39, 0.227)
    box('rubble', -h - 0.12, 1.26, 0, 0.24, 2.58, 2 * h + 0.02, 1.81, 0.25)
    box('rubble', 0, 1.26, -h - 0.12, 2 * h + 0.02, 2.58, 0.24, 0.87, 0.22)
    box('brick', 0, 2.537, 0, 2 * h + 0.02, 0.153, 2 * h + 0.02, 0.29, 0.27)
    at(-h, 0, 0, PI / 2, sash)
    at(-h, 0, 1.384, PI / 2, studdedDoor)
    for (const d of [run - 1.19, run - 3.252]) at(d, 0, h, PI, recess)
    for (const d of [run - 1.81, run - 4.211]) {
      at(d, 0, -h, 0, () => {
        box('door', 0, 1.076, 0.011, 0.765, 2.152, 0.018, 0.64, 0.37)
        for (const j of [-1, 1]) box('rock', j * 0.414, 1.077, 0.041, 0.103, 2.156, 0.081, 1.763, 0.26)
        box('rock', 0, 2.147, 0.04, 0.927, 0.113, 0.086, 1.747)
      })
    }
    for (const s of [-1, 1]) {
      box('rock', (run + h) / 2, 0.093, s * (h - 0.029), run - h, 0.186, 0.059, 0.65, 0.31)
      screens(s, 2.102, bend[1] - z - 0.143)
    }
  })
}

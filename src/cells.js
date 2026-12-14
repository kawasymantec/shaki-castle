import { at, box, face, post, floor, grid, rand, PI, TAU, cos, sin, lamps, world } from './build.js'
import { lamp, arch, low } from './court.js'

export const jailY = low - 4.35
const sides = [-1, 1]
function grill(length, height = 2.76) {
  const count = Math.round(length / 0.174)
  for (let i = 0; i <= count; i++)
    post('iron', length * (i / count - 0.5), 0, 0, 0.024, height, 0.024, 7, 1.67, false)
  for (let y of [0.078, 0.89, height - 0.09]) box('iron', 0, y, 0, length, 0.056, 0.054, 1.71)
  for (let s of sides) box('iron', (s * length) / 2, height / 2, 0, 0.075, height, 0.086, 1.53)
}
function bunk() {
  for (let x of [-0.86, 0.86]) for (let z of [-0.35, 0.35]) box('wood', x, 0.19, z, 0.1, 0.38, 0.1)
  box('door', 0, 0.36, 0, 2, 0.124, 0.92, 0.47)
  for (let i = 0; i < 6; i++) box('wood', i * 0.33 - 0.82, 0.443, 0, 0.31, 0.052, 0.911, 0.67)
  box('stone', -0.21, 0.487, 0, 1.5, 0.041, 0.84, '#6f6654')
  box('stone', -0.69, 0.573, 0, 0.454, 0.129, 0.66, '#938573')
  for (let i = 0; i < 6; i++) {
    box('stone', 0.32 + 0.088 * i, 0.54, 0, 0.096, rand(0.06, 0.114), 0.9, '#645e48')
  }
}
function bucket(x, z) {
  post('wood', x, 0, z, 0.159, 0.35, 0.199)
  post('shade', x, 0.347, z, 0.18, 0.008, 0.18)
  for (let h of [0.05, 0.305]) post('iron', x, h, z, 0.17 + h * 0.114, 0.024, 0.17 + h * 0.114)
}
function bay(s, i) {
  const z = -33.25 - i * 4.3
  at(s * 1.69, jailY, z, (-s * PI) / 2, () => {
    for (let j of sides) {
      box('wall', j * 2.15, 1.72, -1.91, 0.37, 3.44, 4.49, 0.86, 0.52)
      box('blocks', j * 2.15, 1.66, 0, 0.55, 3.32, 0.63, 0.94, 0.41)
    }
    box('rubble', 0, 1.61, -4.05, 4.32, 3.22, 0.34, 0.73, 0.51)
    box('wall', 0, 3.09, -1.92, 4.32, 0.69, 4.36, 0.68, 0.46)
    at(-0.616, 0, 0, 0, () => grill(2.52))
    if ((s < 0 && i === 1) || (s > 0 && i !== 1)) {
      at(0.703, 0, -0.61, -PI / 2, () => grill(1.21))
    } else at(1.27, 0, 0, 0, () => grill(1.23))
    at(-0.75, 0, -3.18, 0, bunk)
    bucket(1.44, -2.77)
    box('shade', 0, 2.19, -3.866, 0.97, 0.55, 0.042)
    for (let k = -2; k <= 2; k++) box('iron', k * 0.166, 2.19, -3.83, 0.038, 0.57, 0.04)
    box('rock', 0, 1.89, -3.8, 1.18, 0.089, 0.23, 0.5)
    if (i % 2 === (s > 0 ? 0 : 1)) lamp(-1.37, 1.98, -3.49, 0.73, 1.17, true)
    for (let k = 0; k < 97; k++) {
      const x = rand(-1.8, 1.8),
        z = rand(-3.8, -0.79),
        dx = rand(-0.17, 0.17)
      grid(
        'stone',
        1,
        1,
        (u, v) => [x + dx * v + u * 0.01, 0.008 + k * 0.00005, z - 0.192 * v, u, v, 0, 1, 0],
        rand(0.08, 0.45),
      )
    }
  })
}

export function dungeon() {
  // Landing opens directly from the middle of the north arcade.
  at(0, low, -21.9, 0, () => {
    arch(1.39, 1.9, 1.39, 4.07, 0.52, 'rubble', 0.86, 0.224, 'blocks')
    for (let s of sides) box('rubble', s * 1.695, 2.035, 0, 0.61, 4.07, 0.52, 0.95, 0.52)
    for (let s of sides) lamp(s * 1.68, 1.84, 0.68, 0.92, 1.85, true)
    box('wood', 0, 3.622, 0.318, 1.51, 0.411, 0.108)
    floor('flag', 0, 0, -0.11, 2.9, 0.52)
  })
  for (let i = 0; i < 25; i++) {
    const h = low - (i + 1) * 0.174
    const z = -22.15 - (i + 0.5) * 0.31
    box('blocks', 0, h - 0.143, z, 2.94, 0.28, 0.317, 0.95, 0.52)
    box('rock', 0, h - 0.037, z + 0.14, 2.88, 0.069, 0.051, 0.74)
  }
  for (let s of sides) {
    box('wall', 1.595 * s, 0, -26.58, 0.308, 8.23, 9.15, 0.63, 0.47)
    for (let i = 0; i < 3; i++) {
      const z = -23.45 - 2.59 * i,
        y = 2.02 - 1.45 * i
      at(1.12 * s, y, z, (-s * PI) / 2, () => lamp(0, 0, 0, 0.75, 1.36, true))
    }
  }
  for (let i = 0; i < 6; i++) {
    const z = -22.86 - i * 1.36
    at(0, low - 0.76 * i, z, 0, () => {
      arch(1.45, 1.95, 1.41, 4.27, 1.37, 'brick', 0.61, 0.143)
      box('wall', 0, 4.36, 0, 3.17, 0.29, 1.47)
    })
  }
  floor('flag', 0, jailY, -36.91, 11.74, 14.43, 0.62, 0.26)
  for (let s of sides) {
    box('wall', s * 3.68, -2.2, -30.44, 4.45, 3.96, 1.28, 0.64, 0.51)
    for (let i = 0; i < 3; i++) bay(s, i)
  }
  for (let j = 0; j < 4; j++) {
    const z = -31.1 - j * 4.3
    at(0, jailY, z, 0, () => arch(1.46, 1.99, 1.212, 3.62, 0.49, 'wall', 0.85, 0.203))
    if (j !== 3) {
      at(0, jailY, z - 2.15, 0, () => arch(1.76, 1.96, 1.28, 3.54, 4.36, 'brick', 0.62, 0))
      post('iron', 0, jailY + 2.84, z - 2.15, 0.018, 0.41, 0.018)
      lamp(0, jailY + 2.57, z - 2.15, 1.03, 2.33)
    }
  }
  box('wall', 0, jailY + 1.86, -44.23, 11.84, 3.8, 0.4, 0.63, 0.5)
  box('door', 0, jailY + 1.17, -43.95, 1.67, 2.34, 0.14, 0.42)
  box('wall', 0, 0.174, -36.97, 11.82, 1.37, 14.62, 0.63)
  for (let s of sides) at(s * 1.07, jailY + 1.92, -43.67, 0, () => lamp(0, 0, 0, 0.82, 1.22, true))
}

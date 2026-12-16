import { PI, TAU, sin, cos, sqrt, rand, box, face, post, at, grid, floor } from './build.js'
import { low, arch, lamp } from './court.js'
import { grain, stoneStep, wornCourse } from './masonry.js'
import { clump, tree, pot } from './plants.js'
import { hanging } from './crafts.js'
import { wicket, forecourt, street, outsideY, squareHeight, stepEnd, well } from './approach-plan.js'

const signs = [-1, 1]

// The large leaves stay shut. A separate arched wicket through the left
// leaf gives a real view into the vestibule from either side of the gate.
export function gateLeaves() {
  at(0, low, wicket.z, 0, () => {
    const h = 3.93,
      w = wicket.width / 2
    const left = wicket.x - w,
      right = wicket.x + w
    for (const [x1, x2, y] of [
      [-2.2, left, 0],
      [right, 2.2, 0],
      [left, right, 2.24],
    ]) {
      box('door', (x1 + x2) / 2, (h + y) / 2, 0, x2 - x1, h - y, 0.215, 1.16, 0.42)
    }
    at(wicket.x, 0, 0, 0, () => arch(w, 1.91, 0.335, 2.25, 0.217, 'door', 1, 0.091, 'iron'))
    // Timber boards, horizontal straps and wrought studs on both faces.
    for (const s of signs) {
      for (let j = -8; j <= 8; j++) {
        const x = j * 0.256
        const y = x > left && x < right ? 2.31 : 0
        box('wood', x, (h + y) / 2, s * 0.109, 0.012, h - y, 0.016, 0.47)
      }
      for (const yy of [0.32, 1.47, 2.57, 3.55]) {
        for (const side of signs) {
          const span = side === -1 && yy < 2.38 ? 0.7 : 2.14
          box('iron', side * (2.17 - span / 2), yy, s * 0.133, span, 0.098, 0.057, 2.64)
          for (let i = 0; i < span / 0.232; i++) {
            const xx = side * (2.066 - 0.232 * i)
            box('iron', xx, yy, s * 0.172, 0.059, 0.056, 0.052, 5.6)
          }
        }
      }
      box('iron', 0, h / 2, s * 0.134, 0.085, h, 0.065, 2.32)
      for (const x of [left - 0.046, right + 0.046])
        box('iron', x, 1.004, s * 0.115, 0.087, 2.008, 0.068, 2.5)
      for (const x of [-0.23, 0.23]) box('iron', x, 2.39, s * 0.167, 0.198, 0.23, 0.055, 2.8)
      for (let i = -7; i <= 7; i++) {
        const x = i * 0.277
        const top = 2.69 + 2.15 * sqrt(1 - (x / 2.21) ** 2)
        if (top < 3.94) continue
        box('iron', x, (3.94 + top) / 2, s * 0.01, 0.027, top - 3.94, 0.037, 2.4)
      }
    }
    box('wood', 0, 3.96, 0, 4.33, 0.16, 0.31, 1.12)
    // Door folded back into the room.
    box('door', left - 0.064, 1.008, -w, 0.13, 2.016, 2 * w, 0.96, 0.29)
    for (const y of [0.26, 1.52, 1.9]) box('iron', left - 0.055, y, -w, 0.183, 0.071, 2 * w, 2.12)
  })
}

// Sloping hipped roofs. Each pitch has its own surface normal and slate UVs.
function roof(x, y, z, width, depth, rise, hip) {
  for (let i = 0; i < 4; i++) {
    const wide = i % 2 === 0
    const edge = wide ? width : depth,
      length = wide ? depth : width
    const upper = wide ? width - 2 * hip : 0
    const run = wide ? depth / 2 : hip
    at(x, y, z, (i * PI) / 2, () => {
      for (const side of signs)
        grid(
          side === 1 ? 'roof' : 'wood',
          6,
          2,
          (u, v) => {
            const X = side * (edge + (upper - edge) * v) * (u - 0.5)
            const slope = Math.hypot(run, rise)
            return [
              X,
              rise * v,
              length / 2 - run * v,
              X,
              slope * v,
              0,
              (side * run) / slope,
              (side * rise) / slope,
            ]
          },
          side === 1 ? 1.02 : 0.64,
        )
      box('wood', 0, -0.046, length / 2 - 0.042, edge, 0.139, 0.136, 0.65)
    })
  }
  if (width > 2 * hip) box('roof', x, y + rise, z, width - 2 * hip + 0.22, 0.16, 0.24, 1.25)
}

function grille(x, y, z, width, height, bright = false) {
  box('wood', x, y, z, width + 0.18, height + 0.19, 0.1, 0.56)
  face(bright ? 'glass' : 'shade', x, y, z + 0.061, width, height, bright ? 0.55 : 0.8)
  for (let i = -2; i <= 2; i++) box('iron', x + width * i * 0.174, y, z + 0.094, 0.032, height, 0.033, 2.35)
  for (const s of signs) box('wood', x, y + s * height * 0.48, z + 0.088, width + 0.09, 0.067, 0.09, 0.94)
  box('rock', x, y - height / 2 - 0.09, z + 0.09, width + 0.35, 0.14, 0.28, 0.98)
}
function gateFront() {
  // The entrance is set forward of the flanking stone walls.
  for (const s of signs) {
    box('rubble', s * 3.88, 3.8, 29.86, 3.36, 6.91, 0.268, 1.42, 0.63)
    box('blocks', s * 2.35, 1.698, 30.046, 0.34, 2.687, 0.257, 1.11, 0.5)
    for (const y of [0.51, 2.98, 3.116]) wornCourse('rock', s * 2.35, y, 30.095, 0.47, 0.15, 0.37, 1.16)
    box('rubble', s * 5.28, 3.76, 25.98, 0.53, 7, 7.75, 1.29, 0.82)
    // The two flanks recede from this chamfer at 45 degrees. They are
    // parallel to the actual arcades on the other side, including the roof.
    at(s * 5.56, 0, 29.9, (s * PI) / 4, () => {
      box('rubble', s * 19.05, 3.13, -0.25, 38.15, 8.24, 0.56, 1.27, 1.02)
      box('brick', s * 18.98, 3.635, 0.048, 38.16, 0.114, 0.166, 1.12)
      box('wood', s * 19.08, 7.23, 0.24, 38.73, 0.27, 1.27, 0.63)
      for (let i = 0; i < 9; i++) {
        const x = s * (2.51 + i * 3.73)
        grille(x, 1.88, 0.038, 0.68, 1.24)
        grille(x, 5.29, 0.038, 0.64, 1.65, i === 2)
      }
    })
    grid(
      'roof',
      20,
      5,
      (u, v) => {
        const t = (s > 0 ? u : 1 - u) * 27.86
        return [
          s * (t + 5.92 * (1 - v)),
          7.33 + 4.81 * v,
          30.74 - 9.37 * v - t,
          t,
          10.81 * v,
          s * 0.318,
          0.893,
          0.318,
        ]
      },
      1.13,
    )
    at(s * 2.91, 3.92, 30.41, 0, () => lamp(0, 0, 0, 1.17, 2.35, true))
  }
  grid(
    'roof',
    14,
    6,
    (u, v) => {
      const x = (u - 0.5) * 11.84 * (1 - v)
      return [x, 7.33 + 4.81 * v, 30.74 - 9.37 * v, x, 10.53 * v, 0, 0.89, 0.457]
    },
    1.22,
  )
  box('rubble', 0, 6.235, 29.86, 4.41, 2.06, 0.268, 1.42, 0.5)
  at(0, low, 29.968, 0, () => arch(2.19, 2.7, 2.145, 5.19, 0.1, 'rubble', 1.42, 0))
  // Individual wedge stones and the recessed saw-tooth band above the arch.
  for (let i = 0; i < 35; i++) {
    const angle = (u) => PI * ((i + 0.02 + 0.96 * u) / 35 - 0.5)
    const loss = grain(i + 48) ** 6
    const course = (r, thickness, z, tone) =>
      grid(
        'rock',
        4,
        2,
        (u, v) => {
          const a = angle(u)
          const atJoint = u === 0 || u === 1
          const chip = loss * (1 - v) * Math.max(0, 1 - 2 * Math.abs(u - 0.25))
          const R = r + v * thickness + chip * 0.055
          const recess = (atJoint ? 0.011 : 0) + chip * 0.042
          return [
            R * sin(a),
            3.067 + (R - 0.046) * cos(a),
            z - recess,
            i * 0.234 + 0.21 * u,
            v * thickness,
            atJoint ? (u - 0.5) * 0.55 : 0,
            -chip * 0.6,
            1,
            atJoint ? 0.56 : 1 - chip * 0.5,
          ]
        },
        tone,
      )
    course(2.14, 0.235, 30.092, rand(0.86, 1.31))
    course(2.37, 0.095, 30.138, 1.4)
    grid(
      'blocks',
      2,
      1,
      (u, v) => {
        const a = angle(u),
          R = 2.14 - (1 - v) * (1 - Math.abs(2 * u - 1)) * (0.133 - 0.08 * loss)
        return [R * sin(a), 3.067 + (R - 0.046) * cos(a), 30.088, u * 0.25, v * 0.16, 0, 0, 1]
      },
      0.91,
    )
  }
  grille(-3.72, 2.04, 30, 0.77, 0.95)
  for (const s of signs)
    for (let k = 0; k < 6; k++) {
      box('brick', -3.72 + s * (k + 0.5) * 0.095, 2.84 - 0.054 * k, 30.1, 0.102, 0.18, 0.25, 0.97)
    }
  // Two hand-forged ring pulls above the pass door.
  for (const s of signs) {
    at(s * 0.241, 2.927, 29.975, 0, () => {
      box('iron', 0, 0.034, -0.048, 0.155, 0.188, 0.061, 2.97)
      grid(
        'iron',
        14,
        5,
        (u, v) => {
          const a = u * TAU,
            b = v * TAU,
            r = 0.117 + 0.019 * cos(b)
          return [
            r * cos(a),
            r * sin(a) - 0.084,
            0.019 * sin(b),
            0.73 * u,
            0.122 * v,
            cos(a) * cos(b),
            sin(a) * cos(b),
            sin(b),
          ]
        },
        3.18,
      )
    })
  }
  // A heavy projecting eave above the stone portal.
  box('wood', 0, 7.16, 30.19, 11.94, 0.36, 1.16, 0.55)
  box('wood', 0, 7.297, 30.747, 11.97, 0.11, 0.17, 0.83)
  for (let k = -9; k <= 9; k++) box('wood', k * 0.594, 7.006, 30.09, 0.133, 0.18, 1.16, 0.87)
}

function steps() {
  const { top, half, tread, rise, count } = forecourt
  // Meet the hall paving directly under the gate and stop at the first tread.
  floor('flag', 0, low, (wicket.z + top) / 2, 11.28, top - wicket.z, 1.08, 0.34)
  for (let i = 0; i < count; i++) {
    const y = low - i * rise,
      z = top + (i + 0.5) * tread
    stoneStep(0, y, z, 2 * half, tread, 0.222, 1.14)
  }
  for (const s of signs) {
    box('rubble', s * 6.53, -0.365, 32.22, 7.77, 1.63, 5.96, 1.31, 0.77)
    box('blocks', s * 6.53, 0.46, 32.54, 7.8, 0.2, 5.43, 1.11, 0.6)
    if (s < 0)
      for (let i = 0; i < 11; i++) {
        const x = s * rand(3.25, 8.85)
        clump(x, 0.91, rand(32.74, 34.42), rand(0.56, 0.96), rand(0.5, 0.93), 0x9aaf49, 11)
      }
    if (s < 0) at(-9.31, 0.5, 31.56, 0, () => tree(0, 0, 5.74, 2.35, 0x98ad44))
    pot(s * 4.18, low, 30.75, 0.44)
  }
}

function wellMasonry() {
  // A stone barrel vault beside the lane in Basqal, with the mouth on its short side.
  at(well.x, squareHeight, well.z, -PI / 2, () => {
    const r = well.d / 2,
      half = well.w / 2
    for (const s of signs) {
      box('rubble', s * (r - 0.106), 0.4, 0, 0.212, 0.38, half * 2, 1.28, 0.42)
      box('rock', s * (r - 0.11), 0.59, 0, 0.24, 0.105, half * 2 + 0.07, 1.3)
    }
    box('blocks', 0, 0.105, 0, 2 * r, 0.21, 2 * half, 1.19)
    box('shade', 0, 0.207, 0, 1.42, 0.06, 2 * half - 0.11, 0.8)
    box('blocks', 0, 0.267, half, 0.04 + 2 * r, 0.54, 0.24, 1.24)
    for (const s of signs)
      grid(
        s === 1 ? 'blocks' : 'brick',
        20,
        8,
        (u, v) => {
          const a = PI * (0.5 - u) * s,
            radius = s === 1 ? r : r - 0.165
          return [
            radius * sin(a),
            0.59 + radius * cos(a),
            2 * half * (v - 0.5),
            2.85 * u,
            2 * half * v,
            sin(a) * s,
            cos(a) * s,
            0,
          ]
        },
        s === 1 ? 1.1 : 0.57,
      )
    for (const s of signs)
      grid(
        'rock',
        22,
        1,
        (u, v) => {
          const a = PI * (u - 0.5) * s,
            radius = r - 0.165 + 0.198 * v
          return [radius * sin(a), 0.59 + radius * cos(a), half * s, 2.8 * u, 0.19 * v, 0, 0, s]
        },
        1.61,
      )
    box('rubble', 0, 0.27, -half - 0.8, 0.43, 0.54, 1.63, 1.16)
  })
}

function house(width, height, i) {
  const upper = height > 5.3
  const material = ['wall', 'rubble', 'blocks'][i % 3]
  const tone = rand(0.88, 1.47)
  box(material, 0, (height - 0.8) / 2, -2.71, width, height + 0.8, 5.45, tone, 0.89)
  box('rock', 0, 0.08, 0.045, width, 0.32, 0.13, 0.67, 0.77)
  const offset = i % 2 ? -width * 0.233 : width * 0.218
  box('wood', offset, 1.16, 0.044, 1.52, 2.41, 0.134, 0.58)
  for (const s of signs) {
    box('door', offset + 0.31 * s, 1.1, 0.127, 0.59, 2.19, 0.097, 1.26, 0.58)
    for (const y of [0.35, 1.79]) box('iron', offset + 0.31 * s, y, 0.197, 0.58, 0.074, 0.05, 2.14)
    box('gold', offset + 0.114 * s, 1.04, 0.224, 0.082, 0.122, 0.06)
  }
  box('blocks', offset, 0, 0.21, 1.86, 0.245, 0.5, 1.04)
  grille(-offset, 1.63, 0.03, 1.13, 1.56, i % 3 !== 1)
  if (upper) {
    box('wood', 0, 3.13, 0.1, width + 0.05, 0.177, 0.45, 0.9)
    const projecting = i % 3 === 0
    const depth = projecting ? 0.68 : 0.11
    if (projecting) box('door', 0, 4.46, 0.284, width - 0.46, 2.59, 0.64, 0.91, 0.76)
    for (const j of [-1, 0, 1]) grille(j * width * 0.278, 4.46, depth, 0.934, 1.46, (i + j) % 2 === 0)
    if (i % 2 === 0) {
      box('wood', 0, 3.21, 0.692, width - 0.4, 0.177, 1.16, 0.95)
      box('wood', 0, 4.19, 1.21, width - 0.42, 0.085, 0.11, 0.92)
      for (let k = -9; k <= 9; k++) {
        const x = (k * (width - 0.55)) / 18
        box('door', x, 3.71, 1.21, 0.055, 0.97, 0.067, 1.19)
        if (k % 9 === 0) box('wood', x, 4.58, 1.21, 0.124, 2.68, 0.138, 1.01)
      }
      at(0.38, 3.14, 1.21, 0, () => hanging(1.47, 1.8, 0.94))
    }
  }
  box('wood', 0, height - 0.03, 0.23, width + 0.08, 0.19, 1.04, 0.6)
  for (let j = -5; j <= 5; j++) box('wood', (j * width) / 11, height - 0.16, 0.245, 0.088, 0.11, 1.16, 0.95)
  roof(0, height + 0.12, -2.16, width + 0.12, 6.38, 1.51, 1.94)
  if (i % 2 === 1) lamp(offset < 0 ? -0.12 : 0.17, 2.33, 0.415, 0.876, 1.95, true)
  const s = offset < 0 ? -1 : 1
  pot(s * (width / 2 - 0.49), 0, 0.39, 0.24)
  if (i % 3 === 0) clump(s * (width / 2 - 0.23), height - 1.3, 0.23, 1.02, 1.93, 0x7d9b39, 13)
}

function village() {
  // The grade used here is also used by the walking surface in navigation.
  grid(
    'pave',
    18,
    84,
    (u, v) => {
      const x = (u - 0.5) * 7.6,
        z = 72 - 24 * v
      return [x, outsideY(z), z, x, -z, 0, 1, street.grade, 0.55 + 1.1 * Math.sin(PI * u)]
    },
    1.09,
  )
  for (const s of signs) {
    for (let i = 0; i < 4; i++) {
      const z = 51 + i * 6,
        x = s * (street.half + (i % 2 === 1 ? 0.19 : 0.03))
      at(x, outsideY(z), z, (-s * PI) / 2, () =>
        house(6.02, [6, 4.31, 5.75, 3.87][(i + (s > 0 ? 1 : 0)) % 4], i + (s > 0 ? 5 : 0)),
      )
    }
    box('rubble', s * 10.91, 1.32, 32.28, 1.07, 5.13, 7.04, 1.05, 0.79)
    box('rock', s * 10.91, 3.89, 32.28, 1.29, 0.17, 7.06, 0.88)
    for (let j = 0; j < 2; j++) {
      at(s * 10.62, squareHeight, 38.65 + j * 6.24, (-s * PI) / 2, () =>
        house(6.31, 6.17 - j * 0.71, j + (s > 0 ? 8 : 1)),
      )
    }
    at(s * 6.35, squareHeight, 43.58, (-s * PI) / 2, () => house(8.92, s > 0 ? 4.46 : 5.1, s > 0 ? 6 : 7))
    box('rubble', s * 6.35, 1.22, 43.6, 0.17, 4.4, 8.91, 1.34, 0.77)
    for (const y of [0, 1.24, 2.55]) box('brick', s * 6.23, y, 43.58, 0.18, 0.129, 8.93, 0.8)
    at(s * 4.88, squareHeight, 48.16, PI, () => house(3.23, s > 0 ? 4.8 : 5.99, s > 0 ? 7 : 6))
    at(s * 9.48, squareHeight, 46.98, 0, () => tree(0, 0, 7.89, 2.67, 0xa99039))
    for (let i = 0; i < 5; i++) {
      at(s * (10 + i * 2.48), squareHeight - 1.15, 44 + i * 4.87, 0, () =>
        tree(0, 0, rand(9, 14), 3.15, 0x8b9d43),
      )
    }
  }
  box('rubble', 0, outsideY(70.4) + 0.31, 70.48, 8.1, 0.83, 0.46, 1.28, 0.68)
  box('rock', 0, outsideY(70.4) + 0.78, 70.48, 8.14, 0.157, 0.55)
  for (const s of signs) at(s * 2.64, outsideY(70.48) - 0.15, 71, 0, () => tree(0, 0, 6, 1.93, 0xc49736))
}

export function approach() {
  floor('pave', 0, squareHeight, 38.5, 22, 19, 1.15, 0.414)
  gateFront()
  steps()
  wellMasonry()
  village()
}

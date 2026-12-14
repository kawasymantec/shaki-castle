import { Color } from 'three'
import { PI, TAU, sin, cos, at, world, lamps, grid, box, post, face, floor } from './build.js'
import { hall, hallEntry, hallExit, hallSides, basin, wicket } from './approach-plan.js'
import { arch, high, low, step, lamp, rail } from './court.js'

const radius = hall.apothem
const cornerSlope = Math.tan(PI / 8)
const half = radius * cornerSlope
const deck = 3.06
const shoulder = 4.95
const spring = 5.48
const signs = [-1, 1]
// Local tints compensate for the deep shade at the southwest corner. Reuse
// the existing masonry and timber batches, including their quick meshes.
const lime = new Color(6.9, 7.74, 8.36)
const brick = new Color(2.73, 4.94, 7.35)
const walnut = new Color(11.6, 23.5, 37.5)
const honey = new Color(13.7, 21.1, 25.36)
const panes = [new Color(2.96, 9, 12.9), new Color(5.78, 19.5, 30.2), new Color(8.29, 28.4, 43.5)]

function passage() {
  const end = hallExit
  floor('pave', 0, low - 0.006, (end + 17.04) / 2, 5.68, end - 16.99, 2.14, 0.36)
  box('wood', 0, high - 0.18, (end + 17.18) / 2, 5.79, 0.35, end - 17.18, 1.49)
  for (const s of signs) {
    at(s * 2.25, 0, 17.79, -s * 0.605, () =>
      box('rubble', 0, low + step / 2, 0, 0.45, step, 2.34, 1.57, 0.42),
    )
    box('rubble', s * 1.75, low + step / 2, (end + 18) / 2, 0.47, step, end - 18, 2.76, 0.39)
    box('blocks', s * 1.74, 0.5, (end + 18) / 2, 0.53, 0.29, end - 18, 1.93)
  }
  at(0, low, 18.88, 0, () => arch(1.527, 1.79, 1.26, step - 0.05, 0.66, 'brick', 1.52, 0.171))
  at(1.16, 2.51, 19.98, -PI / 2, () => lamp(0, 0, 0, 0.79, 1.84, true))
}

// Each shop occupies one plane of the octagon. The glass is recessed
// between four timber leaves with separate lower panels and transoms.
function shopfront() {
  const sill = 0.51
  const top = deck - 0.22
  const w = 1.93
  const leaf = w / 4
  face('rubble', 0, deck / 2, 0, half * 2 + 0.004, deck, lime, 11, 9)
  box('blocks', 0, sill / 2, 0.032, half * 2 - 0.071, sill, 0.116, 2.68, 0.41)
  for (let i = 0; i < 3; i++) {
    const depth = (hall.stairDepth * (3 - i)) / 3
    box('rock', 0, (sill * (i + 0.5)) / 3, depth / 2, hall.stairWidth, sill / 3, depth, 2.94 - i * 0.18)
  }
  box('shade', 0, (top + sill) / 2, 0.032, w + 0.16, top - sill + 0.08, 0.061)
  box('rock', 0, sill - 0.03, 0.072, w + 0.21, 0.064, 0.126, 2.22)
  box('door', 0, (top + sill) / 2, 0.064, w, top - sill, 0.047, honey, 0.58)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * leaf
    face('glass', x, (top + 1.29) / 2, 0.093, leaf - 0.082, top - 1.39, panes[i % 3])
    box('wood', x, 0.891, 0.092, leaf - 0.11, 0.472, 0.027, walnut)
    box('door', x, 0.891, 0.116, leaf - 0.155, 0.423, 0.031, honey)
  }
  for (let i = -2; i <= 2; i++)
    box('wood', i * leaf, (top + sill) / 2, 0.118, 0.081, top - sill, 0.082, honey)
  for (const h of [sill + 0.058, 1.2, 1.73, 2.23, top - 0.04])
    box('door', 0, h, 0.123, w + 0.12, h === 1.73 || h === 2.23 ? 0.03 : 0.092, 0.06, honey)
  for (const s of signs) {
    box('gold', s * 0.057, 1.369, 0.171, 0.032, 0.224, 0.056, 3.2)
    box('gold', s * 0.097, 1.4, 0.205, 0.103, 0.037, 0.045, 3.95)
  }
}

// Short benches sit across the joints between pairs of shopfronts.
function bench() {
  for (const s of signs) {
    box('iron', s * 0.59, 0.208, 0, 0.06, 0.422, 0.29, 2.35)
    box('iron', s * 0.59, 0.595, -0.13, 0.04, 0.513, 0.049, 2.35)
  }
  for (const h of [0.415, 0.729, 0.825])
    box('door', 0, h, h < 0.5 ? 0 : -0.115, 1.42, 0.072, h < 0.5 ? 0.335 : 0.057, honey)
}

function galleryFace(i) {
  // Only the street face has a tall uninterrupted arch. In the opposite
  // direction the low, timber-lined ceiling continues into the passage.
  if (i === 4) {
    const depth = wicket.z - hallEntry - 0.078
    at(0, 0, -depth / 2, 0, () =>
      arch(half, 2.74, 1.94, shoulder, depth, 'brick', brick, 0.16, 'brick', false, 1.86),
    )
    for (const s of signs) box('rubble', s * (half + 0.23), 1.41, -depth / 2, 0.46, 2.86, depth, 3.5)
    return
  }
  if (i === 0) {
    const opening = 1.515
    for (const s of signs)
      box('rubble', (s * (half + opening)) / 2, deck / 2, -0.09, half - opening, deck, 0.18, lime)
    for (let k = -9; k <= 9; k++) box('door', k * 0.16, deck - 0.204, -0.62, 0.155, 0.069, 1.85, honey)
  } else shopfront()

  const r = 1.106
  at(0, deck, -0.19, 0, () => {
    arch(r, 0.53, 1.06, shoulder - deck, 0.38, 'brick', brick, 0.234, 'brick', false, 1.83)
    for (const s of signs)
      box(
        'brick',
        (s * (r + half)) / 2,
        (shoulder - deck) / 2,
        0,
        half - r,
        shoulder - deck,
        0.38,
        brick,
        0.29,
        1.83,
      )
    face('shade', 0, 0.91, -0.27, r * 2 + 0.11, 1.94, 0.81)
    if (i !== 0) {
      box('door', 0, 0.81, -0.225, 1.71, 1.64, 0.069, 6.72, 0.33)
      for (let j = -3; j <= 3; j++) box('wood', j * 0.268, 0.794, -0.163, 0.045, 1.58, 0.056, 6.81)
    }
  })
  const offset = 0.33
  const width = 2 * (radius - offset) * cornerSlope
  box('door', 0, deck - 0.112, -0.036, 2 * half, 0.224, 0.89, walnut)
  box('wood', 0, deck - 0.152, offset + 0.071, width, 0.278, 0.048, walnut)
  box('door', 0, deck - 0.26, offset + 0.105, width, 0.043, 0.057, honey)
  at(0, deck - 0.038, offset, 0, () => rail(width + 0.54, 12, 0.83))
  for (const x of [-width / 2, width / 2]) box('wood', x, deck + 0.38, offset, 0.104, 0.86, 0.105, walnut)
  // Seven short strands share the existing emissive batch. Use one
  // light sample per face for the baked falloff, not a light per bulb.
  for (let j = -4; j <= 4; j++) {
    const x = (width * j) / 9
    post('iron', x, deck - 0.36, offset, 0.024, 0.121, 0.019, 5, 3, false)
    // Sample the white centre of the lamp atlas for the little globes.
    grid(
      'lit',
      6,
      4,
      (u, v) => {
        const a = u * TAU,
          b = (v - 0.5) * PI
        const nx = sin(a) * cos(b),
          ny = sin(b),
          nz = cos(a) * cos(b)
        return [x + 0.042 * nx, deck - 0.393 + 0.044 * ny, offset + 0.042 * nz, 0.0625, 0.5, nx, ny, nz]
      },
      5.3,
    )
  }
  lamps.push([...world(0, deck - 0.42, offset), 0.76])
}

// A brick transition over each flat wall. At the bottom the corners
// coincide with the eight wall joints. At the top they meet a true circle.
// 112 and 14 per face both use stride 2 in the walking mesh.
const segments = 112
const domeR = radius - 0.085
const rise = 3.62
function pendentive(side) {
  grid(
    'brick',
    segments / 8,
    6,
    (u, v) => {
      const a = ((u - 0.5) * PI) / 4
      const t = v * v * (3 - 2 * v)
      const x = (1 - t) * (2 * u - 1) * half + t * domeR * sin(a)
      const depth = radius - domeR * cos(a)
      return [
        x,
        shoulder + v * (spring - shoulder),
        depth * t,
        (side + u) * 1.52 * 5,
        v * 1.52,
        -sin(a) * t,
        (-6 * depth * v * (1 - v)) / (spring - shoulder),
        1 - t + t * cos(a),
        0.88 + 0.12 * sin(v * PI),
      ]
    },
    brick,
  )
}

function lattice() {
  // The reveal, timber rails and fine lattice follow the curvature of
  // the dome. Even at a grazing angle the frame stays on the brickwork.
  function patch(m, x, y, w, h, offset, tint) {
    grid(
      m,
      w > 0.24 ? 6 : 1,
      h > 0.24 ? 6 : 1,
      (u, v) => {
        const a = (x + w * (u - 0.5)) / (domeR * 0.9)
        const b = 0.462 + (y + h * (v - 0.5)) / rise
        const r = (domeR - offset) * cos(b)
        return [
          r * sin(a),
          spring + (rise - offset) * sin(b),
          -r * cos(a),
          u * w,
          v * h,
          -sin(a) * cos(b),
          (-sin(b) * domeR) / rise,
          cos(a) * cos(b),
        ]
      },
      tint,
    )
  }
  patch('shade', 0, 0, 0.77, 1.06, 0.047, 1.35)
  for (const s of signs) {
    patch('wood', 0, s * 0.509, s === 1 ? 0.99 : 0.844, 0.09, 0.093, 1.28)
    patch('wood', s * 0.341, 0, 0.082, 0.973, 0.083, 1.12)
  }
  for (let j = -4; j <= 4; j++) patch('door', 0.064 * j, 0, 0.014, 0.954, 0.076, 7.25)
  for (let j = -7; j <= 7; j++) patch('door', 0, j * 0.064, 0.612, 0.014, 0.077, 7.25)
}

function dome() {
  // Start at the same corner as the first pendentive. Otherwise the
  // reduced mesh drops opposite vertices on either side of the joint.
  const longitude = (u) => u * TAU - PI / 8
  for (const [y, r, height] of [
    [0, 0.037, 0.064],
    [0.086, 0.017, 0.042],
  ]) {
    grid(
      'brick',
      segments,
      2,
      (u, v) => {
        const a = longitude(u)
        const d = domeR - r * sin(v * PI)
        return [
          d * sin(a),
          spring + y + v * height,
          -d * cos(a),
          1.52 * 40 * u,
          height * v,
          -sin(a),
          0,
          cos(a),
          0.75,
        ]
      },
      brick,
    )
  }
  // Concentric courses have progressively fewer bricks toward the crown.
  // The same subdivision at every seam also closes the low-detail mesh.
  const bands = [
    [0.48, 40, 10],
    [0.83, 34, 8],
    [1.12, 24, 6],
    [1.36, 14, 6],
    [1.53, 6, 4],
    [PI / 2, 2, 2],
  ]
  let start = 0
  for (const [end, count, rows] of bands) {
    grid(
      'brick',
      segments,
      rows,
      (u, v) => {
        const a = longitude(u)
        const b = start + (end - start) * v
        const r = domeR * cos(b)
        const ny = (-sin(b) * domeR) / rise
        const shade = 1.13 + 0.6 * sin(b) - 0.32 * sin(b) ** 8 + 0.09 * cos(a * 4) * cos(b)
        return [
          sin(a) * r,
          spring + rise * sin(b),
          -cos(a) * r,
          u * count * 1.52,
          v * rows * 0.76,
          -sin(a) * cos(b),
          ny,
          cos(a) * cos(b),
          shade,
        ]
      },
      brick,
    )
    start = end
  }
  for (let j = 0; j < 4; j++) at(0, 0, 0, (j * PI) / 2, lattice)
}

function fountain() {
  // Shallow water below a continuous bevelled stone rim.
  post('shade', 0, 0, 0, basin.r - 0.055, 0.208, basin.r - 0.055, 8, 1.28)
  post('iron', 0, 0.192, 0, 0.973, 0.019, 0.973, 8, new Color(7.4, 14.2, 24.9))
  for (let i = 0; i < 8; i++) {
    at(0, 0, 0, ((i + 0.5) * PI) / 4, () => {
      for (const [y, d, h] of [
        [0, 0.154, 0.256],
        [0.256, 0.185, 0.046],
      ]) {
        const r = basin.r * cos(PI / 8) + (y ? 0.017 : 0)
        grid(
          'rock',
          3,
          1,
          (u, v) => {
            const radius = r - d * v
            const x = radius * cornerSlope * (2 * u - 1)
            return [x, y + h, radius, x, radius, 0, 1, 0]
          },
          5.4,
        )
        for (const s of signs) {
          const z = s === 1 ? r : r - d
          grid(
            'rock',
            3,
            1,
            (u, v) => {
              const x = s * z * cornerSlope * (2 * u - 1)
              return [x, y + h * v, z, x, y + h * v, 0, 0, s]
            },
            s === 1 ? 5.28 : 1.65,
          )
        }
      }
    })
  }
  const silver = new Color(48, 89, 129)
  post('iron', 0, 0.204, 0, 0.022, 0.516, 0.017, 10, silver)
  post('iron', 0, 0.403, 0, 0.044, 0.062, 0.14, 16, silver)
  post('iron', 0, 0.465, 0, 0.14, 0.017, 0.137, 16, silver)
  grid(
    'iron',
    20,
    6,
    (u, v) => {
      const a = TAU * u
      const b = TAU * v
      const r = 0.062 + 0.012 * cos(b)
      return [r * cos(a), 0.77 + r * sin(a), 0.012 * sin(b), u, v, cos(a) * cos(b), sin(a) * cos(b), sin(b)]
    },
    silver,
  )
}

export function gatehouse() {
  passage()
  at(0, low, hall.z, 0, () => {
    grid(
      'pave',
      30,
      30,
      (u, v) => {
        const x = (u - 0.5) * (2 * radius + 0.4)
        const z = 0.31 - (v - 0.5) * (2 * radius + 0.62)
        const d = Math.hypot(x, z)
        const light = 1 - 0.26 * (d / radius) ** 2 - 0.67 * Math.exp(-(((d - basin.r) / 0.3) ** 2))
        return [x, 0, z, x * 1.48, -z * 1.48, 0, 1, 0, light]
      },
      new Color(9.4, 7.56, 6.88),
    )
    fountain()
    // Diffuse bounce from the perimeter bulbs on the basin and vault.
    // These samples are consumed once at build time and have no sprite.
    lamps.push([...world(0, 2.17, 0), 0.85, false], [...world(0, 6.5, 0), 0.76, false])
    for (const [i, { angle }] of hallSides.entries()) {
      at(0, 0, 0, angle, () => {
        at(0, 0, -radius, 0, () => {
          lamps.push([...world(0, spring - 0.06, 1.95), 0.215, false])
          galleryFace(i)
          pendentive(i)
        })
        if (i % 4 !== 0 && (i + 1) % 4 !== 0)
          at(0, 0, 0, -PI / 8, () => at(0, 0, -radius / cos(PI / 8) + 0.59, 0, bench))
      })
    }
    dome()
  })
}

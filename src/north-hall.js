import { at, box, grid, floor, post, PI, TAU, sin, cos, lamps, world } from './build.js'
import { arch, low, step } from './court.js'
import {
  gate,
  entry,
  axis,
  columns,
  galleryBay,
  platformEdge,
  bayCenters,
  aisle,
  joinSouth,
} from './descent-plan.js'

const sides = [-1, 1]
const height = 3.36
const timber = 0.84

// A fixed pair of sidelights and a pierced fanlight fill the entire bay.
// Only the two middle leaves move when the visitor opens the door.
export function stairwell() {
  at(axis, low, gate.z, 0, () => {
    const { half: r, height: h } = gate
    const w = 1.394
    const jamb = entry.span / 2 - w
    for (const s of sides) {
      box('rubble', s * (w + jamb / 2), step / 2, 0.17, jamb, step, 0.34, 1.28, 0.35)
      box('wood', s * (w - 0.035), 1.51, 0.057, 0.118, 3.02, 0.24, timber)
      box('wood', s * (r + 0.043), h / 2, 0.034, 0.106, h + 0.084, 0.208, timber)
      const x = (s * (w + r)) / 2
      box('door', x, h / 2, 0, w - r, h, 0.084, 1.31, 0.28)
      for (const f of sides) {
        for (const y of [0.096, 0.58, 1.42]) box('wood', x, y, f * 0.071, w - r, 0.058, 0.049, 0.78)
        box('wood', x, h / 2, f * 0.066, 0.034, h, 0.044, 0.98)
      }
      // Close the wall as far as the wider passage behind the gate.
      box('rubble', (s * (aisle + w)) / 2, height / 2, -0.105, aisle - w + 0.04, height, 0.21, 1.05, 0.33)
    }
    box('blocks', 0, 0.015, 0.184, 2 * w, 0.076, 0.53, 1.25, 0.27)
    box('wood', 0, h + 0.039, 0, 2 * w, 0.121, 0.22, 1.04)
    const base = h + 0.085,
      top = 3.132
    grid('transom', 8, 3, (u, v) => [w * (2 * u - 1), base + (top - base) * v, 0, u, v, 0, 0, 1])
    for (const x of [-r, 0, r]) box('wood', x, (base + top) / 2, 0, 0.071, top - base, 0.139, 0.74)
    box('wood', 0, base + 0.514, 0, 2 * w, 0.061, 0.131, 0.74)
    box('wood', 0, top, 0, 2 * w, 0.087, 0.205, 0.84)
    box('rubble', 0, (step + top) / 2, 0.165, 2 * w, step - top, 0.34, 0.84, 0.38)
    // The top of each outer light terminates against the brick vault.
    arch(w, 2.53, 0.607, step, 0.15, 'brick', 1.02, 0.068, 'brick', true, 1.55)
    lamps.push([...world(0, 1.76, -0.96), 2.57, false])
  })
}

export function leaf(s) {
  const { half: w, height: h } = gate
  at(axis + (s * w) / 2, low, gate.z, 0, () => {
    box('door', 0, h / 2, 0, w - 0.004, h, 0.097, 4.74, 0.181)
    for (const f of sides) {
      // Tall recessed wooden panels, dark moulded rails and meeting stiles.
      for (const j of sides) {
        box('wood', j * (w / 2 - 0.037), h / 2, f * 0.062, 0.071, h, 0.071, 0.69, 0.29)
        box('wood', j * (w / 2 - 0.082), h / 2, f * 0.054, 0.018, h, 0.029, 1.74)
        box('wood', j * 0.037, h / 2, f * 0.054, 0.014, h, 0.031, 1.82)
      }
      box('wood', 0, h / 2, f * 0.061, 0.059, h, 0.06, 0.72, 0.26)
      for (const [y, size] of [
        [0.092, 0.17],
        [0.54, 0.081],
        [1.398, 0.063],
        [h - 0.049, 0.088],
      ]) {
        box('wood', 0, y, f * 0.069, w - 0.055, size, 0.06, 0.83, 0.21)
        if (y < h - 0.1) box('wood', 0, y + size / 2, f * 0.06, w - 0.1, 0.017, 0.033, 1.49)
      }
      const x = -s * (w / 2 - 0.065)
      box('iron', x, 1.085, f * 0.109, 0.068, 0.223, 0.024, 1.42)
      for (const y of [1.012, 1.158]) box('gold', x, y, f * 0.131, 0.023, 0.032, 0.072, 1.83)
      post('gold', x, 1.012, f * 0.162, 0.014, 0.146, 0.014, 10, 1.81)
    }
    for (const y of [0.21, 1.22, 1.91]) post('iron', (s * w) / 2, y, 0, 0.024, 0.117, 0.024, 8)
  })
}

function globe(x, y, z, r, on = true) {
  grid(
    on ? 'opal' : 'clay',
    12,
    8,
    (u, v) => {
      const a = u * TAU,
        b = (v - 0.5) * PI
      const dx = sin(a) * cos(b),
        dy = sin(b),
        dz = cos(a) * cos(b)
      return [x + r * dx, y + r * dy, z + r * dz, u, v, dx, dy, dz]
    },
    on ? 1 : 1.43,
  )
}

// Paired opal globes in curved iron sockets, facing into the staircase.
export function sconce(strength) {
  box('iron', 0, 0, 0.026, 0.108, 0.34, 0.059, 1.18)
  for (const s of sides) {
    at(s * 0.045, s * 0.079, 0.04, s * 0.61, () => {
      grid('iron', 12, 6, (u, v) => {
        const a = (u * 1.21 - 0.595) * PI,
          b = v * TAU,
          r = 0.109 + 0.014 * cos(b)
        return [
          0.014 * sin(b),
          -0.01 - r * cos(a),
          0.096 + r * sin(a),
          u,
          v,
          sin(b),
          -cos(a) * cos(b),
          sin(a) * cos(b),
        ]
      })
      post('iron', 0, 0, 0.2, 0.036, 0.069, 0.08, 10, 1.21)
      post('gold', 0, 0.061, 0.2, 0.073, 0.011, 0.073, 12, 0.76)
      globe(0, 0.14, 0.2, 0.098, strength > 0)
    })
  }
  if (strength) lamps.push([...world(0, 0.136, 0.209), strength])
}

// Dark hammered circular ornaments and their two raised bronze rims.
function medallion() {
  grid(
    'shade',
    32,
    8,
    (u, v) => {
      const a = u * TAU,
        r = v * 0.246
      const bulge = 0.053 * (1 - v * v) + 0.005 * cos(a * 12) * sin(v * PI)
      return [
        r * sin(a),
        r * cos(a),
        0.019 + bulge,
        r * sin(a),
        r * cos(a),
        v * sin(a) * 0.5,
        v * cos(a) * 0.5,
        1,
        1 + 0.34 * cos(a * 12),
      ]
    },
    0.72,
  )
  for (const r of [0.182, 0.222, 0.249]) {
    grid(
      'gold',
      32,
      6,
      (u, v) => {
        const a = u * TAU,
          b = v * TAU,
          rad = r + 0.009 * cos(b)
        return [
          rad * sin(a),
          rad * cos(a),
          0.075 - 0.053 * (r / 0.25) ** 2 + 0.009 * sin(b),
          u,
          v,
          cos(b) * sin(a),
          cos(b) * cos(a),
          sin(b),
        ]
      },
      0.21,
    )
  }
}

function chandelier() {
  const y = height - 0.727
  post('iron', 0, y, 0, 0.024, height - y, 0.024, 10)
  for (const h of [y - 0.127, y + 0.036]) {
    post('shade', 0, h, 0, 0.359, 0.054, 0.359, 24, 0.38, false)
    post('gold', 0, h + 0.031, 0, 0.361, 0.009, 0.36, 20, 0.75, false)
  }
  post('iron', 0, y - 0.247, 0, 0.048, 0.36, 0.11, 10, 1.3)
  globe(0, y - 0.269, 0, 0.115)
  for (let i = 0; i < 16; i++) {
    const a = (TAU * i) / 16
    post('shade', 0.352 * sin(a), y - 0.186, 0.352 * cos(a), 0.014, 0.325, 0.016, 6, 0.29, false)
  }
  for (let i = 0; i < 8; i++) {
    at(0, 0, 0, (TAU * i) / 8, () => {
      box('iron', 0, y - 0.097, 0.197, 0.024, 0.041, 0.454)
      post('iron', 0, y - 0.1, 0.421, 0.028, 0.061, 0.083, 8)
      globe(0, y + 0.05, 0.421, 0.078)
      if (!(i % 2))
        grid('iron', 6, 1, (u, v) => {
          const a = u * TAU
          return [
            0.012 * sin(a),
            y + 0.073 + 0.377 * v,
            0.353 - 0.32 * v + 0.012 * cos(a),
            u,
            v,
            sin(a),
            cos(a) * 0.7,
            cos(a),
          ]
        })
    })
  }
  lamps.push([...world(0, y - 0.029, 0), 3.12, false])
  lamps.push([...world(0, 1.19, 0), 1.98, false])
}

// The lower paving continues along the centre. On both sides one step
// leads up to a continuous gallery behind the four broad piers.
export function colonnade() {
  const { pier, thickness: t, wall, rise, tread } = galleryBay
  const first = columns[0],
    last = columns.at(-1),
    span = first - last,
    mid = (first + last) / 2
  // Each end pier owns its full footprint. End walls and platform
  // panels stop at its edges instead of covering the same faces.
  const back = pier + t / 2
  const length = gate.z - joinSouth
  floor('flag', axis, 0.002, (gate.z + joinSouth) / 2, aisle * 2, length, 2.41, 0.17)
  box(
    'brick',
    axis,
    height + 0.09,
    (gate.z + joinSouth) / 2,
    2 * wall + 0.24,
    0.18,
    length,
    0.92,
    0.44,
  )
  for (const s of sides) {
    at(axis, 0, mid, 0, () => {
      const width = wall - platformEdge
      box('rubble', s * (wall + 0.134), height / 2, 0, 0.268, height, span + t, 1.52, 0.24, 1.48)
      box(
        'rubble',
        s * (wall - width / 2 + 0.008),
        (rise - 0.085) / 2,
        0,
        width - 0.016,
        rise - 0.085,
        span - t,
        1.3,
        0.32,
        1.42,
      )
      box(
        'blocks',
        s * (wall - width / 2),
        rise - 0.042,
        0,
        width + 0.041,
        0.086,
        span - t,
        1.67,
        0.32,
      )
      floor('sandstone', s * (wall - width / 2), rise + 0.004, 0, width, span - t, 1.09, 0.18)
    })
    for (const [z, edge] of [
      [first, gate.z],
      [last, joinSouth + (s > 0 ? 0.28 : 0)],
    ]) {
      box(
        'rubble',
        axis + (s * (wall + back)) / 2,
        height / 2,
        z,
        wall - back,
        height,
        t,
        1.2,
        0.32,
        1.45,
      )
      box(
        'rubble',
        axis + s * (aisle + 0.123),
        height / 2,
        (z + edge) / 2,
        0.246,
        height,
        Math.abs(edge - z),
        1.16,
        0.29,
        1.38,
      )
    }
    for (const [i, z] of columns.entries()) {
      at(axis + s * pier, 0, z, (-s * PI) / 2, () => {
        box('rubble', 0, height / 2, 0, t, height, t, 1.88, 0.192, 1.42)
        box('rock', 0, 0.131, 0, t + 0.092, 0.262, t + 0.084, 1.2, 0.24)
        box('blocks', 0, 0.336, 0, t + 0.064, 0.145, t + 0.068, 1.3, 0.29)
        if (i === 1 || i === 2) at(0, 1.803, t / 2 + 0.015, 0, medallion)
      })
    }
    for (const [i, z] of bayCenters.entries()) {
      const half = (columns[i] - columns[i + 1] - t) / 2
      at(axis + s * pier, 0, z, (-s * PI) / 2, () =>
        arch(half, 2.104, 1.02, height, t, 'rubble', 1.89, 0.136, 'brick', true, 1.71),
      )
      box('blocks', axis + s * (platformEdge - tread / 2), rise * 0.25, z, tread, rise / 2, 1.1, 1.67, 0.17)
      box(
        'rock',
        axis + s * (platformEdge - tread / 2),
        rise * 0.5 - 0.016,
        z,
        tread + 0.026,
        0.041,
        1.142,
        1.69,
        0.2,
      )
      if (i !== 1) at(axis + s * (wall - 0.006), 2.252, z, (-s * PI) / 2, () => sconce(2.86))
      else lamps.push([...world(axis + s * (wall - 0.69), 2.28, z), 1.13, false])
    }
  }
  // Only the end of the hall has a full-width transverse arch.
  at(axis, 0, last, 0, () =>
    arch(platformEdge, 1.954, 1.194, height, t, 'rubble', 1.77, 0.145, 'brick', true, 1.72),
  )
  at(axis, 0, mid, 0, chandelier)
}

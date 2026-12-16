import * as T from 'three'
import { PI, sin, cos } from './build.js'
import { canvasMap } from './crafts.js'
import { frontDesk, teaDesk } from './watch-plan.js'

const iron = 0x232528,
  charcoal = 0x36393b,
  metal = 0x969593,
  gold = 0xd3a468
const sides = [-1, 1]

// Matching boards and drawer bases join the long desk on the right.
export function consoleDesk(parts) {
  const { at, box } = parts
  function boards(w, depth) {
    box('walnut', 0, 0.731, 0, w - 0.05, 0.069, depth - 0.06, 0x936044, 0.012)
    for (let i = -2; i <= 2; i++)
      box('walnut', 0, 0.766, (depth * i) / 5, w, 0.06, depth / 5 - 0.001, 0xffffff, 0.006)
    box(gold, 0, 0.741, -depth / 2 + 0.007, w - 0.01, 0.008, 0.019)
    for (const s of sides) box('walnut', s * (w / 2 - 0.075), 0.355, 0, 0.082, 0.702, depth - 0.08, 0xdba879)
    box('walnut', 0, 0.46, depth / 2 - 0.055, w - 0.15, 0.476, 0.055, 0xaa7051)
  }
  at(frontDesk.u, 0, frontDesk.d, 0, () => boards(frontDesk.w, frontDesk.depth))
  at(teaDesk.u, 0, teaDesk.d, PI / 2, () => {
    boards(teaDesk.depth, teaDesk.w)
    for (const s of sides) {
      const x = s * 1.115
      box('walnut', x, 0.381, 0, 0.863, 0.656, 0.596, 0x956347)
      for (let i = 0; i < 3; i++) {
        const y = 0.171 + i * 0.201
        box('walnut', x, y, -0.295, 0.818, 0.187, 0.067, 0xe1ba93, 0.009)
        box(gold, x, y, -0.347, 0.175, 0.022, 0.043, 0, 0.007)
      }
    }
  })
  mixingBoard(parts)
  radio(parts)
}

function mixingBoard({ at, box, cylinder, cord }) {
  const ink = 0x191b1e
  const x = -0.44
  box(iron, x, 0.839, 4.1, 1.075, 0.078, 0.578, 0, 0.012)
  box(iron, x, 0.896, 4.334, 1.066, 0.155, 0.126)
  // The face, caps and faders share the slope of the console.
  at(
    x,
    0.931,
    4.106,
    0,
    () => {
      box(0x374047, 0, 0, 0, 1.052, 0.072, 0.588, 0, 0.008)
      for (const side of sides) box('walnut', side * 0.538, 0, 0, 0.04, 0.096, 0.602, 0xeab498, 0.007)
      for (let i = 0; i < 14; i++) {
        const u = (i - 6.5) * 0.072
        box(metal, u + 0.034, 0.037, 0.003, 0.001, 0.002, 0.548)
        for (let k = 0; k < 4; k++) {
          const d = 0.256 - 0.056 * k
          const color = [0x9f463c, 0x61777e, 0x49a3ad, 0xe8c27b][k]
          cylinder(ink, u, 0.041, d, 0.021, 0.008)
          cylinder(color, u, 0.058, d, 0.016, 0.03, 0.013)
          at(u, 0.074, d, sin(i * 2 + k) * 2, () => box(0xece6d4, 0, 0, 0.007, 0.003, 0.002, 0.012))
        }
        box(ink, u, 0.04, -0.137, 0.012, 0.007, 0.229)
        for (let k = 0; k < 8; k++) box(0xbac1bb, u - 0.021, 0.038, -0.237 + 0.028 * k, 0.012, 0.003, 0.003)
        const pos = -0.14 + 0.072 * cos(2.6 * i)
        box(i >= 12 ? 0xe6593e : 0xd2d4cd, u, 0.051, pos, 0.045, 0.027, 0.041, 0, 0.005)
        box(ink, u, 0.066, pos, 0.042, 0.002, 0.004)
        for (const s of sides)
          box(s === 1 ? 0xb69e67 : 0x663329, u + s * 0.012, 0.043, 0.026, 0.018, 0.011, 0.021)
        for (let j = 0; j < 5; j++)
          box(
            j === 4 ? 0xf98536 : 0x56d79f,
            u - 0.019 + j * 0.009,
            0.039,
            0.057,
            0.006,
            0.004,
            0.009,
            0,
            0,
            j < 2 + (i % 4) ? 1.8 : 0.17,
          )
      }
    },
    0.225,
  )
  // Twin level meters in a raised bridge.
  box(charcoal, x, 1.111, 4.435, 0.612, 0.205, 0.123, 0, 0.008)
  for (const s of sides) {
    const u = x + s * 0.145
    box(ink, u, 1.11, 4.368, 0.273, 0.161, 0.016)
    box(0xffcf77, u, 1.11, 4.356, 0.244, 0.136, 0.011, 0, 0, 1.55)
    for (let i = -7; i <= 7; i++) {
      const a = i * 0.087
      box(
        i > 4 ? 0xb53323 : ink,
        u + 0.147 * sin(a),
        1.013 + 0.139 * cos(a),
        4.349,
        0.005,
        i % 3 ? 0.009 : 0.022,
        0.004,
      )
    }
    for (let i = 0; i < 26; i++)
      box(ink, u + (s === 1 ? 0.0019 : -0.0012) * i, 1.048 + 0.004 * i, 4.347, 0.004, 0.006, 0.005)
  }
  for (let i = 0; i < 3; i++)
    cord(
      iron,
      [
        [x - 0.42 + i * 0.04, 1.03, 4.366],
        [x - 0.55 + i * 0.06, 1.11, 4.49],
        [x - 1.01, 0.814, 4.46],
        [x - 1.27, 0.798, 4.29],
      ],
      0.009,
    )
}

function radio({ at, box, cylinder, cord, add }) {
  // A tabletop receiver with a hanging handset and its curled cord.
  at(0.536, 0.8, 4.157, -0.083, () => {
    for (const s of sides) box(iron, s * 0.277, 0.022, 0, 0.094, 0.04, 0.26, 0, 0.006)
    box(0x313739, 0, 0.187, 0, 0.744, 0.327, 0.392, 0, 0.018)
    box(iron, 0, 0.188, -0.194, 0.707, 0.283, 0.046, 0, 0.011)
    box(0x4a4e4d, 0, 0.188, -0.223, 0.674, 0.259, 0.018)
    for (let i = 0; i < 14; i++) box(iron, -0.203, 0.079 + i * 0.016, -0.236, 0.218, 0.009, 0.014)
    box(iron, 0.104, 0.248, -0.238, 0.332, 0.105, 0.018)
    box(0xedab59, 0.104, 0.248, -0.249, 0.305, 0.078, 0.011, 0, 0, 1.72)
    for (let i = 0; i <= 30; i++)
      box(iron, -0.034 + i * 0.009, 0.267, -0.256, 0.002, i % 5 ? 0.013 : 0.027, 0.003)
    box(0xcd3422, 0.147, 0.248, -0.26, 0.005, 0.072, 0.004)
    for (const u of [0, 0.096, 0.225]) {
      const r = u > 0.2 ? 0.059 : 0.03
      add(new T.CylinderGeometry(r, r, 0.061, 24).rotateX(PI / 2), iron, u, 0.126, -0.257)
      add(new T.CylinderGeometry(r * 0.83, r * 0.83, 0.006, 24).rotateX(PI / 2), metal, u, 0.126, -0.291)
      box(iron, u, 0.126 + r * 0.54, -0.296, 0.005, r * 0.42, 0.004)
    }
    box(0x87ffc4, 0.293, 0.266, -0.241, 0.023, 0.019, 0.014, 0, 0, 2.5)
    cylinder(iron, 0.312, 0.375, 0.138, 0.031, 0.058)
    cord(
      metal,
      [
        [0.312, 0.38, 0.138],
        [0.465, 0.998, 0.166],
      ],
      0.009,
    )
    cord(
      0xbebebc,
      [
        [0.465, 0.998, 0.166],
        [0.544, 1.319, 0.181],
      ],
      0.005,
    )
    cylinder(iron, 0.544, 1.318, 0.181, 0.011, 0.029)
    box(iron, 0.39, 0.18, 0, 0.074, 0.099, 0.086)
    box(iron, 0.436, 0.204, -0.119, 0.118, 0.193, 0.079, 0, 0.027)
    for (let i = 0; i < 7; i++) box(metal, 0.436, 0.202 + 0.011 * i, -0.159, 0.078, 0.004, 0.004)
    box(0x953e2c, 0.491, 0.172, -0.126, 0.016, 0.041, 0.028)
    const coil = []
    for (let j = 0; j <= 96; j++) {
      const t = j / 96,
        a = t * 24 * PI
      coil.push([
        0.438 + 0.017 * cos(a) - 0.043 * t,
        0.111 - 0.086 * sin(t * PI) + 0.013 * sin(a),
        -0.124 - 0.222 * t,
      ])
    }
    cord(iron, coil, 0.005)
    cord(iron, [coil.at(-1), [0.336, 0.099, -0.362], [0.305, 0.097, -0.24]], 0.008)
    for (let j = 0; j < 9; j++) box(iron, -0.301 + j * 0.043, 0.353, 0.012, 0.012, 0.006, 0.19)
  })
}

// Painted reflection maps give the enamel, steel and cut glass a moving
// highlight without an environment probe or another render of the room.
function finish(stops, glass = false) {
  const matcap = canvasMap(256, 256, (c) => {
    const gradient = c.createLinearGradient(0, 0, 8, 256)
    stops.forEach(([position, color]) => gradient.addColorStop(position, color))
    c.fillStyle = gradient
    c.fillRect(0, 0, 256, 256)
    const edge = c.createRadialGradient(125, 121, 7, 128, 128, 129)
    edge.addColorStop(0, '#ffffff00')
    edge.addColorStop(0.76, '#14111a28')
    edge.addColorStop(0.934, '#1d171b93')
    edge.addColorStop(1, '#fff2d99d')
    c.fillStyle = edge
    c.fillRect(0, 0, 256, 256)
    for (const [x, y, w, h, a, color] of [
      [68, 50, 31, 8, -0.5, '#fffae9eb'],
      [112, 31, 19, 5, -0.1, '#fff9d6a9'],
      [222, 106, 6, 39, -0.15, '#abe8ffbb'],
      [28, 126, 4, 40, 0.11, '#ffeabe99'],
      [206, 83, 5, 19, -0.33, '#ffffff99'],
    ]) {
      c.beginPath()
      c.ellipse(x, y, w, h, a, 0, PI * 2)
      c.fillStyle = color
      c.fill()
    }
  })
  return new T.MeshMatcapMaterial({
    matcap,
    transparent: glass,
    opacity: glass ? 0.38 : 1,
    depthWrite: !glass,
    side: glass ? T.DoubleSide : T.FrontSide,
  })
}

export function teaService({ at, add, box, cylinder, cord }) {
  const yellow = finish([
    [0, '#fff594'],
    [0.24, '#ffdb25'],
    [0.48, '#f9bd08'],
    [0.72, '#e39804'],
    [1, '#874609'],
  ])
  const steel = finish([
    [0, '#a99983'],
    [0.2, '#f4ecdd'],
    [0.375, '#616975'],
    [0.44, '#cce0e9'],
    [0.5, '#434340'],
    [0.61, '#978775'],
    [0.7, '#323538'],
    [1, '#ccccbc'],
  ])
  const glass = finish(
    [
      [0, '#ffffff'],
      [0.42, '#e6f6ff'],
      [0.49, '#8bbac3'],
      [0.56, '#f7ffff'],
      [0.84, '#95b8c3'],
      [1, '#faf6ea'],
    ],
    true,
  )
  const profile = (paint, points, steps = 64) =>
    add(
      new T.LatheGeometry(
        points.map(([r, h]) => new T.Vector2(r, h)),
        steps,
      ),
      paint,
      0,
      0,
      0,
    )
  const ring = (paint, y, r, wire) => add(new T.TorusGeometry(r, wire, 8, 48).rotateX(PI / 2), paint, 0, y, 0)
  const black = 0x19191a
  at(teaDesk.u + 0.055, 0.798, 2.85, 1.27, () => {
    cylinder(0x281e18, 0, 0.006, 0, 0.154, 0.01)
    profile(yellow, [
      [0.126, 0.008],
      [0.143, 0.013],
      [0.16, 0.032],
      [0.166, 0.078],
      [0.164, 0.122],
      [0.154, 0.164],
      [0.13, 0.19],
      [0.103, 0.206],
      [0.096, 0.21],
    ])
    ring(steel, 0.016, 0.142, 0.005)
    ring(black, 0.208, 0.097, 0.007)
    profile(yellow, [
      [0.104, 0.209],
      [0.106, 0.217],
      [0.092, 0.231],
      [0.054, 0.244],
      [0.019, 0.248],
      [0, 0.248],
    ])
    cylinder(black, 0, 0.263, 0, 0.026, 0.037, 0.019)
    cylinder(black, 0, 0.285, 0, 0.041, 0.014, 0.033)
    // Tapered pouring spout with a rolled rim and a recessed opening.
    const spout = new T.LatheGeometry(
      [
        [0.054, 0],
        [0.054, 0.022],
        [0.038, 0.089],
        [0.027, 0.165],
        [0.033, 0.192],
        [0.028, 0.198],
        [0.022, 0.19],
        [0.019, 0.167],
      ].map(([r, h]) => new T.Vector2(r, h)),
      36,
    )
    spout.rotateZ(0.838)
    add(spout, yellow, -0.12, 0.093, 0)
    add(new T.CylinderGeometry(0.024, 0.024, 0.009, 24).rotateZ(0.838), black, -0.254, 0.213, 0)
    add(new T.TorusGeometry(0.03, 0.003, 8, 32).rotateX(PI / 2).rotateZ(0.838), steel, -0.264, 0.223, 0)
    for (const s of sides) {
      box(steel, s * 0.135, 0.197, 0, 0.024, 0.065, 0.043, 0, 0.006)
      cord(
        black,
        [
          [s * 0.136, 0.201, 0],
          [s * 0.162, 0.29, 0],
          [s * 0.133, 0.374, 0],
          [s * 0.081, 0.405, 0],
        ],
        0.016,
      )
      add(new T.CylinderGeometry(0.013, 0.013, 0.046, 14).rotateX(PI / 2), steel, s * 0.137, 0.207, 0)
    }
    cord(
      black,
      [
        [-0.095, 0.399, 0],
        [-0.067, 0.406, 0],
        [0, 0.41, 0],
        [0.067, 0.406, 0],
        [0.095, 0.399, 0],
      ],
      0.026,
    )
  })
  at(teaDesk.u + 0.054, 0.798, 2.226, PI / 2, () => {
    cylinder(0x251e17, 0, 0.004, 0, 0.275, 0.008)
    profile(
      steel,
      [
        [0.244, 0.006],
        [0.255, 0.007],
        [0.275, 0.027],
        [0.274, 0.034],
        [0.269, 0.035],
        [0.257, 0.026],
        [0.246, 0.012],
        [0, 0.012],
      ],
      72,
    )
    ring(steel, 0.033, 0.275, 0.005)
    for (const r of [0.224, 0.231, 0.239]) ring(steel, 0.014, r, 0.0018)
    for (const s of sides) {
      at(s * 0.098, 0.013, s * 0.028, 0, () => {
        cylinder(0x57554d, 0, 0.001, 0, 0.054, 0.003)
        profile(
          glass,
          [
            [0.001, 0.002],
            [0.04, 0.002],
            [0.044, 0.009],
            [0.045, 0.022],
            [0.053, 0.141],
            [0.051, 0.144],
            [0.049, 0.14],
            [0.041, 0.018],
            [0, 0.015],
          ],
          22,
        )
        ring(glass, 0.017, 0.043, 0.007)
        ring(steel, 0.143, 0.051, 0.0016)
        for (let i = 0; i < 12; i++) {
          const a = (i * PI) / 6
          cord(
            glass,
            [
              [0.044 * sin(a), 0.011, 0.044 * cos(a)],
              [0.05 * sin(a), 0.101, 0.05 * cos(a)],
            ],
            0.0028,
          )
        }
      })
    }
  })
}

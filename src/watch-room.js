import * as T from 'three'
import { scene, PI, sin, cos } from './build.js'
import { low } from './court.js'
import { canvasMap } from './crafts.js'
import { model } from './watch-model.js'
import { room, videoDesk, chair, openAngle, watchDoor, insideWatch } from './watch-plan.js'
import { consoleDesk, teaService } from './watch-equipment.js'
import { wings, pool } from './court-plan.js'

const brass = 0xd79a53,
  black = 0x17191a,
  steel = 0x43484c,
  trim = 0x936044
const sides = [-1, 1]

function face(parent, map, x, y, d, width, height, angle = 0) {
  const panel = new T.Mesh(new T.PlaneGeometry(width, height), new T.MeshBasicMaterial({ map }))
  panel.position.set(x, y, -d)
  panel.rotation.y = angle
  parent.add(panel)
  return panel
}

function buildDoor(hinge) {
  const { opening: w, height: h } = room
  const { box, cylinder, finish } = model(hinge, true)
  const x = -w / 2
  box('door', x, h / 2, 0, w, h, 0.082, 0xe7aa77)
  for (const s of sides) {
    for (const u of [x * 2 + 0.061, -0.061]) box('door', u, h / 2, s * 0.048, 0.115, h, 0.048, 0xc78e61)
    for (const y of [0.12, 0.93, 2.06]) {
      box('door', x, y, s * 0.047, w - 0.218, 0.134, 0.05, 0xbd7f53)
      box(black, -0.336, y, s * 0.076, 0.614, 0.054, 0.021)
      for (const u of [-0.09, -0.35, -0.6]) box(brass, u, y, s * 0.091, 0.024, 0.024, 0.013)
    }
    box(black, -w + 0.17, 1.08, s * 0.062, 0.108, 0.25, 0.031, 0, 0.014)
    box(brass, -w + 0.17, 1.1, s * 0.107, 0.043, 0.043, 0.089)
    box(brass, -w + 0.245, 1.1, s * 0.155, 0.187, 0.036, 0.039, 0, 0.011)
    box(brass, x, 1.61, s * 0.054, 0.397, 0.158, 0.017, 0, 0.008)
  }
  for (const y of [0.12, 0.93, 2.06]) cylinder(brass, 0, y, 0, 0.024, 0.15)
  const plaque = canvasMap(416, 148, (c) => {
    c.fillStyle = '#1d2928'
    c.fillRect(0, 0, 416, 148)
    c.fillStyle = c.strokeStyle = '#e5c58c'
    c.lineWidth = 3
    c.strokeRect(7, 7, 402, 134)
    c.textAlign = 'center'
    c.font = 'bold 64px Georgia,serif'
    c.fillText('S  01', 208, 77)
    c.font = 'bold 29px sans-serif'
    c.fillText('MÜŞAHİDƏ', 208, 120)
  })
  face(hinge, plaque, x, 1.61, -0.064, 0.38, 0.137)
  face(hinge, plaque, x, 1.61, 0.064, 0.38, 0.137, PI)
  finish()
}

function masonry({ box, add, cylinder, cord }) {
  const { half: r, depth: z } = room
  box('tile', 0, -0.037, z / 2, 2 * r, 0.08, z)
  box('rubble', 0, 1.67, z + 0.06, 2 * r, 3.34, 0.12)
  // The interior lining remains visible when the court is culled.
  const jamb = r - room.opening / 2
  box('rubble', 0, (3.32 + room.height) / 2, -0.025, room.opening, 3.32 - room.height, 0.066)
  box('walnut', 0, room.height + 0.054, 0.045, room.opening + 0.29, 0.127, 0.087, trim)
  for (const s of sides) {
    box('rubble', s * (r - jamb / 2), 1.66, -0.025, jamb, 3.32, 0.066)
    box('walnut', s * (room.opening / 2 + 0.067), room.height / 2, 0.043, 0.124, room.height, 0.09, trim)
    box('walnut', s * (r - jamb / 2), 0.1, 0.03, jamb, 0.2, 0.06, trim)
    box('rubble', s * (r + 0.06), 1.34, z / 2, 0.12, 2.68, z)
    box('walnut', s * (r - 0.033), 0.106, z / 2, 0.061, 0.21, z, trim)
    box('walnut', s * (r - 0.036), 2.47, z / 2, 0.082, 0.104, z, trim)
    box('walnut', s * (r - 0.054), 2.53, z / 2, 0.11, 0.048, z)
    box('walnut', s * (r - 0.08), 1.24, 4.46, 0.155, 2.48, 0.21, trim)
  }
  // Shallow longitudinal barrel, sprung from the two timber wall plates.
  const vault = new T.PlaneGeometry(1, 1, 32, 21)
  const { position, uv } = vault.attributes
  for (let i = 0; i < position.count; i++) {
    const a = (uv.getX(i) - 0.5) * PI,
      d = uv.getY(i) * z
    position.setXYZ(i, r * sin(a), 2.5 + 0.72 * cos(a), -d)
    uv.setXY(i, a * 1.04, d * 0.72)
  }
  // Faces point down, into the room.
  const indices = vault.index.array
  for (let i = 0; i < indices.length; i += 3)
    [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]]
  vault.computeVertexNormals()
  add(vault, 'brick', 0, 0, 0, 0, 0xe1c5ad)
  const rug = new T.PlaneGeometry(2.44, 3.28, 22, 31).rotateX(-PI / 2)
  add(rug, 'kilim', -0.05, 0.015, 2.18)
  cylinder(black, 0, 2.96, 1.74, 0.015, 0.52)
  cylinder(brass, 0, 2.77, 1.74, 0.054, 0.114)
  cylinder(0x1f3534, 0, 2.682, 1.74, 0.225, 0.137, 0.076)
  cylinder(brass, 0, 2.61, 1.74, 0.232, 0.022)
  cylinder(0xffdf9e, 0, 2.59, 1.74, 0.193, 0.02, 0.193, 3)
  // Wall lamp and its iron cage.
  cord(
    steel,
    [
      [-1.9, 2.45, 3.69],
      [-1.9, 2.18, 3.69],
      [-1.7, 2.17, 3.69],
    ],
    0.018,
  )
  cylinder(0xffcf83, -1.69, 2.026, 3.69, 0.066, 0.216, 0.066, 4)
  for (const h of [1.91, 2.15]) cylinder(black, -1.69, h, 3.69, 0.099, 0.047, 0.086)
  for (let i = 0; i < 6; i++)
    cylinder(steel, -1.69 + 0.078 * sin((PI * i) / 3), 2.03, 3.69 + 0.078 * cos((PI * i) / 3), 0.005, 0.22)
}

function wallPlan(parent, { box, cord }) {
  // A survey drawing on the east wall, taken from the actual gallery piers.
  const sheet = canvasMap(704, 896, (c) => {
    c.fillStyle = '#c3b294'
    c.fillRect(0, 0, 704, 896)
    c.strokeStyle = '#756448'
    c.lineWidth = 3
    c.strokeRect(16, 16, 672, 864)
    c.strokeRect(25, 25, 654, 846)
    c.textAlign = 'center'
    c.fillStyle = '#3c3025'
    c.font = 'bold 30px Georgia,serif'
    c.fillText('ŞƏKİ   ·   KARVANSARAY', 352, 79)
    c.font = '22px Georgia,serif'
    c.fillText('N°  01       /       1 : 200', 352, 841)
    c.translate(352, 448)
    c.scale(16, 16)
    c.lineWidth = 0.13
    c.strokeStyle = c.fillStyle = '#423930'
    for (const wing of wings) {
      c.save()
      c.translate(wing.x, wing.z)
      c.rotate(-wing.angle)
      c.strokeRect(-wing.length / 2 - 4, -4, wing.length + 8, 4)
      for (const x of wing.piers) {
        c.fillRect(x - 0.36, -0.4, 0.72, 0.8)
        c.fillRect(x - 0.34, -4, 0.68, 1.54)
      }
      c.restore()
    }
    c.strokeRect(-pool.rx, pool.z - pool.rz, 2 * pool.rx, 2 * pool.rz)
    for (const s of sides) {
      c.strokeRect(s * 1, -10, s * 5.8, 11.25)
      c.strokeRect(s * 0.96, pool.z - 0.93, s * 3.12, 1.86)
    }
    for (let j = 0; j < 20; j++) c.strokeRect(-1, -17.4 + 0.3 * j, 2, 0.3)
    c.fillStyle = '#983e27'
    c.fillRect(room.x - room.half, room.front, room.half * 2, room.depth)
  })
  box('walnut', -1.868, 1.64, 2.26, 0.096, 1.19, 0.96, trim)
  box(brass, -1.815, 1.64, 2.26, 0.011, 1.089, 0.864)
  face(parent, sheet, -1.805, 1.64, 2.26, 0.825, 1.05, PI / 2)
  cord(
    steel,
    [
      [-1.7, 2.434, 0.067],
      [-1.342, 2.429, 0.063],
      [-1.235, 2.36, 0.062],
      [-1.23, 1.32, 0.062],
    ],
    0.014,
  )
  box(steel, -1.23, 1.284, 0.071, 0.145, 0.218, 0.117, 0, 0.013)
  box(0xe3cc9d, -1.23, 1.284, 0.139, 0.072, 0.11, 0.023, 0, 0.005)
}

function desktop(parent) {
  // Soft contact shadows and light reflected by the varnish, baked to a
  // single transparent layer beneath the desk accessories.
  const surface = canvasMap(1344, 376, (c) => {
    c.translate(672, 188)
    c.scale(400, 400)
    function shade(x, d, w, h, angle = 0) {
      c.save()
      c.translate(x, -d)
      c.rotate(-angle)
      c.fillStyle = '#0d08049c'
      c.shadowColor = '#140c05'
      c.shadowBlur = 13
      c.fillRect(-w / 2, -h / 2, w, h)
      c.restore()
    }
    for (const s of sides)
      for (const col of [0.363, 1.078]) {
        const wing = col > 1
        const x = s * col,
          d = wing ? 0.002 : 0.108
        const glow = c.createRadialGradient(x, -d + 0.19, 0.02, x, -d + 0.19, 0.39)
        glow.addColorStop(0, '#8adaff66')
        glow.addColorStop(1, '#4686a500')
        c.fillStyle = glow
        c.fillRect(x - 0.4, -d - 0.24, 0.8, 0.85)
        shade(x, d + 0.084, 0.343, 0.184, wing ? -s * 0.29 : 0)
      }
    shade(-0.941, -0.255, 0.456, 0.29, 0.17)
    shade(0, -0.26, 1.278, 0.38)
    shade(1.543, -0.325, 0.157, 0.157)
  })
  const plane = face(parent, surface, 0, 0.797, 0, videoDesk.depth, videoDesk.w)
  plane.rotation.x = -PI / 2
  plane.material.transparent = true
  plane.material.depthWrite = false
  const log = canvasMap(768, 480, (c) => {
    c.fillStyle = '#d9c39a'
    c.fillRect(0, 0, 768, 480)
    c.strokeStyle = '#858477'
    c.lineWidth = 2
    c.font = 'italic 18px Georgia,serif'
    c.fillStyle = '#3e382d'
    for (const x of [0, 384]) {
      c.fillText('Növbə jurnalı', x + 135, 33)
      for (let i = 0; i < 14; i++) {
        const y = 49 + i * 30
        c.fillRect(x + 26, y, 332, 1)
        if ((x && i >= 4) || i === 13) continue
        c.fillText(
          String(6 + Math.floor((i + x / 30) / 2)).padStart(2, '0') + (i % 2 ? ':30' : ':00'),
          x + 34,
          y + 22,
        )
        c.beginPath()
        for (let j = 0; j < 91 + 45 * sin(i * 2.3); j++)
          c.lineTo(x + 112 + j * 1.67, y + 14 + sin(j * 0.86 + i) * 4 + sin(j * 0.38) * 3)
        c.stroke()
      }
      c.fillRect(x + 93, 49, 1, 390)
    }
    c.fillStyle = '#7f653a'
    c.fillRect(379, 0, 10, 480)
  })
  const book = face(parent, log, -0.941, 0.831, -0.255, 0.437, 0.285)
  book.rotation.set(-PI / 2, 0.17, 0, 'YXZ')
}

function workbench({ box, cylinder, at, cord }) {
  const { depth: w, w: depth } = videoDesk,
    d = 0
  box('walnut', 0, 0.731, d, w - 0.07, 0.069, depth - 0.06, trim, 0.012)
  for (let i = -2; i <= 2; i++)
    box('walnut', 0, 0.766, d + (i * depth) / 5, w, 0.06, depth / 5 - 0.001, 0xffffff, 0.006)
  box(brass, 0, 0.741, d - depth / 2 + 0.007, w - 0.025, 0.008, 0.019)
  for (const s of sides) {
    const x = 1.163 * s
    box('walnut', x, 0.39, d, 0.742, 0.666, 0.798, trim)
    box('walnut', x, 0.064, d, 0.77, 0.1, 0.834, 0x866952)
    for (let i = 0; i < 3; i++) {
      const y = 0.198 + i * 0.196
      box('walnut', x, y, -0.417, 0.664, 0.181, 0.074, 0xffdfb7, 0.008)
      box('walnut', x, y, -0.459, 0.59, 0.135, 0.026, 0xc6a791, 0.006)
      for (const j of sides) box(brass, x + j * 0.087, y, -0.5, 0.019, 0.025, 0.07)
      box(brass, x, y, -0.532, 0.19, 0.018, 0.021, 0, 0.006)
    }
  }
  at(0, 0, 0.08, 0, () => {
    box(0x22322e, 0, 0.799, -0.34, 1.286, 0.006, 0.39)
    box(black, -0.04, 0.816, -0.36, 0.516, 0.031, 0.176, 0, 0.009)
    for (let row = 0; row < 6; row++)
      for (let j = 0; j < 20; j++) {
        if (row === 0 && j > 3 && j < 10) continue
        const space = row === 0 && j === 3
        box(
          row === 5 && j === 0 ? 0xb45233 : 0x454a48,
          -0.274 + (j + (space ? 3 : 0)) * 0.0246,
          0.837,
          -0.424 + row * 0.026,
          space ? 0.168 : 0.022,
          0.014,
          0.022,
        )
      }
    box(0x555855, 0.374, 0.82, -0.352, 0.077, 0.043, 0.118, 0, 0.021)
    box(black, 0.374, 0.843, -0.33, 0.009, 0.012, 0.025)
    cord(black, [
      [0.374, 0.828, -0.307],
      [0.41, 0.807, -0.168],
      [0.54, 0.805, -0.14],
      [0.566, 0.806, 0.51],
      [0.55, 0.77, 0.46],
    ])
    cord(black, [
      [-0.17, 0.82, -0.28],
      [-0.165, 0.803, -0.157],
      [0.049, 0.807, -0.1],
      [0.098, 0.806, 0.513],
      [0.1, 0.777, 0.46],
    ])
  })
  // Register, loose shift sheets and a pen.
  at(-0.941, 0.797, -0.255, 0.17, () => {
    box(0x49352a, 0, 0.01, 0, 0.463, 0.02, 0.302)
    for (const s of sides) {
      box(0xffeabc, s * 0.112, 0.023, 0, 0.216, 0.018, 0.286)
    }
    at(-0.137, 0.041, 0.012, 0.312, () => {
      box(0x283133, 0, 0, 0, 0.013, 0.013, 0.17)
      box(brass, 0, 0, -0.056, 0.014, 0.014, 0.023)
    })
  })
  // Adjustable green-shaded reading lamp and its pool of light.
  at(1.542, 0.797, -0.325, 0, () => {
    cylinder(0x264537, 0, 0.023, 0, 0.116, 0.046, 0.092)
    cylinder(brass, 0, 0.051, 0, 0.079, 0.017)
    cord(
      brass,
      [
        [0, 0.056, 0],
        [0.045, 0.33, 0],
        [0.04, 0.406, 0],
        [-0.054, 0.419, 0],
      ],
      0.012,
    )
    cylinder(brass, -0.054, 0.401, 0, 0.034, 0.059, 0.021)
    cylinder(0x195f4c, -0.054, 0.342, 0, 0.126, 0.091, 0.049)
    cylinder(brass, -0.054, 0.295, 0, 0.131, 0.01)
    cylinder(0xffdf9d, -0.054, 0.282, 0, 0.111, 0.017, 0.111, 3.1)
  })
}

function screens({ at, box, cord, add }, stills) {
  for (let i = 0; i < 4; i++) {
    const col = i - 1.5,
      wing = Math.abs(col) > 1
    const angle = wing ? -Math.sign(col) * 0.29 : 0
    const x = col * 0.726 - 0.011 * Math.sign(col) * Number(wing)
    const d = wing ? 0.002 : 0.108
    at(x, 0, d, angle, () => {
      box(black, 0, 0.813, 0.091, 0.344, 0.029, 0.231, 0, 0.009)
      box(steel, 0, 0.821, -0.024, 0.323, 0.01, 0.008)
      box(steel, 0, 1.221, 0.093, 0.055, 0.823, 0.056)
      cord(black, [
        [0.18, 1.4, 0.037],
        [0.099, 1.018, 0.093],
        [0.068, 0.854, 0.124],
        [0.134, 0.803, 0.319],
        [0.18, 0.803, 0.514],
        [0.18, 0.61, 0.48],
      ])
      for (let row = 0; row < 2; row++) {
        const y = 1.556 - row * 0.432
        box(black, 0, y, 0.018, 0.716, 0.42, 0.062, 0, 0.011)
        box(steel, 0, y - 0.2, -0.014, 0.707, 0.016, 0.006)
        box(0x6afec1, 0.318, y - 0.198, -0.019, 0.012, 0.004, 0.004, 0, 0, 2)
        box(steel, 0, y, 0.064, 0.152, 0.106, 0.054)
        // All eight screens share one mesh and one 4 x 2 sheet of stills.
        const screen = new T.PlaneGeometry(0.684, 0.38475)
        const { uv } = screen.attributes
        for (let j = 0; j < uv.count; j++) {
          uv.setXY(j, (i + 0.008 + uv.getX(j) * 0.984) / 4, (1 - row + 0.012 + uv.getY(j) * 0.976) / 2)
        }
        add(screen, stills, 0, y, -0.015, 0, 0xd8f5ff, 1.29)
      }
    })
  }
}

function furniture({ at, box, cylinder, cord }) {
  at(chair.u, 0, chair.d, -1.45, () => {
    const hide = 0x47352a
    cylinder(steel, 0, 0.304, 0, 0.042, 0.263)
    cylinder(black, 0, 0.177, 0, 0.067, 0.189)
    for (let i = 0; i < 5; i++)
      at(0, 0, 0, (i * PI * 2) / 5, () => {
        box(steel, 0, 0.126, 0.156, 0.047, 0.038, 0.309, 0, 0.012)
        cylinder(black, 0, 0.066, 0.292, 0.043, 0.094)
      })
    box(black, 0, 0.438, 0, 0.552, 0.091, 0.49, 0, 0.036)
    box(hide, 0, 0.497, 0, 0.562, 0.111, 0.505, 0, 0.05)
    box(black, 0, 0.812, -0.234, 0.563, 0.684, 0.079, 0, 0.039)
    box(hide, 0, 0.85, -0.214, 0.553, 0.639, 0.128, 0, 0.058)
    for (let i = 0; i < 5; i++) box(hide, 0, 0.63 + 0.106 * i, -0.22, 0.529, 0.112, 0.137, 0, 0.033)
    for (const s of sides) {
      cord(
        steel,
        [
          [s * 0.237, 0.43, 0.087],
          [s * 0.303, 0.479, 0.087],
          [s * 0.303, 0.674, 0.087],
          [s * 0.291, 0.69, -0.187],
        ],
        0.018,
      )
      box(black, s * 0.301, 0.709, -0.05, 0.08, 0.044, 0.367, 0, 0.019)
    }
  })
  at(-0.916, 0.306, 4.366, 0, () => {
    const w = 1.49
    box('walnut', 0, 1.711, 0.179, w, 0.871, 0.066, trim)
    for (const s of sides) box('walnut', s * (w / 2 - 0.024), 1.709, 0, 0.05, 0.875, 0.386)
    for (const y of [1.32, 1.727, 2.132]) box('walnut', 0, y, 0, w, 0.046, 0.403)
    for (let i = 0; i < 13; i++) {
      const x = -0.662 + i * 0.074,
        h = 0.317 + 0.025 * cos(i * 4)
      box([0x3e5951, 0x302f2a, 0x603f34, 0x314143][i % 4], x, 1.343 + h / 2, 0, 0.07, h, 0.317, 0, 0.003)
      box(0xe5d6b8, x, 1.507, -0.159, 0.047, 0.118, 0.004)
      box(black, x, 1.394, -0.16, 0.023, 0.022, 0.005)
    }
    for (let i = 0; i < 3; i++) {
      const y = 1.808 + i * 0.091
      box(black, 0.315, y, 0, 0.712, 0.086, 0.371, 0, 0.009)
      box(steel, 0.315, y, -0.19, 0.691, 0.072, 0.012)
      for (let j = 0; j < 11; j++) box(black, 0.483 + j * 0.013, y, -0.198, 0.006, 0.042, 0.008)
      for (let j = 0; j < 5; j++)
        box(j === 4 ? 0xff9544 : 0x40d5c0, 0.008 + j * 0.024, y, -0.2, 0.013, 0.009, 0.01, 0, 0, 2)
    }
  })
}

function wallClock(parent, { add, box }) {
  const x = 0.274,
    y = 2.213,
    d = room.depth - 0.068
  add(new T.CylinderGeometry(0.259, 0.259, 0.069, 48).rotateX(PI / 2), black, x, y, d)
  add(new T.CylinderGeometry(0.242, 0.242, 0.012, 48).rotateX(PI / 2), brass, x, y, d - 0.038)
  const map = canvasMap(512, 512, (c) => {
    c.translate(256, 256)
    c.fillStyle = '#23221e'
    c.fillRect(-256, -256, 512, 512)
    c.beginPath()
    c.arc(0, 0, 248, 0, PI * 2)
    c.fillStyle = '#ccba94'
    c.fill()
    c.fillStyle = '#29211c'
    c.font = 'bold 48px Georgia,serif'
    c.textAlign = 'center'
    for (let i = 0; i < 60; i++) {
      c.fillRect(-2, -236, 4, i % 5 ? 10 : 22)
      c.rotate(PI / 30)
    }
    for (let i = 1; i <= 12; i++)
      c.fillText(String(i), 176 * sin((i * PI) / 6), -176 * cos((i * PI) / 6) + 15)
  })
  const plate = new T.Mesh(new T.CircleGeometry(0.239, 48), new T.MeshBasicMaterial({ map }))
  plate.position.set(x, y, -d + 0.045)
  parent.add(plate)
  const hands = [0.108, 0.168].map((l, i) => {
    const hand = new T.Mesh(
      new T.BoxGeometry(0.015 - i * 0.005, l, 0.005).translate(0, l / 2 - 0.014, 0),
      new T.MeshBasicMaterial({ color: black }),
    )
    hand.position.set(x, y, -d + 0.049 + 0.007 * i)
    parent.add(hand)
    return hand
  })
  box(brass, x, y, d - 0.065, 0.031, 0.032, 0.016, 0, 0.007)
  return (hour) => {
    hands[0].rotation.z = (-hour * PI) / 6
    hands[1].rotation.z = -hour * PI * 2
  }
}

export function watchRoom(stills) {
  const root = new T.Group(),
    hinge = new T.Group(),
    interior = new T.Group()
  root.position.set(room.x, low, room.front)
  root.rotation.y = PI
  hinge.position.x = -room.opening / 2
  root.add(hinge, interior)
  scene.add(root)
  buildDoor(hinge)
  const setLayer = (mesh) => mesh.layers.set(7)
  hinge.traverse(setLayer)
  const doorBounds = new T.Box3(
    new T.Vector3(room.x - 0.68, low, room.front - 0.37),
    new T.Vector3(room.x + 0.68, low + room.height, room.front + 0.06),
  )
  let clock
  return {
    update(camera, view, player, hour, shadow) {
      const inside = insideWatch(player)
      const doorway = view.intersectsBox(doorBounds)
      root.visible = inside || (doorway && player.z < room.front && player.z > -22)
      if (!root.visible) return
      camera.layers.enable(7)
      hinge.rotation.y = PI + openAngle * T.MathUtils.smoothstep(watchDoor.progress, 0, 1)
      interior.visible = inside || watchDoor.progress > 0
      if (!interior.visible) return
      if (!clock) {
        const parts = model(interior)
        masonry(parts)
        wallPlan(interior, parts)
        const worktop = new T.Group()
        worktop.position.set(videoDesk.u, 0, -videoDesk.d)
        worktop.rotation.y = -PI / 2
        interior.add(worktop)
        desktop(worktop)
        parts.at(videoDesk.u, 0, videoDesk.d, -PI / 2, () => {
          workbench(parts)
          screens(parts, stills)
        })
        consoleDesk(parts)
        teaService(parts)
        furniture(parts)
        clock = wallClock(interior, parts)
        parts.finish()
        interior.traverse(setLayer)
      }
      clock(hour)
      // Keep the court available through the door and for the sun's shadow map.
      if (inside && !doorway && !shadow) camera.layers.set(7)
    },
  }
}

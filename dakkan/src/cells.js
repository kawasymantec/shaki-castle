import { at, box, face, post, grid, rand, PI, addLamp, cellSlider } from './build.js'
import { passageX, passageZ, tunnelHalf, jailLocal, jailAngle } from './descent-plan.js'
import { lamp, arch } from './court.js'
import {
  cells,
  chair,
  chamber,
  clerestory,
  desk,
  door,
  endWall,
  hall,
  jailY,
  jambs,
  passage,
  rooms,
  seat,
  walls,
} from './cellar-plan.js'

export { jailY }
const sides = [-1, 1]
const ceiling = 3.76

function pendant(x, z, height, energy) {
  post('iron', x, height, z, 0.014, ceiling - height, 0.014, 6)
  post('iron', x, height - 0.01, z, 0.097, 0.17, 0.06, 12)
  post('iron', x, height - 0.17, z, 0.34, 0.18, 0.093, 18)
  post('iron', x, height - 0.2, z, 0.35, 0.036, 0.35, 18)
  post('lit', x, height - 0.208, z, 0.31, 0.012, 0.31, 18)
  post('lit', x, height - 0.29, z, 0.054, 0.087, 0.084, 12)
  addLamp(x, height - 0.27, z, energy)
}

// A coursed lining with shallow, irregular joints. The continuous wall behind
// it closes the gaps even at the oblique angle seen through the bars.
function ashlar() {
  for (let row = 0; row < 7; row++) {
    let x = -1.64
    while (x < 1.64) {
      const span = row % 2 && x === -1.64 ? 0.49 : rand(0.8, 1.25)
      const next = x + span > 1.26 ? 1.64 : x + span
      face(
        'rock',
        (x + next) / 2,
        0.24 + row * 0.48,
        -3.43 + rand(0, 0.003),
        next - x - 0.009,
        0.472,
        rand(0.73, 1.06),
        2,
        2,
      )
      x = next
    }
  }
}

const slidingBars = new Map()

// Open from either direction without changing the original 1.28 m
// walkable gap. Fully clear the opening before the eye crosses its plane.
export function updateGrilles(player, locked = false, freed = false) {
  const [x, z] = jailLocal(player.x, player.z)
  for (const [cell, panel] of slidingBars) {
    const gate = cell.opening
    const dx = Math.max(0, Math.abs(x - gate.x) - gate.w / 2)
    const t = Math.min(1, Math.max(0, (1.53 - Math.hypot(dx, z - gate.z)) / 1.01))
    const slide = cell === cells[3] ? (locked ? 0 : freed ? 1 : t) : t
    const offset = -cell.side * (gate.w + 0.087) * slide * slide * (3 - 2 * slide)
    panel.position.set(offset * Math.cos(jailAngle), 0, -offset * Math.sin(jailAngle))
  }
}

function ironwork(x, z, w, count) {
  for (let i = 0; i <= count; i++) {
    const u = x + w * (i / count - 0.5)
    const size = i === 0 || i === count ? 0.067 : 0.034
    box('iron', u, 1.32, z, size, 2.56, size, 0.76, 0.41)
    box('iron', u, 0.291, z, 0.049, 0.415, 0.054, 1.07)
  }
  for (const y of [0.081, 0.526, 1.031, 1.52, 2.012, 2.548]) {
    const thickness = y === 0.526 ? 0.139 : y === 0.081 || y === 2.548 ? 0.086 : 0.04
    box('iron', x, y, z, w + 0.04, thickness, 0.065, 0.87, 0.34)
  }
}

function grille(cell) {
  const x = cell.bars.x - cell.x,
    slideX = cell.opening.x - cell.x
  ironwork(x, 0, cell.bars.w, 8)
  const panel = cellSlider(cells.indexOf(cell), () => {
    ironwork(slideX, -0.101, cell.opening.w, 6)
    box('iron', slideX + cell.side * 0.506, 1.12, -0.041, 0.12, 0.216, 0.058, 1.07)
  })
  slidingBars.set(cell, panel)
  box('iron', 0, 2.595, -0.044, 3.21, 0.075, 0.215, 0.69, 0.35)
  box('rock', 0, 0.023, 0, 3.18, 0.046, 0.28, 1.09, 0.28)
  box('stone', 0, 3.192, 0, 3.29, 1.133, 0.396, 2.82, 0.239)
  box('wood', 0, 2.651, 0, 3.22, 0.11, 0.457, 1.48, 0.27)
  box('wood', 0, 3.212, 0.204, 3.25, 0.033, 0.023, 1.37, 0.41)
}

// Bake the pendant pools, edge shading and chair contact into the floor
// vertices once. No additional shadow maps or per-frame light passes.
function stoneFloor(r) {
  const cell = cells.includes(r)
  const spacing = r === hall ? 0.073 : r === passage ? 0.08 : cell ? 0.16 : r === chamber ? 0.18 : 0.27
  const offset = cell ? -0.56 * r.side : 0
  const lx = r === chamber ? chair.x : r.x + offset
  const lz = r === chamber ? chair.z : r.z
  grid(
    r === hall ? 'sandstone' : cell ? 'rock' : 'flag',
    Math.ceil(r.w / spacing),
    Math.ceil(r.d / spacing),
    (u, v) => {
      const x = r.x + r.w * (u - 0.5),
        z = r.z + r.d * (0.5 - v)
      const d2 = (x - lx) ** 2 + (z - lz) ** 2
      let value = 0.88
      if (r === hall) {
        // Raking amber light crosses the bars. Keep the broad patch
        // by each cell and soften the crossbar shadows into the aisle.
        const d = z - cells[0].front.z
        const u = ((x - 1.6) % 3.6) - 1.8
        const pool = Math.exp(-(u * u * 0.39 + d * d * 0.267))
        const stripe = Math.sin(((u + d * 0.43) * PI) / (0.23 + d * 0.022)) ** 2
        const rails = Math.exp(-((d - 0.88) ** 2) * 62) + Math.exp(-((d - 1.959) ** 2) * 23)
        value = 1.86 + 2.06 * pool + 0.743 * Math.exp(-0.41 * (z - r.z) ** 2)
        value *=
          1 -
          (0.67 * (1 - stripe) + 0.42 * rails) * Math.exp(-0.34 * d) * Math.min(1, 1.38 * Math.abs(u + 0.967))
        value *= 0.7 + 0.3 * Math.min(1, Math.min(v, 1 - v) * 12)
        value *= 1 - 0.62 * Math.exp(-((x - desk.x) ** 2 * 0.68 + (z - desk.z) ** 2 * 2.4))
      }
      if (cell) {
        const edge = Math.min(u, v, 1 - u, 1 - v)
        value = (0.48 + 4.5 * Math.exp(-1.45 * d2)) * Math.min(1, edge * 6.3)
      }
      if (r === chamber) value += 3.6 * Math.exp(-0.77 * d2) * (1 - Math.exp(-6.5 * d2))
      return [x, 0, z, x, -z, 0, 1, 0, value]
    },
    r === hall ? '#ffdcac' : cell ? '#e6d2bf' : '#e5eaff',
  )
}

function bay(cell) {
  at(cell.front.x, 0, cell.front.z, 0, () => {
    grille(cell)
    ashlar()
    for (const s of sides) {
      at(-s * 1.8, 0, -1.8, (-s * PI) / 2, ashlar)
      box('rock', s * 1.56, 0.083, -1.84, 0.106, 0.166, 3.2, 0.69, 0.42)
    }
    box('rock', 0, 0.083, -3.34, 3.2, 0.166, 0.12, 0.69, 0.42)
    box('brick', 0, 3.46, -1.8, 3.37, 0.3, 3.48, 0.47, 0.77)
    // Soft, off-centre pools of light leave a clear patch of floor.
    pendant(-0.7 * cell.side, -2.21, 2.89, cell.wada ? 2.7 : 1.87)
    if (!cell.wada) {
      const x = 1.19 * cell.side
      post('iron', x, 0.02, -2.91, 0.116, 0.102, 0.188, 14, 1.22)
      post('shade', x, 0.123, -2.91, 0.164, 0.005, 0.164, 14)
    }
  })
}

function woodenChair(c, angle) {
  at(c.x, 0, c.z, angle, () => {
    for (const s of sides) {
      box('door', 0.224 * s, 0.48, -0.204, 0.053, 0.96, 0.059, 1.39, 0.21)
      box('door', 0.224 * s, 0.219, 0.204, 0.053, 0.438, 0.059, 1.39, 0.21)
      box('door', 0.224 * s, 0.175, 0, 0.039, 0.053, 0.42, 1.21)
    }
    for (const y of [0.69, 0.85]) box('door', 0, y, -0.203, 0.47, 0.112, 0.041, 1.28, 0.16)
    box('door', 0, 0.447, 0, 0.52, 0.068, 0.48, 1.62, 0.16)
    box('wood', 0, 0.398, 0, 0.48, 0.07, 0.416, 1.23)
  })
}

function watchDesk() {
  at(desk.x, 0, desk.z, PI, () => {
    const { w, d } = desk
    box('door', 0, 0.78, 0, w, 0.091, d, 1.31, 0.2)
    box('wood', 0, 0.67, 0, w - 0.17, 0.144, d - 0.14, 0.76, 0.24)
    for (const s of sides) {
      for (const k of sides) box('door', s * (w / 2 - 0.17), 0.34, k * 0.39, 0.136, 0.68, 0.133, 1.38, 0.28)
      box('door', s * (w / 2 - 0.17), 0.19, 0, 0.083, 0.092, 0.8, 1.13)
    }
    box('wood', -0.91, 0.47, 0, 0.6, 0.38, 0.87, 1.13, 0.23)
    for (const y of [0.38, 0.56]) {
      box('door', -0.91, y, 0.453, 0.57, 0.151, 0.041, 1.43, 0.2)
      box('gold', -0.91, y, 0.501, 0.128, 0.032, 0.066)
    }
    // A ledger, loose pages, and a shaded desk light.
    at(0.16, 0.83, 0.054, 0.14, () => {
      box('wood', 0, 0.013, 0, 0.53, 0.028, 0.354, 0.72)
      for (const s of sides) box('stone', s * 0.126, 0.043, 0, 0.241, 0.034, 0.319, 3.7)
    })
    for (let i = 0; i < 3; i++)
      at(-0.65, 0.831 + i * 0.011, -0.037, -0.37 + i * 0.24, () =>
        box('stone', 0, 0, 0, 0.34, 0.01, 0.29, 2.5),
      )
    post('iron', 0.98, 0.83, -0.13, 0.17, 0.062, 0.13, 16, 1.41)
    post('gold', 0.98, 0.89, -0.13, 0.039, 0.44, 0.021)
    post('lit', 0.98, 1.23, -0.13, 0.112, 0.11, 0.08, 14)
    post('iron', 0.98, 1.28, -0.13, 0.24, 0.19, 0.076, 18, 1.42)
    post('gold', 0.98, 1.28, -0.13, 0.247, 0.019, 0.239, 18)
    addLamp(0.98, 1.18, -0.13, 1.44)
  })
  woodenChair(seat, 0.26)
}

function hallInterior() {
  for (const { x, z, w, d } of jambs) {
    box('brick', x, ceiling / 2, z, w, ceiling, d, 1.53, 0.23, 1.71)
    box('rock', x, 0.116, z, w + 0.051, 0.232, d + 0.051, 0.89, 0.22)
    box('door', x, 3.48, hall.z, 0.29, 0.54, hall.d, 0.54, 0.51)
    for (const beamEnd of [-45.9, -40.5]) {
      box('door', x, 3.1, beamEnd, 0.34, 0.25, 0.89, 0.52, 0.31)
      box('iron', x, 3.26, beamEnd, 0.365, 0.59, 0.091, 0.58)
    }
    if (x > 2 && x < 19) box('blocks', x, 1.59, -40.18, 0.38, 3.18, 0.28, 0.73, 0.46)
  }
  for (const c of cells) bay(c)
  for (let i = 0; i < 8; i++) box('wood', hall.x, 3.64, -40.56 - i * 0.74, hall.w, 0.189, 0.13, 0.42, 0.73)
  for (const c of cells) {
    addLamp(c.x, 2.86, c.front.z + 0.875, 2.74, false)
    addLamp(c.x + 0.48, 2.237, c.front.z - 0.93, 2.53, false)
  }
  for (const x of [3.4, 10.6, 17.8]) pendant(x, hall.z, 3.19, 4.64)
  for (const x of [3.83, 12.4, 16]) at(x, 0, -40.66, PI, () => lamp(0, 1.93, 0, 0.96, 1.69, true))
  watchDesk()
}

function rearRoom() {
  at(19.6, 0, hall.z, -PI / 2, () => arch(1.1, 1.97, 0.94, ceiling, 0.34, 'wall', 0.85, 0.17, 'blocks'))
  for (const z of [-44.42, -41.98]) box('blocks', 19.6, 1, z, 0.49, 2, 0.26, 0.8, 0.34)
  at(chamber.x, 0, chamber.z, -PI / 2, () => {
    for (const x of [-2.92, -1.14, 1.14, 2.92]) {
      box('door', x, 3.54, 0, 0.23, 0.42, chamber.w, 0.61, 0.6)
      box('blocks', x, 1.7, -3.05, 0.39, 3.4, 0.38, 0.78, 0.36)
      box('rock', x, 3.21, -3, 0.48, 0.22, 0.48, 0.65)
    }
    for (const x of [-2, 2]) lamp(x, 1.98, -2.86, 0.81, 1.25, true)
  })
  pendant(chair.x, chair.z, 2.84, 4.8)
  woodenChair(chair, -1.91)
}

// The dark final run ends in a small pool of light at the peephole.
function windowWall() {
  const { x, z, w, sill, top } = clerestory
  const { d } = endWall
  const mid = (sill + top) / 2
  // Keep a deep reveal under the last rib. The solid sill remains
  // part of the continuous collision wall at walking height.
  box('wall', endWall.x, sill / 2, z, endWall.w, sill, d, 0.86, 0.17)
  box('wall', endWall.x, (top + ceiling) / 2, z, endWall.w, ceiling - top, d, 0.86, 0.22)
  for (const s of sides) {
    const edge = endWall.x + (s * endWall.w) / 2
    const jamb = x + (s * w) / 2
    box('wall', (jamb + edge) / 2, mid, z, Math.abs(edge - jamb), top - sill, d, 0.86, 0.12)
    box('rock', jamb + s * 0.049, mid, z + d / 2, 0.098, top - sill, 0.09, 1.16)
  }
  box('rock', x, sill - 0.047, z + 0.077, w + 0.29, 0.094, 0.38, 1.34, 0.09)
  box('rock', x, top + 0.047, z + 0.08, w + 0.22, 0.106, 0.27, 1.04, 0.09)
  face('skylight', x, mid, z - 0.119, w, top - sill)
  for (const s of sides) {
    post('iron', x + (s * w) / 6, sill, z + 0.048, 0.02, top - sill, 0.02, 8, 0.42, false)
  }
}

function corridor() {
  for (const z of [passageZ - 1.17, -37.55, -40.18, -44.9]) {
    at(passageX, 0, z, 0, () => arch(0.66, 1.94, 0.43, 3.76, 0.19, 'wall', 0.53, 0.083, 'blocks'))
  }
  const end = passage.z - passage.d / 2
  at(passageX, 0, (passageZ + end) / 2, 0, () =>
    arch(tunnelHalf + 0.005, 2.03, 0.51, ceiling, passageZ - end, 'brick', 0.42, 0),
  )
  // Span the seam between the curved floor and the straight corridor.
  box('rock', passageX, 0.001, passageZ, 2 * tunnelHalf, 0.024, 0.16, 0.45, 0.25)
  at(passageX, 0, passageZ, 0, () =>
    arch(tunnelHalf, 1.745, 0.473, ceiling, 0.16, 'blocks', 0.34, 0.061, 'brick'),
  )
  windowWall()
  at(door.x, 0, door.z, -PI / 2, () => {
    box('wall', 0, 3.12, 0, door.d, 1.28, 0.32, 0.85, 0.45)
    box('blocks', 0, 2.59, 0, door.d + 0.5, 0.295, 0.5, 0.91, 0.35)
    for (const s of sides) box('blocks', s * (door.d / 2 + 0.12), 1.23, 0, 0.26, 2.46, 0.48, 0.93, 0.39)
    box('rock', 0, 0.017, 0, door.d, 0.034, 0.38, 0.93, 0.47)
  })
}

// Build the actual sight opening from four parts; the view through it is
// the same 3D room, rendered by the player's ordinary camera.
export function doorPanel() {
  at(door.x, jailY, door.z, -PI / 2, () => {
    const w = door.d,
      h = 2.46,
      lo = 1.49,
      hi = 1.79,
      hole = 0.68
    box('door', 0, lo / 2, 0, w, lo, 0.142, 0.89, 0.24)
    box('door', 0, (h + hi) / 2, 0, w, h - hi, 0.142, 0.89, 0.24)
    for (const s of sides) {
      box('door', (s * (w + hole)) / 4, (lo + hi) / 2, 0, (w - hole) / 2, hi - lo, 0.142, 0.89, 0.23)
      box('iron', s * (hole / 2 + 0.037), 1.64, 0, 0.074, 0.32, 0.189, 1.04)
      box('iron', s * (w / 2 - 0.057), h / 2, 0, 0.109, h, 0.176, 1.48, 0.32)
    }
    for (const y of [lo - 0.042, hi + 0.042]) box('iron', 0, y, 0, hole + 0.158, 0.084, 0.187, 1.04, 0.25)
    for (const y of [0.14, 0.85, 2.21]) {
      box('iron', 0, y, 0, w, 0.132, 0.183, 1.27, 0.36)
      for (const x of [-0.78, -0.41, 0, 0.41, 0.78]) box('iron', x, y, 0, 0.044, 0.044, 0.209, 2.43)
    }
    for (const s of sides) {
      for (const y of [1.005, 1.28]) box('iron', -0.665, y, s * 0.106, 0.057, 0.053, 0.107, 1.67)
      post('iron', -0.665, 1.005, s * 0.155, 0.028, 0.278, 0.028, 8, 2.4)
    }
  })
}

export function dungeon() {
  at(0, jailY, 0, 0, () => {
    for (const r of rooms) {
      stoneFloor(r)
      if (r !== passage && !cells.includes(r))
        box('brick', r.x, ceiling + 0.11, r.z, r.w, 0.22, r.d, 0.62, 0.75)
    }
    for (const wall of walls) {
      const { x, z, w, d } = wall
      if (wall !== endWall) box('wall', x, ceiling / 2, z, w, ceiling, d, 0.86, 0.51)
      box('blocks', x, 0.131, z, w + 0.103, 0.26, d + 0.103, 0.73, 0.57)
    }
    corridor()
    hallInterior()
    rearRoom()
  })
}

import { Color } from 'three'
import { PI, at, box, grid, face, post, sin, cos, max, clamp } from './build.js'
import { arch, lamp, low, high } from './court.js'
import { gallery, galleryX, halfWidth, mouth, passages } from './court-plan.js'
import { passage, localPoint, passageY, recesses } from './approach-plan.js'

const stone = new Color(2.81, 3.34, 3.56)
const limeBrick = new Color(4.92, 8.28, 10.56)
const mix = (a, b, t) => a + (b - a) * t
const between = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
const { startLeft, startRight, bend, archLeft, archRight, rearLeft, frontLeft, frontRight } = passage
const boards = low + 2.82
const sill = 1.61
const curve = 1.22

// Align +X with an edge of the plan. The wall's visible face is at Z=0.
function edge([x, z], [bx, bz], fn) {
  const width = Math.hypot(bx - x, bz - z)
  at((x + bx) / 2, 0, (z + bz) / 2, Math.atan2(z - bz, bx - x), () => fn(width))
}

function door(width, y) {
  const h = 1.84
  box('shade', 0, 1.43, -0.27, width + 0.12, 2.9, 0.035)
  box('door', 0, y + h / 2, -0.189, width, h, 0.083, 4.6, 0.28)
  for (const s of [-1, 1]) {
    box('wood', s * (width / 2 - 0.035), y + h / 2, -0.115, 0.082, h, 0.118, 6.4)
    for (const k of [0.43, 1.31]) {
      box('wood', s * width * 0.239, y + k, -0.127, width * 0.38, 0.707, 0.052, 5.06)
      box('door', s * width * 0.239, y + k, -0.093, width * 0.31, 0.623, 0.05, 2.8)
    }
    box('gold', s * 0.09, y + 0.92, -0.041, 0.047, 0.156, 0.073, 3)
  }
  for (let i = -2; i <= 2; i++) box('iron', i * width * 0.16, y + 2.064, -0.168, 0.029, 0.51, 0.043, 3.4)
  box('wood', 0, y + h / 2, -0.077, 0.066, h, 0.094, 5.66)
  box('door', 0, y + h, -0.121, width, 0.125, 0.124, 6.57)
  box('rock', 0, y - 0.05, -0.09, width, 0.135, 0.37, 3.85)
}

// Model the visible rising flights. The continuation beyond the bend
// isn't established by the photographs, so it stays out of the walk.
function steps(width, y) {
  const run = 0.274,
    rise = 0.194
  const count = 10
  for (let i = 0; i < count; i++) {
    const top = y + rise * (i + 1)
    const z = -(i + 0.5) * run
    box('blocks', 0, top - 0.144, z, width + 0.035, 0.255, run, 1.05 - i * 0.086)
    box('rock', 0, top - 0.03, z + 0.013, width + 0.035, 0.062, run + 0.04, 1.62 - i * 0.137)
  }
  for (const side of [-1, 1])
    box('rubble', side * (width / 2 + 0.104), 1.91, -1.52, 0.21, 3.94, 2.74, 0.88, 0.46)
  box('rubble', 0, 2.05, -2.77, width + 0.13, 4.36, 0.16, 0.69, 0.36)
  box('brick', 0, 3.69, -1.51, width + 0.16, 0.18, 2.74, 1.1)
}

function recess(a, b, width, center, feature) {
  edge(a, b, (length) => {
    const x = (center - 0.5) * length
    const y = passageY(localPoint(...between(a, b, center))[1])
    const r = width / 2
    for (const side of [-1, 1]) {
      const w = length / 2 - r - side * x
      const cx = (side * (length - w)) / 2
      box('rubble', cx, 1.635, -0.117, w, 3.33, 0.234, stone, 0.31)
      box('rock', cx, 0.862, -0.025, w, 0.034, 0.087, 1.98)
    }
    at(x, 0, -0.115, 0, () =>
      arch(r, y + 1.87, 0.55, 3.3, 0.23, 'rubble', stone, 0.142, 'brick', false, 1.48),
    )
    at(x, 0, 0, 0, () => feature(width, y))
  })
}

function timberPassage() {
  recess(...recesses[0], door)
  recess(...recesses[1], steps)
  recess(...recesses[2], steps)
  // The flat ceiling ends at the skew brick arch. Run the planks back
  // from the wooden balcony, following the angled reveal on the left.
  edge(startLeft, startRight, () => {
    const depth = localPoint(...startLeft)[1] - passage.archDepth
    box('wood', 0, boards + 0.11, -depth / 2, 5.2, 0.205, depth + 0.2, 3.1)
    for (let i = -10; i <= 14; i++) {
      const x = i * 0.177
      box(
        'door',
        x,
        boards + 0.034,
        -depth / 2,
        0.174,
        0.068,
        depth + 0.11,
        new Color(4.4, 6.1, 7.9).multiplyScalar(1 + 0.045 * (i % 3)),
        0.6,
        0.74,
      )
    }
  })
  edge(archLeft, archRight, (span) => {
    at(0, 0, 0.067, 0, () =>
      arch(span / 2, sill, curve, 3.44, 0.134, 'brick', limeBrick, 0.204, 'brick', false, 1.96),
    )
    for (const s of [-1, 1]) {
      box('rubble', s * (span / 2 + 0.076), 0.81, 0, 0.15, 1.67, 0.29, stone, 0.27)
      box('brick', s * (span / 2 + 0.076), 2.44, 0, 0.15, 1.69, 0.29, limeBrick, 0.34, 1.96)
    }
  })
}

function pave(a, b, c, d) {
  grid(
    'pave',
    18,
    14,
    (u, v) => {
      const [x, z] = between(between(a, b, u), between(c, d, u), v)
      const y = passageY(localPoint(x, z)[1])
      const side = 1 - 0.51 * (2 * u - 1) ** 4
      const light = 0.64 + 1.53 * clamp((x - mouth.back + 2) / 4)
      return [x, y, z, x * 1.77, -z * 1.77, 0, 1, 0, side * light]
    },
    new Color(6.13, 5.52, 5.28),
  )
}

// A skewed barrel changes direction into the first west bay. Its sides
// lift above the two smaller arches where the raised gallery crosses it.
function vault(a, b, c, d, start, end) {
  const transverse = passages[0]
  grid(
    'brick',
    20,
    18,
    (u, v) => {
      const t = 1 - v
      const left = between(a, c, t),
        right = between(b, d, t)
      const arc = PI * (u - 0.5)
      const [x, z] = between(left, right, 0.5 + 0.5 * sin(arc))
      const along = mix(start, end, t)
      const side = (x + galleryX) / (transverse.width / 2)
      const cross = low + transverse.spring + transverse.rise * Math.sqrt(max(0, 1 - side * side))
      let h = mix(sill, low + 1.56, along) + mix(curve, 1.35, along) * cos(arc)
      if (Math.abs(side) < 1.01) h = max(h, cross + 0.038)
      const dx = right[0] - left[0],
        dz = right[1] - left[1]
      const n = -sin(arc) / Math.hypot(dx, dz)
      return [x, h, z, u * 9.7, along * 10.75, n * dx, -cos(arc), n * dz, 0.85 + along * 0.17]
    },
    limeBrick,
  )
  pave(a, b, c, d)
}

export function buildPassage() {
  const joint = between(startRight, archRight, 0.58)
  pave(startLeft, startRight, bend, joint)
  pave(bend, joint, archLeft, archRight)
  timberPassage()
  const turn = [-galleryX - passages[0].width / 2 - 0.32, mouth.south]
  edge(archLeft, rearLeft, (width) => {
    // Follow the sloping spring line without overlapping the inner bricks.
    grid(
      'rubble',
      6,
      5,
      (u, v) => {
        const h = v * mix(sill, low + 1.56, u * 0.36)
        return [width * (u - 0.5), h, 0, u * width, h, 0, 0, 1, 0.76 + 0.46 * u]
      },
      stone,
    )
    face('brick', 0, 2.48, -0.021, width + 0.01, 1.82, limeBrick, 7, 4)
  })
  vault(archLeft, archRight, rearLeft, turn, 0, 0.36)
  vault(rearLeft, turn, frontLeft, frontRight, 0.36, 1)
  pave(frontLeft, frontRight, [-halfWidth - 0.006, mouth.north], [-halfWidth - 0.006, mouth.south])
  for (const s of [-1, 1]) {
    const z = s === 1 ? mouth.south : mouth.north
    const back = s === 1 ? mouth.returnX : mouth.back
    const x = (mouth.front + back) / 2
    const w = mouth.front - back
    // Project the riser past the gallery base, just below the tile.
    const front = z - s * 0.014
    const height = low - 0.008
    box(
      'rubble',
      -halfWidth,
      height / 2,
      front + (s * gallery.pier) / 2,
      gallery.depth,
      height,
      gallery.pier,
      1.88,
    )
    box('blocks', x, height / 2, front + s * 0.18, w, height, 0.36, 1.69, 0.45)
    box('rock', -galleryX, 0.104, z - s * 0.126, passages[0].width - 0.09, 0.18, 0.271, 2.54)
  }
  post('iron', -13.19, 2.567, mouth.center, 0.014, 0.84, 0.014, 6)
  lamp(-13.19, 2.288, mouth.center, 0.84, 2.29)
}

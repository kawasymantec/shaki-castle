import * as T from 'three'
import { grid, post, surface, rand, PI, TAU, cos, sin, min, at } from './build.js'
import { high } from './court.js'
import { wings, trees, palms, lawn, insetAt } from './court-plan.js'
const vec = (x, y, z) => new T.Vector3(x, y, z)
const color = (c, lum = 1) => new T.Color(c).multiplyScalar(lum)

function foliage() {
  const c = document.createElement('canvas')
  c.width = c.height = 768
  const p = c.getContext('2d')
  function twig(x, y, theta, r, n) {
    let a = x + r * cos(theta),
      b = y + r * sin(theta)
    p.beginPath()
    p.moveTo(x, y)
    p.lineTo(a, b)
    p.lineWidth = n * 1.14 + 0.8
    p.strokeStyle = n > 1 ? '#6e5b39' : '#908553'
    p.stroke()
    if (n > 0) {
      for (let i = 0; i < 6; i++) {
        let s = rand(0.25, 0.4) + i * 0.118
        twig(
          x + (a - x) * s,
          y + (b - y) * s,
          theta + rand(0.32, 1.06) * (i % 2 ? 1 : -1),
          r * rand(0.45, 0.73),
          n - 1,
        )
      }
    } else {
      for (let i = 0; i < 8; i++) {
        const t = rand(0.15, 1.14)
        p.save()
        p.translate(x + (a - x) * t, y + (b - y) * t)
        p.rotate(theta + rand(0.55, 1.35) * (i % 2 ? -1 : 1))
        const w = rand(8, 24),
          h = w * rand(0.25, 0.61)
        const l = rand(26, 68) + (360 - b) * 0.033
        p.beginPath()
        p.moveTo(0, 0)
        p.quadraticCurveTo(w * 0.41, h, w, 0)
        p.quadraticCurveTo(w * 0.57, -h, 0, 0)
        p.fillStyle = 'hsl(' + rand(64, 91) + ' 12% ' + l + '%)'
        p.fill()
        p.restore()
      }
    }
  }
  for (let i = 0; i < 5; i++) twig(384, 429, (TAU * i) / 5 - 0.16, rand(140, 183), 2)
  const fade = p.createRadialGradient(384, 384, 237, 384, 384, 384)
  fade.addColorStop(0, 'white')
  fade.addColorStop(1, 'transparent')
  p.globalCompositeOperation = 'destination-in'
  p.fillStyle = fade
  p.fillRect(0, 0, 768, 768)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 2
  surface('leaf', 1, { map, alphaTest: 0.34, alphaToCoverage: true, side: T.DoubleSide, roughness: 1 })
  surface('blade', 1, { side: T.DoubleSide, roughness: 1 })
}
function branch(from, to, r, r1, n, bow = 0) {
  const axis = to.clone().sub(from).normalize()
  const side = vec(0, 0, 1).cross(axis).normalize()
  const up = axis.clone().cross(side)
  const l = from.distanceTo(to)
  grid('bark', n, bow ? 4 : 1, (u, v) => {
    const a = -TAU * u
    const d = side.clone().multiplyScalar(sin(a)).addScaledVector(up, cos(a))
    const p = from
      .clone()
      .lerp(to, v)
      .addScaledVector(side, bow * sin(PI * v))
      .addScaledVector(d, r + (r1 - r) * v)
    return [p.x, p.y, p.z, u * r * TAU, v * l, d.x, d.y, d.z, 1.58]
  })
}
export function clump(x, y, z, r, h, col, cards = 11, lum = 1) {
  for (let i = 0; i < cards; i++) {
    const t = rand(0, TAU),
      a = rand(-0.62, 1.25),
      l = rand(0.1, 0.61)
    const px = x + l * r * sin(t),
      py = y + l * h * sin(a),
      pz = z + l * r * cos(t)
    let b = rand(0, TAU),
      c = rand(-1.2, 1.2),
      w = r * rand(1.03, 1.71)
    grid(
      'leaf',
      1,
      1,
      (u, v) => {
        const X = w * (u - 0.5),
          Y = ((w * h) / r) * (v - 0.5)
        return [
          px + X * cos(b) + sin(b) * Y * sin(c),
          py + Y * cos(c),
          pz - X * sin(b) + cos(b) * Y * sin(c),
          u,
          v,
          sin(t) * 0.67 + (u - 0.5) * cos(b),
          0.45 + 0.61 * sin(a) + v * 0.5,
          cos(t) * 0.67 - (u - 0.5) * sin(b),
          0.74 + 0.48 * v,
        ]
      },
      color(col, lum * rand(0.71, 1.64) * (1.1 + sin(a) * 0.44)),
    )
  }
}
// Sweep one continuous bark surface up the tree. Adjacent sections share a
// ring of vertices even where the trunk bends or the mesh is simplified.
function trunk(x, z, h) {
  const radius = min(0.308, h * 0.027)
  const phase = x * 1.6 + z
  function center(t) {
    const bend = radius * sin(PI * t)
    return vec(
      x + bend * 0.34 * cos(phase + 1.8 * t) - radius * 0.37 * t,
      -0.05 + h * 0.46 * t,
      z + bend * 0.51 * sin(phase + 2.8 * t) + radius * 0.29 * t,
    )
  }
  grid('bark', 16, 12, (u, v) => {
    const t = v ** 1.35
    const p = center(t)
    const a = u * TAU
    const root = Math.exp(-p.y * 3.2)
    const ridge = sin(5 * a + phase + 1.9 * t)
    const taper = 1 - 0.22 * t - 0.78 * t ** 7
    const r = radius * taper * (1 + 0.043 * ridge + root * (0.54 + 0.25 * ridge))
    const normal = a - (0.13 + 0.27 * root) * cos(5 * a + phase + 1.9 * t)
    return [
      p.x + sin(a) * r,
      p.y,
      p.z + cos(a) * r,
      u * 1.9,
      p.y,
      sin(normal),
      0.034 + 0.5 * root,
      cos(normal),
      1.88 + 0.21 * ridge - 0.4 * root,
    ]
  })
  return center
}
export function tree(x, z, h, r, col) {
  const center = trunk(x, z, h)
  for (let i = 0; i < 9; i++) {
    const crotch = center(0.52 + 0.04 * i)
    const a = i * 2.4 + x,
      Y = h * rand(0.43, 0.66)
    const pivot = vec(x + sin(a) * r * 0.37, Y, z + cos(a) * r * 0.37)
    branch(crotch, pivot, h * (0.015 - i * 0.0006), h * 0.008, 8, h * 0.019 * sin(a))
    for (let j = 0; j < 3; j++) {
      let t = a + rand(-0.81, 0.81),
        l = r * rand(0.54, 1.05),
        m = rand(0.7, 1.3)
      const end = vec(x + sin(t) * l, Y + h * rand(0.08, 0.28), z + cos(t) * l)
      branch(pivot, end, h * 0.009, h * 0.002, 5)
      clump(end.x, end.y, end.z, r * 0.55 * m, h * 0.228 * m, col, 10, 0.94)
    }
  }
  clump(x, h * 0.86, z, r * 0.65, h * 0.225, col, 20, 1.1)
}
function palm(x, z, h) {
  // Broken ridges left by the older frond bases on the fibrous stem.
  grid('bark', 12, 32, (u, v) => {
    const a = TAU * u
    const scar = sin(4 * a + 39 * v) * cos(3 * a - 61 * v)
    const r = v === 1 ? 0 : 0.164 - 0.028 * sin(PI * v) + 0.029 * scar + 0.041 * v ** 6
    const y = v * (h + 0.13) - 0.04 + 0.034 * sin(PI * v) * cos(4 * a + 29 * v)
    return [x + r * sin(a), y, z + r * cos(a), u * 1.9, y, sin(a), scar * 0.45, cos(a), 1.98 + 0.81 * scar]
  })
  for (let i = 0; i < 38; i++) {
    // Upright young fans emerge above the drooping older fronds.
    const age = i / 37
    const t = i * 2.4 + h
    const tilt = 1.21 - 1.78 * age + rand(-0.41, 0.41)
    const stalk = rand(0.44, 0.94)
    const base = vec(x, h - age * 0.29, z)
    const reach = stalk * cos(tilt * 0.76 + 0.15)
    const tip = vec(x + sin(t) * reach, base.y + stalk * sin(tilt * 0.76 + 0.15), z + cos(t) * reach)
    branch(base, tip, 0.037, 0.016, 4)
    const col = color(age > 0.91 ? 0x7d753e : 0x688e37, rand(0.44, 0.95))
    const roll = 0.39 * sin(5.4 * t)
    const spread = 2.06 + 0.34 * cos(2.2 * t)
    // The strips share the stalk tip but separate and twist towards their ends.
    for (let k = 0; k < 22; k++) {
      const a = (0.5 - (k + 0.5) / 22) * spread
      const length = rand(0.89, 1.24) * (1 - 0.15 * a * a)
      const sag = 0.24 + 0.13 * age + 0.14 * cos(3.65 * k + t)
      const bend = 0.048 * sin(k * 1.6 + t)
      grid(
        'blade',
        1,
        3,
        (u, v) => {
          const angle = a + (((0.5 - u) * spread) / 22) * (1.12 - v ** 4) + bend * v * v
          const d = v * length
          const forward = d * cos(angle)
          const across = d * sin(angle)
          const lift = roll * across + bend * d
          const out = cos(tilt) * forward - sin(tilt) * lift
          const ny = cos(tilt - v * sag)
          const radial = -sin(tilt - v * sag)
          return [
            tip.x + sin(t) * out + cos(t) * across,
            tip.y + sin(tilt) * forward + cos(tilt) * lift - sag * d * d,
            tip.z + cos(t) * out - sin(t) * across,
            u,
            v,
            sin(t) * radial,
            ny,
            cos(t) * radial,
            (0.52 + 0.59 * v) * (0.76 + 0.44 * u + 3 * bend),
          ]
        },
        col,
      )
    }
  }
}
function flowers(x, y, z, r, col, count) {
  for (let j = 0; j < count; j++) {
    let t = rand(0, TAU),
      l = rand(0.2, 0.86) * r
    const px = x + l * sin(t),
      py = y + rand(0.11, 0.75) * r,
      pz = z + l * cos(t)
    for (let k = 0; k < 3; k++) {
      let a = rand(0, TAU),
        s = rand(0.012, 0.043)
      grid(
        'blade',
        1,
        1,
        (u, v) => [
          px + s * cos(a) * (u - 0.5) * (0.54 + v),
          py + s * (v - 0.5),
          pz + s * sin(a) * (u - 0.5),
          u,
          v,
          sin(t),
          0.77,
          cos(t),
          v + 0.4,
        ],
        color(col, rand(1, 2)),
      )
    }
  }
}
export function pot(x, y, z, r) {
  post('clay', x, y, z, r * 0.61, r * 1.24, r, 10)
  post('clay', x, y + r * 1.16, z, r * 1.08, r * 0.174, r * 1.05, 10)
  post('shade', x, y + r * 1.323, z, r * 0.96, 0.01, r * 0.96, 10)
  clump(x, y + r * 1.55, z, r * 1.51, r * 1.56, 0x8baf2f, 15)
  flowers(x, y + r * 1.74, z, r * 1.24, 0xf94833, 22)
}
function shrub(x, z, r, c) {
  clump(x, 0.22 + r * 0.4, z, r * 1.28, r, 0x739721, 11)
  if (c) flowers(x, r * 0.55 + 0.172, z, r, c, 22)
}
export function courtyardTrees() {
  for (const [x, z] of trees) {
    if (x < 0) tree(x, z, 13.8, 3.83, 0x779944)
    else tree(x, z, 11.85, 3.41, 0x87a745)
  }
  for (const [x, z, h] of palms) palm(x, z, h)
}
export function plants() {
  foliage()
  courtyardTrees()
  for (const s of [-1, 1]) {
    // Preserve the view down the central path. Roses follow the margins
    // of each lawn so the two palms stand free of the flower beds.
    for (const edge of [lawn.inner + 0.38, lawn.outer - 0.37]) {
      for (let i = 0; i < 21; i++) {
        const z = lawn.south - 0.42 - i * 0.49,
          x = s * (edge + rand(-0.07, 0.07))
        shrub(x, z, rand(0.41, 0.69), [0xcf2433, 0xffdaa3, 0xb61622, 0xf38169, 0xec2837][i % 5])
      }
    }
    for (let i = 0; i < 1400; i++) {
      const z = rand(lawn.north + 0.1, lawn.south - 0.1),
        inset = insetAt(z) + 0.09,
        x = s * rand(lawn.inner + inset, lawn.outer - inset),
        h = rand(0.041, 0.136),
        a = rand(0, TAU)
      let col = color(0x7f9622, rand(0.4, 1.18))
      for (let k = 0; k < 4; k++) {
        let t = a + k * 1.66
        grid(
          'blade',
          1,
          1,
          (u, v) => {
            let w = (u - 0.5) * (0.034 - 0.032 * v)
            return [
              x + w * cos(t) + sin(t) * v * 0.087,
              0.088 + h * v,
              z - w * sin(t) + cos(t) * v * 0.084,
              u,
              v,
              sin(t),
              1,
              cos(t),
              0.18 + v,
            ]
          },
          col,
        )
      }
    }
  }
  for (const { x, z, angle, bays } of wings)
    at(x, high, z, angle, () => {
      for (const [i, { small, center, span }] of bays.entries()) {
        if (small || i % 3 !== 0 || i === 0) continue
        const edge = center + span / 2 - 0.73
        pot(edge, 0, -0.29, 0.26)
        for (let k = 0; k < 6; k++)
          clump(edge + 0.09 + rand(-0.23, 0.22), 0.22 - k * 0.194, 0.56, 0.323, 0.46, 0x74932b, 5)
      }
    })
}

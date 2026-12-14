import * as T from 'three'
import { sin, cos, TAU, PI, rand, grid, at, post, surface, mats, box } from './build.js'
import { high, low, wings } from './court.js'

function canvasMap(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'))
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

// Brass fretwork around opaline panes. Use the same geometry for sconces and street lamps.
function metalwork() {
  const panes = canvasMap(1024, 512, (c) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 128
      const g = c.createRadialGradient(x + 64, 251, 4, x + 64, 251, 277)
      g.addColorStop(0, '#fffde6')
      g.addColorStop(0.46, '#f7c980')
      g.addColorStop(0.85, '#ae6334')
      g.addColorStop(1, '#793d1b')
      c.fillStyle = g
      c.fillRect(x, 0, 128, 512)
      c.strokeStyle = c.fillStyle = '#1d120b'
      c.lineWidth = 8
      c.strokeRect(x + 4, 4, 120, 504)
      for (let j of [1, -1]) {
        c.save()
        c.translate(x + 64, j === 1 ? 0 : 512)
        c.scale(1, j)
        c.beginPath()
        c.moveTo(-62, 140)
        c.bezierCurveTo(-60, 65, -31, 96, 0, 47)
        c.bezierCurveTo(31, 96, 60, 65, 62, 140)
        c.stroke()
        for (let dx of [-34, 34]) {
          c.beginPath()
          c.arc(dx, 42, 18, 0, TAU)
          c.stroke()
        }
        c.restore()
      }
    }
  })
  Object.assign(mats.lit, { map: panes, emissiveMap: panes })
  const lattice = canvasMap(256, 256, (c) => {
    c.fillStyle = '#ffcd95'
    c.fillRect(0, 0, 256, 256)
    c.strokeStyle = '#26140e'
    c.lineWidth = 9
    c.translate(128, 128)
    for (let i = 0; i < 4; i++) {
      c.strokeRect(-128, -128, 256, 256)
      c.strokeRect(-79, -79, 158, 158)
      c.strokeRect(-34, -34, 68, 68)
      c.rotate(PI / 4)
    }
  })
  lattice.wrapS = lattice.wrapT = T.RepeatWrapping
  mats.glass.emissiveMap = lattice
  mats.iron.map = mats.rock.map
  mats.iron.color.set(0x564536)
}

function textile() {
  const deep = '#251c29',
    dark = '#600c15',
    white = '#f1c98e',
    rust = '#a31c1c',
    teal = '#245e61'
  const map = canvasMap(512, 768, (c) => {
    c.fillStyle = deep
    c.fillRect(0, 0, 512, 768)
    const star = (x, y, r, col, inner) => {
      c.fillStyle = col
      c.beginPath()
      for (let i = 0; i < 16; i++) {
        const l = i % 2 ? r * 0.57 : r
        c.lineTo(x + l * sin((i * PI) / 8), y + l * cos((i * PI) / 8))
      }
      c.fill()
      c.fillStyle = inner
      c.fillRect(x - r * 0.17, y - r * 0.17, r * 0.34, r * 0.34)
    }
    for (let [pad, col, w] of [
      [6, white, 7],
      [22, rust, 19],
      [39, white, 3],
      [75, white, 4],
      [92, rust, 24],
      [105, white, 4],
    ]) {
      c.strokeStyle = col
      c.lineWidth = w
      c.strokeRect(pad, pad, 512 - 2 * pad, 768 - 2 * pad)
    }
    for (let i = 0; i < 17; i++) for (let x of [57, 455]) star(x, 64 + i * 40, 19, white, rust)
    for (let i = 0; i < 9; i++) for (let y of [57, 711]) star(96 + i * 40, y, 19, white, rust)
    c.fillStyle = rust
    c.fillRect(108, 108, 296, 552)
    for (let y of [247, 521]) {
      for (let [r, col] of [
        [135, white],
        [125, deep],
        [104, teal],
        [98, deep],
        [70, rust],
      ]) {
        c.beginPath()
        c.fillStyle = col
        for (let i = 0; i < 8; i++) c.lineTo(256 + r * sin((i * PI) / 4), y + r * cos((i * PI) / 4))
        c.fill()
      }
      star(256, y, 67, white, deep)
      for (let i = 0; i < 8; i++)
        star(256 + 90 * sin((i * PI) / 4), y + 90 * cos((i * PI) / 4), 15, white, teal)
    }
    for (let x of [143, 369]) for (let y of [145, 384, 623]) star(x, y, 33, white, deep)
    for (let i = 0; i < 768; i += 2) {
      c.fillStyle = 'rgba(10,0,0,' + rand(0.03, 0.35) + ')'
      c.fillRect(0, i, 512, 1)
    }
  })
  surface('kilim', 1, { map, side: T.DoubleSide })
}

function hanging(w, d, tint) {
  grid(
    'kilim',
    34,
    20,
    (u, v) => {
      const a = u * TAU
      return [
        (u - 0.5) * w,
        1.1 - d * (1 - v) + 0.023 * sin(a * 2.4) * (1 - v),
        0.144 + 0.016 * sin(a * 3) + 0.023 * cos(a * 5) * (1.4 - v),
        u,
        v,
        0.31 * sin(a * 5) - 0.23 * cos(a * 3),
        0,
        1,
      ]
    },
    tint,
  )
  grid(
    'kilim',
    22,
    6,
    (u, v) => [
      (u - 0.5) * w,
      1.09 + 0.041 * sin(v * PI),
      0.144 + 0.016 * sin(u * TAU * 3) + 0.009 * cos(u * TAU * 5) - v * 0.28,
      u,
      1 - v * 0.11,
      0,
      1,
      0,
    ],
    tint,
  )
  for (let i = 0; i < 57; i++) {
    let u = i / 56,
      a = u * TAU
    const l = rand(0.055, 0.105)
    grid(
      'blade',
      1,
      1,
      (s, v) => [
        (u - 0.5) * w + 0.012 * s,
        1.11 - d + 0.023 * sin(a * 2.4) - l * v,
        0.144 + 0.016 * sin(a * 3) + 0.0322 * cos(a * 5),
        u,
        v,
        0,
        0,
        1,
      ],
      '#e2bf86',
    )
  }
}

function urn(x, y, z, h) {
  let curve = [
    [0, 0.196],
    [0.06, 0.22],
    [0.34, 0.31],
    [0.49, 0.321],
    [0.68, 0.28],
    [0.82, 0.148],
    [0.91, 0.126],
    [0.928, 0.164],
    [1, 0.162],
  ]
  for (let i = 1; i < curve.length; i++) {
    const [a, r] = curve[i - 1],
      [b, R] = curve[i]
    post('clay', x, y + a * h, z, r * h, h * (b - a), R * h, 16, i === 7 ? 1.5 : 0.82, false)
  }
  post('shade', x, y + h, z, 0.133 * h, 0.005, 0.135 * h, 16)
  for (let b of [0.55, 0.583, 0.616])
    post(
      'gold',
      x,
      y + h * b,
      z,
      h * (0.323 - (b - 0.49) * 0.18),
      0.014 * h,
      h * (0.323 - (b - 0.49) * 0.18),
      16,
      1,
      false,
    )
}

export function crafts() {
  metalwork()
  textile()
  for (let [side, index, width, height, tint] of [
    [0, 2, 1.86, 1.91, 1.24],
    [1, 0, 1.69, 1.71, 1.32],
    [1, -3, 1.52, 1.99, 0.73],
    [2, 1, 2.14, 1.82, 0.93],
    [3, -1, 1.71, 1.85, 1.32],
  ]) {
    const [x, z, a] = wings[side]
    at(x, high, z, a, () => at(index * 4, 0, 0, 0, () => hanging(width, height, tint)))
  }
  for (let [x, z] of [
    [4, -21.2],
    [-8, -21.12],
    [7.96, 21.2],
    [-12, 21.1],
    [3.59, 28.37],
    [-3.75, 28.35],
  ]) {
    urn(x + 1.13, low, z, 1.05)
    urn(x + 0.67, low, z - 0.14, 0.69)
  }
  grid('kilim', 6, 9, (u, v) => [(u - 0.5) * 2.86, 0.39, 27.58 - v * 4.29, u, v, 0, 1, 0])
  for (let s of [-1, 1]) {
    box('wood', 1.42 * s, 1.64, 22.06, 0.147, 2.56, 0.31)
    box('wood', 1.29 * s, 1.62, 22.81, 0.114, 2.55, 1.69)
    for (let h of [0.51, 1.17, 2.75]) box('wood', 1.29 * s, h, 22.84, 0.18, 0.117, 1.66, 1.37)
    for (let z of [22.18, 23.58]) box('wood', 1.29 * s, 1.62, z, 0.18, 2.5, 0.106, 1.28)
    for (let i = 0; i < 3; i++) {
      let x = s * (0.12 + i * 0.334)
      box('gold', x, 3.27, 22.02, 0.036, 0.684, 0.074)
    }
  }
  box('wood', 0, 2.88, 22.02, 2.87, 0.165, 0.32)
  grid('glass', 18, 5, (u, v) => {
    let x = 2 * u - 1,
      h = 1.083 * Math.sqrt(1 - x * x)
    return [x * 1.49, 2.93 + h * v, 22.02, u * 2.9, v * h, 0, 0, 1]
  })
}

import * as T from 'three'
import { sin, cos, TAU, PI, rand, grid, at, post, surface, mats, box } from './build.js'
import { wings } from './court-plan.js'
import { high, low } from './court.js'

export function canvasMap(w, h, draw) {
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
  // Four timber lights above the north door. A single filtered map
  // keeps the thin octagons readable even across the courtyard.
  const transom = canvasMap(1152, 384, (c) => {
    const light = c.createRadialGradient(350, 320, 10, 500, 260, 780)
    light.addColorStop(0, '#ffc68b')
    light.addColorStop(0.58, '#ca9672')
    light.addColorStop(1, '#604239')
    c.fillStyle = light
    c.fillRect(0, 0, 1152, 384)
    c.strokeStyle = '#21160f'
    c.lineWidth = 4
    for (let j = -1; j <= 12; j++)
      for (let i = -1; i <= 36; i++) {
        c.beginPath()
        for (let k = 0; k < 8; k++) {
          const t = (PI * (k + 0.5)) / 4
          c.lineTo((i + 0.5) * 32 + 17.34 * cos(t), (j + 0.5) * 32 + 17.34 * sin(t))
        }
        c.closePath()
        c.stroke()
        c.lineWidth = 2.4
        c.strokeRect(i * 32 + 9, j * 32 + 9, 14, 14)
        c.lineWidth = 4
      }
  })
  surface('transom', 1, {
    map: transom,
    emissiveMap: transom,
    emissive: 0xffdbb4,
    emissiveIntensity: 0.329,
    side: T.DoubleSide,
  })
  // Honed limestone has much less contrast than the rough wall stone.
  const limestone = canvasMap(512, 512, (c) => {
    c.fillStyle = '#bcaa93'
    c.fillRect(0, 0, 512, 512)
    c.globalAlpha = 0.26
    c.drawImage(mats.rock.map.image, 0, 0, 512, 512)
    c.globalAlpha = 0.31
    c.strokeStyle = '#6c5945'
    c.lineWidth = 0.8
    for (let j = 0; j < 6; j++)
      for (let i = -1; i < 4; i++) c.strokeRect(i * 128 + (j % 2) * 64, (j * 512) / 6, 128, 512 / 6)
  })
  limestone.wrapS = limestone.wrapT = T.RepeatWrapping
  surface('sandstone', 3.6, { map: limestone, roughness: 0.89 })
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

export function hanging(w, d, tint) {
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

export function urn(x, y, z, h) {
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
    [0, 5, 1.86, 1.91, 1.24],
    [1, 6, 1.69, 1.71, 1.32],
    [1, 1, 1.52, 1.99, 0.73],
    [2, 3, 2.14, 1.82, 0.93],
    [3, 3, 1.71, 1.85, 1.32],
  ]) {
    const { x, z, angle, bays } = wings[side]
    at(x, high, z, angle, () => at(bays[index].center, 0, 0, 0, () => hanging(width, height, tint)))
  }
  for (let [x, z] of [
    [4, -21.2],
    [-8, -21.12],
    [7.96, 21.2],
    [-6.36, 21.1],
  ]) {
    urn(x + 1.13, low, z, 1.05)
    urn(x + 0.67, low, z - 0.14, 0.69)
  }
}

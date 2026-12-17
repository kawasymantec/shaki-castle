import * as T from 'three'
import { both, PI, sin, cos, clamp, blend } from './rig.js'
import fit from './face-fit.json' with { type: 'json' }

// These MediaPipe landmarks delimit the openings in the facial mesh.
const eyeLine = new Set([
  33, 246, 161, 160, 159, 158, 157, 173, 133, 7, 163, 144, 145, 153, 154, 155, 362, 398, 384, 385, 386, 387,
  388, 466, 263, 382, 381, 380, 374, 373, 390, 249,
])
const lowerLip = new Set([95, 88, 178, 87, 14, 317, 402, 318, 324])
const mouth = new Set([78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, ...lowerLip])
// Small opening about the line between the condyles, just in front of
// the ears. Bake the arc's endpoint into the existing breathing morph.
const opening = 0.065
function mandible([, y, z], weight) {
  const dy = y - 1.666,
    dz = z + 0.026
  return [
    weight * ((cos(opening) - 1) * dy + sin(opening) * dz),
    weight * ((cos(opening) - 1) * dz - sin(opening) * dy - 0.001),
  ]
}
function jawWeight([x, y]) {
  const depth = 1.61 - y
  const chin = clamp(depth / 0.009) * Math.exp(-((x / (0.023 + 0.55 * Math.max(0, depth))) ** 2))
  return Math.max(chin, clamp((depth + 0.009) / 0.037))
}
// The lip corners and the muscles around the eyes have separate timing.
// Distances below are millimetres relative to the eye line.
function expression(point, landmark) {
  const [x, y, z] = point
  if (z > -0.06 && y > 1.619) return
  const side = Math.sign(x)
  const u = Math.abs(x * 1000),
    v = (1.686 - y) * 1000
  const area = (a, b, w, h) => Math.exp(-(((u - a) / w) ** 2 + ((v - b) / h) ** 2))
  const inner = area(17, -16, 23, 10)
  const corner = area(26, 78, 17, 16)
  const cheek = area(39, 40, 23, 23)
  const lid = area(34, 11, 18, 8)
  point[1] += 0.0035 * inner + 0.0011 * corner
  point[0] += side * 0.0011 * inner
  // The original portrait has a closed seam. The lower rim, lip and
  // chin move together while the upper lip stays anchored to the nose.
  const seam = mouth.has(landmark)
  const lower = lowerLip.has(landmark)
  const jaw = seam ? Number(lower) * clamp(1 - ((x * 1000 + 1) / 21.5) ** 2) : jawWeight(point)
  const [drop, back] = mandible(point, jaw)
  const lift = (seam ? !lower : v < 76) ? area(0, 77, 14, 9) : 0
  const round = area(22, 78, 14, 12)
  return {
    smile: [side * 0.0036 * corner, corner * (x > 0 ? 0.007 : 0.0062), 0.0016 * corner],
    cheek: [side * 0.0012 * cheek, 0.0048 * cheek + 0.0014 * lid + 0.001 * inner, -0.0026 * cheek],
    // Part the lips, draw the corners in, and rotate the chin back.
    jaw: [-side * 0.0015 * round, drop + 0.0008 * lift, back - 0.0009 * round],
  }
}

// Transverse profiles in millimetres from chin (152) to temples (127/356).
// The two control points round the mandible. The final point lies inside
// the neck, behind the visible edge even as the jaw and neck move.
const jawProfiles = [
  [0, 1563, -80, 0, 1566, -64, 0, 1586, -37],
  [13, 1564, -78, 11, 1567, -62, 9, 1586, -36],
  [23, 1567, -73, 18, 1569, -54, 16, 1587, -34],
  [32, 1572, -65, 27, 1575, -47, 23, 1588, -31],
  [42, 1577, -53, 35, 1581, -41, 30, 1590, -26],
  [54, 1586, -45, 44, 1587, -32, 33, 1595, -22],
  [63, 1596, -32, 55, 1595, -22, 38, 1602, -16],
  [69, 1611, -23, 62, 1606, -13, 43, 1610, -7],
  [74, 1631, -16, 67, 1622, -1, 46, 1621, 6],
  [77, 1653, -9, 68, 1643, 12, 43, 1640, 23],
  [80, 1669, -10, 75, 1668, 24, 37, 1662, 34],
  [82, 1684, -18, 78, 1683, 22, 44, 1683, 36],
]
function jawSection(point, profile, t) {
  const d = 1 - t
  return point.map((value, i) => {
    const sign = i === 0 ? Math.sign(value) : 1
    const curve = 3 * d * d * t * profile[i] + 3 * d * t * t * profile[3 + i] + t * t * t * profile[6 + i]
    return value * d * d * d + (sign * curve) / 1000
  })
}

// 468-vertex topology from MediaPipe canonical_face_model.obj (Apache 2.0).
// The positions and UVs were fitted separately to six original portraits.
// Vertex colour multiplies the albedo and adds contact shading below the jaw.
export function head(r, index) {
  const friend = index === 5,
    officer = index === 2,
    helmet = index === 1 || index === 3
  const cap = index === 0 || index === 4
  const { pill, pad, cord, tri, quad, vertex } = r
  const source = fit.profiles[[2, 3, 0, 4, 5, 1][index]]
  const rim = fit.loops[0]
  const paired = friend || officer
  const cx = friend ? 1159 : 396,
    cy = friend ? 441 : 425
  const w = [0.976, 1.02, 1.03, 1, 1.015, 1][index]
  const size = friend ? 0.000317 : 0.000312
  // Map the six scans into a common eye line. Preserve the local nose,
  // brow and temple relief rather than projecting portraits on one head.
  const mid = (k) => (source[33][k] + source[263][k]) / 2
  const sx = (source[454][0] - source[234][0]) / 486
  const sy = (source[152][1] - mid(1)) / 407
  const uv = paired
    ? (u, v) => [u / 1536, v / 1024]
    : (u, v) => [(mid(0) + (u - cx) * sx) / 1254, (mid(1) + (v - cy) * sy) / 1254]
  const prof = paired
    ? source
    : source.map(([x, y, z]) => [cx + (x - mid(0)) / sx, cy + (y - mid(1)) / sy, (z - mid(2)) / sx + 25])
  r.paired = paired
  r.irises = [159, 386].map((k, j) => {
    const q = prof[k],
      p = prof[j === 0 ? 145 : 374]
    const [x, y] = uv((q[0] + p[0]) * 0.5, (q[1] + p[1]) * 0.5)
    return new T.Vector2(x, 1 - y)
  })
  r.eyeScale = new T.Vector2(paired ? 1536 : 1254 / sx, paired ? 1024 : 1254 / sy)
  const head = 'head',
    shade = new T.Color([0xfff3ed, 0xfffaf6, 0xfff8f4, 0xffefe1, 0xfff5f1, 0xfff9f3][index])
  const metal = 0x343438,
    black = 0x191c20,
    brass = 0xcf9b52
  const xyz = prof.map(([u, v, z]) => [
    (cx - u) * size * w,
    1.686 + (cy - v) * size,
    (z - 207) * size - 0.034,
  ])
  if (friend) {
    // Preserve the portrait's cheek width and soften the scan's exaggerated
    // depth around the eye sockets at close first-person distances.
    for (const p of xyz) {
      const width = clamp((Math.abs(p[0]) - 0.031) / 0.026)
      p[0] *= 1 + width * 0.047 * clamp((1.758 - p[1]) / 0.064) + 0.04 * clamp((1.628 - p[1]) / 0.059)
      p[2] = -0.099 + (p[2] + 0.099) * 0.86
    }
  }
  if (!friend) {
    // Tuck concealed cheek, lip and chin geometry inside the lining. The
    // extra clearance matters for deeply folded cloth and varied jawlines.
    for (const p of xyz) {
      const lining = clamp((1.672 - p[1]) / 0.028)
      p[0] *= 1 - 0.105 * lining
      p[2] += (0.024 - p[2]) * 0.31 * lining
    }
  }
  function skin(p, u, v, brightness = 1) {
    // The outer cheek landmarks lie on the edge of the portrait. Keep
    // profile views inside the skin, including the mipmap footprint.
    if (friend) {
      const cheek = clamp((v - 432) / 125) * clamp((Math.abs(u - cx) - 134) / 57)
      u += (cx - u) * 0.09 * cheek
    }
    return vertex(...p, head, shade.clone().multiplyScalar(brightness), ...uv(u, v))
  }
  let first
  for (let i = 0; i < 468; i++) {
    const [u, v] = prof[i]
    const j = clamp((v - 690) / 170)
    const movement = friend && expression(xyz[i], i)
    const [x, y, z] = xyz[i]
    const margin = clamp((Math.abs(u - cx) - 200) / 42)
    const id = skin(
      xyz[i],
      u,
      v,
      (1 - 0.29 * j - 0.17 * margin) * (cap || helmet ? 0.75 + 0.25 * clamp((v - 337) / 127) : 1),
    )
    if (!i) first = id
    if (movement) {
      r.smile.push([id, ...movement.smile])
      r.cheek.push([id, ...movement.cheek])
      r.jaw.push([id, ...movement.jaw])
    }
    if (y > 1.661 && y < 1.74 && Math.abs(x) < 0.064 && z < -0.079) {
      const f = Math.exp(-(((y - 1.705) / 0.012) ** 2 + ((Math.abs(x) - 0.024) / 0.027) ** 2))
      r.brow.push([id, -Math.sign(x) * f * 0.0025, -0.0054 * f, -0.0012 * f])
    }
  }
  for (let i = 0; i < fit.triangles.length; i += 3) {
    const [a, b, c] = fit.triangles.slice(i, i + 3)
    const opening = friend && ([a, b, c].every((k) => eyeLine.has(k)) || [a, b, c].every((k) => mouth.has(k)))
    tri(opening ? 3 : 1, first + a, first + b, first + c)
  }
  const upper = [246, 161, 160, 159, 158, 157, 173, 398, 384, 385, 386, 387, 388, 466]
  const lower = [7, 163, 144, 145, 153, 154, 155, 382, 381, 380, 374, 373, 390, 249]
  upper.forEach((v, i) => r.lids.push([first + v, first + lower[i]]))
  // Complete the sides of the face and forehead, then close the underside
  // into the neck. The extending temple rings keep profile views watertight.
  let prev = rim.map((i) => first + i)
  const layers = friend ? 9 : 4
  const chinIndex = rim.indexOf(152)
  for (let h = 1; h <= layers; h++) {
    const t = h / layers
    const next = rim.map((i, corner) => {
      const [x, y, z] = xyz[i],
        [u, v] = prof[i]
      const steps = Math.abs(corner - chinIndex)
      const section = jawProfiles[Math.min(steps, rim.length - steps)]
      if (friend && section) {
        const p = jawSection(xyz[i], section, t)
        // Pull the colour sample in from the outer border of the scan so
        // a single row of skin doesn't stretch from the ear to the nape.
        const margin = clamp((Math.abs(u - cx) - 200) / 42)
        const shade = 1 - 0.17 * margin - 0.29 * clamp((v - 690) / 170)
        const temple = clamp((690 - v) / 110)
        const id = skin(
          p,
          u + (cx - u) * t * (0.23 + 0.28 * temple),
          v + t * (13 + 105 * temple),
          shade * (1 - 0.55 * t * t),
        )
        const weight = jawWeight(xyz[i]) * (1 - t * t)
        if (weight) r.jaw.push([id, 0, ...mandible(p, weight)])
        return id
      }

      const tUp = clamp((y - 1.692) * 23),
        lo = clamp((1.625 - y) * 17)
      const p = [
        x * (1 - 0.16 * t * t + 0.04 * sin(t * PI)),
        y + 0.038 * t * tUp + 0.028 * t * lo,
        z + t * (0.052 + 0.028 * lo - 0.023 * tUp),
      ]
      const inset = friend ? 0.025 * lo : 0.094
      return skin(
        p,
        u + (cx - u) * inset * t,
        v - (friend ? 216 : 119) * t * tUp + 15 * t * lo,
        0.98 - (friend ? 0.22 + 0.39 * lo : 0.31) * t,
      )
    })
    for (let i = 0; i < next.length; i++) {
      const j = (i + 1) % next.length
      quad(1, prev[j], prev[i], next[i], next[j])
    }
    prev = next
  }
  const sample = (fx) => Object.assign(fx, { slot: 1 })
  const hair = sample((x, y, z) => uv(cx + 132 * sin(x * 20 + z * 15), 111 + 29 * sin(13 * y + z * 5)))
  const nape = sample((x, y) =>
    friend ? uv(cx - x * 1820, 853 + (1.556 - y) * 410) : uv(cx + 129 * sin(x * 23), 859 + 25 * cos(y * 41)),
  )
  if (friend) {
    // Skin from the scarf up to the jaw. The muscle on each side runs
    // diagonally from behind the ear towards the collarbones.
    let previous
    for (const [y, rx, rz, center, tone] of [
      [1.461, 0.084, 0.078, -0.009, 0.38],
      [1.497, 0.061, 0.062, -0.008, 0.5],
      [1.524, 0.05, 0.054, -0.007, 0.77],
      [1.551, 0.045, 0.051, -0.006, 0.87],
      [1.578, 0.046, 0.052, -0.006, 0.72],
      [1.601, 0.053, 0.056, -0.006, 0.57],
      [1.636, 0.062, 0.064, -0.005, 0.61],
      [1.674, 0.068, 0.069, -0.003, 0.65],
    ]) {
      const ring = []
      const joint =
        y < 1.54 ? blend('chest', 'neck', (y - 1.48) / 0.06) : blend('neck', 'head', (y - 1.55) / 0.068)
      for (let i = 0; i < 32; i++) {
        const a = (2 * PI * i) / 32
        const ridge = Math.exp(-(((cos(a) - 0.5 + (y - 1.55) * 6) / 0.25) ** 2))
        const x = (rx + 0.003 * ridge) * sin(a)
        const z = center - (rz + 0.003 * ridge) * cos(a)
        const occlusion = 1 - 0.27 * Math.max(0, cos(a)) * clamp((y - 1.53) / 0.045)
        ring.push(vertex(x, y, z, joint, shade.clone().multiplyScalar(tone * occlusion), ...nape(x, y)))
      }
      if (previous)
        for (let i = 0; i < 32; i++) {
          const j = (i + 1) % 32
          quad(1, previous[i], ring[i], ring[j], previous[j])
        }
      previous = ring
    }
  } else {
    pill(0, 1.559, -0.007, 0.068, 0.118, 0.069, 'neck', 0xb49580, [-0.14, 0, 0], nape)
    pill(0, 1.671, 0.008, 0.074, 0.107, 0.077, head, 0xbfa999, [], nape, 20)
  }
  for (const k of both) {
    if (!friend) {
      const ear = sample((x, y) => uv(392 - k * (267 + (x * k - 0.081) * 1690), 491 + (1.667 - y) * 2500))
      pill(k * 0.081 * w, 1.666, -0.018, 0.015, 0.034, 0.021, head, 0xd0b299, [0.24, 0, k * 0.07], ear)
      continue
    }
    // Reuse unobstructed skin from the cheek. The frontal photograph
    // contains hairs crossing the ears which stretch in profile.
    let outer
    for (const [radius, width, tone] of [
      [0.76, 0.061, 0.53],
      [1, 0.079, 0.77],
      [0.9, 0.087, 1.02],
      [0.79, 0.086, 0.87],
      [0.69, 0.082, 0.57],
      [0.5, 0.085, 0.94],
      [0.29, 0.081, 0.56],
      [0, 0.079, 0.34],
    ]) {
      const ring = []
      for (let j = 0; j <= 28; j++) {
        const a = (PI * j) / 14
        const top = radius * cos(a),
          side = radius * sin(a)
        const lobe = clamp((-cos(a) - 0.48) / 0.45) * clamp((width - 0.061) / 0.016)
        const tragus = Math.exp(-(((top + 0.14) / 0.18) ** 2 + ((side + 0.58) / 0.25) ** 2))
        const fold = Math.exp(-(((top - 0.29) / 0.12) ** 2 + ((side + 0.28) / 0.39) ** 2))
        const depth = width + 0.004 * top + 0.009 * side + 0.005 * tragus + 0.002 * fold
        const round = 0.074 + 0.009 * sin(PI * radius) + 0.004 * side
        const point = [
          k * (depth + (round - depth) * lobe),
          1.664 + 0.03 * top - 0.002 * (1 - radius),
          -0.012 + 0.007 * top + 0.016 * side * (1 + 0.22 * top) - 0.004 * (1 - radius),
        ]
        const intensity = tone + lobe * radius * (0.85 - tone) + 0.29 * tragus + 0.26 * fold
        ring.push(
          vertex(
            ...point,
            head,
            shade.clone().multiplyScalar(intensity * 0.86),
            ...uv(cx - k * (162 + 21 * side), 619 - 50 * top),
          ),
        )
        if (outer && j) quad(1, outer[j - 1], outer[j], ring[j], ring[j - 1])
      }
      outer = ring
    }
  }
  // Hair cap follows the hairline instead of projecting a face on a ball.
  let row
  const segments = friend ? 56 : 32
  for (let j = 0; j <= 12; j++) {
    const ring = []
    for (let i = 0; i <= segments; i++) {
      const a = (2 * PI * i) / segments,
        front = Math.max(0, cos(a)),
        back = Math.max(0, -cos(a))
      const edge = friend
        ? -0.038 * front + 0.008 * sin(17 * a + 1) + 0.006 * cos(27 * a) + 0.095 * sin(a) ** 8
        : 0
      const phi = (0.012 + j / 12) * (1.61 - 0.676 * front ** 2 + 0.55 * back + 0.025 * sin(a * 8) + edge)
      const noise = 0.031 * cos(a * 8 + j * 0.1) + 0.009 * sin(a * 17 - j * 0.55)
      const rr = (1 + (friend ? 0.28 : 1) * noise) * sin(phi)
      const ear = friend ? 0.013 * clamp((phi - 1.08) * 2) * sin(a) ** 8 : 0
      const x = (0.09 - ear) * rr ** 0.81 * sin(a),
        y = 1.686 + 0.127 * cos(phi),
        z = -0.012 - 0.108 * rr ** 0.91 * cos(a)
      ring.push(
        skin(
          [x, y, z],
          cx + sin(a) * (friend ? -192 * sin(phi) : paired ? 143 : 74),
          friend
            ? 54 + 7.6 * j + 33 * sin(a) ** 2
            : paired
              ? 71 + j * 7 + sin(a * 4) * 11
              : 99 + j * 4 + 11 * sin(a * 4),
          paired ? 0.73 : index === 4 ? 0.32 : 0.21,
        ),
      )
      if (i && row) quad(1, row[i - 1], ring[i - 1], ring[i], row[i])
    }
    row = ring
  }
  if (friend) {
    pill(0, 1.655, 0.096, 0.055, 0.055, 0.054, head, 0xe9daca, [-0.2, 0, 0], hair, 20)
    for (const k of both) {
      for (let i = 0; i < 10; i++) {
        const a = i * 0.002
        cord(
          [
            [k * (0.061 - a), 1.768, -0.051],
            [k * 0.081, 1.728 - a, -0.04 + a * 0.52],
            [k * (0.079 + a * 0.08), 1.705 - a * 1.32, 0.011],
            [k * 0.052, 1.683 - a, 0.066],
            [k * 0.01, 1.657, 0.1],
          ],
          0.00045,
          head,
          i % 2 ? 0x211e1e : 0x181719,
        )
      }
      for (let i = 0; i < 4; i++) {
        const q = 0.072 + 0.001 * i
        const tip = 1.667 - i * 0.005 + 0.006 * sin(2 * i + k)
        cord(
          [
            [k * 0.052, 1.755, -0.07],
            [k * q, 1.693, -0.055 + 0.0015 * i],
            [k * (q + 0.003), tip + 0.021, -0.045 + 0.004 * sin(i + k)],
            [k * (q - 0.007 + 0.004 * cos(i)), tip, -0.033 + 0.005 * cos(i + k)],
          ],
          0.00033 + 0.00012 * (i % 2),
          head,
          i % 2 ? 0x493a33 : 0x2b2221,
        )
      }
    }
  } else {
    const tint = officer ? 0x542b2b : helmet ? 0x343b39 : 0x34383e
    // Different silhouettes keep rank readable in the dark.
    if (cap) {
      const tone = index === 4 ? 0x75716d : 0x211e1e
      for (const k of both)
        pill(k * 0.078, 1.705, 0.006, 0.017, 0.036, 0.048, head, tone, [0.11, 0, 0], null, 16)
    }
    if (helmet) {
      const twill = (x, y, z) => [
        (60 * Math.sin(x * 9) + 350) / 1254,
        (60 * Math.sin(z * 7) + 152 + 250 * (y - 1.75)) / 1254,
      ]
      pill(0, 1.758, -0.008, 0.111, 0.092, 0.138, head, 0x98978a, [-0.068, 0, 0], twill, 24)
      for (const k of both) {
        cord(
          [
            [k * 0.056, 1.733, -0.131],
            [k * 0.053, 1.795, -0.115],
            [k * 0.039, 1.842, -0.061],
            [k * 0.04, 1.844, 0.003],
            [k * 0.046, 1.826, 0.066],
            [k * 0.065, 1.749, 0.106],
          ],
          0.0022,
          head,
          0x2a2926,
        )
        pad(k * 0.103, 1.75, 0.003, 0.02, 0.036, 0.126, head, 0x202120, 0.008, [0.05, 0, 0])
        for (let j = -1; j <= 1; j++)
          pad(k * 0.114, 1.751, j * 0.032, 0.005, 0.019, 0.021, head, 0x464542, 0.002)
        pill(k * 0.077, 1.753, -0.105, 0.0051, 0.0051, 0.0051, head, 0x867660)
      }
      pill(0, 1.729, -0.011, 0.116, 0.016, 0.145, head, 0x242823, [-0.062, 0, 0], null, 22)
      for (const k of both) {
        pill(k * 0.094, 1.703, -0.002, 0.014, 0.048, 0.068, head, tint)
        pad(k * 0.105, 1.716, -0.024, 0.012, 0.023, 0.084, head, 0x171a1d)
        cord(
          [
            [k * 0.088, 1.716, -0.058],
            [k * 0.078, 1.631, -0.038],
            [k * 0.042, 1.561, -0.055],
            [0, 1.553, -0.07],
          ],
          0.0065,
          head,
          0x27271f,
        )
      }
    } else if (officer) {
      pill(0.015, 1.781, -0.016, 0.121, 0.062, 0.125, head, tint, [0.02, 0, -0.145], null, 22)
      pill(0, 1.736, -0.017, 0.099, 0.016, 0.124, head, black, [0.04, 0, 0.01], null, 20)
    } else {
      pill(0, 1.766, -0.011, 0.097, 0.069, 0.117, head, tint, [0.11, 0, 0], null, 24)
      pill(0, 1.736, -0.023, 0.098, 0.024, 0.117, head, 0x222326, [0.021, 0, 0], null, 20)
      pill(0, 1.728, -0.119, 0.089, 0.007, 0.071, head, black, [-0.094, 0, 0], null, 22)
      cord(
        [
          [-0.086, 1.725, -0.133],
          [-0.062, 1.723, -0.167],
          [0, 1.72, -0.186],
          [0.062, 1.723, -0.167],
          [0.086, 1.725, -0.133],
        ],
        0.0019,
        head,
        0x795c38,
      )
    }
    const y = helmet ? 1.766 : 1.767,
      z = helmet ? -0.147 : officer ? -0.141 : -0.128
    pad(0, y, z, 0.029, 0.029, 0.004, head, black, 0.002, [0, 0, 0.785])
    pad(0, y, z - 0.003, 0.019, 0.019, 0.004, head, brass, 0.001, [0, 0, 0.785])
    pad(0, y, z - 0.006, 0.009, 0.009, 0.003, head, black, 0.001, [0, 0, 0.785])
    for (const k of both) {
      if (k === 1 && !helmet) continue
      pill(k * 0.097, 1.666, -0.014, 0.019, 0.037, 0.033, head, black)
      pill(k * 0.11, 1.67, -0.015, 0.009, 0.027, 0.024, head, metal)
      cord(
        [
          [k * 0.1, 1.7, -0.025],
          [k * 0.108, 1.707, -0.059],
          [k * 0.095, 1.736, -0.06],
        ],
        0.004,
        head,
        metal,
      )
    }
    cord(
      [
        [-0.103, 1.66, -0.034],
        [-0.095, 1.633, -0.081],
        [-0.077, 1.614, -0.117],
        [-0.042, 1.61, -0.131],
      ],
      0.0029,
      head,
      black,
    )
    pill(-0.039, 1.61, -0.131, 0.012, 0.007, 0.007, head, 0x393838)
    {
      // Tailored face wrap. The top follows the bridge of the nose, the
      // lower part drapes into the collar. Two side hems continue to the straps.
      const palette = [0x43494c, 0x474e45, 0x3a383d, 0x353b42, 0x544c42]
      const accent = [0x66635e, 0x696957, 0x685044, 0x555e63, 0x85705a]
      const weave = new T.Color(palette[index])
      const tucks = [0.91, 1.18, 0.74, 1.08, 1.36][index]
      const top = [0.007, 0.005, 0.009, 0.004, 0.006][index]
      function fold(a, t, hem = 0) {
        const side = sin(a),
          u = cos(a),
          front = Math.max(u, 0)
        const ridge = front ** 7
        const y =
          1.523 +
          t * (0.123 + top) +
          (0.018 * ridge + 0.01 * side * side - 0.004 * sin(6 * a + index)) * t +
          0.003 * sin(3 * a + index + t * 2) +
          0.005 * side * (1 - t)
        const q = (1 - t) ** 2
        const ripple = sin(25 * t + 6 * side + 3 * front + index) + 0.42 * cos(46 * t - 5 * side + index)
        const drag = (0.0032 * ripple + 0.003 * sin(11 * a + 3 * t + index)) * tucks * (1 - 0.72 * t)
        const z =
          -0.017 -
          u * (0.104 + 0.016 * t - 0.041 * q + 0.004 * sin(a * 11 + index + t * 4) + drag + hem) -
          0.011 * ridge * t
        const x =
          side * (0.085 * w + 0.004 * t - 0.013 * q + 0.0038 * sin(t * 14 + index + side * 3) + drag + hem)
        return [x, y, z]
      }
      let last
      const M = 42,
        N = 24
      for (let i = 0; i <= N; i++) {
        const t = i / N,
          ring = []
        for (let j = 0; j <= M; j++) {
          const a = 3.53 * (j / M - 0.5)
          const col = weave
            .clone()
            .multiplyScalar(
              (0.54 + 0.31 * t) *
                (0.94 +
                  0.25 * sin(25 * t + 6 * sin(a) + 3 * cos(a) + index) +
                  0.08 * cos(13 * a + index + 4 * t)),
            )
          ring.push(vertex(...fold(a, t), head, col))
          if (i && j) quad(2, last[j - 1], ring[j - 1], ring[j], last[j])
        }
        last = ring
      }
      const edge = (t) => Array.from({ length: 31 }, (_, j) => fold((j / 30 - 0.5) * 3.53, t, 0.001))
      cord(edge(1), 0.00195, head, accent[index])
      cord(edge(0.951), 0.00084, head, 0x282828)
      for (let j = 0; j <= 32; j++) {
        const a = (j - 16) * 0.044
        const p = fold(a, 0.969, 0.0016)
        pad(...p, 0.00195, 0.00056, 0.00084, head, index === 2 ? 0xb6937c : 0x8a8276, 0, [
          0,
          -a,
          0.09 * sin(5 * a),
        ])
      }
      for (const k of both) {
        const seam = Array.from({ length: 12 }, (_, j) => fold(k * (0.69 + (0.5 * j) / 11), j / 11, 0.0018))
        cord(seam, 0.00145, head, accent[index])
        cord(
          [
            [k * 0.084, 1.65, -0.059],
            [k * 0.095, 1.66, -0.026],
            [k * 0.095, 1.69, 0.012],
            [k * 0.074, 1.666, 0.058],
          ],
          0.0041,
          head,
          0x242528,
        )
        cord(
          [
            [k * 0.091, 1.579, -0.054],
            [k * 0.094, 1.592, 0.005],
            [k * 0.065, 1.613, 0.05],
          ],
          0.0038,
          head,
          0x212224,
        )
      }
      if (officer || index === 0) {
        const seam = Array.from({ length: 11 }, (_, j) => fold(0, j * 0.1, 0.0018))
        cord(seam, 0.00145, head, accent[index])
      }
    }
  }
}

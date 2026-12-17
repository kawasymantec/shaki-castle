import { Color } from 'three'
import { blend, bodyJoint, both, clamp, cos, sin, PI } from './rig.js'

// All the fitted panels below use the two views of nagi.webp. The side
// seams follow the cut of each piece rather than the edge of a uniform.
const dye = 0xe8f4ff
const bell = (v, width) => Math.exp(-((v / width) ** 2))

export function outfit(r) {
  // Height, width radius, front/back depth from the spine, atlas row,
  // half width of the sample and shading at each seam. The clothing atlas
  // spans about 1,233 pixels from collar to sole. Match its silhouette in
  // the relaxed pose, leaving a little clearance where sleeves meet hips.
  const jacket = [
    [0.949, 0.163, 0.094, 0.122, 478, 118, 0.65],
    [0.959, 0.174, 0.109, 0.135, 474, 124, 0.91],
    [0.97, 0.175, 0.11, 0.135, 466, 125, 1],
    [0.998, 0.169, 0.108, 0.131, 447, 122, 0.97],
    [1.027, 0.159, 0.105, 0.122, 423, 115, 0.98],
    [1.062, 0.15, 0.101, 0.109, 396, 106, 0.95],
    [1.109, 0.136, 0.096, 0.096, 361, 103, 0.98],
    [1.142, 0.125, 0.093, 0.088, 332, 88, 0.9],
    [1.167, 0.122, 0.091, 0.088, 319, 86, 0.98],
    [1.193, 0.123, 0.094, 0.091, 298, 86, 1],
    [1.247, 0.129, 0.101, 0.097, 254, 89, 0.99],
    [1.275, 0.134, 0.116, 0.101, 233, 100, 0.95],
    [1.301, 0.139, 0.129, 0.103, 211, 101, 0.99],
    [1.316, 0.141, 0.134, 0.105, 199, 103, 1],
    [1.331, 0.143, 0.136, 0.106, 187, 104, 1],
    [1.354, 0.144, 0.132, 0.105, 168, 107, 1],
    [1.383, 0.146, 0.122, 0.103, 143, 111, 0.99],
    [1.412, 0.151, 0.107, 0.097, 120, 117, 0.99],
    [1.438, 0.156, 0.092, 0.088, 102, 122, 0.98],
    [1.453, 0.144, 0.088, 0.084, 100, 113, 0.97],
    [1.477, 0.115, 0.082, 0.076, 88, 80, 0.93],
    [1.495, 0.09, 0.077, 0.07, 88, 64, 0.8],
    [1.508, 0.047, 0.047, 0.045, 82, 36, 0.63],
  ]
  r.cloth(
    jacket.map(([y, w, front, back, v, u, light]) => [
      y,
      0,
      (back - front) / 2,
      w,
      (front + back) / 2,
      v,
      375,
      u,
      876,
      u,
      light,
    ]),
    (y, s, back) => {
      // Let the hem rise with the front of the thigh during a crouch.
      if (y >= 1.025 || back) return bodyJoint(y)
      return blend(
        'hips',
        'thigh' + (s < 0 ? -1 : 1),
        clamp((1.025 - y) * 9) * Math.abs(s) * (1 - s * s) * 2.1,
      )
    },
    dye,
    28,
    0.0016,
    (y, s, back, w, d, fold) => {
      const dx = s * (w + fold),
        depth = Math.sqrt(1 - s * s)
      if (back)
        return [dx, depth * (d + fold + 0.006 * bell(y - 0.967, 0.09) * bell(Math.abs(s) - 0.42, 0.32))]
      // Keep the zip straight between the curved front seams. Relief for
      // the hanging scarf follows the same texels as the jacket beneath it.
      const panel = 0.018 * bell(y - 1.339, 0.074) * bell(Math.abs(s) - 0.48, 0.32)
      const linen = 0.014 * bell(s + 0.49, 0.31) * clamp((y - 1.165) * 10)
      return [dx, depth * (d + fold + panel + linen + 0.0035 * bell(s, 0.057))]
    },
  )
  scarf(r)
  // The hood drapes down the back, tapering into the shoulder seams.
  r.pill(
    0,
    1.432,
    0.076,
    0.11,
    0.087,
    0.037,
    'chest',
    dye,
    [0.09, 0, 0],
    (x, y) => [(862 + x * 582) / 1254, (134 + (1.428 - y) * 551) / 1254],
    20,
  )
  for (const k of both) {
    sleeve(r, k)
    jeans(r, k)
    boot(r, k)
  }
}

// The outside edge rises to the nape. Behind the last fold the lining
// returns inwards, under the neck, so a high camera cannot see a hole.
function scarf(r) {
  const rings = [
    [1.443, 0.105, 0.088, 0.6],
    [1.46, 0.124, 0.106, 0.8],
    [1.472, 0.127, 0.11, 1.02],
    [1.486, 0.12, 0.103, 0.82],
    [1.496, 0.111, 0.099, 0.55],
    [1.502, 0.116, 0.101, 0.85],
    [1.516, 0.119, 0.103, 1],
    [1.53, 0.11, 0.097, 0.93],
    [1.539, 0.097, 0.091, 0.57],
    [1.545, 0.1, 0.091, 0.84],
    [1.557, 0.102, 0.09, 0.98],
    [1.572, 0.094, 0.085, 0.87],
    [1.577, 0.085, 0.082, 0.74],
    [1.572, 0.068, 0.072, 0.55],
    [1.55, 0.04, 0.042, 0.28],
  ]
  const n = 48
  let last
  for (const [i, [y, width, depth, light]] of rings.entries()) {
    const next = []
    for (let j = 0; j < n; j++) {
      const a = (2 * PI * j) / n,
        s = sin(a),
        t = cos(a),
        front = Math.max(0, t)
      const drape = 0.035 * front * front + 0.007 * s * cos(i * 0.43) + 0.003 * sin(a * 3 + i * 0.22)
      const pleat = 0.003 * sin(a * 4 + i * 0.42) + 0.0015 * cos(7 * a - i * 0.3)
      const u = 374 - 71 * s,
        v = 118 - i * 2.35 - 18 * s * s
      const joint = blend('chest', 'neck', 0.35 * clamp((y - 1.5) / 0.073))
      next.push(
        r.vertex(
          s * (width + pleat),
          y - drape - 0.014 * clamp(i / 11),
          -0.009 - t * (depth + pleat),
          joint,
          new Color(0xd5efef).multiplyScalar(light),
          u / 1254,
          v / 1254,
        ),
      )
    }
    if (last)
      for (let j = 0; j < n; j++) {
        const k = (j + 1) % n
        r.quad(0, last[j], next[j], next[k], last[k])
      }
    last = next
  }
}

function sleeve(r, k) {
  const arm = 'arm' + k,
    elbow = 'elbow' + k,
    hand = 'hand' + k
  // The wrist lines up with the outside of the hip when at rest.
  const rows = [
    [0.909, 0.216, -0.021, 0.034, 0.037, 517, 201, 0.77],
    [0.916, 0.216, -0.019, 0.037, 0.04, 514, 201, 1],
    [0.944, 0.215, -0.014, 0.036, 0.039, 490, 201, 0.86],
    [0.953, 0.215, -0.012, 0.037, 0.041, 483, 201, 0.98],
    [0.973, 0.214, -0.008, 0.037, 0.041, 467, 202, 0.85],
    [1.018, 0.21, 0.002, 0.039, 0.045, 431, 206, 0.99],
    [1.076, 0.202, 0.011, 0.04, 0.05, 385, 213, 0.98],
    [1.129, 0.194, 0.016, 0.042, 0.053, 345, 219, 1],
    [1.148, 0.189, 0.019, 0.041, 0.049, 328, 222, 0.85],
    [1.171, 0.185, 0.021, 0.043, 0.051, 311, 225, 0.98],
    [1.187, 0.182, 0.018, 0.042, 0.049, 299, 224, 0.86],
    [1.216, 0.179, 0.014, 0.043, 0.052, 276, 227, 0.98],
    [1.272, 0.173, 0.009, 0.043, 0.056, 230, 233, 1],
    [1.337, 0.165, 0.004, 0.044, 0.06, 178, 239, 1],
    [1.371, 0.161, 0.001, 0.044, 0.063, 147, 242, 0.98],
    [1.401, 0.154, 0, 0.045, 0.063, 130, 245, 0.99],
    [1.42, 0.148, 0, 0.046, 0.058, 121, 248, 0.98],
    [1.437, 0.141, -0.001, 0.04, 0.046, 111, 252, 0.98],
    [1.454, 0.133, 0, 0.026, 0.03, 105, 253, 0.94],
    [1.461, 0.126, 0, 0.004, 0.006, 103, 253, 0.86],
  ]
  r.cloth(
    rows.map(([y, x, z, w, d, v, u, l]) => {
      const a = 372 - u,
        rad = Math.min(w * 525, y > 1.36 ? 13 : 23)
      return [y, k * x, z, w, d, v, 372 - k * a, rad, 875 + k * a, rad, l]
    }),
    (y) =>
      y > 1.357
        ? blend(arm, 'chest', (y - 1.357) * 4.1)
        : y > 1.025
          ? blend(elbow, arm, (y - 1.106) / 0.125)
          : blend(hand, elbow, (y - 0.887) / 0.072),
    dye,
    16,
    0.00185,
  )
  // Tapered leather gauntlet and four relaxed, slightly curled fingers.
  const glove = 0xbeb5b3
  const leather = (x, y, z) => [
    (198 + (z + 0.035) * 295) / 1254,
    clamp(520 + (0.917 - y) * 650, 520, 587) / 1254,
  ]
  r.pill(k * 0.216, 0.869, -0.026, 0.024, 0.067, 0.044, hand, glove, [0.14, 0, -k * 0.03], leather, 14)
  r.pill(k * 0.199, 0.861, -0.063, 0.014, 0.044, 0.015, hand, glove, [0.47, 0, -k * 0.29], leather)
  for (let i = 0; i < 4; i++) {
    const z = -0.065 + i * 0.02,
      len = [0.069, 0.077, 0.07, 0.056][i],
      y = 0.831 + i * 0.002
    const tip = 0.192 - i * 0.003
    r.cloth(
      [
        [y - len, tip, 0.001],
        [y - len + 0.006, tip + 0.003, 0.008],
        [y - len * 0.58, 0.21 - i * 0.002, 0.01],
        [y - 0.008, 0.216, 0.011],
        [y + 0.021, 0.215, 0.01],
      ].map(([v, x, w]) => [v, k * x, z + (v - y) * 0.1, w, w, 549 + i * 4, 202, 4, 703, 4, 0.96]),
      () => hand,
      glove,
      6,
      0,
    )
  }
}

function jeans(r, k) {
  const leg = 'thigh' + k,
    knee = 'knee' + k,
    foot = 'foot' + k
  const rows = [
    [0.16, 0.11, 0, 0.051, 0.058, 1114, 282, 0.84],
    [0.174, 0.11, 0, 0.053, 0.06, 1106, 282, 1],
    [0.192, 0.11, 0, 0.054, 0.06, 1092, 282, 0.83],
    [0.213, 0.11, 0.001, 0.051, 0.058, 1075, 282, 0.98],
    [0.247, 0.109, 0.002, 0.05, 0.056, 1050, 283, 0.95],
    [0.31, 0.106, 0.006, 0.055, 0.063, 997, 283, 1],
    [0.385, 0.104, 0.008, 0.058, 0.07, 939, 281, 1],
    [0.424, 0.102, 0.005, 0.057, 0.069, 907, 283, 0.98],
    [0.48, 0.101, -0.007, 0.056, 0.063, 863, 287, 0.88],
    [0.508, 0.099, -0.014, 0.057, 0.064, 841, 288, 0.96],
    [0.551, 0.096, -0.017, 0.058, 0.066, 809, 290, 1],
    [0.577, 0.095, -0.012, 0.058, 0.068, 785, 291, 0.95],
    [0.602, 0.094, -0.009, 0.059, 0.069, 765, 293, 0.88],
    [0.66, 0.093, -0.003, 0.061, 0.079, 718, 295, 1],
    [0.725, 0.091, 0.001, 0.068, 0.089, 665, 297, 0.99],
    [0.805, 0.088, 0.008, 0.078, 0.1, 605, 301, 0.97],
    [0.873, 0.085, 0.012, 0.085, 0.105, 571, 304, 0.94],
    [0.893, 0.086, 0.013, 0.086, 0.109, 541, 311, 0.96],
    [0.911, 0.087, 0.018, 0.087, 0.116, 525, 311, 0.99],
    [0.924, 0.087, 0.018, 0.087, 0.119, 507, 312, 0.95],
    [0.953, 0.085, 0.016, 0.085, 0.117, 490, 313, 0.86],
    [0.992, 0.08, 0.013, 0.08, 0.105, 483, 314, 0.77],
  ]
  // At the inseam the two legs share a single point. Above it each
  // half-leg becomes a quarter of the waist, with a common centre seam.
  r.cloth(
    rows.map(([y, x, z, w, d, v, u, l]) => {
      const rad = Math.min(w * 580, y < 0.25 ? 30 : 57),
        centre = y < 0.48 ? 369 : y < 0.875 ? 372 : 375
      const hip = y > 0.875
      const radius = hip ? centre - u : rad
      return [y, x * k, z, w, d, v, centre - k * (centre - u), radius, 875 + k * (centre - u), radius, l]
    }),
    (y, s) => {
      if (y >= 0.873) {
        if (k * s < -0.999) return y < 0.913 ? blend('thigh-1', 'thigh1', 0.5) : 'hips'
        return blend(leg, 'hips', (y - 0.86) / 0.093)
      }
      return y > 0.25 ? blend(knee, leg, (y - 0.479) / 0.139) : blend(foot, knee, (y - 0.099) / 0.087)
    },
    dye,
    18,
    0.002,
    (y, s, back, w, d) => {
      if (y < 0.873) return
      if (y < 0.875) return [s * w, Math.sqrt(1 - s * s) * d]
      const angle = 0.5 * Math.acos(-k * s)
      const q = sin(angle)
      const shape = q ** (1 + 0.73 * clamp((0.925 - y) / 0.056))
      const centreFold = 0.009 * bell(q, 0.17)
      return [k * (2 * shape - 1) * w, (d - centreFold) * Math.sqrt(1 - shape * shape)]
    },
  )
}

function boot(r, k) {
  const joint = 'foot' + k,
    x0 = r.rig[joint].userData.rest.x
  // The sole stays rigid while the upper, eyelets and laces all flex
  // at the ankle underneath the trouser cuff.
  const leather = (y) => blend(joint, 'knee' + k, (y - 0.099) / 0.087)
  // All rings follow one last, including the sole. The ball is wider than
  // the heel, the instep is drawn in, and the toe curls up clear of the floor.
  const rubber = 0x332f2c
  const rings = [
    [0.001, 0.181, 0.075, 0.053, 0.88, rubber],
    [0.005, 0.187, 0.079, 0.058, 0.96, rubber],
    [0.018, 0.188, 0.079, 0.058, 0.86, rubber],
    [0.022, 0.188, 0.079, 0.058, 1.15, 0x634d37],
    [0.026, 0.186, 0.077, 0.057, 0.94, 0x4d3b2d],
    [0.029, 0.18, 0.073, 0.054, 0.87, 0x775338, 1214],
    [0.044, 0.179, 0.072, 0.054, 1, 0xc5b6a1, 1211],
    [0.056, 0.174, 0.071, 0.053, 1, 0xc5b6a1, 1201],
    [0.065, 0.158, 0.069, 0.052, 0.93, 0xcabca7, 1196],
    [0.07, 0.133, 0.069, 0.051, 0.97, 0xcabca7, 1189],
    [0.082, 0.109, 0.068, 0.05, 1, 0xcabca7, 1175],
    [0.102, 0.088, 0.066, 0.049, 1, 0xcabca7, 1156],
    [0.126, 0.07, 0.063, 0.048, 0.97, 0xcabca7, 1139],
    [0.144, 0.064, 0.062, 0.047, 0.98, 0xcabca7, 1132],
    [0.161, 0.061, 0.06, 0.047, 0.93, 0xcabca7, 1127],
    [0.183, 0.06, 0.06, 0.046, 0.9, 0xbda992, 1123],
    [0.196, 0.053, 0.052, 0.041, 0.68, 0xbda992, 1123],
  ]
  const n = 36,
    lacing = []
  let last
  for (const [y, front, heel, width, brightness, color, v] of rings) {
    const next = []
    for (let j = 0; j < n; j++) {
      const a = (2 * PI * j) / n,
        t = cos(a),
        s = sin(a)
      const f = (1 - t) / 2
      const z = -front + (front + heel) * f
      const sole = clamp((0.125 - y) / 0.083)
      const toe = clamp((-z - 0.125) / 0.065)
      const arch = bell(z + 0.027, 0.04)
      const shrink = 0.15 * arch + 0.115 * f
      const wx = width * Math.sign(s) * Math.abs(s) ** (1 - 0.42 * sole)
      const x = wx * (1 - sole * shrink) - k * 0.005 * toe
      const rise = sole * (0.014 * toe * toe + 0.008 * arch * clamp(1 - y * 38))
      const edge = Math.min(j, n - j)
      const tongue = y >= 0.082 && edge < 3
      const welt = y === 0.005 && j % 2
      const col = new Color(color).multiplyScalar(
        brightness * (0.92 + 0.08 * t) * (tongue ? 0.56 : welt ? 0.58 : 1),
      )
      if (j === 3 && y >= 0.082 && y <= 0.161) lacing.push({ x, y, z, front })
      // Use the unbroken leather from the back of the boot all around
      // the shaft. The laces are actual crossed cords on the front only.
      const u = 786 + 520 * x
      const row = v ? 1207 - (1214 - v) * 0.66 : 1208
      next.push(r.vertex(x0 + x, y + rise, z, leather(y), col, u / 1254, row / 1254))
    }
    if (last)
      for (let j = 0; j < n; j++) {
        const m = (j + 1) % n
        r.quad(y > 0.029 ? 0 : 2, last[j], next[j], next[m], last[m])
      }
    else {
      // Span the outsole from side to side to retain the arch underneath.
      r.tri(2, next[0], next[1], next[n - 1])
      for (let j = 1; j < n / 2 - 1; j++) r.quad(2, next[j], next[j + 1], next[n - j - 1], next[n - j])
      r.tri(2, next[n / 2 - 1], next[n / 2], next[n / 2 + 1])
    }
    last = next
  }
  // Eyelets follow the surface of the same rings as the instep. Each
  // diagonal passes over the tongue and meets the next opposite eyelet.
  for (const [i, a] of lacing.entries()) {
    const b = lacing[i + 1]
    for (const side of both) {
      const point = [x0 + side * a.x, a.y, a.z]
      r.pill(...point, 0.0048, 0.0048, 0.0048, leather, 0x705738, [], null, 6)
      if (!b) continue
      const high = side === 1 ? 0.006 : 0.0025
      const mid = [x0, (a.y + b.y) / 2 + high * 0.5, -(a.front + b.front) / 2 - high]
      r.cord([point, mid, [x0 - side * b.x, b.y, b.z]], 0.0024, leather, 0x593f2c)
    }
  }
}

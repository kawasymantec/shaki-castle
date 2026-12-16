import { at, box, clamp, grid, PI, sin, world } from './build.js'

// Stable variation in object space. Building the stonework must not advance
// the random sequence used by the plants or the furnishings.
export function grain(n) {
  const v = sin(n * 13.731) * 43758.5453
  return v - Math.floor(v)
}

// Wrapped courses with a short arc on either side of each exposed corner.
// The first and last rings meet the floor and the spring of the arch square.
export function pierShaft(material, x, z, w, height, d, tint, scale) {
  const [X, Y, Z] = world(x, 0, z)
  const seed = X * 2.37 + Z * 5.43 + Y * 4.1
  const brick = material === 'brick'
  const rows = brick ? 5 : 6
  // A lost corner crosses two faces. Both faces sample the exact same
  // broken outline. Keep the joints under the impost and at ground level.
  const cornerWear = (corner, row) => {
    const n = seed + corner * 107
    if (row === 0 || row === rows) return [0.001, 0, row === 0 ? -0.019 : height]
    const center = height * (0.26 + grain(n - 4) * 0.5)
    const size = Math.min(1, Math.min(w, d) / 0.56)
    const extent = size * (0.08 + 0.1 * grain(n - 5))
    const y = brick
      ? (height * row) / rows
      : [0, center * 0.48, center - extent, center - 0.34 * extent, center + 0.15 * extent, center + extent][
          row
        ]
    const damage = (brick ? Number(row === 2) : [0, 0, 0, 1, 0.61, 0][row]) * grain(n - 3) ** 1.6
    const r = brick ? 0.011 + 0.02 * grain(n + row) : 0.016 + 0.028 * grain(n + row)
    return [size * (r + damage * (brick ? 0.054 : 0.108)), damage, y]
  }
  const corners = Array.from({ length: 4 }, (_, i) =>
    Array.from({ length: rows + 1 }, (_, j) => cornerWear(i, j)),
  )
  const cutAt = ([radius, damage]) => radius * (0.293 + 0.33 * damage)
  // Keep the inner lines vertical. If adjacent scars have very different
  // heights, moving both lines with the break can invert a face triangle.
  const margin = corners.map(
    (profile) => Math.max(...profile.map(cutAt)) + Math.min(0.021, 0.05 * w, 0.05 * d),
  )
  let offset = 1.7 * grain(seed)
  for (let side = 0; side < 4; side++) {
    const width = side % 2 ? d : w
    const depth = side % 2 ? w : d
    const across = width > 1 ? 4 : 3
    const next = (side + 1) % 4
    const left = margin[side],
      right = margin[next]
    at(x, 0, z, (side * PI) / 2, () => {
      grid(
        material,
        across,
        rows,
        (u, v) => {
          const row = Math.round(v * rows)
          const edge = u === 0 || u === 1
          const profile = corners[u === 0 ? side : next][row]
          const damage = profile[1]
          const cut = cutAt(profile)
          const a = edge
            ? u === 0
              ? cut
              : width - cut
            : left + ((across * u - 1) / (across - 2)) * (width - left - right)
          const yl = corners[side][row][2],
            yr = corners[next][row][2]
          const y = yl + (yr - yl) * clamp((across * u - 1) / (across - 2))
          const nx = edge ? (2 * u - 1) * Math.SQRT1_2 : 0
          const light = (0.56 + 0.44 * clamp(y / 0.27)) * (edge ? 1.19 - 0.84 * damage : 1)
          return [
            a - width / 2,
            y,
            depth / 2 - (edge ? cut : 0),
            (offset + a) * scale,
            (y + grain(seed + 1)) * scale,
            nx,
            edge ? (row === 3 ? 0.53 : -0.68) * damage : 0,
            edge ? Math.SQRT1_2 : 1,
            light,
          ]
        },
        tint,
        { preserveProfile: !brick },
      )
    })
    offset += width
  }
}

// The lower edge faces +Z. Each tread is laid in a few unequal stones.
// The centre of the walking line is hollowed slightly and the leading
// edge rolls into the riser. Keep the same profile at every detail level.
export function stoneStep(x, y, z, width, depth, base, tint, reversed = false) {
  const [X, Y, Z] = world(x, y, z)
  const seed = X * 3.67 + Y * 4.31 + Z * 5.97
  const count = Math.max(2, Math.floor(width / 0.49 + grain(seed)))
  const front = depth / 2
  const joint = (i) => width * (i / count - 0.5) + (i && i < count ? (grain(seed + i) - 0.5) * 0.13 : 0)
  at(x, y, z, reversed ? PI : 0, () => {
    box('blocks', 0, -(base + 0.062) / 2, 0, width, base - 0.062, depth, tint * 1.04, base > 0.35 ? 0 : 0.34)
    for (let i = 0; i < count; i++) {
      const a = joint(i),
        b = joint(i + 1)
      const k = seed + i * 17
      const stone = tint * (0.91 + grain(k) * 0.26)
      // Spalls affect only the projecting lip, never the support below
      // the tread. Unequal shoulders avoid a repeated V-shaped notch.
      const chipped = grain(k - 2) < 0.45
      const peak = 0.18 + 0.64 * grain(k - 3)
      const radius = 0.076 + 0.076 * grain(k - 4)
      const chipDepth = 0.021 + 0.018 * grain(k - 5)
      const point = (u, v) => {
        const dx = a + (b - a) * u
        const seam = u === 0 || u === 1
        const wear = Math.max(0, 1 - ((2 * dx) / width) ** 2) ** 2
        const offset = seam ? -0.009 : 0.005 * (grain(k + 1) - 0.5)
        const drop = offset - 0.011 * wear
        const lip = front + 0.015 - 0.009 * wear + (seam ? -0.009 : 0.006 * grain(k + u))
        const r = 0.014 + 0.011 * wear + (seam ? 0 : 0.008 * grain(k - u))
        const knock = chipped ? clamp(1 - Math.abs(peak - u) / radius) : 0
        const chip = knock * chipDepth
        const [h, dz, ny, nz, light] = [
          [-0.073, front - 0.004, -0.85, 0.53, 0.45],
          [-0.058, lip, -0.14, 0.99, 0.77],
          [Math.max(-0.055, drop - r - chip), lip - 0.3 * chip, 0.24, 0.97, 1 - knock * 0.48],
          [drop - r * 0.29 - chip * 0.79, lip - r * 0.29 - chip, 0.71, 0.71, 1.08 - knock * 0.73],
          [drop - chip * 0.32, lip - r - 1.67 * chip, 0.996, 0.09, 1.09 - knock * 0.37],
          [drop * 0.72, 0, 1, 0.025, 1],
          [offset, -front - 0.003, 1, 0, 0.68],
        ][Math.round(v * 6)]
        const slope = seam ? (u === 0 ? -0.43 : 0.43) : -0.045 * sin(dx * 5)
        return [
          dx,
          h,
          dz,
          dx + grain(k),
          -dz + h + grain(k + 2),
          slope * ny,
          ny,
          nz,
          light * (seam ? 0.41 : 1),
        ]
      }
      const along = chipped
        ? [0, 0.026, peak - radius, peak, peak + 0.42 * radius, peak + radius, 0.974, 1]
        : [0, 0.026, 0.5, 0.974, 1]
      const segments = along.length - 1
      grid('rock', segments, 6, (u, v) => point(along[Math.round(u * segments)], v), stone, {
        preserveProfile: true,
      })
      // Close the ends of freestanding steps, including the little overhang.
      for (const s of [-1, 1]) {
        if (s < 0 ? i !== 0 : i !== count - 1) continue
        grid(
          'rock',
          1,
          6,
          (u, v) => {
            const [xx, h, zz] = point(s < 0 ? 0 : 1, v)
            const t = s < 0 ? u : 1 - u
            return [xx, -0.073 + t * (h + 0.073), -front + t * (zz + front), zz * t, h * t, s, 0, 0]
          },
          stone * 0.8,
          { preserveProfile: true },
        )
      }
    }
  })
}

// Horizontal coping, sills and handrails. The sections share a solid
// underside. Chamfers narrow into the joints instead of leaving open ends.
export function wornCourse(material, x, y, z, w, h, d, tint = 1) {
  const [X, Y, Z] = world(x, y, z)
  const seed = X * 8.19 + Y * 5.47 + Z * 3.67
  const timber = material === 'wood'
  const count = timber ? 1 : Math.max(1, Math.round(w / 0.91))
  const joint = (k) => w * (k / count - 0.5) + (k && k < count ? 0.21 * (grain(seed + k) - 0.5) : 0)
  const b = h / 2,
    c = d / 2
  for (let i = 0; i < count; i++) {
    const k = seed + i * 19
    const a = joint(i),
      length = joint(i + 1) - a
    const r = Math.min(0.012, h * 0.12, d * 0.09)
    const peak = length * (0.22 + 0.56 * grain(k + 1))
    const radius = Math.min(0.069 + 0.057 * grain(k + 2), length * 0.16)
    const front = grain(k + 3) < 0.5
    const chip = !timber && grain(k + 4) > 0.56
    const drop = Math.min(h * 0.44, d * 0.36, 0.057) * (0.52 + 0.48 * grain(k + 5))
    const inset = Math.min(0.017, length * 0.07)
    const steps = timber
      ? [0, peak, length]
      : chip
        ? [0, inset, peak - radius, peak - radius * 0.27, peak, peak + radius * 0.76, length - inset, length]
        : [0, inset, length - inset, length]
    const sections = steps.map((s, index) => {
      const end = s === 0 || s === length
      const hit = chip && (index === 3 || index === 4) ? (index === 3 ? 0.67 : 1) : 0
      const worn = r * (0.55 + 0.6 * grain(k + 6 + s))
      const f = worn + (front ? drop * hit : 0)
      const back = worn + (!front ? drop * hit : 0)
      const seat = end ? (timber ? 0.78 : 0.49) : 1
      const top = b + (end ? -r * 0.59 : r * (grain(k - 1) - 0.52) * 0.72) - hit * drop * 0.37
      const rim = c - (end ? 0.42 * r : 0)
      const face = timber ? 1.18 : 1.02
      // z, vertical position, two components of normal, edge shading
      return [
        [rim, -b, 0.96, -0.3, 0.63],
        [rim - f * 0.21, top - f, 0.99, 0.14, 1 - (front ? 0.8 * hit : 0)],
        [rim - f, top - (front ? 0.37 * hit * drop : 0), 0.14, 0.99, face - (front ? 0.81 * hit : 0)],
        [-rim + back, top - (!front ? 0.37 * hit * drop : 0), -0.14, 0.99, face - (!front ? 0.81 * hit : 0)],
        [-rim + back * 0.21, top - back, -0.99, 0.14, 1 - (!front ? 0.8 * hit : 0)],
        [-rim, -b, -0.96, -0.3, 0.63],
        [rim, -b, 0, -1, 0.46],
      ].map(([dz, dy, nz, ny, light], j) => [
        x + a + s,
        y + dy,
        z + dz,
        s + grain(k + 8),
        (j < 3 ? dy - b : b - dy) + c - dz + grain(k + 9),
        end ? (s === 0 ? -0.33 : 0.33) : 0,
        ny,
        nz,
        light * seat,
      ])
    })
    const tone = tint * (0.78 + 0.32 * grain(k - 2))
    grid(
      material,
      steps.length - 1,
      6,
      (u, v) => sections[Math.round(u * (steps.length - 1))][Math.round(v * 6)],
      tone,
      { preserveProfile: true },
    )
    // End grain of exposed stones. Adjacent lengths meet at a common ring.
    for (const sign of [-1, 1]) {
      if (sign < 0 ? i > 0 : i < count - 1) continue
      const section = sections.at(sign < 0 ? 0 : -1)
      grid(
        material,
        1,
        2,
        (u, v) => {
          const [xx, yy, zz] = section[(u === 0) === sign > 0 ? v * 2 : 5 - v * 2]
          return [xx, yy, zz, zz - z, yy - y, sign, 0, 0]
        },
        tone * 0.76,
        { preserveProfile: true },
      )
    }
  }
}

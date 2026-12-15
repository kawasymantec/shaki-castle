import { at, box, clamp, grid, PI, sin, world } from './build.js'

// Stable variation in object space. Building the stonework must not advance
// the random sequence used by the plants or the furnishings.
function grain(n) {
  const v = sin(n * 13.731) * 43758.5453
  return v - Math.floor(v)
}

// Wrapped courses with a short arc on either side of each exposed corner.
// The first and last rings meet the floor and the spring of the arch square.
export function pierShaft(material, x, z, w, height, d, tint, scale) {
  const [X, , Z] = world(x, 0, z)
  const seed = X * 2.37 + Z * 5.43
  const brick = material === 'brick'
  const rows = Math.ceil(height / (brick ? 0.34 : 0.225))
  const radius = (corner, row) => {
    const n = seed + (corner % 4) * 107 + row
    const chip = grain(n)
    const wear = brick ? 0.012 + 0.013 * chip : 0.018 + 0.025 * chip + 0.017 * chip ** 6
    return row === 0 || row === rows ? 0.001 : wear
  }
  let offset = 1.7 * grain(seed)
  for (let side = 0; side < 4; side++) {
    const width = side % 2 ? d : w
    const depth = side % 2 ? w : d
    const across = width > 1 ? 4 : 3
    at(x, 0, z, (side * PI) / 2, () => {
      grid(
        material,
        across,
        rows,
        (u, v) => {
          const row = Math.round(v * rows)
          const left = radius(side, row)
          const right = radius(side + 1, row)
          const edge = u === 0 || u === 1
          const cut = (u === 0 ? left : right) * (1 - Math.SQRT1_2)
          const a = edge
            ? u === 0
              ? cut
              : width - cut
            : left + ((across * u - 1) / (across - 2)) * (width - left - right)
          const y = height * v - (v === 0 ? 0.019 : 0)
          const r = edge ? (2 * u - 1) * Math.SQRT1_2 : 0
          const light = (0.52 + 0.48 * clamp(y / 0.24)) * (edge ? 1.08 : 1)
          return [
            a - width / 2,
            y,
            depth / 2 - (edge ? cut : 0),
            (offset + a) * scale,
            (y + grain(seed + 1)) * scale,
            r,
            0,
            edge ? Math.SQRT1_2 : 1,
            light,
          ]
        },
        tint,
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
      const point = (u, v) => {
        const dx = a + (b - a) * u
        const seam = u === 0 || u === 1
        const wear = Math.max(0, 1 - ((2 * dx) / width) ** 2) ** 2
        const offset = seam ? -0.009 : 0.005 * (grain(k + 1) - 0.5)
        const drop = offset - 0.011 * wear
        const lip = front + 0.015 - 0.009 * wear + (seam ? -0.009 : 0.006 * grain(k + u))
        const r = 0.014 + 0.011 * wear + (seam ? 0 : 0.008 * grain(k - u))
        const [h, dz, ny, nz, light] = [
          [-0.073, front - 0.004, -0.85, 0.53, 0.45],
          [-0.058, lip, -0.14, 0.99, 0.77],
          [drop - r, lip, 0.24, 0.97, 1],
          [drop - r * 0.29, lip - r * 0.29, 0.71, 0.71, 1.08],
          [drop, lip - r, 0.996, 0.09, 1.09],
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
      const along = [0, 0.026, 0.5, 0.974, 1]
      grid('rock', 4, 6, (u, v) => point(along[Math.round(u * 4)], v), stone, true)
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
          true,
        )
      }
    }
  })
}

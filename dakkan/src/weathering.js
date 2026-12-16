import { halfWidth, halfLength, low, high, pool } from './court-plan.js'
import { jailY } from './cellar-plan.js'

// Continuous at the corners of adjoining pieces, independent of draw
// order and of the plant seed. This only runs while building the buffers.
function hash(x, z) {
  let h = Math.imul(x, 0x1f1f1f1f) ^ Math.imul(z, 0x6c8e9cf5)
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}
function field(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z)
  const u = x - i,
    v = z - j
  const a = u * u * (3 - 2 * u),
    b = v * v * (3 - 2 * v)
  return (
    (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) +
    (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b
  )
}
const unit = (n) => Math.max(0, Math.min(1, n))
const masonry = new Set(['brick', 'rubble', 'wall', 'rock', 'stone', 'blocks'])
const floors = new Set(['flag', 'tile', 'pave'])

// Use broad damp patches at the foot, narrow runoff marks on exposed
// walls and a lighter, drier finish on timber. Reuse the existing colour
// attribute in both render paths. No per-frame noise or extra texture.
export function weathering({ name, zone, p, n, color }) {
  const wood = name === 'wood' || name === 'door'
  const floor = floors.has(name)
  const roof = name === 'roof'
  if (!wood && !floor && !roof && !masonry.has(name)) return
  const outside = zone === 'outside'
  const exposed = outside || zone === 'approach'
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i],
      y = p[i + 1],
      z = p[i + 2]
    const patch = field(x * 0.65 + y * 0.19, z * 0.65 - y * 0.31)
    const trail = field(x * 3.72 + y * 0.13, z * 3.72 + y * 0.24)
    const grain = field(x * 8.3 - y * 4.7, z * 8.3 + y * 5.8)
    const depth = Math.max(Math.abs(x) - halfWidth, Math.abs(z) - halfLength)
    const upper = outside && depth > -0.48 && y > high - 0.12
    const level = upper ? high : y < 0 && !exposed ? jailY : low
    const height = Math.max(0, y - level)
    const ground = unit(1 - height / (0.13 + patch * 0.47))
    const rain = exposed ? (outside ? unit(0.92 - depth * 0.44) : 0.87) : 0.14
    const shade = patch * 0.58 + trail * 0.28 + grain * 0.14
    let tone = 1,
      moss = 0,
      faded = 0
    if (wood) {
      faded = (0.09 + 0.47 * rain) * shade
      tone = (0.72 + 0.76 * shade) * (1 - 0.32 * ground) + faded * (0.74 + 0.91 * unit(n[i + 1]))
      if (name === 'door') tone *= 1.24
    } else if (roof) {
      tone = 0.64 + 0.61 * shade
      moss = 0.32 * unit((0.51 - shade) * 3)
    } else if (floor) {
      // Deepen damp patches in low spots beside the arcades.
      const edge = unit(1 - Math.abs(depth + 0.42) * 1.56)
      tone = 0.52 + 0.94 * shade + 0.19 * (grain - 0.5)
      moss = (edge + 0.35 * rain) * unit((0.57 - shade) * 3.5) * 0.45
    } else {
      const poolside = outside && Math.abs(x) < pool.rx + 0.6 && Math.abs(z - pool.z) < pool.rz + 0.6
      const base = poolside ? unit((0.64 - y) * 3.8) : ground
      const damp = base * unit(1.43 - 1.77 * shade) * (poolside ? 0.94 : 0.67)
      const streaks = rain * unit(1 - n[i + 1]) * unit(0.48 - trail) * (0.35 + patch)
      tone = (0.65 + 0.81 * shade + 0.27 * (grain - 0.5)) * (1 - damp * 0.64) * (1 - streaks)
      moss = damp * (poolside ? 0.74 : 0.42) + 0.29 * streaks
    }
    color[i] *= tone * (1 - 0.52 * moss)
    color[i + 1] *= tone * (1 - 0.21 * moss + 0.56 * faded)
    color[i + 2] *= tone * (1 - 0.61 * moss + 1.12 * faded)
  }
}

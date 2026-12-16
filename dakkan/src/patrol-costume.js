import * as T from 'three'
import { both } from './rig.js'

// A fictional, inert silhouette sewn to the uniform. It stays in the
// character batch and has no actions, simulation or collision geometry.
export function sling(r, index) {
  const { pad, cord } = r
  const joint = 'chest'
  const cloth = [0x4a4140, 0x3d4139, 0x423637, 0x363b41, 0x55463a][index]
  const graphite = 0x2a2c32,
    ink = 0x1f2125
  const slope = 0.57 + index * 0.016
  const c = Math.cos(slope),
    s = Math.sin(slope)
  const loc = (x, y, z) => [0.024 + c * x - s * y, 1.23 + s * x + c * y, z - 0.218]
  const patch = (x, y, z, w, h, d, color, radius = 0.004) => {
    pad(...loc(x, y, z), w, h, d, joint, color, radius, [0, 0, slope])
  }
  // Continuous fabric sling with a contrasting selvedge.
  const ribbon = [
    [0.126, 1.455, 0.092],
    [0.162, 1.506, 0.017],
    [0.165, 1.494, -0.056],
    [0.166, 1.426, -0.132],
    loc(0.156, 0, 0),
    loc(0.026, -0.012, 0.04),
    loc(-0.205, 0.024, 0),
    [-0.206, 1.152, -0.16],
    [-0.194, 1.292, -0.102],
    [-0.16, 1.41, -0.09],
    [-0.141, 1.5, -0.05],
    [-0.127, 1.515, 0.037],
    [-0.088, 1.403, 0.142],
  ]
  for (const k of both)
    cord(
      ribbon.map(([x, y, z]) => [x + k * 0.009, y, z]),
      0.0105,
      joint,
      cloth,
    )
  for (const k of both)
    cord(
      ribbon.map(([x, y, z]) => [x + k * 0.016, y, z - 0.006]),
      0.002,
      joint,
      0x796956,
    )
  patch(0.013, 0.006, 0, 0.63, 0.062, 0.059, ink, 0.012)
  patch(0.018, 0.014, -0.004, 0.294, 0.107, 0.073, graphite, 0.011)
  patch(0.239, 0.008, 0, 0.198, 0.083, 0.065, cloth, 0.012)
  patch(0.31, -0.01, 0, 0.069, 0.113, 0.071, graphite, 0.012)
  patch(0.342, -0.008, 0, 0.019, 0.112, 0.064, ink, 0.008)
  patch(-0.198, 0.019, 0, 0.17, 0.074, 0.066, 0x363c3d, 0.014)
  patch(-0.334, 0.019, 0, 0.174, 0.029, 0.035, graphite, 0.009)
  patch(-0.419, 0.019, 0, 0.087, 0.041, 0.041, ink, 0.007)
  patch(-0.046, -0.083, 0, 0.072, 0.136, 0.052, 0x393838, 0.009)
  patch(-0.048, -0.15, 0, 0.075, 0.021, 0.052, ink)
  patch(0.096, -0.075, 0, 0.052, 0.109, 0.043, ink, 0.01)
  patch(0.014, 0.076, 0, 0.229, 0.027, 0.05, 0x202124)
  patch(0.025, 0.103, 0, 0.083, 0.044, 0.044, 0x343737, 0.01)
  patch(0.02, 0.018, -0.042, 0.176, 0.043, 0.009, 0x393a3b)
  patch(0.019, 0.022, -0.049, 0.132, 0.017, 0.005, ink)
  patch(-0.039, 0.023, -0.052, 0.015, 0.011, 0.004, 0xb58e5b)
  patch(0.232, 0.019, -0.035, 0.121, 0.038, 0.009, ink)
  for (let i = 0; i < 6; i++) patch(-0.24 + 0.019 * i, 0.018, -0.034, 0.009, 0.041, 0.008, ink)
  for (let i = 0; i < 4; i++) patch(-0.072 + 0.018 * i, -0.093, -0.025, 0.004, 0.082, 0.005, graphite, 0.001)
  for (const k of both) {
    patch(0.02 + k * 0.118, 0.028, -0.045, 0.009, 0.008, 0.006, 0x696660)
    patch(0.25 + k * 0.019, 0.018, -0.04, 0.005, 0.037, 0.003, cloth, 0.001)
  }
}

// Two-link solver in local chest coordinates. The shoulders can follow
// breathing, turns and running while the wrist rests against the sling.
const vec = () => new T.Vector3()
const to = vec(),
  hint = vec(),
  upper = vec(),
  lower = vec(),
  a = vec(),
  b = vec(),
  palm = vec()
const inverse = new T.Quaternion(),
  rotate = new T.Quaternion()
export function solveArm(k, A, E, H, effort, reply, cycle, index) {
  const q = k > 0 ? 0 : reply
  const f = index * 0.003
  if (k > 0) to.set(0.153 + f, 1.244 + effort * 0.014, -0.263)
  else to.set(-0.197 + f, 1.073 + effort * 0.01, -0.251)
  if (q > 0) to.lerp(palm.set(-0.163, 1.565, -0.081), q)
  to.y += 0.003 * Math.sin(cycle)
  to.sub(A.userData.rest)
  const l1 = E.position.length(),
    l2 = H.position.length(),
    d = Math.min(l1 + l2 - 0.001, to.length())
  const along = (l1 * l1 + d * d - l2 * l2) / (2 * d)
  const out = Math.sqrt(Math.max(0, l1 * l1 - along * along))
  to.normalize()
  hint.set(k * (0.42 + 0.28 * effort + q * 0.35), -1, 0.25 - q * 0.85)
  hint.addScaledVector(to, -hint.dot(to)).normalize()
  upper.copy(to).multiplyScalar(along).addScaledVector(hint, out)
  lower.copy(to).multiplyScalar(d).sub(upper)
  a.copy(E.position).normalize()
  b.copy(H.position).normalize()
  A.quaternion.setFromUnitVectors(a, upper.normalize())
  inverse.copy(A.quaternion).invert()
  E.quaternion.setFromUnitVectors(b, lower.normalize().applyQuaternion(inverse))
  inverse.premultiply(rotate.copy(E.quaternion).invert())
  palm.set(-k * 0.92, k === 1 ? 0.22 : 0.59, -0.11)
  if (q > 0) palm.lerp(hint.set(0.33, 1, 0.42), q)
  H.quaternion.setFromUnitVectors(
    a.set(-0.31 * k, -0.84, -0.28).normalize(),
    palm.normalize().applyQuaternion(inverse),
  )
}

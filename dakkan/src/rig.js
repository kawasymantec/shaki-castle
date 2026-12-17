import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const clamp = (x, l = 0, h = 1) => Math.min(h, Math.max(l, x))
export const { sin, cos, PI } = Math
export const both = [-1, 1]
export const blend = (a, b, t) => (t <= 0 ? a : t >= 1 ? b : [a, b, t])
const interpolate = (y, keys) => {
  for (let i = 1; i < keys.length; i++) {
    const [bottom, ...a] = keys[i - 1],
      [top, ...b] = keys[i]
    if (y <= top) {
      const f = clamp((y - bottom) / (top - bottom))
      return a.map((v, j) => v + (b[j] - v) * f)
    }
  }
  return keys.at(-1).slice(1)
}
// All measurements are in metres in a common bind pose. Solid hardware,
// cloth and skin share a skeleton and a single indexed vertex buffer.
export function tailor(companion = false) {
  const xyz = [],
    uv = [],
    colors = [],
    joints = [],
    weights = [],
    indices = [[], [], []]
  const bones = [],
    seams = new Map(),
    rig = {},
    jointIds = {},
    brow = [],
    smile = [],
    cheek = [],
    jaw = [],
    lids = []
  function bone(name, parent, x, y, z = 0) {
    const b = new T.Bone()
    b.name = name
    const q = rig[parent]
    b.position.set(x, y, z)
    if (q) {
      b.position.sub(q.userData.rest)
      q.add(b)
    }
    b.userData.rest = new T.Vector3(x, y, z)
    rig[name] = b
    jointIds[name] = bones.length
    bones.push(b)
  }
  bone('hips', null, 0, companion ? 0.99 : 0.945)
  bone('spine', 'hips', 0, companion ? 1.125 : 1.075)
  bone('chest', 'spine', 0, companion ? 1.32 : 1.292)
  bone('neck', 'chest', 0, 1.538, -0.018)
  bone('head', 'neck', 0, 1.615, -0.036)
  for (const k of both) {
    if (companion) {
      bone('arm' + k, 'chest', k * 0.145, 1.426)
      bone('elbow' + k, 'arm' + k, k * 0.182, 1.168, 0.021)
      bone('hand' + k, 'elbow' + k, k * 0.216, 0.917, -0.019)
      bone('thigh' + k, 'hips', k * 0.087, 0.99)
      bone('knee' + k, 'thigh' + k, k * 0.096, 0.545, -0.016)
      bone('foot' + k, 'knee' + k, k * 0.11, 0.102)
      continue
    }
    bone('arm' + k, 'chest', k * 0.221, 1.456)
    bone('elbow' + k, 'arm' + k, k * 0.28, 1.148, 0.023)
    bone('hand' + k, 'elbow' + k, k * 0.302, 0.902, -0.06)
    bone('thigh' + k, 'hips', k * 0.096, 0.945)
    bone('knee' + k, 'thigh' + k, k * 0.114, 0.512, -0.027)
    bone('foot' + k, 'knee' + k, k * 0.133, 0.102, 0.008)
  }
  function vertex(x, y, z, j, c, u = 0, v = 0) {
    const idx = xyz.length / 3
    xyz.push(x, y, z)
    uv.push(u, 1 - v)
    if (typeof c === 'number') c = new T.Color(c)
    colors.push(c.r, c.g, c.b)
    const [a, b, t] = Array.isArray(j) ? j : [j, j, 0]
    joints.push(jointIds[a], jointIds[b], 0, 0)
    weights.push(1 - t, t, 0, 0)
    return idx
  }
  function tri(m, a, b, c) {
    indices[m] ??= []
    indices[m].push(a, b, c)
  }
  function quad(m, a, b, c, d) {
    tri(m, a, b, c)
    tri(m, c, d, a)
  }
  function solid(g, x, y, z, j, color, rot = [], sample) {
    const o = xyz.length / 3
    g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)))
    const v = g.attributes.position
    const col = new T.Color(color)
    for (let i = 0; i < v.count; i++) {
      const xx = x + v.getX(i),
        yy = y + v.getY(i),
        zz = z + v.getZ(i)
      const p = sample ? sample(xx, yy, zz) : [0, 0]
      vertex(xx, yy, zz, typeof j === 'function' ? j(yy) : j, col, p[0], p[1])
    }
    if (g.index) {
      for (const id of g.index.array) indices[sample?.slot ?? (sample ? 0 : 2)].push(id + o)
    } else for (let i = 0; i < v.count; i++) indices[sample?.slot ?? (sample ? 0 : 2)].push(i + o)
    g.dispose()
  }
  function pill(x, y, z, w, h, d, j, c, rot = [], sample, n = 12) {
    solid(new T.SphereGeometry(1, n, Math.max(6, n / 2)).scale(w, h, d), x, y, z, j, c, rot, sample)
  }
  function pad(x, y, z, w, h, d, j, c, r = 0.008, rot = [], sample) {
    solid(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), x, y, z, j, c, rot, sample)
  }
  function cord(list, r, j, c) {
    const curve = new T.CatmullRomCurve3(list.map((p) => new T.Vector3(...p)))
    solid(new T.TubeGeometry(curve, Math.max(6, list.length * 2), r, 5), 0, 0, 0, j, c)
  }
  // A garment is a pair of half-lofts. Each row includes a fitted material
  // window for the front and back photographs to avoid sampling the backdrop.
  function cloth(rows, skin, tint, n = 12, rumple = 0.002, fit) {
    const shade = new T.Color(tint)
    for (const back of [false, true]) {
      const base = xyz.length / 3
      for (const [i, row] of rows.entries()) {
        const [y, cx, cz, w, d, v, u, rad, u2, rad2, brightness = 1] = row
        for (let h = 0; h <= n; h++) {
          const a = PI * (h / n - 0.5) + (back ? PI : 0),
            s = sin(a),
            t = cos(a)
          const fl =
            rumple * (0.72 * sin(a * 3 + y * 49) + 0.6 * cos(y * 77 - 2 * a) + 0.38 * sin(7 * a + y * 27))
          const cut = fit?.(y, s, back, w, d, fl)
          const du = (cut ? cut[0] / w : s) * (back ? 1 : -1)
          const col = shade.clone().multiplyScalar(brightness * (0.81 + 0.19 * Math.abs(t)) * (1 + fl * 13))
          const px = (back ? u2 : u) + (back ? rad2 : rad) * du
          const dx = cut ? cut[0] : s * (w + fl)
          const dz = cut ? (back ? 1 : -1) * cut[1] : -t * (d + fl)
          const id = vertex(cx + dx, y, cz + dz, skin(y, s, back), col, px / 1254, v / 1254)
          if (companion && (h === 0 || h === n)) {
            // Match the actual cut edges. A trouser leg joins the other leg
            // at the fly and the back of the same leg below the inseam.
            const key = [cx + dx, y, cz + dz].map((v) => Math.round(v * 1e6)).join(',')
            if (!seams.has(key)) seams.set(key, [])
            seams.get(key).push(id)
          }
          if (i && h) {
            const p = base + i * (n + 1) + h
            quad(0, p - n - 2, p - 1, p, p - n - 1)
          }
        }
      }
    }
  }
  function mesh(materials) {
    const g = new T.BufferGeometry()
    for (const [key, arr, len] of [
      ['position', xyz, 3],
      ['color', colors, 3],
      ['uv', uv, 2],
      ['skinWeight', weights, 4],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(arr, len))
    g.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4))
    let offset = 0
    for (const [i, group] of indices.entries()) {
      g.addGroup(offset, group.length, i)
      offset += group.length
    }
    g.setIndex(indices.flat())
    g.computeVertexNormals()
    if (seams.size) {
      const normals = g.attributes.normal
      const v = new T.Vector3(),
        w = new T.Vector3()
      for (const ids of seams.values()) {
        v.set(0, 0, 0)
        for (const id of ids) v.add(w.fromBufferAttribute(normals, id))
        v.normalize()
        for (const id of ids) normals.setXYZ(id, v.x, v.y, v.z)
      }
    }
    if (lids.length) {
      g.morphTargetsRelative = true
      const closed = new Float32Array(xyz.length)
      const shapes = [new T.BufferAttribute(closed, 3)]
      for (const points of [brow, smile, cheek, jaw]) {
        if (!points.length) continue
        const delta = new Float32Array(xyz.length)
        for (const [id, x, y, z] of points) delta.set([x, y, z], id * 3)
        shapes.push(new T.BufferAttribute(delta, 3))
      }
      // Keep the two rims coincident at the end of a blink, even when
      // smiling. The cheek raises the lower lid more than the upper one.
      for (const [top, bottom] of lids) {
        for (let k = 0; k < 3; k++) {
          const a = top * 3 + k,
            b = bottom * 3 + k
          const gap = xyz[b] - xyz[a]
          closed[a] = gap * (cheek.length ? 0.86 : 0.98)
          if (!cheek.length) continue
          closed[b] = -gap * 0.14
          shapes[1].array[a] = shapes[1].array[b] = 0
          shapes[3].array[a] = gap * 0.032
          shapes[3].array[b] = -gap * 0.148
        }
      }
      g.morphAttributes.position = shapes
    }
    g.computeBoundingSphere()
    const model = new T.SkinnedMesh(g, materials)
    model.add(rig.hips)
    model.updateMatrixWorld(true)
    model.bind(new T.Skeleton(bones))
    model.boundingSphere = new T.Sphere(new T.Vector3(0, 0.99, 0), 1.36)
    model.receiveShadow = true
    return model
  }
  return { brow, smile, cheek, jaw, lids, rig, vertex, pill, cord, pad, cloth, tri, quad, mesh }
}
export function bodyJoint(y) {
  if (y < 1.06) return blend('hips', 'spine', (y - 0.94) / 0.12)
  if (y < 1.4) return blend('spine', 'chest', (y - 1.12) / 0.255)
  return 'chest'
}
export { interpolate }

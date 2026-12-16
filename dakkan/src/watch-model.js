import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mats, PI, sin, cos } from './build.js'
import { canvasMap } from './crafts.js'
import { chair, room, videoDesk } from './watch-plan.js'

// A separate, fine-grained walnut for the work surface. Grain runs along
// the boards, bending around knots instead of repeating the gate's ironwork.
function walnut() {
  const map = canvasMap(1024, 512, (c) => {
    const data = c.createImageData(1024, 512)
    let seed = 35
    const noise = () => (seed = Math.imul(16807, seed) >>> 0) / 4294967296
    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 1024; x++) {
        const i = 4 * (y * 1024 + x)
        const p = (x * PI) / 512
        const t = y + 2.3 * sin(2 * p + y * 0.027) + 5 * sin(p + y * 0.11) + 0.5 * noise()
        const ring = Math.hypot(24 * sin(p * 0.5), 66 * sin((PI * t) / 128))
        const g = 125 + 17 * sin(t * 0.61) + 14 * sin(t * 1.96) + 15 * cos(ring * 1.7) + 25 * noise()
        data.data[i] = g * 1.15
        data.data[i + 1] = g * 0.69
        data.data[i + 2] = g * 0.4
        data.data[i + 3] = 255
      }
    }
    c.putImageData(data, 0, 0)
  })
  map.wrapS = map.wrapT = T.RepeatWrapping
  return map
}

const lamps = [
  // x, height, depth, strength, red, green, blue
  [0, 2.62, 1.74, 2.05, 1, 0.67, 0.39],
  [-1.66, 2.04, 3.68, 1.06, 1, 0.5, 0.19],
  [1.1, 1.09, 0.59, 0.45, 1, 0.57, 0.18],
  [-1.29, 1.85, 2.13, 0.67, 1, 0.81, 0.54],
  [0, 2.41, 4.22, 0.81, 1, 0.67, 0.34],
  ...[-1.5, -0.5, 0.5, 1.5].map((i) => [1.16, 1.21, videoDesk.d - i * 0.69, 0.29, 0.13, 0.58, 1]),
]

const light = new T.Color()
function shade(x, h, d, normal) {
  light.setRGB(0.12, 0.127, 0.154)
  for (const [u, v, w, power, r, g, b] of lamps) {
    const dx = u - x,
      dy = v - h,
      dz = d - w
    const dist = dx * dx + dy * dy + dz * dz
    const lambert = Math.max(0, (dx * normal.x + dy * normal.y + dz * normal.z) / Math.sqrt(0.01 + dist))
    const amount = (power * (0.16 + 0.84 * lambert)) / (0.17 + dist)
    light.r += r * amount
    light.g += g * amount
    light.b += b * amount
  }
  // Contact shading under the desk and seat, along the skirting and
  // behind the displays. Baked once, with no extra scene lights or passes.
  const edge = Math.min(room.half - Math.abs(x), d, room.depth - d)
  if (h < 0.71) {
    if (d > 3.55 || x > 0.84 || x < -1.04) light.multiplyScalar(0.32)
    if (h < 0.07) {
      const dist = (x - chair.u) ** 2 + (d - chair.d) ** 2
      light.multiplyScalar((1 - 0.72 * Math.exp(-dist * 4)) * (0.44 + Math.min(0.56, Math.max(0, edge))))
    } else light.multiplyScalar(0.46 + h * 0.72)
  }
  if (x > 1.69 && h < 1.73 && d > 0.62 && d < 3.53) light.multiplyScalar(0.38)
  if (h < 0.02) light.multiplyScalar(0.61)
  if (h > 1.84 && d > 4.58) {
    const clock = Math.hypot(x - 0.3, h - 2.173)
    light.multiplyScalar(0.49 + 0.51 * T.MathUtils.smoothstep(clock, 0.241, 0.334))
  }
  if (h > 0.775 && h < 0.81 && x > 1.27) light.multiplyScalar(0.6)
  return light
}

// A small static geometry batcher. Local +X points right, -Z goes into the
// room. Only the door and clock hands move separately.
export function model(parent, door = false) {
  const batches = new Map()
  const transform = new T.Matrix4()
  const p = new T.Vector3(),
    n = new T.Vector3(),
    base = new T.Color()
  function at(u, h, d, yaw, fn, pitch = 0) {
    const saved = transform.clone()
    transform.multiply(new T.Matrix4().makeRotationY(yaw).setPosition(u, h, -d))
    if (pitch) transform.multiply(new T.Matrix4().makeRotationX(pitch))
    fn()
    transform.copy(saved)
  }
  const size = { rubble: 2.42, brick: 1.61, tile: 3.16, walnut: 1.68, door: 1.64, rock: 1 }
  function add(geo, paint, u, h, d, yaw = 0, rgb = 0xffffff, glow = 0) {
    const texture = typeof paint === 'string' || paint.isTexture || paint.isMaterial ? paint : null
    if (!batches.has(texture))
      batches.set(texture, { position: [], color: [], uv: [], indices: [], normal: [] })
    const batch = batches.get(texture)
    const { position, normal, uv } = geo.attributes
    const offset = batch.position.length / 3
    base.set(texture ? rgb : paint)
    const world = new T.Matrix4().makeRotationY(yaw).setPosition(u, h, -d).premultiply(transform)
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i).applyMatrix4(world)
      n.fromBufferAttribute(normal, i).transformDirection(world)
      batch.position.push(p.x, p.y, p.z)
      if (paint.isMaterial) {
        batch.normal.push(n.x, n.y, n.z)
        continue
      }
      if (glow) light.setScalar(glow)
      else if (door) light.setRGB(0.92, 0.73, 0.58).multiplyScalar(0.8 + n.y * 0.28 + n.z * 0.22)
      else shade(p.x, p.y, -p.z, n)
      batch.color.push(base.r * light.r, base.g * light.g, base.b * light.b)
      if (texture) batch.uv.push(uv.getX(i), uv.getY(i))
    }
    if (geo.index) for (const i of geo.index.array) batch.indices.push(i + offset)
    else for (let i = 0; i < position.count; i++) batch.indices.push(i + offset)
    geo.dispose()
  }
  function box(paint, u, h, d, w, y, z, rgb = 0xffffff, bevel = 0, glow = 0) {
    const split = (a) => Math.ceil(a / 0.16)
    const geo = bevel
      ? new RoundedBoxGeometry(w, y, z, 1, bevel)
      : new T.BoxGeometry(w, y, z, split(w), split(y), split(z))
    if (size[paint]) {
      const { uv, normal } = geo.attributes
      for (let i = 0; i < uv.count; i++) {
        const top = Math.abs(normal.getY(i)) > 0.7
        const side = Math.abs(normal.getX(i)) > 0.7
        const s = (uv.getX(i) * (side ? z : w)) / size[paint],
          t = (uv.getY(i) * (top ? z : y)) / size[paint]
        const vertical = paint === 'walnut' && !top && y > (side ? z : w)
        uv.setXY(
          i,
          (vertical ? t : s) + u * 0.21,
          (vertical ? s : t) * (paint === 'walnut' ? 1.85 : 1) + d * 0.37 + h * 0.23,
        )
      }
    }
    add(geo, paint, u, h, d, 0, rgb, glow)
  }
  function cylinder(paint, u, h, d, r, y, top = r, glow = 0) {
    add(new T.CylinderGeometry(top, r, y, 20), paint, u, h, d, 0, 0xffffff, glow)
  }
  function cord(paint, points, radius = 0.008) {
    const curve = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, -z)))
    add(new T.TubeGeometry(curve, points.length * 4, radius, 6), paint, 0, 0, 0)
  }
  function finish() {
    for (const [name, batch] of batches) {
      const geometry = new T.BufferGeometry()
      geometry.setAttribute('position', new T.Float32BufferAttribute(batch.position, 3))
      if (name?.isMaterial) {
        geometry.setAttribute('normal', new T.Float32BufferAttribute(batch.normal, 3))
        geometry.setIndex(batch.indices)
        parent.add(new T.Mesh(geometry, name))
        continue
      }
      geometry.setAttribute('color', new T.Float32BufferAttribute(batch.color, 3))
      if (name) geometry.setAttribute('uv', new T.Float32BufferAttribute(batch.uv, 2))
      geometry.setIndex(batch.indices)
      const map = name === 'walnut' ? walnut() : name?.isTexture ? name : name && mats[name].map
      parent.add(new T.Mesh(geometry, new T.MeshBasicMaterial({ vertexColors: true, map })))
    }
    batches.clear()
  }
  return { at, add, box, cylinder, cord, finish }
}

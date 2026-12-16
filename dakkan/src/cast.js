import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { scene, mats } from './build.js'
import { crates, beam } from './field.js'
import { guards, nagi, items } from './mission.js'
import { person } from './people.js'

function assembly() {
  const parts = []
  function add(g, color, x, y, z, rx = 0, ry = 0, rz = 0) {
    const piece = g.index ? g.toNonIndexed() : g
    piece.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z)
    const col = new T.Color(color),
      buf = new Float32Array(3 * piece.attributes.position.count)
    for (let i = 0; i < buf.length; i += 3) col.toArray(buf, i)
    piece.setAttribute('color', new T.BufferAttribute(buf, 3))
    parts.push(piece)
  }
  function ell(c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    const g = new T.SphereGeometry(1, 12, 9)
    g.scale(w, h, d)
    add(g, c, x, y, z, rx, ry, rz)
  }
  function ring(c, x, y, z, top, base, h, depth = 1, rx = 0, rz = 0) {
    const g = new T.CylinderGeometry(top, base, h, 16)
    g.scale(1, 1, depth)
    add(g, c, x, y, z, rx, 0, rz)
  }
  function box(c, x, y, z, w, h, d, r = 0) {
    add(new T.BoxGeometry(w, h, d), c, x, y, z, 0, 0, r)
  }
  function build(mat) {
    const g = mergeGeometries(parts)
    const mesh = new T.Mesh(g, mat)
    mesh.receiveShadow = true
    return mesh
  }
  return { ell, ring, box, build }
}
let fade
function shadow(w, d) {
  if (!fade) {
    const pix = new Uint8Array(32 * 32 * 4)
    for (let i = 0; i < 1024; i++)
      pix[i * 4 + 3] =
        Math.max(0, 1 - Math.hypot(((i % 32) - 15.5) / 16, ((i >> 5) - 15.5) / 16)) ** 1.4 * 226
    const map = new T.DataTexture(pix, 32, 32)
    map.magFilter = T.LinearFilter
    map.needsUpdate = true
    fade = new T.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  }
  const o = new T.Mesh(new T.PlaneGeometry(w, d), fade)
  o.rotation.x = -Math.PI / 2
  o.position.y = 0.023
  return o
}
function cargo(b, wood) {
  const a = assembly(),
    w = b.w,
    d = b.d,
    h = b.h > 1.6 ? b.h / 2 : b.h,
    group = new T.Group()
  for (let i = 0; i < (b.h > 1.6 ? 2 : 1); i++) {
    const mid = (i + 0.5) * h
    for (let j = 0; j < 6; j++)
      a.box(j % 2 ? 0x95765f : 0xa88569, 0, mid + ((j - 2.5) * h) / 6, 0, w - 0.021, h / 6 - 0.005, d - 0.021)
    const rim = 0xc79d74
    for (const k of [-1, 1]) {
      a.box(rim, 0, mid + k * (h / 2 - 0.05), 0, w, 0.089, d)
      for (const t of [-1, 1])
        a.box(0xae8768, k * (w / 2 - 0.06), mid, t * (d / 2 - 0.026), 0.112, h - 0.16, 0.082)
      a.box(
        rim,
        0,
        mid,
        (k * d) / 2,
        Math.hypot(w - 0.18, h - 0.21),
        0.09,
        0.025,
        Math.atan2(h - 0.21, w - 0.18),
      )
      a.box(0x554538, w * 0.27 * k, mid, 0, 0.041, h + 0.016, d + 0.026)
      a.box(0x584737, 0, mid, d * 0.3 * k, w + 0.02, h + 0.01, 0.042)
    }
  }
  group.add(a.build(wood), shadow(w * 2.3, d * 2.1))
  group.position.set(b.x, b.floor + 0.008, b.z)
  group.rotation.y = b.rot
  if (b.inside || b.z < -22) group.traverse((o) => o.layers.set(2))
  scene.add(group)
}
export function createCast() {
  const draw = [0, 1, 2, 3, 4, 5].map((i) => person(i, shadow))
  const wood = new T.MeshStandardMaterial({
    map: mats.wood.map,
    vertexColors: true,
    roughness: 0.93,
    emissive: 0x241610,
  })
  wood.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.02,.63,.37);',
    )
  }
  crates.forEach((b) => cargo(b, wood))
  const a = assembly()
  a.box(0xa07653, 0, 1.96, 0, 0.52, 1.22, 1.5)
  for (const k of [-1, 1]) a.box(0x593e35, 0, 1.52, k * 0.464, 0.547, 0.34, 0.094)
  a.box(0xdab57e, 0, 1.386, 0, 0.55, 0.085, 1.53)
  const lintel = a.build(wood)
  lintel.position.set(beam.x, beam.y, beam.z)
  lintel.layers.set(2)
  scene.add(lintel)
  const bells = items.map((item) => {
    const a = assembly()
    a.ring(0xd3984a, 0, 0.172, 0, 0.082, 0.132, 0.17)
    a.ell(0xe3b566, 0, 0.24, 0, 0.088, 0.068, 0.088)
    a.ring(0xffdc8a, 0, 0.096, 0, 0.129, 0.144, 0.044)
    a.box(0xd84426, 0, 0.329, 0, 0.045, 0.128, 0.05, 0.24)
    const obj = a.build(new T.MeshStandardMaterial({ vertexColors: true, emissive: 0x593711 }))
    obj.position.set(item.x, item.floor + 0.012, item.z)
    if (item.z < -22) obj.layers.set(2)
    scene.add(obj)
    return obj
  })
  return (dt) => {
    guards.forEach((g, i) => draw[i](g, dt))
    draw[5](nagi, dt)
    bells.forEach((obj, i) => (obj.visible = !items[i].used))
  }
}

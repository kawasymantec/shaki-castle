import { halfWidth, halfLength, lawn, insetAt, pool, lights, trees, mouth } from './court-plan.js'
import { localPoint } from './approach-plan.js'
import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import {
  PI,
  TAU,
  abs,
  sin,
  cos,
  lamps,
  at,
  world,
  grid,
  box,
  post,
  floor,
  scene,
  surface,
  time,
  mats,
  detail,
  setDetail,
  fast,
} from './build.js'
import { streetLight } from './court.js'
const signs = [-1, 1]
export const daylight = { value: 1 },
  solarHour = { value: 0 }

function pond(compact) {
  const res = compact ? 384 : 512
  const water = new Reflector(new T.PlaneGeometry(2 * pool.rx - 0.5, 2 * pool.rz - 0.5), {
    textureWidth: res,
    textureHeight: res * 0.75,
    clipBias: 0.001,
    multisample: 0,
  })
  water.camera.layers.enable(1)
  water.camera.layers.enable(4)
  const m = water.material
  Object.assign(m.uniforms, { clock: time, daylight, noiseTexture: { value: mats.pave.normalMap } })
  m.vertexShader =
    `varying vec3 pos;\n` +
    m.vertexShader.replace('vUv =', 'pos=(modelMatrix * vec4(position,1.)).xyz; vUv =')
  m.fragmentShader = `
    varying vec4 vUv;
    varying vec3 pos;
    uniform sampler2D tDiffuse,noiseTexture;
    uniform float clock,daylight;
    void main(){
      vec2 st=pos.xz*vec2(.19,.28);
      vec2 n=texture2D(noiseTexture,st+clock*vec2(.014,.024)).rg+
             texture2D(noiseTexture,st.yx*.62+clock*vec2(.018,-.021)).gr-1.;
      vec2 uv=vUv.xy/vUv.w+n*vec2(.005,.029);
      uv.y+=sin(st.y*110.+st.x*5.+clock*2.)*.001;
      vec3 reflection=texture2D(tDiffuse,uv).rgb;
      float f=pow(1.-max(0.,normalize(cameraPosition-pos).y),3.);
      vec3 base=vec3(.012,.074,.069)*(.13+daylight);
      gl_FragColor=vec4(base*.48+reflection*vec3(.69,.86,.89)*(.48+.65*f),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  water.rotation.x = -PI / 2
  water.position.set(0, 0.064, pool.z)
  scene.add(water)
  // The reflection is projected in world space. A small turn can reuse the
  // last image while the two ripple textures continue to move independently.
  const reflect = water.onBeforeRender
  const previous = new T.Matrix4(),
    projection = new T.Matrix4()
  const lastEye = new T.Vector3(),
    lastRotation = new T.Quaternion()
  const vp = new T.Matrix4(),
    frustum = new T.Frustum()
  const bounds = new T.Box3(
    new T.Vector3(-pool.rx, 0, pool.z - pool.rz),
    new T.Vector3(pool.rx, 0.11, pool.z + pool.rz),
  )
  let lastLight = -1,
    coarse = true
  water.onBeforeRender = function (r, s, c) {
    if (
      c.position.y <= this.position.y ||
      c.position.z < -22 ||
      localPoint(c.position.x, c.position.z)[1] > 22
    )
      return
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse))
    if (!frustum.intersectsBox(bounds)) return
    const moving = fast.value
    if (lastLight >= 0 && projection.equals(c.projectionMatrix)) {
      if (
        moving &&
        abs(lastLight - solarHour.value) < 0.35 &&
        lastEye.distanceToSquared(c.position) < 2.25 &&
        lastRotation.angleTo(c.quaternion) < 0.52
      )
        return
      if (!coarse && previous.equals(c.matrixWorld) && lastLight === solarHour.value) return
    }
    previous.copy(c.matrixWorld)
    projection.copy(c.projectionMatrix)
    lastEye.copy(c.position)
    lastRotation.copy(c.quaternion)
    lastLight = solarHour.value
    coarse = moving
    const level = detail
    try {
      // Ripples and the limited resolution hide small trim in the mirror.
      setDetail(moving ? 2 : 1)
      fast.value = true
      reflect.call(this, r, s, c)
    } finally {
      setDetail(level)
      fast.value = moving
    }
  }
  return water
}
function fretwork() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#d6c9ae'
  ctx.fillRect(0, 0, 256, 256)
  ctx.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 8; i++) {
    ctx.save()
    ctx.translate(128, 128)
    ctx.rotate((i * PI) / 4)
    ctx.beginPath()
    ctx.moveTo(-1, 29)
    ctx.lineTo(-23, 67)
    ctx.lineTo(0, 104)
    ctx.lineTo(23, 67)
    ctx.fill()
    ctx.restore()
  }
  for (let x of [0, 256])
    for (let y of [0, 256]) {
      ctx.beginPath()
      ctx.arc(x, y, 49, 0, TAU)
      ctx.fill()
    }
  ctx.beginPath()
  ctx.arc(128, 128, 13, 0, TAU)
  ctx.fill()
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  surface('carving', 1, { map, alphaTest: 0.45, side: T.DoubleSide })
}
// The pierced stone railing stops on both sides of each of the four bridges.
function balustrade(length) {
  const n = 3
  for (let i = 0; i <= n; i++) {
    const x = length * (i / n - 0.5)
    box('rock', x, 0.81, 0, 0.144, 0.75, 0.154)
    box('stone', x, 1.18, 0, 0.163, 0.064, 0.18)
    post('stone', x, 1.21, 0, 0.082, 0.1, 0.044, 8)
  }
  for (const y of [0.538, 1.111]) box('rock', 0, y, 0, length, 0.11, 0.155)
  for (const s of signs)
    grid('carving', 1, 1, (u, v) => [(u - 0.5) * length, 0.583 + v * 0.478, s * 0.04, u * 6, v, 0, 0, 1])
}

function terrace() {
  const { rx, rz, deckX, deckZ, bridge, rise, run } = pool
  // The pool floor is below the paving. Expose the inner stone steps when
  // dry and keep the same geometry when reflective water is enabled.
  floor('flag', 0, -0.78, 0, 2 * rx, 2 * rz, 0.69, 0.42, 0.01)
  box('blocks', 0, -0.26, 0, 2 * deckX - 0.66, 1.07, 2 * deckZ - 0.66, 0.46)
  box('rock', 0, rise - 0.115, 0, 2 * deckX, 0.21, 2 * deckZ)
  floor('flag', 0, rise, 0, 2 * deckX, 2 * deckZ, 1.21, 0.38, 0.016)
  for (let i = 0; i < 4; i++) {
    const d = i % 2 ? deckX : deckZ,
      w = i % 2 ? deckZ : deckX
    const edge = i % 2 ? rx : rz,
      side = i % 2 ? rz : rx
    at(0, 0, 0, (i * PI) / 2, () => {
      for (let j = 0; j < 4; j++) {
        const inset = j * 0.31,
          top = 0.145 - j * 0.235
        box(
          'blocks',
          0.155,
          (top - 0.8) / 2,
          edge - inset - 0.155,
          2 * (side - inset) - 0.31,
          top + 0.8,
          0.31,
          1.01 - j * 0.091,
        )
        // Each run includes the corner to its right to avoid coplanar faces.
        box(
          'rock',
          0.155,
          top - 0.017,
          edge - inset - 0.155,
          2 * (side - inset) - 0.31,
          0.054,
          0.31,
          1.15 - j * 0.112,
        )
      }
      // Narrow strips of ground between the coping and the cobbled walk.
      const gap = bridge + 0.12
      for (const s of signs) {
        const strip = side + (s > 0 ? 0.49 : 0) - gap
        const mid = s * (gap + strip / 2)
        floor('grass', mid, 0.024, edge + 0.196, strip, 0.39, 0.39, 0.24)
        box('stone', mid, 0.046, edge + 0.438, strip, 0.098, 0.11, 1.04)
      }
      // Recessed footlights leave the stone railing unobstructed in daylight.
      const ledge = w - 0.54
      box('iron', ledge, 0.162, d - 0.26, 0.28, 0.121, 0.18)
      box('lit', ledge, 0.15, d - 0.164, 0.235, 0.071, 0.015)
      lamps.push([...world(ledge, 0.22, d + 0.12), 0.86])
      const length = w - bridge - 0.22
      for (const s of signs) at(s * (bridge + 0.12 + length / 2), 0, d - 0.12, 0, () => balustrade(length))
      const len = edge - d + 0.04
      box('rock', 0, rise - 0.111, d + len * 0.5, 2 * bridge, 0.2, len, 0.98, 0.47)
      floor('flag', 0, rise, d + len * 0.5, 2 * bridge, len, 1.19, 0.37, 0.012)
      for (let j = 0; j < 2; j++) {
        const h = (rise * (2 - j)) / 3
        box(
          'stone',
          0,
          h / 2,
          edge + 0.04 + ((j + 0.5) * run) / 3,
          2 * bridge + 0.15,
          h,
          run / 3 + 0.004,
          1.19,
        )
      }
    })
  }
}

function grassBed(s) {
  const { inner, outer, north, south, bevel } = lawn
  // A short diagonal at the rear keeps the approach to the stone stairs open.
  for (const [a, b] of [
    [north, north + bevel],
    [north + bevel, south],
  ]) {
    grid(
      'grass',
      12,
      Math.ceil((b - a) * 2),
      (u, v) => {
        const z = b - (b - a) * v,
          k = insetAt(z)
        const x = (u - 0.5) * (outer - inner - 2 * k) + (s * (outer + inner)) / 2
        return [x, 0.091, z, x, -z, 0, 1, 0]
      },
      0.94,
    )
  }
  const corners = [
    [inner, south],
    [outer, south],
    [outer, north + bevel],
    [outer - bevel, north],
    [inner + bevel, north],
    [inner, north + bevel],
  ]
  for (const [i, [x, z]] of corners.entries()) {
    const [u, v] = corners[(i + 1) % corners.length]
    const length = Math.hypot(u - x, v - z)
    at((s * (u + x)) / 2, 0, (v + z) / 2, Math.atan2(z - v, s * (u - x)), () => {
      box('stone', 0, 0.058, 0, length + 0.035, 0.143, 0.135, 0.88)
      for (const y of [0.154, 0.22]) box('wood', 0, y, 0, length, 0.032, 0.027, 0.8)
      const count = Math.ceil(length / 0.85)
      for (let k = 0; k < count; k++) post('wood', length * (k / count - 0.5), 0.09, 0, 0.026, 0.19, 0.018, 5)
    })
  }
}
export function ground(compact) {
  fretwork()
  const { rx, rz, z } = pool
  for (const s of signs) {
    floor(
      'pave',
      (s * (halfWidth + rx)) / 2,
      0,
      0,
      halfWidth - rx + 0.024,
      halfLength * 2 + 0.04,
      1.14,
      0.19,
      0.041,
    )
    const end = z + s * rz
    floor('pave', 0, 0, (s * halfLength + end) / 2, 2 * rx, halfLength - s * end + 0.042, 1.14, 0.19, 0.041)
    grassBed(s)
    for (const [x, z] of lights) streetLight(s * x, 0, z)
    // Shallow stone steps in front of the ground-floor arcades.
    box('blocks', 0, 0.079, s * (halfLength - 0.52), halfWidth * 2, 0.165, 0.29)
    const endZ = s < 0 ? mouth.north : halfLength - 0.665
    const startZ = -halfLength + 0.665
    box('blocks', s * (halfWidth - 0.52), 0.079, (endZ + startZ) / 2, 0.29, 0.165, endZ - startZ)
  }
  for (const [x, z] of trees) {
    post('blocks', x, 0, z, 0.674, 0.13, 0.681, 12)
    post('grass', x, 0.13, z, 0.556, 0.01, 0.561, 12, 0.61)
  }
  at(0, 0, z, 0, terrace)
  let water
  return (filled) => {
    if (filled && !water) water = pond(compact)
    if (water) water.visible = filled
  }
}

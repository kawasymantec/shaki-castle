import { localPoint } from './approach-plan.js'
import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import {
  PI,
  TAU,
  abs,
  sin,
  cos,
  max,
  rand,
  at,
  world,
  grid,
  box,
  face,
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
import { streetLight, lamp } from './court.js'
const signs = [-1, 1]
export const daylight = { value: 1 },
  solarHour = { value: 0 }

function pond(compact) {
  const res = compact ? 384 : 512
  const water = new Reflector(new T.PlaneGeometry(13, 10), {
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
  water.position.y = 0.097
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
  const bounds = new T.Box3(new T.Vector3(-6.5, 0, -5), new T.Vector3(6.5, 0.11, 5))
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
function balustrade() {
  for (let x of [-0.99, 0, 0.99]) {
    box('rock', x, 0.89, 0, 0.162, 0.77, 0.164)
    box('stone', x, 1.26, 0, 0.18, 0.062, 0.18)
    post('stone', x, 1.29, 0, 0.088, 0.094, 0.044, 8)
  }
  for (let y of [0.64, 1.17]) box('rock', 0, y, 0, 2, 0.11, 0.15)
  for (let s of signs)
    grid('carving', 1, 1, (u, v) => [u * 2 - 1, v * 0.47 + 0.66, s * 0.044, u * 4, v, 0, 0, 1])
}
function bench() {
  for (let x of [-0.89, 0.89]) {
    for (let z of [-0.18, 0.18]) post('iron', x, 0.51, z, 0.044, 0.49, 0.033, 8)
    box('iron', x, 0.966, 0, 0.072, 0.064, 0.52)
    post('iron', x, 0.97, -0.23, 0.037, 0.45, 0.037)
  }
  for (let i = -2; i <= 2; i++) box('wood', 0, 1, i * 0.105, 2.22, 0.054, 0.099, 1.5)
  for (let i = 0; i < 3; i++) box('wood', 0, 1.201 + 0.11 * i, -0.222, 2.21, 0.095, 0.05, 1.48)
}
function terrace() {
  box('blocks', 0, 0.231, 0, 5.91, 0.46, 4.89, 0.61)
  box('rock', 0, 0.425, 0, 6.4, 0.19, 5.4)
  floor('flag', 0, 0.53, 0, 6.39, 5.39, 1.32, 0.37, 0.02)
  for (let i = 0; i < 4; i++) {
    const d = i % 2 ? 3.2 : 2.7,
      w = i % 2 ? 2.7 : 3.2,
      len = i % 2 ? 3.59 : 2.62
    at(0, 0, 0, (i * PI) / 2, () => {
      for (let s of signs) at(s * (w - 1.11), 0, d - 0.136, 0, balustrade)
      box('rock', 0, 0.422, d + len / 2, 1.86, 0.193, len, 0.99, 0.55)
      floor('flag', 0, 0.53, d + len / 2, 1.85, len, 1.36, 0.32, 0.012)
      for (let j = 0; j < 3; j++)
        box('rock', 0, 0.185 - j * 0.065, d + len + 0.17 + j * 0.32, 2.06, 0.379 - j * 0.13, 0.33)
    })
  }
  for (let s of signs) at(s * 2.65, 0, -1.21, (-s * PI) / 2, bench)
}
export function ground(compact) {
  pond(compact)
  fretwork()
  for (const s of signs) {
    floor('pave', 10.29 * s, 0, 0, 7.48, 36.1, 1.13, 0.177, 0.05)
    floor('pave', 0, 0, 11.5 * s, 13.1, 13, 1.1, 0.19, 0.05)
    box('blocks', s * 6.62, 0.102, 0, 0.35, 0.21, 10.66, 1.32, 0.52)
    box('blocks', 0, 0.102, s * 5.16, 13, 0.21, 0.34, 1.32, 0.52)
    for (let j of signs) {
      box('blocks', j * 4.2, 0.06, 10.8 * s, 5.91, 0.127, 9.41, 1.11)
      floor('grass', j * 4.2, 0.14, 10.8 * s, 5.61, 9.09, 1.32, 0.63)
      box('stone', j * 9.44, 0.077, 17.55 * s, 4.01, 0.165, 0.73)
      box('rock', j * 13.5, 0.08, 9.96 * s, 0.64, 0.18, 3.3)
      streetLight(7.416 * j, 0, s * 5.8)
      streetLight((s === j ? 9.76 : 7.46) * j, 0, s * 14.92)
    }
    box('stone', 0, 0.07, s * 17.54, 3.59, 0.159, 0.87)
    box('stone', s * 13.47, 0.07, 0, 0.77, 0.16, 3.64)
  }
  terrace()
  for (let s of signs) for (let j of signs) lamp(s * 3.07, 1.476, 2.563 * j, 0.54, 1.36)
}

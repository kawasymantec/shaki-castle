import { gateLeaves, approach } from './approach.js'
import { pollen } from './air.js'
import { crafts } from './crafts.js'
import { compositor } from './post.js'
import { door, hingeZ } from './cellar-plan.js'
import { doorPanel, dungeon, stairwell } from './cells.js'
import { plants } from './plants.js'
import * as T from 'three'
import { inGateFrame, worldPoint, localPoint, wicket, hallEntry, hallExit } from './approach-plan.js'
import {
  at,
  scene,
  loadMaterials,
  finish,
  time,
  setDetail,
  inCellar,
  inApproach,
  movingPanel,
  fast,
} from './build.js'
import { createQuality } from './quality.js'
import { buildPassage } from './passage.js'
import { gatehouse } from './vestibule.js'
import { architecture } from './court.js'
import { ground } from './garden.js'
import { sky, light, halos } from './light.js'
import { initUI, advance, updateHud, state } from './ui.js'
import { move, player as p, advanceDoor, doorState, tour, advanceTour } from './navigation.js'
import { listen } from './audio.js'

const canvas = document.querySelector('canvas')
function showError(message) {
  const overlay = document.querySelector('#loading')
  document.body.removeAttribute('data-ready')
  overlay.querySelector('span').textContent = message
  overlay.querySelector('div').hidden = true
}
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  showError('描画が中断されました。ページを再読み込みしてください。')
})
canvas.addEventListener('webglcontextcreationerror', () =>
  showError('WebGL 2 が利用できるブラウザーで開いてください。'),
)
const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
const gl = renderer.getContext()
const dbg = gl.getExtension('WEBGL_debug_renderer_info')
const slow = /SwiftShader|llvmpipe|software rasterizer/i.test(
  dbg && gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL),
)
renderer.toneMapping = T.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.05
const camera = new T.PerspectiveCamera(64, innerWidth / innerHeight, 0.05, 320)
camera.layers.enable(1)
const entrance = new T.Box3(new T.Vector3(-1.9, -0.25, -22.3), new T.Vector3(1.9, 4.65, -21.2))
const [wx, wz] = worldPoint(wicket.x, wicket.z)
const wicketView = new T.Box3(
  new T.Vector3(wx - 0.83, 0.3, wz - 0.83),
  new T.Vector3(wx + 0.83, 2.68, wz + 0.83),
)
const vp = new T.Matrix4(),
  frustum = new T.Frustum()
const draw = compositor(renderer, scene, camera)
const small = matchMedia('(pointer:coarse)').matches
const compact = slow || small
const quality = createQuality(slow, small)
// A wider lens inside the vestibule keeps the water and the dome's
// spring line in view. Blend smoothly as the visitor crosses either arch.
let normalFov
function lens(depth) {
  const wide =
    T.MathUtils.smoothstep(depth, hallExit - 0.86, hallExit + 1.46) *
    (1 - T.MathUtils.smoothstep(depth, hallEntry - 0.46, hallEntry + 1.56))
  const fov = T.MathUtils.lerp(normalFov, 78 + 11 * T.MathUtils.smoothstep(p.pitch, 0.35, 0.83), wide)
  if (camera.fov !== fov) {
    camera.fov = fov
    camera.updateProjectionMatrix()
  }
}
function resize() {
  camera.aspect = innerWidth / innerHeight
  normalFov = T.MathUtils.clamp(63 + Math.max(1.38 - camera.aspect, 0) * 15, 63, 81)
  camera.updateProjectionMatrix()
  state.moved = state.instant = true
}
resize()
addEventListener('resize', resize)
function resolution({ pixels, maxRatio }) {
  const ratio = Math.min(devicePixelRatio, maxRatio, Math.sqrt(pixels / (innerWidth * innerHeight)))
  const w = Math.max(1, Math.floor(innerWidth * ratio)),
    h = Math.max(1, Math.floor(innerHeight * ratio))
  if (w !== renderer.domElement.width || h !== renderer.domElement.height) renderer.setSize(w, h, false)
}
try {
  await Promise.all([loadMaterials(compact), sky(renderer, compact)])
} catch (err) {
  showError('素材を読み込めませんでした。再読み込みしてください。')
  throw err
}
architecture()
inGateFrame(at, gatehouse)
buildPassage()
inCellar(stairwell, dungeon, doorPanel)
const setWater = ground(compact)
plants()
crafts()
inGateFrame(at, gateLeaves)
inApproach(() => inGateFrame(at, approach))
finish()
const hinge = new T.Group()
hinge.position.set(door.x, 0, hingeZ)
movingPanel.position.copy(hinge.position).negate()
hinge.add(movingPanel)
scene.add(hinge)
halos()
pollen()
initUI(setWater)

let padActive = false
window.addEventListener('gamepadconnected', () => (padActive = true))
window.addEventListener('gamepaddisconnected', () => (padActive = false))
let last = performance.now(),
  walking = 0,
  still = 0,
  refine = false,
  coarseShadow = false
let eye = p.floor + 1.64
const key = (a, b) => (state.keys.has(a) || state.keys.has(b) ? 1 : 0)
function frame(now) {
  if (document.hidden) {
    requestAnimationFrame(frame)
    return
  }
  const dt = T.MathUtils.clamp((now - last) * 0.001, 0, slow ? 0.21 : 0.1)
  last = now
  advance(dt)
  if (advanceDoor(dt)) state.moved = true
  hinge.rotation.y = (-Math.PI / 2) * T.MathUtils.smoothstep(doorState.progress, 0, 1)
  let f = key('KeyW', 'ArrowUp') - key('KeyS', 'ArrowDown') + state.touchY
  let r = key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft') + state.touchX
  if (!state.modal && padActive) {
    const pad = navigator.getGamepads?.()[0]
    if (pad?.mapping === 'standard') {
      const axis = (i) => (Math.sign(pad.axes[i]) * Math.max(0, Math.abs(pad.axes[i]) - 0.16)) / 0.84
      f -= axis(1)
      r += axis(0)
      if (axis(2) || axis(3)) {
        tour.active = false
        p.yaw += axis(2) * 2.29 * dt
        p.pitch = T.MathUtils.clamp(p.pitch - axis(3) * 1.75 * dt, -1.45, 1.46)
        state.moved = true
      }
    }
  }
  if (f || r) tour.active = false
  const guided = tour.active && !state.modal
  const moving = guided || !!(f || r)
  if (guided) {
    advanceTour(dt)
    state.moved = true
  } else if (moving) {
    const speed = ((key('ShiftLeft', 'ShiftRight') ? 5.4 : 2.89) * dt) / Math.max(Math.hypot(f, r), 1)
    const a = Math.sin(p.yaw),
      b = Math.cos(p.yaw)
    move((a * f + b * r) * speed, (a * r - b * f) * speed)
    walking += speed
    state.moved = true
  }
  const goal = p.floor + 1.64
  eye = state.instant ? goal : T.MathUtils.damp(eye, goal, 18, dt)
  if (Math.abs(eye - goal) > 0.004) state.moved = true
  if (state.moved || state.lighting) {
    still = now
    refine = !state.instant
  }
  time.value = now * 0.001
  listen(time.value)
  const motion = refine && now - still < (compact ? 460 : 320)
  // In auto and light modes a still frame can stay on screen indefinitely.
  const animate = state.quality === 'high' && !slow && !state.modal && now - frame.drawn > 45
  const refresh = state.moved || state.lighting || (refine && !motion) || (animate && !motion)
  if (refresh) {
    const q = quality(motion, state.quality, now)
    const [lateral, depth] = localPoint(p.x, p.z)
    lens(depth)
    if (state.lighting || (!motion && refine) || depth > hallExit - 0.5 !== light.outside) {
      light(state.hour, renderer, motion ? (compact || q.cheap ? 0.15 : 0.055) : 0, depth > hallExit - 0.5)
    }
    if (!motion && coarseShadow) renderer.shadowMap.needsUpdate = true
    if (renderer.shadowMap.needsUpdate) coarseShadow = motion
    const bob = moving && !guided ? Math.sin(walking * 7.6) * 0.022 : 0
    camera.position.set(p.x, eye + bob, p.z)
    camera.rotation.set(p.pitch, -p.yaw, 0, 'YXZ')
    updateHud()
    // Layer 1 (the stairwell) stays visible from both sides. The first
    // floor cuts off sightlines from the south half of the courtyard to
    // the bottom arch. The covered rooms never cast shadows above ground.
    camera.layers.enable(0)
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    // Keep the view through the wicket even when looking back from the court.
    const aligned = depth > 22 || (depth > 0 && Math.abs(lateral - wicket.x) < 1.6 + (30 - depth) * 0.31)
    const seesStreet = depth > 29 || (aligned && frustum.intersectsBox(wicketView))
    if (seesStreet || (renderer.shadowMap.needsUpdate && p.z > -21)) camera.layers.enable(3)
    else camera.layers.disable(3)
    camera.layers.enable(2)
    if (p.z >= 0 && p.floor < 1) {
      camera.layers.disable(2)
    } else if (p.z > -21 || (p.z < -22.5 && !renderer.shadowMap.needsUpdate)) {
      if (!frustum.intersectsBox(entrance)) camera.layers.disable(p.z > -21 ? 2 : 0)
    }
    // From outside the gate, the vestibule hides the courtyard foliage.
    if (camera.layers.isEnabled(0) && (depth < 29 || (renderer.shadowMap.needsUpdate && !light.outside)))
      camera.layers.enable(4)
    else camera.layers.disable(4)
    fast.value = motion
    setDetail(q.detail)
    resolution(q)
    draw(motion, q)
    state.lighting = state.moved = state.instant = false
    frame.drawn = now
    if (!motion) refine = false
    if (moving) refine = true
  }
  requestAnimationFrame(frame)
}
frame(performance.now())
requestAnimationFrame(() => (document.body.dataset.ready = 'true'))

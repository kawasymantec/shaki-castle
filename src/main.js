import { pollen } from './air.js'
import { crafts } from './crafts.js'
import { compositor } from './post.js'
import { dungeon } from './cells.js'
import { plants } from './plants.js'
import * as T from 'three'
import { scene, loadMaterials, finish, time, setMotion } from './build.js'
import { architecture } from './court.js'
import { ground } from './garden.js'
import { sky, light, halos } from './light.js'
import { initUI, advance, updateHud, state } from './ui.js'
import { move, player as p } from './navigation.js'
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
const slow = dbg && /SwiftShader|llvmpipe/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
renderer.toneMapping = T.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.05
const camera = new T.PerspectiveCamera(64, innerWidth / innerHeight, 0.05, 320)
renderer.setSize(innerWidth, innerHeight, false)
renderer.info.autoReset = false
const draw = compositor(renderer, scene, camera, slow)
const small = matchMedia('(pointer:coarse)').matches
function resize() {
  camera.aspect = innerWidth / innerHeight
  camera.fov = T.MathUtils.clamp(63 + Math.max(1.38 - camera.aspect, 0) * 15, 63, 81)
  camera.updateProjectionMatrix()
  state.moved = state.instant = true
}
resize()
addEventListener('resize', resize)
function resolution(motion) {
  const maxPixels = motion
    ? slow
      ? 194000
      : small
        ? 760000
        : 1620000
    : small
      ? 1740000
      : slow
        ? 1690000
        : 3560000
  const ratio = Math.min(
    devicePixelRatio * (slow ? 1 : motion ? 1 : 1.21),
    Math.sqrt(maxPixels / (innerWidth * innerHeight)),
  )
  const w = Math.floor(innerWidth * ratio),
    h = Math.floor(innerHeight * ratio)
  if (w !== renderer.domElement.width || h !== renderer.domElement.height) renderer.setSize(w, h, false)
}
try {
  await Promise.all([loadMaterials(), sky(renderer, slow)])
} catch (err) {
  showError('素材を読み込めませんでした。再読み込みしてください。')
  throw err
}
architecture()
dungeon()
ground(slow)
plants()
crafts()
finish()
halos()
pollen()
initUI()

let padActive = false
window.addEventListener('gamepadconnected', () => (padActive = true))
window.addEventListener('gamepaddisconnected', () => (padActive = false))
let last = performance.now(),
  walking = 0,
  still = 0,
  refine = false
let eye = p.floor + 1.64
const key = (a, b) => (state.keys.has(a) || state.keys.has(b) ? 1 : 0)
function frame(now) {
  if (document.hidden) {
    requestAnimationFrame(frame)
    return
  }
  const dt = Math.min((now - last) * 0.001, slow ? 0.21 : 0.085)
  last = now
  advance(dt)
  let f = key('KeyW', 'ArrowUp') - key('KeyS', 'ArrowDown') + state.touchY
  let r = key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft') + state.touchX
  if (!state.modal && padActive) {
    const pad = navigator.getGamepads?.()[0]
    if (pad?.mapping === 'standard') {
      const axis = (i) => (Math.sign(pad.axes[i]) * Math.max(0, Math.abs(pad.axes[i]) - 0.16)) / 0.84
      f -= axis(1)
      r += axis(0)
      if (axis(2) || axis(3)) {
        p.yaw += axis(2) * 2.29 * dt
        p.pitch = T.MathUtils.clamp(p.pitch - axis(3) * 1.75 * dt, -1.45, 1.46)
        state.moved = true
      }
    }
  }
  const moving = !!(f || r)
  if (moving) {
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
  const motion = refine && now - still < 245
  const refresh =
    state.moved || state.lighting || (refine && !motion) || (!slow && !state.modal && now - frame.drawn > 30)
  if (refresh) {
    if (state.lighting) light(state.hour, renderer)
    if (!motion && refine && slow) renderer.shadowMap.needsUpdate = true
    const bob = moving ? Math.sin(walking * 7.6) * 0.022 : 0
    camera.position.set(p.x, eye + bob, p.z)
    camera.rotation.set(p.pitch, -p.yaw, 0, 'YXZ')
    updateHud()
    setMotion(slow && motion)
    resolution(motion)
    renderer.info.reset()
    draw(slow && motion)
    state.lighting = state.moved = state.instant = false
    frame.drawn = now
    if (!motion) refine = false
    if (moving) refine = true
  }
  requestAnimationFrame(frame)
}
frame(performance.now())
requestAnimationFrame(() => (document.body.dataset.ready = 'true'))

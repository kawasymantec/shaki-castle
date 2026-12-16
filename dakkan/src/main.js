import { loadPeople } from './people.js'
import { gateLeaves, approach } from './approach.js'
import { pollen } from './air.js'
import { crafts } from './crafts.js'
import { compositor } from './post.js'
import { createNightVision } from './night-vision.js'
import { door, hingeZ, prisonRoom } from './cellar-plan.js'
import { doorPanel, dungeon, updateGrilles } from './cells.js'
import { stairwell, descent, leaf } from './descent.js'
import { gate, aisle, doubleDoor, advanceGate, jailPoint } from './descent-plan.js'
import { plants } from './plants.js'
import * as T from 'three'
import { inGateFrame, worldPoint, localPoint, wicket, hallEntry, hallExit } from './approach-plan.js'
import {
  at,
  scene,
  loadMaterials,
  texture,
  finish,
  time,
  setDetail,
  inCellar,
  inApproach,
  inGate,
  prepareView,
  movingPanel,
  gatePanels,
  softShadows,
} from './build.js'
import { createQuality } from './quality.js'
import { buildPassage } from './passage.js'
import { gatehouse } from './vestibule.js'
import { architecture } from './court.js'
import { ground } from './garden.js'
import { watchRoom } from './watch-room.js'
import { advanceWatchDoor, room as watchPlan } from './watch-plan.js'
import { sky, light, halos } from './light.js'
import { run, motion } from './mission.js'
import { createCast } from './cast.js'
import { initUI, advance, updateHud, state, simulate } from './ui.js'
import { player as p, advanceDoor, doorState, createWalkBob } from './navigation.js'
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
const entrance = new T.Box3(
  new T.Vector3(gate.x - gate.half - 0.14, 0, gate.z - 0.16),
  new T.Vector3(gate.x + gate.half + 0.14, 3.1, gate.z + 0.51),
)
const [wx, wz] = worldPoint(wicket.x, wicket.z)
const wicketView = new T.Box3(
  new T.Vector3(wx - 0.83, 0.3, wz - 0.83),
  new T.Vector3(wx + 0.83, 2.68, wz + 0.83),
)
const vp = new T.Matrix4(),
  frustum = new T.Frustum()
const draw = compositor(renderer, scene, camera)
const vision = createNightVision()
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
  const doorway =
    Math.abs(p.x - watchPlan.x) < watchPlan.half && p.floor < 1
      ? T.MathUtils.smoothstep(p.z, watchPlan.front - 0.76, watchPlan.front + 0.1)
      : 0
  const portrait = T.MathUtils.clamp((2 * Math.atan(0.69 / camera.aspect) * 180) / Math.PI, normalFov, 113)
  const fov =
    T.MathUtils.lerp(normalFov, 78 + 11 * T.MathUtils.smoothstep(p.pitch, 0.35, 0.83), wide) +
    (Math.max(portrait, 72) - normalFov) * doorway
  if (camera.fov !== fov) {
    camera.fov = fov
    camera.updateProjectionMatrix()
  }
}
function resize() {
  camera.aspect = innerWidth / innerHeight
  normalFov = T.MathUtils.clamp(63 + Math.max(1.38 - camera.aspect, 0) * 15, 63, 81)
  camera.updateProjectionMatrix()
  state.moved = true
}
resize()
addEventListener('resize', resize)
function resolution({ pixels, maxRatio }) {
  const ratio = Math.min(devicePixelRatio, maxRatio, Math.sqrt(pixels / (innerWidth * innerHeight)))
  const w = Math.max(1, Math.floor(innerWidth * ratio)),
    h = Math.max(1, Math.floor(innerHeight * ratio))
  if (w !== renderer.domElement.width || h !== renderer.domElement.height) renderer.setSize(w, h, false)
}
let stills
try {
  ;[stills] = await Promise.all([
    texture('monitors.webp'),
    loadMaterials(compact),
    sky(renderer, compact),
    loadPeople(),
  ])
} catch (err) {
  showError('素材を読み込めませんでした。再読み込みしてください。')
  throw err
}
architecture()
inGate(() => {
  inGateFrame(at, gatehouse)
  buildPassage()
})
inCellar(stairwell, dungeon, doorPanel, descent, leaf)
const setWater = ground(compact)
plants()
crafts()
inGate(() => inGateFrame(at, gateLeaves))
inApproach(() => inGateFrame(at, approach))
finish()
const watch = watchRoom(stills)
const hinge = new T.Group()
const [hx, hz] = jailPoint(door.x, hingeZ)
hinge.position.set(hx, 0, hz)
movingPanel.position.copy(hinge.position).negate()
hinge.add(movingPanel)
scene.add(hinge)
const doubleHinges = gatePanels.map((panel, i) => {
  const pivot = new T.Group()
  pivot.position.set(gate.x + (2 * i - 1) * gate.half, 0, gate.z)
  panel.position.copy(pivot.position).negate()
  pivot.add(panel)
  scene.add(pivot)
  return pivot
})
halos()
pollen()
const cast = createCast()
initUI(setWater)

let padActive = false
window.addEventListener('gamepadconnected', () => (padActive = true))
window.addEventListener('gamepaddisconnected', () => (padActive = false))
let last = performance.now()
let profile,
  deferredShadow = false
let eye = p.floor + 1.64
const walkBob = createWalkBob()
let bob = 0
let adapting = false
const key = (a, b) => (state.keys.has(a) || state.keys.has(b) ? 1 : 0)
function frame(now) {
  if (document.hidden) {
    requestAnimationFrame(frame)
    return
  }
  const dt = T.MathUtils.clamp((now - last) * 0.001, 0, slow ? 0.21 : 0.1)
  last = now
  advance(dt)
  if (advanceDoor(state.modal ? 0 : dt)) state.moved = true
  if (advanceGate(state.modal ? 0 : dt)) state.moved = true
  if (advanceWatchDoor(state.modal ? 0 : dt)) state.moved = true
  hinge.rotation.y = (-Math.PI / 2) * T.MathUtils.smoothstep(doorState.progress, 0, 1)
  let f = key('KeyW', 'ArrowUp') - key('KeyS', 'ArrowDown') + state.touchY
  let r = Number(state.keys.has('KeyD')) - Number(state.keys.has('KeyA')) + state.touchX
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
  if (state.modal) f = r = 0
  let walked = 0
  if (f || r) {
    const speed = ((run.crouch ? 1.71 : 3.06) * dt) / Math.max(Math.hypot(f, r), 1)
    const a = Math.sin(p.yaw),
      b = Math.cos(p.yaw)
    const { x, z } = p
    motion((a * f + b * r) * speed, (a * r - b * f) * speed)
    walked = Math.hypot(p.x - x, p.z - z)
  }
  const gateTurn = (Math.PI / 2) * T.MathUtils.smoothstep(doubleDoor.progress, 0, 1)
  doubleHinges[0].rotation.y = gateTurn
  doubleHinges[1].rotation.y = -gateTurn
  simulate(dt, walked)
  if (!state.modal || state.moved) cast(state.modal ? 0 : dt)
  const previousBob = bob
  bob = walkBob(walked, dt, state.instant)
  state.moved ||= walked > 0 || bob !== previousBob
  if (state.moved || adapting) adapting = vision.update(p, dt, state.instant)
  const goal = p.floor + 1.64 - run.eye * 0.69
  eye = state.instant ? goal : T.MathUtils.damp(eye, goal, 18, dt)
  if (Math.abs(eye - goal) > 0.004) state.moved = true
  listen(now * 0.001)
  // Keep environmental motion on its own clock. Resuming input after a long
  // pause must not jump to a different wave or wind phase.
  const continuous = state.quality === 'high' && !slow
  if ((continuous || state.playing) && !state.modal) time.value += dt
  // A static view needs no follow-up frame. High retains the wind and ripples.
  const animate = continuous && !state.modal && now - frame.drawn > 45
  if (state.moved || state.lighting || animate || adapting) {
    const q = quality(state.quality)
    if (q !== profile) {
      setDetail(q.detail)
      softShadows.value = q.effects === 2
      renderer.shadowMap.needsUpdate = true
      profile = q
    }
    const [lateral, depth] = localPoint(p.x, p.z)
    lens(depth)
    const outside = depth > hallExit - 0.5
    if (state.lighting || outside !== light.outside) {
      const interval = state.playing ? (compact ? 0.15 : 0.055) : 0
      light(state.hour, renderer, interval, outside)
    }
    camera.position.set(p.x, eye + bob, p.z)
    camera.rotation.set(p.pitch, -p.yaw, 0, 'YXZ')
    updateHud()
    // Layer 1 (the stairwell) stays visible from both sides. The first
    // floor cuts off sightlines from the south half of the courtyard to
    // the bottom arch. The covered rooms never cast shadows above ground.
    camera.layers.set(0)
    camera.layers.enable(1)
    camera.layers.enable(5)
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    const inCells = !!prisonRoom(p.x, p.z)
    const seesStairs =
      !inCells && (p.z > gate.z || Math.abs(p.x - gate.x) < aisle + 1.4) && frustum.intersectsBox(entrance)
    const underground = inCells || (p.z < -22.5 && !seesStairs)
    // Below the stairs there is no direct sunlight. Defer any number of
    // time changes to a single shadow update on the way back out.
    if (underground && frame.drawn !== undefined) {
      deferredShadow ||= renderer.shadowMap.needsUpdate
      renderer.shadowMap.needsUpdate = false
    } else if (deferredShadow) {
      renderer.shadowMap.needsUpdate = true
      deferredShadow = false
    }
    // Keep the view through the wicket even when looking back from the court.
    const aligned = depth > 22 || (depth > 0 && Math.abs(lateral - wicket.x) < 1.6 + (30 - depth) * 0.31)
    const seesStreet = depth > 29 || (aligned && frustum.intersectsBox(wicketView))
    if (seesStreet || (renderer.shadowMap.needsUpdate && p.z > -21)) camera.layers.enable(3)
    else camera.layers.disable(3)
    camera.layers.enable(2)
    // The double door is opaque. No underground batches are needed
    // while walking the court with both leaves closed.
    if (inCells) {
      camera.layers.disable(0)
      camera.layers.disable(5)
      camera.layers.disable(3)
    } else if ((p.z > gate.z && !doubleDoor.progress) || (p.z >= 0 && p.floor < 1)) {
      camera.layers.disable(2)
    } else if (p.z > -21 || (p.z < -22.5 && !renderer.shadowMap.needsUpdate)) {
      if (!seesStairs) {
        camera.layers.disable(p.z > -21 ? 2 : 0)
        if (p.z <= -21) camera.layers.disable(5)
      }
    }
    // From outside the gate, the vestibule hides the courtyard foliage.
    if (camera.layers.isEnabled(0) && (depth < 29 || (renderer.shadowMap.needsUpdate && !light.outside)))
      camera.layers.enable(4)
    else camera.layers.disable(4)
    if (inCells) updateGrilles(p, !run.back, run.back)
    watch.update(camera, frustum, p, state.hour, renderer.shadowMap.needsUpdate)
    prepareView(camera, frustum, renderer.shadowMap.needsUpdate, depth)
    resolution(q)
    draw(q, vision, frustum)
    state.lighting = state.moved = state.instant = false
    frame.drawn = now
  }
  requestAnimationFrame(frame)
}
frame(performance.now())
requestAnimationFrame(() => (document.body.dataset.ready = 'true'))

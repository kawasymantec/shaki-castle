import { sling, solveArm } from './patrol-costume.js'
import * as T from 'three'
import { scene, texture } from './build.js'
import { guards, nagi, run } from './mission.js'
import { player } from './navigation.js'
import { angle, wrap, distance } from './field.js'
import { tailor, clamp, sin, cos, both } from './rig.js'
import { uniform } from './wardrobe.js'
import { head } from './heads.js'

// Keep the rescue reaction brief. The following pose is quieter, and
// either companion being spotted interrupts the smile.
export function nagiExpression(g, mission) {
  const since = g.rescuedAt == null ? Infinity : mission.seconds - g.rescuedAt
  const relief = T.MathUtils.smoothstep(since, 0.05, 0.85) * (1 - T.MathUtils.smoothstep(since, 2.1, 4.8))
  const threat = Math.max(mission.watch?.visibleTarget ? 0.68 : 0, clamp((mission.alert - 0.08) * 2.4))
  const calm = !mission.back ? 0.1 : g.walking ? 0.27 : 0.56 + 0.055 * sin(mission.seconds * 1.45)
  return {
    smile: (calm + (1 - calm) * relief) * (1 - threat),
    brow: (mission.back ? 0 : 0.12) + 0.49 * threat,
    nod: since < 1.65 ? 0.106 * (1 - threat) * sin((Math.PI * since) / 1.65) ** 4 : 0,
  }
}

let atlas
export async function loadPeople() {
  atlas = await Promise.all(['guard', 'nagi', 'portraits', 'patrol'].map((f) => texture(f + '.webp')))
  for (const a of atlas) a.anisotropy = 4
}
function material(map, lantern, roughness, r) {
  const m = new T.MeshStandardMaterial({ map, vertexColors: true, roughness, side: T.DoubleSide })
  const companion = r?.smile.length > 0
  m.customProgramCacheKey = () => (companion ? 'cast-nagi' : r ? 'cast-face-3' : 'cast-cloth-3')
  m.onBeforeCompile = (s) => {
    if (r) {
      s.uniforms.eyes = { value: r.irises }
      s.uniforms.eyeScale = { value: r.eyeScale }
      s.uniforms.glance = { value: r.glance }
      s.fragmentShader =
        'uniform vec2 eyes[2], eyeScale, glance;\n' +
        s.fragmentShader.replace(
          '#include <map_fragment>',
          `
        // A tiny independent saccade. The skin at the eyelid stays fixed.
        vec2 a=(vMapUv-eyes[0])*eyeScale;
        vec2 b=(vMapUv-eyes[1])*eyeScale;
        vec2 q=dot(a,a)<dot(b,b)?a:b;
        float aperture=1.-smoothstep(.48,1., length(q/vec2(41.,16.)));
        vec2 offset=aperture*glance;
        vec4 faceColor=texture2D(map, vMapUv+offset/eyeScale);
        float catchlight=1.-smoothstep(.45,3.25,length(q+offset-vec2(-4.,4.)));
        diffuseColor *= faceColor;
        diffuseColor.rgb+=catchlight*vec3(.24,.22,.18);
      `,
        )
    }
    s.uniforms.lantern = lantern
    if (companion) {
      // The portrait already contains occlusion under the brows. Give the
      // skin a broad bounce light to avoid shading those recesses twice.
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `vec3 bounce=mix(vec3(.42,.54,.72),vec3(1.5,1.34,1.12),lantern);
         outgoingLight=mix(outgoingLight,diffuseColor.rgb*bounce,.48);
         #include <opaque_fragment>`,
      )
    }
    s.fragmentShader =
      'uniform float lantern;\n' +
      s.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
   vec3 N=inverseTransformDirection(normal,viewMatrix);
   float key=pow(max(0.,dot(N,normalize(vec3(-.52,.63,-.54)))),1.2);
   float fill=max(0.,dot(N,normalize(vec3(.6,.55,.6))));
   float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   vec3 fire=vec3(1.,.63,.32)*(.34+1.68*key+.92*fill+.48*edge);
   vec3 dusk=vec3(.26,.3,.35)+edge*vec3(.17,.34,.63);
   totalEmissiveRadiance+=diffuseColor.rgb*mix(dusk,fire,lantern);
 `,
      )
  }
  return m
}
export function person(index, shadow) {
  const friend = index === 5
  const root = new T.Group()
  const r = tailor()
  uniform(r, index)
  head(r, index)
  if (!friend) sling(r, index)
  r.glance = new T.Vector2()
  const b = r.rig
  const lantern = { value: 0 }
  const mesh = r.mesh([
    material(atlas[friend ? 1 : 0], lantern, 0.83),
    material(atlas[r.paired ? 2 : 3], lantern, 0.64, r),
    material(null, lantern, 0.58),
  ])
  mesh.castShadow = false
  root.add(mesh, shadow(1.25, 1.08))
  const feet = both.map(() => shadow(0.33, 0.57))
  root.add(...feet)
  root.traverse((o) => o.layers.set(1))
  root.scale.setScalar([0.993, 0.965, 1.028, 1, 0.98, 0.936][index])
  root.visible = false
  scene.add(root)
  let stride = 0,
    walking = 0,
    bend = 0,
    turn = 0,
    effort = 0,
    bodyYaw = 0,
    listening = 0,
    turnCycle = 0,
    pivotWeight = 0,
    stagger = 0,
    chin = 0,
    attention = 0
  const damp = T.MathUtils.damp
  return (g, dt) => {
    const d = distance(player, g),
      fresh = !root.visible || !dt || root.userData.actor !== g || run.seconds < dt * 1.5
    root.visible = d < (friend ? 22 : 29) && Math.abs(g.floor - player.floor) < 4.55 && (!friend || d > 0.42)
    if (!root.visible) return
    root.userData.actor = g
    if (fresh) {
      bodyYaw = g.yaw
      walking = Number(!!g.walking)
      bend = Number(!!g.low)
      stride = g.stride
      turn = 0
      effort = listening = stagger = pivotWeight = turnCycle = 0
    }
    const lamp = g.floor < -2 ? 1 : clamp((-g.z - 19) * 0.3)
    lantern.value = (friend ? 0.21 : 0.12) + (friend ? 0.79 : 0.88) * lamp
    const time = run.seconds,
      phase = time * 2.78 + index,
      lung = sin(phase),
      pace = friend ? (g.low ? 1.68 : 3.12) : g.pace
    const blink = (time + index * 0.73 + (friend ? 0.38 * sin(time * 0.48) : 0)) % (3.16 + 0.24 * index)
    const weights = mesh.morphTargetInfluences
    weights[0] = clamp(1 - Math.abs(blink - 0.84) / (friend ? 0.114 : 0.094))
    const previous = bodyYaw
    const gaze = friend ? wrap(angle(g, player) - bodyYaw) : wrap(g.gaze - bodyYaw)
    if (friend) {
      const { brow, smile, nod } = nagiExpression(g, run)
      weights[1] = fresh ? brow : damp(weights[1], brow, 9, dt)
      weights[2] = fresh ? smile : damp(weights[2], smile, smile < weights[2] ? 8 : 5, dt)
      // Look up to meet the player's eyes rather than looking through
      // the eyebrows. A crouching player is below her standing eye line.
      const eyes = g.floor + 1.575 - 0.45 * bend
      const pitch = Math.atan2(player.floor + 1.64 - run.eye * 0.69 - eyes, Math.max(d - 0.1, 0.5))
      const aim = clamp(pitch * 0.82, -0.31, 0.26) - nod + 0.026 - 0.06 * walking
      chin = fresh ? aim : damp(chin, aim, 7, dt)
      const lookAside = 0.18 * sin(time * 1.64) * clamp(1.6 * sin(2.1 * time) - 0.58)
      const look = (g.walking ? -0.07 * sin(stride) : clamp(gaze, -0.79, 0.79)) + lookAside
      attention = fresh ? look : damp(attention, look, 8, dt)
    } else {
      const target = clamp((g.alert || 0) * 2.6 + Number(g.task === 'check') * 0.48)
      weights[1] = damp(weights[1], target, 12, dt)
    }
    const glance = clamp((gaze - attention) * 9, -7, 7) + 1.8 * sin(Math.floor(time * 1.55 + index) * 3.42)
    r.glance.set(
      damp(r.glance.x, glance, 25, dt),
      damp(r.glance.y, friend ? -chin * 7 : (g.pitch || 0) * 7, 18, dt),
    )
    listening = damp(
      listening,
      Number(!friend && (g.signal > 0.04 || (g.intent === '応援' && g.age < 1.1))),
      12,
      dt,
    )
    bodyYaw += clamp(wrap(g.yaw - bodyYaw), -dt * 4.35, dt * 4.35)
    root.position.set(g.x, g.floor + 0.004, g.z)
    root.rotation.y = -bodyYaw
    walking = damp(walking, Number(g.walking), 14, dt)
    bend = damp(bend, Number(!!g.low), 12, dt)
    effort = damp(
      effort,
      friend ? Number(run.back) : clamp(g.alert * 1.83 + (g.search > 0 ? 0.35 : 0)),
      6,
      dt,
    )
    stagger = damp(stagger, Number(g.stun > 0.4), 9, dt)
    stride = g.stride
    const urgent = walking * clamp((pace - 1.4) / 1.4)
    const pivot = dt ? clamp((bodyYaw - previous) / dt / 4, -1, 1) : 0
    turn = damp(turn, pivot, 9, dt)
    turnCycle += Math.abs(bodyYaw - previous) * 4.52
    pivotWeight = damp(pivotWeight, clamp(Math.abs(pivot) * 1.5) * (1 - walking), 13, dt)
    const swing = sin(stride) * walking,
      tilt = 0.043 * turn,
      idle = 1 - walking
    const crouch = clamp(bend + 0.84 * stagger)
    const headTurn = friend ? attention : clamp(wrap(g.gaze - bodyYaw), -1.04, 1.04)
    const lean = 0.05 + 0.13 * urgent + 0.12 * effort + 0.68 * crouch
    const lift = 0.5 * (1 - cos(stride * 2)) * walking
    b.hips.position.set(
      0.016 * walking * cos(stride) + idle * 0.012 * sin(phase * 0.45),
      0.937 - 0.051 * lift - 0.331 * crouch - 0.018 * effort,
      0.043 * crouch,
    )
    b.hips.rotation.set(0, 0.085 * swing - 0.12 * turn, 0.021 * swing)
    b.spine.rotation.set(
      -lean * 0.46,
      -0.12 * swing - 0.22 * headTurn,
      -0.027 * swing - tilt + 0.017 * cos(phase * 0.63),
    )
    b.chest.rotation.set(
      -lean * 0.49 + 0.013 * lung - 0.07 * stagger,
      -0.127 * swing - 0.15 * headTurn,
      -0.018 * swing - 0.12 * stagger,
    )
    b.neck.rotation.set(lean * 0.48 - 0.012 * lung, -headTurn * 0.21, tilt)
    const down = friend ? -chin : g.pitch || 0
    b.head.rotation.set(
      lean * 0.46 - down - 0.38 * stagger + 0.016 * sin(phase * 0.79),
      -0.42 * headTurn - 0.02 * sin(phase),
      -0.03 * sin(phase * 0.45),
    )
    for (const [i, k] of both.entries()) {
      const wave = k * sin(stride),
        flex = Math.max(0, k * cos(stride)),
        step = wave * walking
      const swingFoot = flex * walking
      const swivel = Math.max(0, k * sin(turnCycle)) * pivotWeight
      // During stance the ankle travels backwards at the exact speed of
      // the root. During recovery it follows a smooth swing arc.
      const footPhase = k * cos(stride) > 0 ? wave : (2 / Math.PI) * Math.asin(wave)
      const stepLength = friend ? (g.low ? 0.231 : 0.302) : 0.313
      const reach = 0.045 * idle * k + stepLength * footPhase * walking + 0.078 * turn * k
      // Analytic two-link legs. Keep both soles grounded during a turn or idle.
      const ankleY = 0.102 + swingFoot * (0.099 + 0.041 * urgent) + 0.064 * swivel
      const height = b.hips.position.y - ankleY
      const span = Math.sqrt(height * height + reach * reach)
      const joint = Math.acos(clamp(span / 0.847, 0.06, 1))
      const upper = Math.atan2(reach, height) + joint
      b['thigh' + k].rotation.set(upper - 0.062, 0, 0.032 * crouch * k)
      b['knee' + k].rotation.x = -2 * joint + 0.14
      b['foot' + k].rotation.set(joint - Math.atan2(reach, height) - 0.078 - 0.19 * swingFoot, -k * 0.12, 0)
      const A = b['arm' + k],
        E = b['elbow' + k],
        H = b['hand' + k]
      const ready = idle * (0.65 + sin(phase * 0.31 + k) * 0.23) * (k === -1 ? 1 : 0.44)
      A.rotation.set(
        0.158 * ready -
          0.38 * step -
          0.19 -
          0.26 * urgent -
          0.18 * effort +
          (friend ? 0.83 * lean : 0.16 * crouch) -
          0.035 * k * sin(phase),
        -k * (0.065 + effort * 0.28),
        k * (0.035 + 0.064 * effort + 0.09 * crouch),
      )
      E.rotation.set(
        0.5 * ready +
          0.32 +
          0.45 * urgent +
          (friend ? 0.41 : 0.62) * effort +
          0.11 * swingFoot +
          0.23 * crouch,
        0,
        -k * (effort * 0.32 + 0.085 + 0.48 * ready),
      )
      H.rotation.set(0.032 + 0.072 * sin(phase + 0.45 * k), k * 0.13, 0)
      if (!friend && !g.stun) solveArm(k, A, E, H, effort, listening, phase, index)
      const contact = feet[i]
      contact.position.set(k * 0.134, 0.009, -reach + 0.04 * crouch)
      contact.scale.setScalar(1 - 0.5 * swingFoot)
    }
  }
}

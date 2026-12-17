import { sling, solveArm } from './patrol-costume.js'
import * as T from 'three'
import { scene, texture } from './build.js'
import { guards, nagi, run } from './mission.js'
import { player } from './navigation.js'
import { wrap, distance } from './field.js'
import { tailor, clamp, sin, cos, both } from './rig.js'
import { uniform } from './wardrobe.js'
import { head } from './heads.js'
import { nagiExpression, lookAtRescuer } from './nagi.js'
import { makeNagiPose, nagiScale } from './nagi-pose.js'
import { eyeMaterial } from './eyes.js'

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
    if (r && !companion) {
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
      // The frontal portrait has almost no pixels for the plane between
      // the cheekbone and the ear. Project a second patch in bind space
      // here so that pores follow the cheek when the head turns. Reuse
      // the detail lookup, keeping two texture reads per fragment.
      const side = 'varying vec3 vSideSkin;\n'
      s.vertexShader =
        side +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
         float sideMix = smoothstep(.046,.066,abs(position.x))
                       * smoothstep(-.083,-.048,position.z)
                       * (1.-smoothstep(-.023,.009,position.z))
                       * smoothstep(1.594,1.63,position.y)
                       * (1.-smoothstep(1.66,1.687,position.y))
                       * step(.22,uv.y) * step(uv.y,.66);
         vec2 patchUv = vec2(1159.-sign(position.x)*(147.+1450.*(position.z+.041)),
                             434.+1650.*(position.y-1.645)) / vec2(1536.,1024.);
         vSideSkin = vec3(patchUv,sideMix);`,
        )
      // Recover the portrait's fine skin texture only at close range.
      // Limit local contrast so the eyelid and hairline don't get halos.
      s.fragmentShader =
        side +
        s.fragmentShader.replace(
          '#include <map_fragment>',
          `
         vec3 albedo=texture2D(map,vMapUv,-.18).rgb;
         float cheek=smoothstep(.025,.88,vSideSkin.z);
         float patchUse=step(.001,vSideSkin.z);
         vec3 detail=texture2D(map,mix(vMapUv,vSideSkin.xy,patchUse),1.3-1.3*patchUse).rgb;
         vec2 texel=vec2(1536.,1024.)*vec2(vMapUv.x,1.-vMapUv.y);
         float skin=smoothstep(183.,270.,texel.y);
         float closeUp=1.-smoothstep(1.1,2.2,length(vViewPosition));
         albedo+=clamp((albedo-detail)*.34,vec3(-.025),vec3(.025))*skin*closeUp*(1.-patchUse);
         albedo=mix(albedo,detail,.95*cheek);
         diffuseColor.rgb*=max(vec3(0.),albedo)*mix(vec3(1.),vec3(.86,.87,.91),skin);
      `,
        )
      // Preserve the soft socket shadows in the original portrait.
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `vec3 bounce=mix(vec3(.42,.54,.72),vec3(1.16,1.09,1.06),lantern);
         outgoingLight=mix(outgoingLight,diffuseColor.rgb*bounce,.46);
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
  const r = tailor(friend)
  uniform(r, index)
  head(r, index)
  if (!friend) sling(r, index)
  r.glance = friend ? new T.Vector4() : new T.Vector2()
  const look = friend ? lookAtRescuer(run, player, r.glance) : null
  const b = r.rig
  const lantern = { value: 0 }
  const materials = [
    material(atlas[friend ? 1 : 0], lantern, 0.83),
    material(atlas[r.paired ? 2 : 3], lantern, 0.64, r),
    material(null, lantern, 0.58),
  ]
  if (friend) materials.push(eyeMaterial(r, atlas[2], lantern))
  const mesh = r.mesh(materials)
  mesh.castShadow = false
  root.add(mesh, shadow(1.25, 1.08))
  const feet = both.map(() => shadow(0.33, 0.57))
  const poseNagi = friend ? makeNagiPose(b, feet) : null
  root.add(...feet)
  root.traverse((o) => o.layers.set(1))
  root.scale.setScalar([0.993, 0.965, 1.028, 1, 0.98, nagiScale][index])
  root.visible = false
  scene.add(root)
  let walking = 0,
    bend = 0,
    turn = 0,
    effort = 0,
    bodyYaw = 0,
    listening = 0,
    turnCycle = 0,
    pivotWeight = 0,
    stagger = 0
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
      turn = 0
      effort = listening = stagger = pivotWeight = turnCycle = 0
    }
    const lamp = g.floor < -2 ? 1 : clamp((-g.z - 19) * 0.3)
    lantern.value = (friend ? 0.21 : 0.12) + (friend ? 0.79 : 0.88) * lamp
    const time = run.seconds,
      phase = time * 2.78 + index,
      lung = sin(phase)
    const weights = mesh.morphTargetInfluences
    const previous = bodyYaw
    const pose = friend ? nagiExpression(g, run) : null
    if (friend) {
      const { brow, smile, cheek, jaw, blink } = pose
      weights[1] = fresh ? brow : damp(weights[1], brow, 12, dt)
      weights[2] = fresh ? smile : damp(weights[2], smile, smile < weights[2] ? 11 : 7, dt)
      weights[3] = fresh ? cheek : damp(weights[3], cheek, 8, dt)
      weights[4] = fresh ? jaw : damp(weights[4], jaw, 15, dt)
      const rest = 0.27 * pose.glanceDown + 0.07 * (1 - pose.danger)
      weights[0] = (rest + (1 - rest) * blink) * (1 - 0.18 * weights[3])
    } else {
      const blink = (time + index * 0.73) % (3.16 + 0.24 * index)
      weights[0] = clamp(1 - Math.abs(blink - 0.84) / 0.094)
      const target = clamp((g.alert || 0) * 2.6 + Number(g.task === 'check') * 0.48)
      weights[1] = damp(weights[1], target, 12, dt)
      const gaze = wrap(g.gaze - bodyYaw)
      const glance = clamp(gaze * 9, -7, 7) + 1.8 * sin(Math.floor(time * 1.55 + index) * 3.42)
      r.glance.set(damp(r.glance.x, glance, 25, dt), damp(r.glance.y, (g.pitch || 0) * 7, 18, dt))
    }
    bodyYaw += clamp(wrap(g.yaw - bodyYaw), -dt * 4.35, dt * 4.35)
    root.position.set(g.x, g.floor + 0.004, g.z)
    root.rotation.y = -bodyYaw
    walking = damp(walking, Number(g.walking), 14, dt)
    bend = damp(bend, Number(!!g.low), 12, dt)
    const pivot = dt ? clamp((bodyYaw - previous) / dt / 4, -1, 1) : 0
    turn = damp(turn, pivot, 9, dt)
    turnCycle += Math.abs(bodyYaw - previous) * 4.52
    pivotWeight = damp(pivotWeight, clamp(Math.abs(pivot) * 1.5) * (1 - walking), 13, dt)
    if (friend) {
      const face = look(g, pose, { bodyYaw, d, bend, walking, dt, fresh })
      poseNagi(g, face, pose, phase, walking, bend, turn, pivotWeight, turnCycle)
      return
    }
    listening = damp(listening, Number(g.signal > 0.04 || (g.intent === '応援' && g.age < 1.1)), 12, dt)
    effort = damp(effort, clamp(g.alert * 1.83 + (g.search > 0 ? 0.35 : 0)), 6, dt)
    stagger = damp(stagger, Number(g.stun > 0.4), 9, dt)
    const urgent = walking * clamp((g.pace - 1.4) / 1.4)
    const stride = g.stride,
      swing = sin(stride) * walking,
      tilt = 0.043 * turn,
      idle = 1 - walking
    const crouch = clamp(bend + 0.84 * stagger)
    const headTurn = clamp(wrap(g.gaze - bodyYaw), -1.04, 1.04)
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
    const down = g.pitch || 0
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
      const stepLength = 0.313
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
          0.16 * crouch -
          0.035 * k * sin(phase),
        -k * (0.065 + effort * 0.28),
        k * (0.035 + 0.064 * effort + 0.09 * crouch),
      )
      E.rotation.set(
        0.5 * ready + 0.32 + 0.45 * urgent + 0.62 * effort + 0.11 * swingFoot + 0.23 * crouch,
        0,
        -k * (effort * 0.32 + 0.085 + 0.48 * ready),
      )
      H.rotation.set(0.032 + 0.072 * sin(phase + 0.45 * k), k * 0.13, 0)
      if (!g.stun) solveArm(k, A, E, H, effort, listening, phase, index)
      const contact = feet[i]
      contact.position.set(k * 0.134, 0.009, -reach + 0.04 * crouch)
      contact.scale.setScalar(1 - 0.5 * swingFoot)
    }
  }
}

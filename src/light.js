import { worldPoint, localPoint } from './approach-plan.js'
import { setSun } from './diffuse.js'
import { mountains } from './mountains.js'
import { atmosphere } from './air.js'
import * as T from 'three'
import {
  scene,
  PI,
  sin,
  cos,
  abs,
  glow,
  mats,
  outdoorFixtures,
  outdoorLights,
  texture,
  lamps,
} from './build.js'
import { daylight, solarHour } from './garden.js'

export const direction = { value: new T.Vector3() }
export const sunset = { value: 0 }
const hemi = new T.HemisphereLight(),
  sun = new T.DirectionalLight()
const opacity = { value: 1 }
const smooth = (a, b, x) => T.MathUtils.smoothstep(x, a, b)
const moon = new T.Vector3(0.99, 0.56, -0.62).normalize()
const unlitPane = new T.Color(0x576272)
// A clear blue key, cooler skylight and a darker bounce under the arcades.
const moonlight = {
  direct: new T.Color(0x75b9ff),
  sky: new T.Color(0x4990de),
  bounce: new T.Color(0x317bf0),
  fog: new T.Color(0x113459),
}
// Use the same rounding as the clock for playback and manual time changes.
export function outdoorLevel(hour) {
  const minute = Math.round(hour * 60) % 1440
  return minute >= 17 * 60 + 30 && minute < 23 * 60 ? 1 : 0
}
let shadowHour = -1
export function light(hour, renderer, interval, outside = false) {
  if (outside !== light.outside) {
    light.outside = outside
    const [x, z] = outside ? worldPoint(0, 48) : [0, 0]
    sun.target.position.set(x, 0, z)
    sun.target.updateMatrixWorld()
    renderer.shadowMap.needsUpdate = true
  }
  const h = hour - 12,
    a = (h * PI) / 13
  const elevation = cos(a) * 1.08
  const az = a * 0.49
  const day = smooth(-0.21, 0.19, elevation)
  const night = 1 - smooth(-0.21, 0, elevation)
  const warm = (1 - smooth(0.16, 0.83, elevation)) * smooth(-0.23, 0.04, elevation)
  solarHour.value = hour
  daylight.value = day
  sunset.value = warm
  direction.value.set(sin(az) * cos(elevation), sin(elevation), -cos(az) * cos(elevation))
  sun.position.copy(direction.value).multiplyScalar(64)
  if (elevation < 0) sun.position.copy(moon).multiplyScalar(54)
  sun.color
    .set(0xfff5e5)
    .lerp(new T.Color(0xff8724), warm)
    .lerp(new T.Color(0xb5cdff), 1 - day)
    .lerp(moonlight.direct, night)
  sun.intensity = 7.9 * smooth(0, 0.41, elevation) + 0.65 * (1 - day) + 0.61 * night
  hemi.color
    .set(0xd6e7ff)
    .lerp(new T.Color(0xffdac6), warm * 0.41)
    .lerp(new T.Color(0x8baee6), 1 - day)
    .lerp(moonlight.sky, night)
  hemi.groundColor
    .set(0xe6bb9a)
    .lerp(new T.Color(0x617395), 1 - day)
    .lerp(moonlight.bounce, night)
  hemi.intensity = 0.62 + day * 1.28 - warm * 0.15 + 1.54 * night
  scene.fog.color
    .set(0xffbd89)
    .lerp(new T.Color(0xd1e7ff), 1 - warm)
    .lerp(new T.Color(0x172447), 1 - day)
    .lerp(moonlight.fog, night)
  scene.fog.density = 0.00465 + warm * 0.0035
  glow.value = 0.035 + (1 - day) * 1.9 + warm * 0.65
  outdoorLights.value = outdoorLevel(hour)
  mats.lit.emissiveIntensity = 1.66 * glow.value + 0.18
  mats.skylight.emissiveIntensity = 1.05 + 5.99 * day
  mats.glass.emissiveIntensity = glow.value * 0.335
  // The lamp atlas also carries an amber gradient in its diffuse map.
  outdoorFixtures.lit.color.copy(outdoorLights.value ? mats.lit.color : unlitPane)
  outdoorFixtures.lit.emissiveIntensity = mats.lit.emissiveIntensity * outdoorLights.value
  outdoorFixtures.glass.emissiveIntensity = mats.glass.emissiveIntensity * outdoorLights.value
  setSun(sun, hemi)
  sun.position.add(sun.target.position)
  opacity.value = 0.12 + glow.value * 0.17
  // At night the moon is fixed. Daylight still changes continuously between
  // shadow updates. A manual time selection uses the exact hour.
  const target = elevation < 0 ? -2 : hour
  if (target !== shadowHour && abs(target - shadowHour) >= interval) {
    renderer.shadowMap.needsUpdate = true
    shadowHour = target
  }
}

export async function sky(renderer, compact) {
  const [photo, blue] = await Promise.all(
    ['kloppenheim_06', 'evening_road_01'].map((s) => texture(s + '.webp')),
  )
  const skyMat = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      direction,
      moon: { value: moon },
      daylight,
      sunset,
      photo: { value: photo },
      blue: { value: blue },
    },
    vertexShader: `
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
        // Keep the sky behind the far ridge, even from the village.
        gl_Position.z=gl_Position.w;
      }`,
    fragmentShader: `
      varying vec3 dir;
      ${atmosphere}
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
      void main(){
        vec3 d=normalize(dir);
        vec2 uv=skyUV(d);
        float f=clamp(1.-d.y*1.64,0.,1.);
        float sunD=length(direction-d);
        vec3 sky=scatteredLight(uv,f,sunD);
        sky+=mix(vec3(1.,.66,.35),gold,sunset)*(.012/(.00012+sunD*sunD));
        sky+=vec3(5.,3.,1.)*(1.-smoothstep(.013,.021,sunD));
        vec3 night=vec3(.002,.012,.046)+vec3(.015,.05,.102)*f+sky*.017;
        float md=length(d-moon);
        night+=vec3(.40,.70,1.)*(.0011/(.0022+md*md)+3.9*(1.-smoothstep(.022,.023,md)));
        vec2 cell=uv*vec2(1600.,540.);
        night+=step(.991,hash(floor(cell)))*(1.-smoothstep(.05,.39,length(fract(cell)-.5)))*.86;
        gl_FragColor=vec4(mix(night,sky,daylight),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const dome = new T.Mesh(new T.SphereGeometry(250, 42, 30), skyMat)
  dome.frustumCulled = false
  // Let depth testing reject the parts of the sky hidden by the palace.
  dome.renderOrder = 5
  sun.layers.enable(1)
  hemi.layers.enable(1)
  scene.add(dome, sun, hemi)
  mountains(skyMat.uniforms)
  scene.fog = new T.FogExp2(0xffffff, 0.005)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(compact ? 1536 : 2048)
  Object.assign(sun.shadow.camera, { left: -29, right: 29, top: 29, bottom: -29, near: 10, far: 120 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.0002
  sun.shadow.normalBias = 0.031
  sun.shadow.radius = 2
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
}
export function halos() {
  const dot = document.createElement('canvas')
  dot.width = dot.height = 128
  const c = dot.getContext('2d'),
    g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (let [x, a] of [
    [0, 1],
    [0.125, 0.68],
    [0.25, 0.34],
    [0.52, 0.102],
    [1, 0],
  ]) {
    g.addColorStop(x, 'rgba(255,145,43,' + a + ')')
  }
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  // Batch the camera-facing glows. Additive blending makes their draw
  // order irrelevant, so the courtyard needs only one draw call for them.
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { sprite: { value: new T.CanvasTexture(dot) }, opacity, outdoorLights },
    vertexShader: `
      attribute vec4 centerSize;
      attribute float outdoor;
      uniform float outdoorLights;
      varying vec2 st;
      void main() {
        st=uv;
        vec4 center=modelViewMatrix*vec4(centerSize.xyz,1.);
        center.xy+=position.xy*centerSize.w*mix(1.,outdoorLights,outdoor);
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader: `
      uniform sampler2D sprite;
      uniform float opacity;
      varying vec2 st;
      void main(){
        vec4 c=texture2D(sprite,st);
        gl_FragColor=vec4(c.rgb,c.a*opacity);
      }`,
  })
  const quad = new T.PlaneGeometry(1, 1)
  for (let layer of [0, 1, 3]) {
    const group = lamps.filter(
      ({ x, y, z, halo }) =>
        halo && (localPoint(x, z)[1] > 30 ? 3 : Number(z < -21 || (y < 0 && z < 0))) === layer,
    )
    const values = group.flatMap(({ x, y, z, power }) => [x, y, z, 1.37 + power * 0.4])
    const geo = new T.InstancedBufferGeometry()
    geo.setIndex(quad.index)
    geo.setAttribute('position', quad.attributes.position)
    geo.setAttribute('uv', quad.attributes.uv)
    geo.setAttribute('centerSize', new T.InstancedBufferAttribute(new Float32Array(values), 4))
    geo.setAttribute(
      'outdoor',
      new T.InstancedBufferAttribute(
        Float32Array.from(group, (lamp) => Number(lamp.outdoor)),
        1,
      ),
    )
    geo.instanceCount = group.length
    const batch = new T.Mesh(geo, material)
    batch.layers.set(layer)
    batch.frustumCulled = false
    scene.add(batch)
  }
}

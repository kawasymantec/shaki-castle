import { gate, jailLocal, jailAngle, jailOrigin } from './descent-plan.js'
import { clerestory, jailY } from './cellar-plan.js'
import { halfWidth, halfLength, pool } from './court-plan.js'
import * as T from 'three'
import { diffuse } from './diffuse.js'
import { weathering } from './weathering.js'
import { classifyView } from './visibility.js'

export const PI = Math.PI,
  TAU = 2 * PI,
  { sin, cos, sqrt, abs, min, max, pow } = Math
let seed = 69971
export const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
export const rand = (a, b) => a + (b - a) * random()
export const clamp = (x, a = 0, b = 1) => min(max(x, a), b)
export const scene = new T.Scene()
const loader = new T.TextureLoader()
export const mats = {},
  outdoorFixtures = {},
  sizes = {},
  heights = {},
  lamps = []
export const glow = { value: 1 },
  outdoorLights = { value: 1 },
  time = { value: 0 }

// Median, contrast, fine relief in metres, and joint shading for each scan.
const stoneFloors = {
  tile: [128 / 255, 17, 0.012, 0.66],
  flag: [170 / 255, 3.4, 0.011, 0.36],
  pave: [165 / 255, 2.4, 0.009, 0.22],
}
const reliefMaps = {}

function asset(file) {
  return globalThis.shakiArt?.[file] ?? './art/' + file
}
export async function texture(file, srgb = true) {
  let tex = await loader.loadAsync(asset(file))
  if (srgb) tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.anisotropy = 1
  return tex
}

// The two baked values share a single switch across both rendering paths.
// Keep the sign of the cellar channel, which also masks sunlight.
export function surface(name, size, params, packed = false, wet = false) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, ...params })
  m.onBeforeCompile = (s) => {
    s.uniforms.uGlow = glow
    s.uniforms.uOutdoorLights = outdoorLights
    s.uniforms.uSoftShadows = softShadows
    // Use four filtered depth comparisons outside the high quality preset.
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <shadowmap_pars_fragment>',
        `#include <shadowmap_pars_fragment>
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        uniform bool uSoftShadows;
        float sunShadow(sampler2D tex, vec2 size, float intensity, float bias, float radius, vec4 pos) {
          // The cellar is covered, including portions beyond the solar shadow map.
          if(vLamp<0.) return 0.;
          if(uSoftShadows) return getShadow(tex,size,intensity,bias,radius,pos);
          vec3 p=pos.xyz/pos.w;
          if(any(lessThan(p.xy,vec2(0.)))||any(greaterThan(p,vec3(1.)))) return 1.;
          vec2 uv = p.xy*size-.5, f = fract(uv);
          vec2 a = (floor(uv)+.5)/size, b = a+1./size;
          float z = p.z+bias;
          return mix(
            mix(texture2DCompare(tex,a,z),texture2DCompare(tex,vec2(b.x,a.y),z),f.x),
            mix(texture2DCompare(tex,vec2(a.x,b.y),z),texture2DCompare(tex,b,z),f.x),f.y);
        }
      #endif`,
      )
      .replace(
        '#include <lights_fragment_begin>',
        T.ShaderChunk.lights_fragment_begin.replace(
          'getShadow( directionalShadowMap',
          'sunShadow( directionalShadowMap',
        ),
      )
    s.vertexShader =
      'attribute vec2 lamp; uniform float uOutdoorLights; varying float vLamp;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvLamp = mix(lamp.y,lamp.x,uOutdoorLights);',
      )
    s.fragmentShader = 'uniform float uGlow; varying float vLamp;\n' + s.fragmentShader
    if (name === 'leaf' || name === 'blade') {
      s.uniforms.uWind = time
      s.vertexShader =
        'uniform float uWind;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
        float sway=smoothstep(.1,4.,position.y)${name === 'blade' ? '*uv.y' : ''};
        transformed.x+=sway*.048*sin(position.z*1.7+position.y*1.47+uWind*1.3);
        transformed.z+=sway*.025*cos(position.x+uWind*.88);
      `,
        )
    }
    if (packed) {
      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <roughnessmap_fragment>',
          `
        vec3 surfaceData = texture2D(normalMap,vNormalMapUv).rgb;
        float roughnessFactor = clamp(roughness * surfaceData.b,0.18,1.);
      `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
        vec2 nXY=surfaceData.rg*2.-1.;
        normal=normalize(tbn*vec3(nXY*normalScale,sqrt(max(.04,1.-dot(nXY,nXY)))));
      `,
        )
    }
    if (packed && stoneFloors[name]) {
      // Reuse the material's tangent frame. One filtered height lookup offsets
      // colour, normals and roughness together. Bound the offset near grazing
      // angles so that the mortar cannot swim as the camera moves.
      const [mid, contrast, depth, shade] = stoneFloors[name]
      s.uniforms.stoneHeight = { value: reliefMaps[name] }
      s.uniforms.stoneInfo = { value: new T.Vector4(mid, contrast, depth / size, shade) }
      s.fragmentShader =
        'uniform sampler2D stoneHeight; uniform vec4 stoneInfo;\n' +
        s.fragmentShader
          .replace('#include <normal_fragment_begin>', '')
          .replace(
            '#include <map_fragment>',
            `
            #include <normal_fragment_begin>
            float relief = clamp((texture2D(stoneHeight,vMapUv).r-stoneInfo.x)*stoneInfo.y,-0.68,0.45);
            vec3 eye = normalize(vViewPosition)*tbn;
            vec2 stoneUv = vMapUv + eye.xy*relief*stoneInfo.z/max(0.48,eye.z);
            vec3 worn = texture2D(map,stoneUv).rgb;
            ${name === 'tile' ? 'worn = worn*1.64 + vec3(.173,.127,.089);' : ''}
            diffuseColor.rgb *= worn*(1.0+stoneInfo.w*relief);
          `,
          )
          .replace('texture2D(normalMap,vNormalMapUv)', 'texture2D(normalMap,stoneUv)')
    }
    if (wet) {
      s.fragmentShader = s.fragmentShader.replace(
        '#include <metalnessmap_fragment>',
        `
        float wetness=smoothstep(.18,.54,texture2D(map,vMapUv*.165).r+0.17);
        roughnessFactor=mix(roughnessFactor,.21,wetness*.8);
        #include <metalnessmap_fragment>`,
      )
    }
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      outgoingLight+=(vLamp<0.?-vLamp:vLamp*uGlow)*(diffuseColor.rgb+0.01)*vec3(1.,.395,.09);
      #include <opaque_fragment>`,
    )
  }
  m.customProgramCacheKey = () =>
    ['tile', 'leaf', 'blade'].includes(name) ? name : (packed ? 'p' : 's') + (wet ? 'w' : 'd')
  m.name = name
  mats[name] = m
  sizes[name] = size
  return m
}
export async function loadMaterials(compact) {
  const configs = {
    rubble: [2.6, 0xfff8f1, 1.05, 1],
    wall: [3.1, 0xded4cb, 0.9, 1],
    blocks: [2.4, 0xfff5e6, 0.92, 1],
    brick: [1.52, 0xe3cdb9, 1, 0.95],
    roof: [3.6, 0x956550, 0.7, 0.98],
    rock: [2, 0xeee3d9, 0.85, 1],
    door: [2.3, 0xc18a64, 0.66, 1],
    flag: [2.5, 0xfff6e5, 0.72, 0.78],
    pave: [2.15, 0xf6ead8, 0.83, 0.84],
    tile: [4.68, 0xfff5e4, 1.21, 0.94],
    bark: [1.9, 0x9e805e, 0.96, 1],
    grass: [4.5, 0x8abc55, 0.7, 1],
  }
  await Promise.all(
    Object.entries(configs).map(async ([name, [size, color, amount, roughness]]) => {
      const [map, normalMap] = await Promise.all([texture(name + '.webp'), texture(name + '-n.jpg', false)])
      // Anisotropic filtering primarily helps the surfaces seen at grazing angles.
      if (!compact && ['pave', 'flag', 'tile', 'rubble', 'brick'].includes(name)) map.anisotropy = 2
      surface(
        name,
        size,
        { map, normalMap, normalScale: new T.Vector2(amount, amount), color, roughness },
        true,
        name === 'pave' || name === 'flag',
      )
    }),
  )
  surface('wood', 1.5, { map: mats.door.map, color: 0x9b532a, roughness: 0.71 })
  surface('iron', 1, { color: 0x231c19, metalness: 0.52, roughness: 0.47 })
  surface('gold', 1, { color: 0xc9924c, metalness: 0.45, roughness: 0.42 })
  surface('clay', 1.1, { map: mats.rock.map, color: 0xbe5529, roughness: 0.79 })
  surface('stone', 2, { map: mats.rock.map, color: 0xccbda0, roughness: 0.84 })
  surface('shade', 1, { color: 0x110b08 })
  surface('lit', 1, { color: 0xffdda1, emissive: 0xffaf54 })
  surface('opal', 1, { color: 0xffde95, emissive: 0xffc177, emissiveIntensity: 2.84, roughness: 0.28 })
  surface('skylight', 1, { color: 0x000000, emissive: 0xcceaff })
  surface('glass', 0.36, { side: T.DoubleSide, color: 0x43271d, emissive: 0xfe7623 })
  await Promise.all(
    Object.keys(stoneFloors).map(async (name) => {
      const data = new Uint8Array(await (await fetch(asset(name + '.h'))).arrayBuffer())
      heights[name] = data
      const map = new T.DataTexture(data, 256, 256, T.RedFormat)
      map.flipY = true
      map.wrapS = map.wrapT = T.RepeatWrapping
      map.generateMipmaps = true
      map.minFilter = T.LinearMipmapLinearFilter
      map.magFilter = T.LinearFilter
      map.needsUpdate = true
      reliefMaps[name] = map
    }),
  )
}

let frame = [0, 0, 0, 1, 0]
export function at(x, y, z, angle, fn) {
  const prev = frame
  frame = [
    ...world(x, y, z),
    frame[3] * cos(angle) - frame[4] * sin(angle),
    frame[3] * sin(angle) + frame[4] * cos(angle),
  ]
  fn()
  frame = prev
}
export function world(x, y, z) {
  let [a, b, c, d, e] = frame
  return [a + d * x + e * z, b + y, c + d * z - e * x]
}

// The stairwell is visible from both sides. Batch it separately so the
// courtyard and the underground rooms can be culled independently.
const batches = new Map(),
  lods = []
let zone = 'outside'
const outdoors = (zone) => zone === 'outside' || zone === 'approach'
export function addLamp(x, y, z, power, halo = true) {
  const [px, py, pz] = world(x, y, z)
  lamps.push({ x: px, y: py, z: pz, power, halo, outdoor: outdoors(zone) })
}
export function inGate(build) {
  try {
    zone = 'gate'
    build()
  } finally {
    zone = 'outside'
  }
}
export function inApproach(build) {
  const previous = seed
  try {
    zone = 'approach'
    build()
  } finally {
    zone = 'outside'
    seed = previous
  }
}
export const movingPanel = new T.Group()
export const gatePanels = [new T.Group(), new T.Group()]
const moving = { panel: movingPanel, firstLeaf: gatePanels[0], secondLeaf: gatePanels[1] }
// One movable iron batch per cell, in the same coordinate frame as
// the fixed grilles. Bounds include both ends of the short slide.
export function cellSlider(index, draw) {
  const previous = zone
  zone = 'slider' + index
  const slider = new T.Group()
  moving[zone] = slider
  scene.add(slider)
  try {
    draw()
  } finally {
    zone = previous
  }
  return slider
}

export function inCellar(buildStairs, buildRooms, buildPanel, buildDescent, buildLeaf) {
  try {
    zone = 'stairwell'
    buildStairs()
    zone = 'firstLeaf'
    buildLeaf(-1)
    zone = 'secondLeaf'
    buildLeaf(1)
    zone = 'descent'
    buildDescent()
    zone = 'cellar'
    at(jailOrigin[0], 0, jailOrigin[1], jailAngle, buildRooms)
    zone = 'panel'
    at(jailOrigin[0], 0, jailOrigin[1], jailAngle, buildPanel)
  } finally {
    // Preserve the existing courtyard planting when the cellar changes.
    seed = 2642401869
    zone = 'outside'
  }
}
export const softShadows = { value: true }
export let detail = 0
export function setDetail(level) {
  if (detail === level) return
  detail = level
  for (const { mesh, full, balanced, lite, material, quick } of lods) {
    mesh.material = level === 2 ? quick : material
    mesh.geometry = level === 0 ? full : level === 1 ? balanced : lite
    mesh.visible = mesh.geometry.index.count > 0
  }
}
// Split the largest static materials spatially. Use one point only to
// choose the batch. Culling always uses the bounds of ALL its vertices.
const tiled = new Set(['brick', 'rubble', 'wood', 'iron', 'gold', 'tile', 'leaf', 'blade'])
function cell(name, x, z) {
  if (zone === 'cellar') return jailLocal(x, z)[0] > 1.85 ? 1 : 0
  if (zone === 'descent') return x < -8.7 ? -2 : x < 0.8 ? -1 : 0
  // Cull the fine fretwork and coping as one group per material. A
  // distant sill in the gallery must not keep the whole terrace in view.
  if (zone === 'outside' && (name === 'stone' || name === 'rock'))
    return abs(x) < pool.rx + 0.6 && abs(z - pool.z) < pool.rz + 0.6 ? 1 : 0
  if (!tiled.has(name)) return 0
  if (zone === 'outside') return Math.floor(x / 15) + 10 * Math.floor((z + 8) / 16)
  if (zone === 'approach') return Math.floor(x / 22)
  return 0
}
const baseColor = new T.Color()
export function grid(name, nu, nv, point, tint = 1, { preserveProfile = false, fan = false } = {}) {
  const first = point(0, 0)
  const [px, , pz] = world(first[0], first[1], first[2])
  const key = zone + name + ':' + cell(name, px, pz)
  let b = batches.get(key)
  if (!b) {
    b = { name, zone, p: [], n: [], uv: [], color: [], i: [], light: [] }
    batches.set(key, b)
  }
  const [x, y, z, ca, sa] = frame,
    { p, n, uv, color, i } = b,
    start = p.length / 3
  if (typeof tint === 'number') baseColor.setRGB(tint, tint, tint)
  else baseColor.set(tint)
  const { r, g, b: blue } = baseColor
  const size = sizes[name] || 1
  const indexStart = i.length
  for (let v = 0; v <= nv; v++)
    for (let u = 0; u <= nu; u++) {
      let [a, h, c, s, t, nx, ny, nz, l = 1] = u || v ? point(u / nu, v / nv) : first
      p.push(x + ca * a + sa * c, y + h, z + ca * c - sa * a)
      uv.push(s / size, t / size)
      n.push(ca * nx + sa * nz, ny, ca * nz - sa * nx)
      color.push(l * r, l * g, l * blue)
      if (v < nv && u < nu) {
        let k = start + v * (nu + 1) + u
        i.push(k, k + 1, k + nu + 1)
        // The final row of a cap is one centre repeated for UVs.
        if (!fan || v < nv - 1) i.push(k + nu + 1, k + 1, k + nu + 2)
      }
    }
  // Removing even one station from a shaped edge can bridge a chip,
  // leave a crack between faces or close the openings in a carving.
  if (preserveProfile) {
    for (let k = indexStart; k < i.length; k++) b.light.push(i[k])
    return
  }
  // All detail levels share the same attributes. Only the index lists change.
  // Drop individual grass and flower quads in light mode, but keep a
  // coarser index grid for the fans that form the silhouette of each palm.
  if ((name === 'blade' && nu === 1 && nv === 1) || name === 'gold') return
  const a = start * 3,
    end = p.length - 3,
    mid = a + Math.floor(nu / 2) * 3
  const span = abs(p[mid] - p[a]) + abs(p[mid + 2] - p[a + 2]) + abs(p[mid + 1] - p[a + 1])
  const extent = abs(p[end] - p[a]) + abs(p[end + 1] - p[a + 1]) + abs(p[end + 2] - p[a + 2])
  if (
    (name === 'leaf' && start % 12 !== 0) ||
    (name === 'wood' && extent < 0.32) ||
    (name === 'iron' && extent < 0.28) ||
    (nu > 3 && extent + span < 0.22 && name !== 'opal' && name !== 'clay')
  )
    return
  // Use matching subdivisions on both sides of the arched openings.
  const stride = name === 'pave' ? 6 : nu >= 6 ? (nu > 15 && nu % 3 === 0 ? 3 : 2) : 1
  const sy = name === 'pave' ? 6 : nv >= 3 ? 2 : 1
  for (let v = 0; v < nv; v += sy)
    for (let u = 0; u < nu; u += stride) {
      const k = start + v * (nu + 1) + u,
        r = k + min(nu - u, stride),
        step = min(nv - v, sy) * (nu + 1)
      b.light.push(k, r, k + step)
      if (!fan || v + sy < nv) b.light.push(k + step, r, r + step)
    }
}

// Axis-aligned surfaces in a local frame, UVs in metres.
export function face(m, x, y, z, w, h, tint = 1, seg = 1, sy = 1) {
  grid(
    m,
    seg,
    sy,
    (u, v) => [x + w * (u - 0.5), y + h * (v - 0.5), z, x + w * (u - 0.5), y + h * (v - 0.5), 0, 0, 1],
    tint,
  )
}
// The broad undulations and gradients belong to the geometry. Sample the
// same scan as the material, with its top row at V = 1. The boundary stays
// on the survey plane where it joins the next patch or meets a threshold.
export function pavingPoint(m, x, y, z, amount, light = 1) {
  const h = heights[m]
  if (!amount || !h) return [x, y, z, x, -z, 0, 1, 0, light]
  const scale = 256 / sizes[m]
  const ix = Math.floor(x * scale),
    iz = Math.floor(z * scale)
  const span = Math.ceil(scale * 0.091)
  const [mid, contrast] = stoneFloors[m]
  const sample = (u, v) => clamp((h[(v & 255) * 256 + (u & 255)] / 255 - mid) * contrast, -0.48, 0.48)
  const left = sample(ix - span, iz),
    right = sample(ix + span, iz)
  const back = sample(ix, iz - span),
    front = sample(ix, iz + span)
  const bed = 0.58 * sample(ix, iz) + 0.105 * (left + right + back + front)
  const slope = (amount * scale) / (2 * span)
  const nx = (left - right) * slope,
    nz = (back - front) * slope
  const inv = 1 / Math.sqrt(1 + nx * nx + nz * nz)
  return [x, y + amount * bed, z, x, -z, nx * inv, inv, nz * inv, light * (1 + bed * 0.24)]
}

export function floor(m, x, y, z, w, d, tint = 1, res = 0, relief = 0) {
  grid(
    m,
    res ? Math.ceil(w / res) : 1,
    res ? Math.ceil(d / res) : 1,
    (u, v) => {
      const X = x + w * (u - 0.5),
        Z = z - d * (v - 0.5)
      const edge = clamp(min(w * u, w * (1 - u), d * v, d * (1 - v)) / 0.21)
      return pavingPoint(m, X, y, Z, relief * edge)
    },
    tint,
  )
}
export function box(m, x, y, z, w, h, d, tint = 1, seg = 0, repeat = 1) {
  const a = w / 2,
    b = h / 2,
    c = d / 2
  const count = (v) => (seg ? Math.ceil(v / seg) : 1)
  for (let sign of [-1, 1]) {
    grid(
      m,
      count(w),
      count(h),
      (u, v) => [
        x + sign * (u - 0.5) * w,
        y + (v - 0.5) * h,
        z + sign * c,
        (sign * x + w * u) * repeat,
        (y + h * v) * repeat,
        0,
        0,
        sign,
      ],
      tint,
    )
    grid(
      m,
      count(d),
      count(h),
      (u, v) => [
        x + sign * a,
        y + (v - 0.5) * h,
        z - sign * (u - 0.5) * d,
        (-sign * z + d * u) * repeat,
        (y + h * v) * repeat,
        sign,
        0,
        0,
      ],
      tint,
    )
    grid(
      m,
      count(w),
      count(d),
      (u, v) => [
        x + w * (u - 0.5),
        y + sign * b,
        z - sign * (v - 0.5) * d,
        (x + w * u) * repeat,
        (-sign * z + d * v) * repeat,
        0,
        sign,
        0,
      ],
      tint,
    )
  }
}
export function post(m, x, y, z, r, h, r2 = r, n = 10, tint = 1, caps = true) {
  grid(
    m,
    n,
    1,
    (u, v) => {
      const a = u * TAU,
        R = r + (r2 - r) * v
      return [x + R * sin(a), y + h * v, z + R * cos(a), u * TAU * r, v * h, sin(a), (r - r2) / h, cos(a)]
    },
    tint,
  )
  if (caps)
    for (let s of [-1, 1]) {
      grid(
        m,
        n,
        1,
        (u, v) => {
          const a = u * TAU * s,
            R = (s === 1 ? r2 : r) * (1 - v)
          return [x + R * sin(a), y + (s === 1 ? h : 0), z + R * cos(a), R * sin(a), R * cos(a), 0, s, 0]
        },
        tint,
        { fan: true },
      )
    }
}
// Bake cool spill into the passage, threshold and door. The window casts
// its two bars across the flags. The existing sky light scales it at dusk.
function windowLight(x, y, z, color, t) {
  const [u, v] = jailLocal(x, z)
  const across = u - clerestory.x,
    along = v - clerestory.z
  if (abs(across) > 0.95 || along > 8 || along < -0.2) return
  const height = y - jailY
  let spill = 15 * Math.exp(-0.44 * along - 0.45 * abs(height - 1.92)) * clamp((8 - along) / 2)
  if (height < 0.06) {
    const dx = abs(across - clerestory.drift * along)
    const pool =
      clamp((clerestory.w / 2 + 0.06 - dx) / 0.14) * clamp((0.52 - abs(along - clerestory.reach)) / 0.26)
    const bars = clamp(abs(dx - clerestory.w / 6) / 0.067)
    spill += 28 * pool * (0.13 + 0.87 * bars)
  }
  color[t] *= 1 + 0.56 * spill
  color[t + 1] *= 1 + 1.35 * spill
  color[t + 2] *= 1 + 2.36 * spill
}

export function finish() {
  // Lanterns and lattice windows use the same textures on either side
  // of the gate. Only the exterior copies switch off at closing time.
  for (const name of ['lit', 'glass']) {
    const source = mats[name]
    if (!source || outdoorFixtures[name]) continue
    const fixture = source.clone()
    fixture.onBeforeCompile = source.onBeforeCompile
    fixture.customProgramCacheKey = source.customProgramCacheKey
    outdoorFixtures[name] = fixture
  }
  // Only lanterns within four metres can contribute to a vertex. Precompute
  // the candidates for each four-metre cell instead of visiting every lamp.
  const bucket = (x, z) => Math.floor(x / 4) + 64 * Math.floor(z / 4)
  const nearby = new Map(),
    empty = []
  for (const lamp of lamps) {
    const center = bucket(lamp.x, lamp.z)
    for (let k = -1; k <= 1; k++)
      for (let j = -1; j <= 1; j++) {
        const id = center + k + 64 * j
        if (!nearby.has(id)) nearby.set(id, [])
        nearby.get(id).push(lamp)
      }
  }
  // All cells of the same material also share its lightweight shader.
  const simple = new Map()
  for (const [key, b] of batches) {
    const name = b.name
    weathering(b)
    const slider = b.zone.startsWith('slider')
    const geo = new T.BufferGeometry()
    for (const [key, values, n] of [
      ['position', b.p, 3],
      ['normal', b.n, 3],
      ['uv', b.uv, 2],
    ]) {
      geo.setAttribute(key, new T.Float32BufferAttribute(values, n))
    }
    const outdoor = outdoors(b.zone)
    const doorway = b.zone === 'stairwell' || b.zone === 'firstLeaf' || b.zone === 'secondLeaf'
    const vertices = b.p.length / 3
    // Two half floats keep the same four bytes per vertex as one float.
    const lighting = new T.Float16BufferAttribute(vertices * 2, 2)
    for (let j = 0; j < vertices; j++) {
      const t = 3 * j,
        x = b.p[t],
        y = b.p[t + 1],
        z = b.p[t + 2]
      const recess =
        b.zone === 'approach' ? 0.06 : clamp(max(abs(x) - halfWidth + 0.1, abs(z) - halfLength + 0.1) / 4)
      const dungeon =
        slider ||
        b.zone === 'cellar' ||
        b.zone === 'panel' ||
        b.zone === 'descent' ||
        (b.zone === 'stairwell' && z < gate.z - 0.04)
      const az = dungeon ? 0.138 : 1 - recess * 0.61
      const child = pow(clamp(1 - abs(y - 0.38) / 0.75), 3)
      let shade = az * (1 - 0.44 * child * recess)
      if (name === 'brick' || name === 'rubble') {
        shade *= 1 - 0.34 * clamp((y - 8) * 1.6)
        // Bounce light comes from the courtyard. Shade the backs of the
        // piers and undersides of the ribs, even in the low detail mesh.
        const dx = abs(x) - halfWidth,
          dz = abs(z) - halfLength
        const depth = max(dx, dz)
        if (
          (b.zone === 'outside' || b.zone === 'gate') &&
          depth > -0.48 &&
          depth < 3.82 &&
          y >= 0.35 &&
          y < 7.3
        ) {
          const facing = -(dx > dz ? Math.sign(x) * b.n[t] : Math.sign(z) * b.n[t + 2])
          const inVault = clamp((depth + 0.38) * 2)
          shade *= 1 + inVault * (0.57 * facing + min(0, b.n[t + 1]) * 0.46 - 0.12)
          if (name === 'brick') {
            b.color[t] *= 0.78
            b.color[t + 1] *= 1.13
            b.color[t + 2] *= 1.38
          }
        }
      }
      if (name === 'grass') shade *= 0.57
      if (name === 'iron' && dungeon)
        shade = slider || b.zone === 'cellar' || b.zone === 'panel' || z < -30 ? 0.67 : 1.91
      if (name !== 'lit') for (let k = 0; k < 3; k++) b.color[t + k] *= shade
      if (b.zone === 'cellar' || b.zone === 'panel') windowLight(x, y, z, b.color, t)
      // Block the interior light behind solid walls and the outer face
      // of the double doors. The glazed transom has its own backlight.
      const outerFace = doorway && z > gate.z
      let energy = 0,
        indoorEnergy = 0
      for (const a of nearby.get(bucket(x, z)) ?? empty) {
        if ((outdoor && !a.outdoor) || (outerFace && a.z < gate.z)) continue
        const dx = a.x - x,
          dz = a.z - z
        if (abs(dx) > 4 || abs(dz) > 4) continue
        const dy = a.y - y,
          d2 = dx * dx + dy * dy + dz * dz
        if (d2 > 16) continue
        const dot = dx * b.n[t] + dy * b.n[t + 1] + dz * b.n[t + 2]
        const contribution =
          (a.power * pow(1 - d2 / 16, 2) * (0.14 + 0.86 * clamp(dot / sqrt(d2 + 0.001)))) / (0.26 + d2)
        energy += contribution
        if (!a.outdoor) indoorEnergy += contribution
      }
      const scale = dungeon ? -6.3 : 1 + 0.83 * recess
      const bias = dungeon ? -0.36 : 0
      lighting.setXY(j, energy * scale + bias, indoorEnergy * scale + bias)
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(b.color, 3))
    geo.setAttribute('lamp', lighting)
    geo.setIndex(b.i)
    const mesh = new T.Mesh(geo, outdoor && outdoorFixtures[name] ? outdoorFixtures[name] : mats[name])
    const lite = new T.BufferGeometry()
    for (const [att, data] of Object.entries(geo.attributes)) lite.setAttribute(att, data)
    lite.setIndex(b.light)
    // Keep flower beds, tree silhouettes, lamp fittings and iron bars in the
    // intermediate level. These details read clearly even at a distance.
    const balanced = ['leaf', 'blade', 'iron', 'gold', 'lit', 'kilim', 'glass'].includes(name) ? geo : lite
    const material = mesh.material
    let quick = material
    // The reduced shader expects world-space vertices. Keep the animated
    // door on the regular material so its hinge also works in light mode.
    if (
      !moving[b.zone] &&
      !['pave', 'flag', 'tile', 'lit', 'opal', 'transom', 'glass', 'skylight'].includes(name)
    ) {
      if (!simple.has(material)) simple.set(material, diffuse(material, scene.fog, glow, outdoorLights))
      quick = simple.get(material)
    }
    if (b.zone === 'gate') mesh.layers.set(5)
    if (doorway) mesh.layers.set(1)
    if (b.zone === 'approach') mesh.layers.set(3)
    if (b.zone === 'outside' && ['bark', 'leaf', 'blade', 'grass'].includes(name)) mesh.layers.set(4)
    if (slider || b.zone === 'cellar' || b.zone === 'panel' || b.zone === 'descent') mesh.layers.set(2)
    mesh.name = name
    mesh.castShadow =
      b.zone !== 'cellar' &&
      b.zone !== 'descent' &&
      !moving[b.zone] &&
      !['glass', 'lit', 'shade', 'grass', 'tile', 'flag', 'pave', 'blade', 'gold'].includes(name)
    mesh.receiveShadow = true
    geo.computeBoundingBox()
    const bounds = geo.boundingBox
    // Include the vertex shader's maximum displacement in the culling bounds.
    if (name === 'leaf' || name === 'blade') bounds.expandByScalar(0.06)
    if (slider) bounds.expandByScalar(1.45)
    mesh.boundingSphere = bounds.getBoundingSphere(new T.Sphere())
    const layer = mesh.layers.mask
    lods.push({
      mesh,
      full: geo,
      balanced,
      lite,
      material,
      quick,
      bounds,
      layer,
      zone: slider ? 'cellar' : b.zone,
    })
    mesh.matrixAutoUpdate = false
    if (moving[b.zone]) moving[b.zone].add(mesh)
    else scene.add(mesh)
    batches.delete(key)
  }
}

export function prepareView(camera, frustum, updateShadows, depth) {
  classifyView(lods, camera, frustum, updateShadows, depth)
}

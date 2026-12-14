import * as T from 'three'
import { scene, rand, cos, sin, TAU, clamp, abs } from './build.js'
import { daylight } from './garden.js'
export function mountains(sunset) {
  const data = Array.from({ length: 8192 }, () => rand(-0.5, 0.5))
  const noise = (v) => {
    const i = Math.floor(v),
      f = v - i
    return data[i & 8191] + (data[(i + 1) & 8191] - data[i & 8191]) * f
  }
  for (let layer = 0; layer < 2; layer++) {
    const n = 1400
    const geo = new T.PlaneGeometry(1, 1, n, 1)
    const p = geo.attributes.position
    const colors = []
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * TAU,
        d = layer ? 122 : 160
      const t = a * 18 + layer * 400
      let elev =
        0.365 +
        cos(a * 6 + 0.7) * 0.048 +
        noise(t * 0.25) * 0.17 +
        noise(t) * 0.074 +
        noise(t * 3) * 0.021 +
        noise(t * 17) * 0.006
      elev += 0.109 * Math.exp(-((a - 0.8) ** 2) * 11) - layer * 0.096
      p.setXYZ(i, d * sin(a), d * elev, -d * cos(a))
      p.setXYZ(i + n + 1, d * sin(a), -30, -d * cos(a))
      colors.push(1 + noise(t * 0.55) * 0.03)
    }
    geo.setAttribute('tone', new T.Float32BufferAttribute(colors.concat(colors), 1))
    const m = new T.ShaderMaterial({
      uniforms: { daylight, sunset, layer: { value: layer } },
      side: T.DoubleSide,
      transparent: true,
      forceSinglePass: true,
      depthWrite: false,
      vertexShader: `
        attribute float tone;
        varying float lum;
        void main(){
          lum=tone;
          gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying float lum;
        uniform float daylight,sunset,layer;
        void main(){
          vec3 col=mix(vec3(.246,.39,.54),vec3(.57,.364,.24),sunset);
          col=mix(vec3(.004,.013,.033),col,daylight);
          gl_FragColor=vec4(col*(.74-layer*.32)*lum,.55+layer*.14);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    scene.add(new T.Mesh(geo, m))
  }
}

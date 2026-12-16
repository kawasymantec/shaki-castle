import * as T from 'three'
import { scene, rand, cos, sin, TAU } from './build.js'
import { atmosphere } from './air.js'
export function mountains(skyUniforms) {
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
    // Both ridges are opaque depth occluders. Atmospheric perspective is
    // part of their colour, so the sky's stars and moon cannot bleed through.
    const m = new T.ShaderMaterial({
      uniforms: { ...skyUniforms, layer: { value: layer } },
      side: T.DoubleSide,
      vertexShader: `
        attribute float tone;
        varying float lum;
        varying vec3 ray;
        void main(){
          lum=tone;
          ray=position-cameraPosition;
          gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying float lum;
        varying vec3 ray;
        uniform float layer;
        ${atmosphere}
        void main(){
          vec3 d=normalize(ray);
          float mist=clamp(1.-1.64*d.y,0.,1.);
          vec3 night=mix(vec3(.005,.017,.049),vec3(.002,.007,.018),layer);
          float glow=.00019/(.006+dot(d-moon,d-moon));
          night+=vec3(.34,.60,1.)*(.009*mist+glow)*(1.-.8*layer);
          vec3 col=night*lum;
          if(daylight>0.){
            vec3 air=scatteredLight(skyUV(d),mist,length(direction-d));
            vec3 rock=mix(vec3(.246,.39,.54),vec3(.57,.364,.24),sunset)*lum;
            vec3 farRidge=mix(air,rock*.74,.55);
            col=mix(col,mix(farRidge,rock*.42,layer*.69),daylight);
          }
          gl_FragColor=vec4(col,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    scene.add(new T.Mesh(geo, m))
  }
}

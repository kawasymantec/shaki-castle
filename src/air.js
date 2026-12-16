import * as T from 'three'
import { scene, rand, time, outdoorLights } from './build.js'
import { daylight } from './garden.js'

// Daylight scattered by the air in front of a ridge has the same hue as
// the surrounding sky. The sun, moon and stars belong to the sky alone.
export const atmosphere = `
  uniform vec3 direction,moon;
  uniform float daylight,sunset;
  uniform sampler2D photo,blue;
  const vec3 gold=vec3(1.,.355,.062);
  vec2 skyUV(vec3 d){
    return vec2(atan(d.x,-d.z)*.15915+.685,clamp(asin(d.y)*.61733+.03,.03,.998));
  }
  vec3 scatteredLight(vec2 uv,float horizon,float sunD){
    vec3 sky=mix(texture2D(photo,uv).rgb,texture2D(blue,uv).rgb,smoothstep(.0,.51,sunset));
    sky*=mix(vec3(.39,.73,1.19),vec3(1.6,.74,.34),sunset*horizon);
    return sky+gold*sunset*(.45*horizon+.042/(.064+sunD*sunD*3.));
  }
`

export function pollen() {
  const p = []
  for (let i = 0; i < 630; i++) p.push(rand(-13, 13), rand(0.25, 7.7), rand(-17, 17))
  for (let i = 0; i < 54; i++) p.push(rand(-1.3, 1.3), rand(-3.64, -1.18), rand(-46, -31))
  for (let i = 0; i < 121; i++) p.push(rand(1.9, 26), rand(-3.64, -1.18), rand(-46, -40.3))
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  const particles = new T.Points(
    geo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { clock: time, daylight, outdoorLights },
      vertexShader: `
      uniform float clock,daylight,outdoorLights;
      varying float lum;
      void main(){
        vec3 v=position;
        v.x+=.23*sin(clock*.38+position.z);
        v.y+=.16*cos(clock*.68+position.x)+.09*sin(clock*1.08+position.z);
        v.z+=.082*sin(clock*.8+position.y);
        vec4 eye=modelViewMatrix*vec4(v,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(-10./eye.z,1.,4.);
        lum=.47*pow(.5+.5*sin(dot(v,vec3(1.3,1.5,5.))+clock*1.3),3.)*
          smoothstep(0.,1.,-eye.z)*(1.-smoothstep(12.,21.,-eye.z));
        lum*=position.y<0. ? .43 : max(daylight,outdoorLights);
      }`,
      fragmentShader: `
      varying float lum;
      void main(){
        gl_FragColor=vec4(1.,.71,.32,lum*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));
      }`,
    }),
  )
  particles.layers.enable(1)
  scene.add(particles)
}

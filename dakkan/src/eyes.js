import * as T from 'three'

// The eye and inner lip triangles share one small material group. Measure
// the cornea in head space AFTER the lids move, before skeletal animation.
// Closing an eyelid now covers the iris instead of squashing its texture.
export function eyeMaterial(r, map, lantern) {
  const material = new T.MeshBasicMaterial({ map, side: T.DoubleSide })
  material.customProgramCacheKey = () => 'nagi-eyes'
  material.onBeforeCompile = (s) => {
    s.uniforms.look = { value: r.glance }
    s.uniforms.lantern = lantern
    s.vertexShader =
      'varying vec3 eyePoint;\n' +
      s.vertexShader.replace(
        '#include <morphtarget_vertex>',
        `#include <morphtarget_vertex>
       float side = sign(position.x);
       vec2 center = vec2(side * 34.1 + 0.55,1686.5);
       eyePoint = vec3(transformed.xy * 1000. - center,side);
       if(position.y < 1.65) {
         eyePoint = vec3(position.x*1000.+1., (position.y-transformed.y)*1000.,morphTargetInfluences[4]);
       }`,
      )
    s.fragmentShader =
      `varying vec3 eyePoint;
      uniform vec4 look;
      uniform float lantern;
      ` +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `
        vec3 lightColor = mix(vec3(.4,.49,.66),vec3(1.32,1.1,.94),lantern);
        if(vMapUv.y < .41) {
          // The upper teeth catch a little indirect light on a deep breath.
          // The shadow below them follows the moving lip line.
          float x = abs(eyePoint.x);
          float y = eyePoint.y;
          float opening = eyePoint.z;
          float center = 1. - smoothstep(7.,17.,x);
          float edge = 1.25 - .035*x + .09*cos(.74*x);
          float enamel = (1.-smoothstep(edge-.46,edge+.46,y)) * center *
            smoothstep(.32,.81,opening) * smoothstep(-1.45,.45,y);
          vec3 inside = mix(vec3(.024,.005,.005),vec3(.086,.021,.019),
            smoothstep(1.9,4.8,y));
          diffuseColor.rgb = mix(inside,vec3(.27,.184,.132),enamel) * lightColor;
        } else {
          vec2 aim = look.xy - vec2(eyePoint.z * look.z,0.);
          vec2 q = eyePoint.xy - aim;
          float d = length(q);
          float aa = clamp(fwidth(d),.1,2.8);
          float lid = smoothstep(.0,.62,look.w);
          float shade = 1. - .44 * smoothstep(-1.,4.6,eyePoint.y);
          vec3 white = mix(vec3(.285,.224,.197),vec3(.15,.073,.051),
            smoothstep(7.,15.,abs(eyePoint.x)));

          // Use the brown iris from her portrait, sampling the lower
          // hemisphere to avoid carrying over a baked lid and reflection.
          vec2 center = vec2(eyePoint.z > 0. ? 1052. : 1263.,437.);
          vec2 irisUV = center + vec2(-q.x,abs(q.y)) * 2.85;
          vec3 brown = texture2D(map,vec2(irisUV.x/1536.,1.-irisUV.y/1024.)).rgb;
          vec3 iris = brown * vec3(1.17,1.04,.97) + vec3(.018,.008,.004);
          iris *= 1. - .71 * smoothstep(4.5,5.8,d);
          float pupil = mix(3.28,2.49,lantern);
          iris = mix(vec3(.004,.003,.004),iris,smoothstep(pupil-aa*.45,pupil+aa*.45,d));
          vec3 eye = mix(iris,white,smoothstep(6.06-aa*.6,6.06+aa*.6,d));
          // The reflected light moves more slowly than the pupil.
          vec2 glint = eyePoint.xy - aim*.43 - vec2(1.23,1.54);
          float spec = 1.-smoothstep(.14,.79 + .27*aa,length(glint));
          float wet = .058 * exp(-.32*abs(glint.x) - 1.1*abs(glint.y));
          diffuseColor.rgb = lightColor * ((1.-.85*lid)*shade*eye +
            (1.-lid) * (spec * .7 + wet));
        }`,
      )
  }
  return material
}

import * as T from 'three'

// A single diffuse program for low-end devices during gestures. Static
// meshes are in world space. Light at the vertices, test shadows per pixel.
const sunDir = { value: new T.Vector3() },
  sunlight = { value: new T.Color() },
  sky = { value: new T.Color() },
  ground = { value: new T.Color() }
let sun
export function setSun(directional, hemi) {
  sun = directional
  sunDir.value.copy(sun.position).normalize()
  sunlight.value.copy(sun.color).multiplyScalar(sun.intensity / Math.PI)
  sky.value.copy(hemi.color).multiplyScalar(hemi.intensity / Math.PI)
  ground.value.copy(hemi.groundColor).multiplyScalar(hemi.intensity / Math.PI)
}
const white = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)
white.needsUpdate = true
export function diffuse(m, fog, glow) {
  const shader = new T.ShaderMaterial({
    vertexColors: true,
    side: m.side,
    uniforms: {
      sunDir,
      sunlight,
      sky,
      ground,
      glow,
      albedo: { value: m.map || white },
      tint: { value: m.color.clone().multiplyScalar(1 - m.metalness) },
      threshold: { value: m.alphaTest },
      shadow: { value: null },
      lightMatrix: { value: null },
      fog: { value: fog.color },
      density: { value: 0 },
    },
    vertexShader: `
      attribute float lamp;
      uniform vec3 sunDir,sunlight,sky,ground,tint;
      uniform float glow;
      uniform mat4 lightMatrix;
      varying vec2 st;
      varying vec3 lit,ambient,shadowPos;
      void main(){
        st=uv;
        vec3 n=normalize(normal), base=tint*color;
        lit=base*sunlight*(lamp<0.?0.:max(0.,dot(n,sunDir)));
        ambient=base*(mix(ground,sky,n.y*.5+.5)+vec3(1.,.395,.09)*(lamp<0.?-lamp:lamp*glow));
        shadowPos=(lightMatrix*vec4(position+n*.031,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      #include <packing>
      uniform sampler2D albedo,shadow;
      uniform float threshold,density;
      uniform vec3 fog;
      varying vec2 st;
      varying vec3 lit,ambient,shadowPos;
      void main(){
        vec4 c=texture2D(albedo,st);
        if(c.a<threshold)discard;
        float shade=step(shadowPos.z-.0002,unpackRGBAToDepth(texture2D(shadow,shadowPos.xy)));
        if(any(lessThan(shadowPos.xy,vec2(0.)))||any(greaterThan(shadowPos,vec3(1.)))) shade=1.;
        float d=density/gl_FragCoord.w;
        gl_FragColor=vec4(mix(fog,c.rgb*(ambient+lit*shade),exp(-d*d)),1.);
      }`,
  })
  // The Three.js depth pass uses these properties to cut holes in foliage.
  if (m.alphaTest) {
    shader.map = m.map
    shader.alphaTest = m.alphaTest
  }
  shader.onBeforeRender = () => {
    shader.uniforms.shadow.value = sun.shadow.map.texture
    shader.uniforms.lightMatrix.value = sun.shadow.matrix
    shader.uniforms.density.value = fog.density
  }
  return shader
}

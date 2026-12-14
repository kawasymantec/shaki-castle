import * as T from 'three'
import { direction, sunset } from './light.js'
export function compositor(renderer, scene, camera) {
  const target = () =>
    new T.WebGLRenderTarget(1, 1, {
      type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
      samples: 0,
      depthTexture: new T.DepthTexture(1, 1),
    })
  // Keep the motion target warm between gestures. Reallocate only on resize
  // or when the measured frame budget changes.
  const still = target(),
    active = target()
  const solar = new T.Vector3(),
    pixel = new T.Vector2(),
    lens = new T.Vector2()
  const pass = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const shader = new T.ShaderMaterial({
    uniforms: {
      solar: { value: solar },
      sunset,
      quick: { value: false },
      depth: { value: null },
      screen: { value: null },
      pixel: { value: pixel },
      lens: { value: lens },
      cheap: { value: false },
    },
    vertexShader: `
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader: `
      varying vec2 st;
      uniform sampler2D depth,screen;
      uniform vec2 pixel,lens;
      uniform bool quick,cheap;
      uniform vec3 solar;
      uniform float sunset;
      float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 pos(vec2 uv){
        float z=.05/(1.-.99984375*texture2D(depth,uv).x);
        return vec3((2.*uv-1.)*lens,-1.)*z;
      }
      vec3 edge(vec3 p,vec2 delta){
        vec3 a=pos(st+delta)-p,b=p-pos(st-delta);
        return abs(a.z)<abs(b.z)?a:b;
      }
      void main(){
        vec3 p=pos(st);
        float jitter=noise(gl_FragCoord.xy),ao=0.;
        vec3 c=texture2D(screen,st).rgb;
        float theta=jitter*6.283;
        vec2 dir=vec2(cos(theta),sin(theta));
        if(!quick&&p.z> -55.){
          vec3 n=normalize(cross(edge(p,vec2(pixel.x,0.)),edge(p,vec2(0.,pixel.y))));
          for(int i=0;i<10;i++){
            float r=(float(i)+jitter+.6)/10.6;
            vec2 d=dir*min(.105, .61*r*r/(-p.z))/lens;
            vec3 v=pos(st+floor(d/pixel+.5)*pixel)-p;
            float dist=length(v);
            ao+=max(0.,dot(n,v)/(dist+.001)-.084)*(1.-smoothstep(.05,1.47,dist));
            dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
          }
          c*=exp(-ao*.46);
        }
        vec3 haze=vec3(0.);
        if(!quick)for(int j=0;j<4;j++){
          vec3 s=texture2D(screen,st+dir*(float(j)+1.)*.0075/lens).rgb;
          haze+=min(vec3(4.),max(vec3(0.),s-vec3(.74)));
          dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
        }
        c+=haze*.016;
        if(solar.z>0.&&sunset>.01){
          vec2 offset=solar.xy-st;
          float d=length(offset*lens);
          if(d<.72){
            float light=0.;
            // Sample toward the bright end of the ray where the t² weight
            // is largest. Preserve the integral when using fewer samples.
            int taps=cheap?3:(quick?5:10);
            for(int j=0;j<10;j++){
              if(j>=taps)break;
              float t=pow((float(j)+jitter)/float(taps),.33333);
              vec2 point=st+offset*t;
              float mask=step(.9995,texture2D(depth,point).x);
              light+=mask;
            }
            float k=light*(5.85/float(taps))*sunset*solar.z*(1.-smoothstep(.0,.72,d));
            c+=vec3(1.,.49,.115)*k*.045;
          }
        }
        c=mix(vec3(dot(c,vec3(.25,.66,.09))),c,.99);
        c+=vec3(.003,.005,.008);
        c*=1.06-.38*dot(st-.5,st-.5);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=.009*(jitter-.5);
      }`,
  })
  pass.add(new T.Mesh(new T.PlaneGeometry(2, 2), shader))
  return (motion, quality) => {
    const rt = motion ? active : still
    const samples = quality.msaa ? 4 : 0
    if (rt.samples !== samples) {
      rt.dispose()
      rt.samples = samples
    }
    shader.uniforms.quick.value = !quality.fullEffects
    shader.uniforms.cheap.value = quality.cheap
    shader.uniforms.depth.value = rt.depthTexture
    shader.uniforms.screen.value = rt.texture
    const w = renderer.domElement.width,
      h = renderer.domElement.height
    rt.setSize(w, h)
    pixel.set(1 / w, 1 / h)
    lens.y = Math.tan((camera.fov * Math.PI) / 360)
    lens.x = lens.y * camera.aspect
    camera.updateMatrixWorld()
    solar.copy(direction.value).transformDirection(camera.matrixWorldInverse)
    const forward = -solar.z
    const sx = 0.5 + (0.5 * solar.x) / (lens.x * forward),
      sy = 0.5 + (0.5 * solar.y) / (lens.y * forward)
    const vis = T.MathUtils.clamp(Math.min(sx, sy, 1 - sx, 1 - sy) * 12, 0, 1)
    solar.set(sx, sy, forward > 0 ? vis : 0)
    renderer.setRenderTarget(rt)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    renderer.render(pass, ortho)
  }
}

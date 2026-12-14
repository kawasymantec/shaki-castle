import * as T from 'three'
import { direction, sunset } from './light.js'
import { daylight } from './garden.js'
import { clerestory, jailY } from './cellar-plan.js'
import { gate, jailAngle, jailPoint } from './descent-plan.js'
export function compositor(renderer, scene, camera) {
  // Reuse one colour/depth pair across all input states.
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const rt = new T.WebGLRenderTarget(1, 1, {
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    // sRGB storage preserves much finer steps near black on 8-bit devices.
    colorSpace: hdr ? T.NoColorSpace : T.SRGBColorSpace,
    depthTexture: new T.DepthTexture(1, 1),
  })
  const solar = new T.Vector3(),
    pixel = new T.Vector2(),
    lens = new T.Vector2()
  const [wx, wz] = jailPoint(clerestory.x, clerestory.z)
  const height = (clerestory.sill + clerestory.top) / 2
  const windowCenter = new T.Vector3(wx, jailY + height, wz)
  const aperture = new T.Vector3()
  // Shear the view into the shaft's frame. The window becomes a box
  // extending to the patch of light baked into the floor.
  const toBeam = new T.Matrix4()
  toBeam.elements[8] = -clerestory.drift
  toBeam.elements[9] = height / clerestory.reach
  toBeam.multiply(new T.Matrix4().makeRotationY(-jailAngle))
  toBeam.multiply(new T.Matrix4().makeTranslation(-wx, -windowCenter.y, -wz))
  const viewToBeam = new T.Matrix4()
  const beamBounds = new T.Box3(
    new T.Vector3(-clerestory.w / 2, clerestory.sill - height, 0),
    new T.Vector3(clerestory.w / 2, clerestory.top - height, 4),
  ).applyMatrix4(toBeam.clone().invert())
  const pass = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const shader = new T.ShaderMaterial({
    uniforms: {
      solar: { value: solar },
      sunset,
      daylight,
      aperture: { value: aperture },
      galleryMoon: { value: 0 },
      threshold: { value: new T.Vector4() },
      viewToBeam: { value: viewToBeam },
      windowSize: { value: new T.Vector2(clerestory.w, clerestory.top - clerestory.sill) },
      inPassage: { value: false },
      night: { value: 0 },
      flare: { value: 0 },
      effects: { value: 1 },
      depth: { value: null },
      screen: { value: null },
      pixel: { value: pixel },
      lens: { value: lens },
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
      uniform vec2 pixel,lens,windowSize;
      uniform bool inPassage;
      uniform mat4 viewToBeam;
      uniform int effects;
      uniform vec3 solar,aperture;
      uniform float sunset,daylight,night,flare,galleryMoon;
      uniform vec4 threshold;
      float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 pos(vec2 uv){
        float z=.05/(1.-.99984375*texture2D(depth,uv).x);
        return vec3((2.*uv-1.)*lens,-1.)*z;
      }
      vec3 edge(vec3 p,vec2 delta){
        vec3 a=pos(st+delta)-p,b=p-pos(st-delta);
        return abs(a.z)<abs(b.z)?a:b;
      }
      vec3 phosphor(float signal,vec3 p){
        // Centre-weighted infrared gain. Keep nearby stone legible at
        // either solar exposure, with falloff towards the distant arch.
        vec2 lensUV=(st-.5)*2.;
        float edgeLoss=dot(lensUV,lensUV);
        float dist2=dot(p,p);
        float gain=mix(155.,74.,daylight)/(1.+.126*dist2+.009*dist2*dist2);
        // Only the full material shader adds a constant to the lamp term.
        float black=effects==0?0.:.0018;
        float v=max(.0001,signal-black)*gain;
        float value=pow(v/(.76+v),.77);
        value*=.974-.212*edgeLoss;
        float grain=noise(gl_FragCoord.xy+17.3*noise(gl_FragCoord.yx));
        value+=.121*(grain-.5)+.009*sin(gl_FragCoord.y*2.47);
        value=clamp(value,0.,1.);
        vec3 phosphorColor=vec3(.004,.041,.075)+vec3(.049,.789,.72)*value;
        return mix(phosphorColor,vec3(.95,1.,.955),smoothstep(.073,.296,signal));
      }
      // Clip the view ray to the lit air, stopping at the scene depth.
      // One analytic intersection, no ray marching or extra render pass.
      float shaft(vec3 p){
        vec3 a=viewToBeam[3].xyz, d=mat3(viewToBeam)*p;
        vec3 inv=1./mix(d,vec3(.00001),lessThan(abs(d),vec3(.00001)));
        vec3 near=(vec3(-.5*windowSize,0.)-a)*inv;
        vec3 far=(vec3(.5*windowSize,4.)-a)*inv;
        vec3 lo=min(near,far),hi=max(near,far);
        float enter=max(0.,max(lo.x,max(lo.y,lo.z)));
        float leave=min(1.,min(hi.x,min(hi.y,hi.z)));
        if(enter>=leave) return 0.;
        vec3 mid=a+d*(enter+leave)*.5;
        float width=abs(mid.x)/windowSize.x;
        float bars=smoothstep(.012,.037+.029*mid.z,abs(width-1./6.));
        float falloff=(1.-smoothstep(.35,.5,width))/(1.+mid.z*mid.z*.52);
        return length(p)*(leave-enter)*falloff*(.32+.68*bars);
      }
      void main(){
        vec3 p=pos(st);
        float jitter=noise(gl_FragCoord.xy),ao=0.;
        vec3 c=texture2D(screen,st).rgb;
        float theta=jitter*6.283;
        vec2 dir=vec2(cos(theta),sin(theta));
        if(effects>0&&p.z> -55.){
          vec3 n=normalize(cross(edge(p,vec2(pixel.x,0.)),edge(p,vec2(0.,pixel.y))));
          int count = effects==2?10:6;
          for(int i=0;i<10;i++){
            if(i>=count) break;
            float r=(float(i)+jitter+.6)/(float(count)+.6);
            vec2 d=dir*min(.105, .61*r*r/(-p.z))/lens;
            vec3 v=pos(st+floor(d/pixel+.5)*pixel)-p;
            float dist=length(v);
            ao+=max(0.,dot(n,v)/(dist+.001)-.084)*(1.-smoothstep(.05,1.47,dist));
            dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
          }
          c*=exp(-ao*4.6/float(count));
        }
        vec3 haze=vec3(0.);
        if(effects>0&&aperture.z==0.)for(int j=0;j<4;j++){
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
            int taps=effects==2?10:(effects==1?6:3);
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
        // A small halo follows the real opening, even when the player
        // looks off-axis. The depth test hides it behind masonry.
        if(inPassage) c+=vec3(.64,.84,1.)*shaft(p)*(.014+.126*daylight);
        float radius=length(st-.5)*1.8;
        if(aperture.z>0. && -pos(aperture.xy).z>aperture.z-.42){
          vec2 offset=2.*(st-aperture.xy)*lens;
          radius=length(offset);
          vec2 d=max(abs(offset)*aperture.z-windowSize*vec2(.4,.33),vec2(0.));
          float halo=1./(1.+18.*dot(d,d));
          c+=vec3(.55,.8,1.)*halo*(.04+.19*daylight+.094*night);
          c+=night*vec3(.32,.66,.42)/(1.+3.35*dot(d,d));
        }
        // Cool courtyard light stops at the recessed timber screen.
        if(galleryMoon>0.){
          float falloff=smoothstep(.295,1.32,dot(threshold,vec4(p,1.)));
          float luma=dot(c,vec3(.33,.53,.14));
          vec3 moon=vec3(.07,1.1,2.51)*luma+vec3(.001,.014,.047);
          c=mix(c,moon,galleryMoon*falloff*(1.-smoothstep(.13,.62,luma)));
        }
        float signal=dot(c,vec3(.4,.48,.12));
        c=mix(vec3(dot(c,vec3(.25,.66,.09))),c,.99);
        c+=vec3(.003,.005,.008);
        c*=1.06-.38*dot(st-.5,st-.5);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        if(night>0.) gl_FragColor.rgb=mix(gl_FragColor.rgb,phosphor(signal,p),night);
        if(flare>0.){
          float wash=flare*(.84+.51*(1.-smoothstep(.0,1.14,radius)));
          gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.986,1.,.98),min(1.,wash));
        }
        gl_FragColor.rgb+=.009*(jitter-.5);
      }`,
  })
  pass.add(new T.Mesh(new T.PlaneGeometry(2, 2), shader))
  return (quality, vision, frustum) => {
    const samples = quality.msaa ? 4 : 0
    if (rt.samples !== samples) {
      rt.dispose()
      rt.samples = samples
    }
    shader.uniforms.effects.value = quality.effects
    shader.uniforms.depth.value = rt.depthTexture
    shader.uniforms.screen.value = rt.texture
    const w = renderer.domElement.width,
      h = renderer.domElement.height
    rt.setSize(w, h)
    pixel.set(1 / w, 1 / h)
    lens.y = Math.tan((camera.fov * Math.PI) / 360)
    lens.x = lens.y * camera.aspect
    camera.updateMatrixWorld()
    const offset = camera.position.z - gate.z
    const strength =
      (1 - daylight.value) *
      (1 - T.MathUtils.smoothstep(Math.hypot(camera.position.x - gate.x, offset), 4.97, 9)) *
      (1 - T.MathUtils.smoothstep(camera.position.y, 2.52, 3.75))
    shader.uniforms.galleryMoon.value = strength
    if (strength > 0) {
      const m = camera.matrixWorld.elements
      shader.uniforms.threshold.value.set(m[2], m[6], m[10], offset)
    }
    shader.uniforms.night.value = vision.night
    shader.uniforms.flare.value = vision.flare
    aperture.set(0, 0, 0)
    const nearby =
      camera.position.y < 0 &&
      camera.position.distanceToSquared(windowCenter) < 15 ** 2 &&
      frustum.intersectsBox(beamBounds)
    shader.uniforms.inPassage.value = nearby
    if (nearby) {
      viewToBeam.multiplyMatrices(toBeam, camera.matrixWorld)
      aperture.copy(windowCenter).applyMatrix4(camera.matrixWorldInverse)
      const depth = -aperture.z
      if (depth > 0.05) {
        aperture.applyMatrix4(camera.projectionMatrix)
        const visible = Math.abs(aperture.x) <= 1 && Math.abs(aperture.y) <= 1
        aperture.set(0.5 + aperture.x * 0.5, 0.5 + aperture.y * 0.5, visible ? depth : 0)
      } else aperture.set(0, 0, 0)
    }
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

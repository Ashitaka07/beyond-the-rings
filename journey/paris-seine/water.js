(() => {
  const T = window.THREE;
  const water = document.getElementById('water');
  const stage = document.getElementById('stage');
  const width = 1672, height = 941;
  const shoreline = [[0,707],[240,694],[499,683],[795,675],[975,664],[1124,657],[1261,665],[1440,648],[1672,647]];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cover() {
    const w=stage.clientWidth,h=stage.clientHeight;
    const scale=Math.max(w/width,h/height);
    return {w,h,sw:width*scale,sh:height*scale};
  }
  function isWater(x,y) {
    const {w,h,sw,sh}=cover();
    const u=(x+(sw-w)/2)/sw*width,v=(y+(sh-h)/2)/sh*height;
    if(u<0||u>width||v>height)return false;
    const i=shoreline.findIndex(([edge])=>edge>=u);
    if(i<1)return v>shoreline[0][1]+12;
    const [a,b]=shoreline[i-1],[c,d]=shoreline[i];
    return v>b+(d-b)*(u-a)/(c-a)+12;
  }
  let emit;
  function fallback(x,y) {
    if(reduced)return;
    const ring=document.createElement('i');
    ring.className='ring';
    ring.style.left=x+'px';
    ring.style.top=y+'px';
    ring.addEventListener('animationend',()=>ring.remove(),{once:true});
    water.append(ring);
  }
  window.seineWater={isWater,ripple:(x,y)=>{if(isWater(x,y))(emit||fallback)(x,y);}};
  if(!T||reduced||location.protocol==='file:')return;
  let renderer;
  try {renderer=new T.WebGLRenderer({alpha:true,antialias:false});}
  catch {return;}
  renderer.setPixelRatio(Math.min(1.6,window.devicePixelRatio));
  const scene=new T.Scene(),camera=new T.Camera(),loader=new T.TextureLoader();
  let ready=0;
  let failed=false;
  const loaded=()=>{if(++ready===2&&!failed){water.dataset.engine='glsl';water.append(renderer.domElement);}};
  const failure=()=>{failed=true;renderer.dispose();};
  const art=loader.load('art/river-panorama.png',loaded,undefined,failure);
  const mask=loader.load('art/river-water-mask.svg',loaded,undefined,failure);
  const hits=Array.from({length:8},()=>new T.Vector3(-3,-3,-5));
  const view=new T.Vector2(), crop=new T.Vector2();
  const uniforms={art:{value:art},mask:{value:mask},view:{value:view},crop:{value:crop},hits:{value:hits},clock:{value:0}};
  const material=new T.ShaderMaterial({
    transparent:true,depthTest:false,uniforms,
    vertexShader:`
      varying vec2 uv0;
      void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,
    fragmentShader:`
      varying vec2 uv0;
      uniform sampler2D art,mask;
      uniform vec2 view,crop;
      uniform vec3 hits[8];
      uniform float clock;
      void main(){
        vec2 base=(uv0-.5)*crop+.5;
        float wet=texture2D(mask,base).r;
        vec2 delta=vec2(0.);
        float energy=0.;
        for(int i=0;i<8;i++){
          float age=clock-hits[i].z;
          vec2 offset=(uv0-hits[i].xy)*vec2(view.x/view.y,1.);
          float distanceToHit=length(offset);
          float fade=clamp(1.-age/1.45,0.,1.);
          float front=distanceToHit-age*.12;
          float envelope=exp(-abs(front)*32.)*fade;
          float wave=sin(front*150.)*envelope;
          delta+=normalize(offset+vec2(.0001))*wave*.012;
          energy+=envelope;
        }
        vec2 sampleAt=base+delta*crop*wet;
        vec3 color=texture2D(art,sampleAt).rgb;
        float dst=texture2D(mask,sampleAt).r;
        gl_FragColor=vec4(color,clamp(energy*3.,0.,1.)*wet*dst);
      }
    `
  });
  scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material));
  const resize=()=>{
    const {w,h,sw,sh}=cover();
    renderer.setSize(w,h,false);
    view.set(w,h);crop.set(w/sw,h/sh);
  };
  new ResizeObserver(resize).observe(stage);
  resize();
  let index=0,frame=0,last=0;
  function draw(time){
    uniforms.clock.value=time/1000;
    renderer.render(scene,camera);
    frame=time-last<1500?requestAnimationFrame(draw):0;
  }
  emit=(x,y)=>{
    if(ready!==2||failed){fallback(x,y);return;}
    const now=performance.now();
    hits[index].set(x/view.x,1-y/view.y,now/1000);
    index=(index+1)%hits.length;
    last=now;
    if(!frame)frame=requestAnimationFrame(draw);
  };
})();

(() => {
  const homePage=document.getElementById('home');
  if(homePage && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    homePage.addEventListener('pointermove',event=>{
      if(event.pointerType==='touch') return;
      const bounds=homePage.getBoundingClientRect();
      homePage.style.setProperty('--x',event.clientX-bounds.left+'px');
      homePage.style.setProperty('--y',event.clientY-bounds.top+'px');
    });
    homePage.addEventListener('pointerleave',()=>{
      homePage.style.removeProperty('--x');
      homePage.style.removeProperty('--y');
    });
  }
  const stage = document.querySelector('.ring-stage');
  if (!stage || !window.THREE || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const T = window.THREE;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({alpha:true, antialias:false});
  } catch {
    return;
  }
  const rings = Array.from(stage.querySelectorAll('svg circle'), circle => [
    Number(circle.getAttribute('cx')), Number(circle.getAttribute('cy')), circle.getAttribute('stroke')
  ]);
  const count = 2850;
  const positions = new Float32Array(count * rings.length * 3);
  const colors = new Float32Array(positions.length);
  for (const [ring, [x, y, color]] of rings.entries()) {
    const tint = new T.Color(color);
    for (let i=0; i<count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 84 + (Math.random()+Math.random()+Math.random()-1.5)*12;
      const index = (ring * count + i) * 3;
      positions.set([x + Math.cos(angle)*radius, 320-y + Math.sin(angle)*radius,0],index);
      colors.set([tint.r,tint.g,tint.b],index);
    }
  }
  const home = positions.slice();
  const velocity = new Float32Array(positions.length);
  const geometry = new T.BufferGeometry();
  const coordinates = new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',coordinates);
  geometry.setAttribute('color',new T.BufferAttribute(colors,3));
  const camera = new T.OrthographicCamera(0,726,320,0,.1,10);
  camera.position.z = 2;
  const scene = new T.Scene();
  const dot=document.createElement('canvas');
  dot.width=dot.height=32;
  const brush=dot.getContext('2d');
  const feather=brush.createRadialGradient(16,16,0,16,16,16);
  feather.addColorStop(0,'#fff');
  feather.addColorStop(.4,'#fffc');
  feather.addColorStop(1,'#fff0');
  brush.fillStyle=feather;
  brush.fillRect(0,0,32,32);
  const material=new T.PointsMaterial({
    vertexColors:true,map:new T.CanvasTexture(dot),size:2,
    transparent:true,opacity:.85,depthTest:false,depthWrite:false
  });
  scene.add(new T.Points(geometry,material));
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.domElement.setAttribute('aria-hidden','true');
  stage.append(renderer.domElement);
  const pointer = {x:0,y:0,active:false};
  let frame = 0;
  let settling = 0;
  function paint() {
    frame = 0;
    for (let i=0; i<positions.length; i+=3) {
      const dx=positions[i]-pointer.x, dy=positions[i+1]-pointer.y;
      const distance=Math.hypot(dx,dy);
      const force=pointer.active&&distance<83 ? (1-distance/83)*3.2/Math.max(distance,1) : 0;
      velocity[i]=(velocity[i]+(home[i]-positions[i])*.048+dx*force)*.84;
      velocity[i+1]=(velocity[i+1]+(home[i+1]-positions[i+1])*.048+dy*force)*.84;
      positions[i]+=velocity[i];
      positions[i+1]+=velocity[i+1];
    }
    if (settling === 0 && !pointer.active) {
      positions.set(home);
      velocity.fill(0);
    }
    coordinates.needsUpdate=true;
    renderer.render(scene,camera);
    if (settling-- > 0) frame=requestAnimationFrame(paint);
  }
  function resize() {
    if (!stage.clientWidth) return;
    renderer.setSize(stage.clientWidth,stage.clientHeight,false);
    material.size=Math.max(1.1,2.1*stage.clientWidth/726);
    renderer.render(scene,camera);
    stage.classList.add('rings-live');
  }
  function settle(frames) {
    settling=frames;
    if (!frame) frame=requestAnimationFrame(paint);
  }
  stage.addEventListener('pointermove',event => {
    const box=stage.getBoundingClientRect();
    pointer.x=(event.clientX-box.left)*726/box.width;
    pointer.y=320-(event.clientY-box.top)*320/box.height;
    pointer.active=true;
    settle(60);
  });
  const release=()=>{pointer.active=false; settle(45);};
  for (const event of ['pointerleave','pointerup','pointercancel']) stage.addEventListener(event,release);
  renderer.domElement.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    stage.classList.remove('rings-live');
  });
  renderer.domElement.addEventListener('webglcontextrestored',resize);
  new ResizeObserver(resize).observe(stage);
  resize();
})();

window.createParisObjects = function (T) {
  const metal = (color, roughness = .33) => new T.MeshStandardMaterial({
    color, roughness, metalness: .45
  });
  const gold = metal('#c89445', .32);
  const paleGold = metal('#e4b96c', .28);
  const steel = new T.MeshPhysicalMaterial({
    color:'#c3ae8a', roughness:.34, metalness:.49, clearcoat:.35, clearcoatRoughness:.29
  });
  const flameClock = {value:0};
  function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
    const object = new T.Mesh(geometry, material);
    object.position.set(x,y,z);
    parent.add(object);
    return object;
  }
  function box(parent, width, height, depth, material, x, y, z) {
    return mesh(parent,new T.BoxGeometry(width,height,depth),material,x,y,z);
  }
  function label(parent, text, z, y, rotation = 0, width = 1.15, height = .15) {
    const canvas = document.createElement('canvas');
    canvas.width=1024;
    canvas.height=128;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#594119';
    ctx.font='600 61px Georgia, serif';
    ctx.textAlign='center';
    ctx.fillText(text,512,83,980);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    const mark=mesh(parent,new T.PlaneGeometry(width,height),
      new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),0,y,z);
    mark.rotation.y=rotation;
  }
  function medal() {
    const group=new T.Group();
    // Rounded stamped edge, with the documented faces mapped separately.
    const profile=[
      [0,-.071],[.687,-.071],[.708,-.065],[.720,-.05],
      [.724,-.026],[.724,.026],[.720,.05],[.708,.065],[.687,.071],[0,.071]
    ].map(([radius,y])=>new T.Vector2(radius,y));
    const rim=mesh(group,new T.LatheGeometry(profile,144),gold);
    rim.rotation.x=Math.PI/2;
    const loader=new T.TextureLoader();
    function stamp(path, side) {
      const map=loader.load(window.exhibitionPhotos[path]);
      map.colorSpace=T.SRGBColorSpace;
      map.anisotropy=8;
      // Insets trim the mounting surface outside the circular stamped faces.
      map.repeat.set(.94,.94);
      map.offset.set(.03,.03);
      const stamp=mesh(group,new T.CircleGeometry(.697,144),new T.MeshStandardMaterial({
        map,bumpMap:map,bumpScale:.012,metalness:.25,roughness:.43,
        emissiveMap:map,emissive:'#302113'
      }),0,0,side*.073);
      if(side<0) stamp.rotation.y=Math.PI;
      mesh(group,new T.TorusGeometry(.704,.01,10,144),paleGold,0,0,side*.069);
    }
    stamp('photos/medal-obverse.jpg',1);
    stamp('photos/medal-reverse.jpg',-1);
    return group;
  }
  function torch() {
    const group=new T.Group();
    const height=2.1, rows=180, segments=112;
    const radiusAt = t => .041+.127*Math.pow(Math.cos(Math.PI*t/2),1.4);
    const profile=Array.from({length:rows+1},(_,i)=>{
      const t=2*i/rows-1;
      return new T.Vector2(radiusAt(t),t*height/2);
    });
    const shell=new T.LatheGeometry(profile,segments);
    const points=shell.attributes.position;
    for(let i=0;i<points.count;i++){
      const y=points.getY(i);
      if (y>=0) continue;
      const x=points.getX(i),z=points.getZ(i);
      const angle=Math.atan2(x,z);
      const amount=.006*Math.sin(y*90+1.6*Math.cos(angle*3)+.45*Math.sin(y*22+angle*5));
      const taper=Math.sin(Math.PI*Math.min(1,-y/.98))**.65;
      const scale=1+amount*taper/Math.hypot(x,z);
      points.setXYZ(i,x*scale,y,z*scale);
    }
    shell.computeVertexNormals();
    mesh(group,shell,steel);
    const lip=mesh(group,new T.TorusGeometry(.034,.006,12,64),steel,0,1.049);
    lip.rotation.x=Math.PI/2;
    mesh(group,new T.CylinderGeometry(.032,.032,.01,64),metal('#514738',.55),0,1.044);
    mesh(group,new T.CylinderGeometry(.041,.041,.013,64),steel,0,-1.048);
    label(group,'PARIS 2024',.164,.27,0,.11,.025);
    const flame=new T.Group();
    flame.name='torch-flame';
    flame.position.y=1.04;
    flame.visible=false;
    group.add(flame);
    const fireMaterial=new T.ShaderMaterial({
      uniforms:{time:flameClock},
      side:T.DoubleSide, transparent:true, depthWrite:false,
      vertexShader:`
        varying vec2 uvFire;
        void main(){
          uvFire=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }`,
      fragmentShader:`
        uniform float time;
        varying vec2 uvFire;
        void main(){
          vec2 uv=uvFire;
          float middle=.5+uv.y*(.11*sin(time*4.+uv.y*6.)+.075*sin(time*6.-uv.y*9.));
          float tip=1.-uv.y;
          float width=.065+.21*sin(uv.y*3.14159);
          width*=pow(tip,.45);
          float edge=abs(uv.x-middle)/max(.001,width);
          float alpha=(1.-smoothstep(.31,1.,edge))*smoothstep(0.,.07,uv.y)
            *(1.-smoothstep(.68,1.,uv.y));
          vec3 warm=mix(vec3(1.,.89,.52),vec3(1.,.32,.06),smoothstep(.05,.81,uv.y));
          warm=mix(warm,vec3(1.,.98,.78),.35*(1.-smoothstep(.02,.58,edge)));
          gl_FragColor=vec4(warm,alpha*.90);
          #include <colorspace_fragment>
        }`
    });
    for(const angle of [0,Math.PI/3,Math.PI*2/3]) {
      mesh(flame,new T.PlaneGeometry(.31,.44),fireMaterial,0,.22).rotation.y=angle;
    }
    const glow=new T.PointLight('#ffad59',3.2,1.6);
    glow.position.y=.12;
    flame.add(glow);
    return group;
  }
  function pins() {
    const group=new T.Group();
    const tray=new T.MeshStandardMaterial({color:'#3e2335',roughness:1});
    const rim=metal('#a97e56',.46);
    box(group,4.52,.083,1.35,tray,0,-.044,0);
    for(const z of [-.68,.68]) box(group,4.62,.105,.055,rim,0,-.008,z);
    for(const x of [-2.28,2.28]) box(group,.055,.105,1.38,rim,x,-.008,0);
    const loader=new T.TextureLoader();
    const entries=Object.entries(window.exhibitionPins || {}).sort(([a],[b]) =>
      Number(a.startsWith('spectator'))-Number(b.startsWith('spectator')));
    entries.forEach(([name,[data,ratio]],i)=>{
      const x=(i%5-2)*.88;
      const z=i<5?-.31:.31;
      const width=.53*Math.min(1,ratio);
      const height=.53/Math.max(1,ratio);
      const map=loader.load('data:image/webp;base64,'+data);
      map.colorSpace=T.SRGBColorSpace;
      for(const [y,color] of [[.027,'#bb8d58'],[.047,'#ffffff']]){
        const material=new T.MeshBasicMaterial({map,alphaTest:.5,color});
        const face=mesh(group,new T.PlaneGeometry(width,height),material,x,y,z);
        face.rotation.x=-Math.PI/2;
        face.name=name;
      }
    });
    return group;
  }
  return {medal,torch,pins, flameClock};
};

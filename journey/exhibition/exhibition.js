(() => {
  const room = document.getElementById('room');
  const dialog = document.getElementById('exhibit-dialog');
  const status = document.getElementById('exhibition-status');
  const near = document.getElementById('near-exhibit');
  const pad = document.getElementById('exhibition-pad');
  const exhibits = [
    {
      title: '巴黎 2024 海报', label: '01  奥运海报', kind: '馆藏海报',
      photo: '../../olympic-posters/olympic-posters/image/2024-paris-archive.jpg',
      description: '乌戈·加托尼把巴黎地标、比赛场馆和运动场景绘进一座想象中的城市。奥运与残奥海报可合成一幅双联画。',
      source: 'https://www.paris.fr/en/pages/spectacular-mural-unveiled-as-official-paris-2024-games-poster-27344',
      x: 0, z: -6.45
    },
    {
      title: '巴黎 2024 开幕式票样', label: '02  开幕式票样', kind: '馆藏门票',
      photo: '../../olympic-tickets/images/2024-summer-paris/0155-136d51cb.jpg',
      description: '这张票样由 Olympic Collection 收录，图注标明活动为 2024 年 7 月 26 日在塞纳河举行的巴黎奥运开幕式。',
      source: 'https://collectionolympique.org/en/memorabilia-collection-2/summer-olympic-tickets',
      x: -3.1, z: -2
    },
    {
      title: '比赛间隙的志愿者', label: '03  志愿者影像', kind: '巴黎 2024 · 现场摄影',
      description: '两张现场照片记录了赛场维护工作。一张摄于巴黎大皇宫的跆拳道赛场，一张摄于罗兰·加洛斯的奥运网球赛场。',
      gallery: [
        { path:'photos/volunteer-palais.jpg', caption:'大皇宫跆拳道赛场 · AlSepPhoenix · CC BY 4.0',
          source:'https://commons.wikimedia.org/wiki/File:Grand_Palais_-_JO_Paris_2024_-_Taekwondo_(04).jpg' },
        { path:'photos/volunteer-tennis.jpg', caption:'奥运网球男单决赛赛场 · Like tears in rain · CC BY-SA 4.0',
          source:'https://commons.wikimedia.org/wiki/File:Novak_Djokovic_vs._Carlos_Alcaraz,_2024_Summer_Olympics_men%27s_singles_tennis_tournament,_2024-08-04_(5).jpg' }
      ],
      x: 3.1, z: -2
    },
    { wall: true, x: -6.64, z: 1.65, ratio: 1.5,
      title: '樊振东夺得男单金牌', label: '04  樊振东 · 乒乓球', kind: '档案照 · 2017 年亚洲锦标赛',
      description: '樊振东在巴黎奥运会乒乓球男子单打决赛中战胜瑞典选手特鲁尔斯·莫雷加德，夺得金牌。展墙配图拍摄于 2017 年亚洲乒乓球锦标赛。',
      source: 'https://www.ittf.com/2025/08/04/one-year-ago-fan-zhendong-became-the-new-olympic-champion-in-paris/',
      photo: 'photos/fan.jpg', credit: 'XIAOYU TANG · CC BY-SA 2.0',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Fan_Zhendong_ATTC2017_1.jpeg',
      reportImage: 'https://www.reutersconnect.com/item/table-tennis-mens-singles-gold-medal-match/dGFnOnJldXRlcnMuY29tLDIwMjQ6bmV3c21sX1VQMUVLODQxMUJYS1g=',
      reportLabel: '查看路透社决赛现场照'
    },
    { wall: true, x: -6.64, z: -1.65, ratio: 2.49,
      title: '陈芋汐与全红婵夺得双人十米台金牌', label: '05  陈芋汐、全红婵 · 跳水', kind: '巴黎 2024 · 单人十米台赛后合影',
      description: '陈芋汐与全红婵在 7 月 31 日夺得女子双人十米跳台金牌。配图来自女子单人十米台赛后发布会，从左至右是银牌得主陈芋汐、金牌得主全红婵和铜牌得主金美莱。',
      source: 'https://www.worldaquatics.com/news/4072052/chen-yuxi-quan-hongchan-fourth-gold-diving-china-paris-2024-olympic-games',
      photo: 'photos/diving-medalists.jpg', credit: '中国新闻网 · CC BY 3.0',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Medalists_of_the_women%27s_10m_diving_platform_at_the_2024_Summer_Olympics.png'
    },
    { wall: true, x: 6.64, z: 1.65, ratio: 1.33,
      title: '丽贝卡·安德拉德夺得自由体操金牌', label: '06  安德拉德 · 自由体操', kind: '巴黎 2024 · 8 月 1 日赛场照片',
      description: '丽贝卡·安德拉德在 8 月 5 日赢得女子自由体操金牌。墙上的照片记录了她 8 月 1 日在巴黎奥运会自由体操场地上的表现。',
      source: 'https://www.reuters.com/sports/olympics/gymnastics-brazils-andrade-wins-womens-floor-exercise-gold-medal-2024-08-05/',
      photo: 'photos/andrade.jpg', credit: 'Ocoudis · CC0',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Rebeca_Andrade_Paris_Olympics_2024.jpg'
    },
    { wall: true, x: 6.64, z: -1.65, ratio: 1.33,
      title: '杜普兰蒂斯跃过 6.25 米', label: '07  杜普兰蒂斯 · 撑杆跳高', kind: '巴黎 2024 · 8 月 6 日颁奖照',
      description: '阿尔曼德·杜普兰蒂斯在 8 月 5 日夺得男子撑杆跳高金牌，并以 6.25 米刷新世界纪录。照片拍摄于次日的颁奖仪式。',
      source: 'https://worldathletics.org/competitions/olympic-games/the-xxxiii-olympic-games-athletics-7153115/news/article/paris-2024-olympics-report-men-pole-vault',
      photo: 'photos/duplantis.jpg', credit: 'Daieuxetdailleurs · CC BY 4.0',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Athletics_at_the_2024_Summer_Olympics_%E2%80%93_Men%27s_pole_vault_podium_-_01.jpg'
    },
    {
      wall: true, x: -6.64, z: 4.95, ratio: 1.5,
      title: '辛迪·恩甘巴与难民代表团的首枚奖牌', label: '08  辛迪·恩甘巴', kind: '档案照 · 2024 年里斯本 Web Summit',
      description: '辛迪·恩甘巴获得女子拳击 75 公斤级铜牌，为国际奥委会难民奥运代表团赢得首枚奥运奖牌。她也是代表团在巴黎开幕式上的旗手之一。配图拍摄于 2024 年 11 月里斯本 Web Summit，恩甘巴在画面左侧。',
      photo: 'photos/ngamba.jpg', credit: 'Lukas Schulze / Web Summit / Sportsfile · CC BY 2.0',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Cindy_Ngamba_LS3_7686.jpg',
      source: 'https://www.olympics.com/ioc/news/cindy-ngamba-achieves-first-ever-medal-for-the-ioc-refugee-olympic-team'
    },
    {
      wall: true, x: 6.64, z: 4.95, ratio: .75,
      title: '特博戈把首金献给母亲', label: '09  莱西莱·特博戈', kind: '巴黎奥运赛场照 · 8 月 3 日',
      description: '莱西莱·特博戈以 19.46 秒赢得男子 200 米决赛，为博茨瓦纳赢得首枚奥运金牌。赛后，他向镜头举起一只印有母亲出生日期的钉鞋，把胜利献给已故的母亲。配图摄于 8 月 3 日，特博戈与塞杰·格林同框。',
      photo: 'photos/tebogo.jpg', credit: 'Aeltegop · CC BY 4.0',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Letsile_Tebogo_%26_Cejhae_Greene_JO_03.08.2024.jpg',
      source: 'https://worldathletics.org/IT/competitions/olympic-games/the-xxxiii-olympic-games-7153115/news/article/paris-2024-olympics-report-men-200m'
    },
    {
      wall: true, x: -6.64, z: -4.95, ratio: 1.5,
      title: '梅迪纳跃出浪头的一瞬', label: '10  加布里埃尔·梅迪纳', kind: '巴黎 2024 · 7 月 29 日塔希提赛场',
      description: '7 月 29 日，巴黎奥运会男子冲浪第三轮第五组在塔希提岛泰阿胡波奥举行。加布里埃尔·梅迪纳结束一次乘浪后跃向空中，法新社摄影师热罗姆·布鲁耶从附近水道的一艘船上拍下这一瞬间。',
      source: 'https://www.afp.com/en/agency/inside-afp/inside-afp/backstory-i-secrets-afps-top-olympics-photos',
      photo: 'photos/medina-afp.jpg', credit: '© Jérôme Brouillet / AFP',
      photoSource: 'https://www.afp.com/sites/default/files/jerome-brouillet-afp-36734y3_0.jpg'
    },
    {
      wall: true, x: 6.64, z: -4.95, ratio: 1,
      title: '夜空中的巴黎奥运主火炬台', label: '15  巴黎奥运主火炬台', kind: '杜乐丽花园 · 2024 年 8 月 11 日',
      description: '2024 年 8 月 11 日凌晨，巴黎奥运主火炬台在杜乐丽花园上空亮起。照片从下方拍摄，记录了气球与发光的环形底座。',
      photo: 'photos/cauldron-night.jpg', credit: 'Lgarron · CC0 1.0',
      photoSource: 'https://commons.wikimedia.org/wiki/File:2024_Summer_Olympics_cauldron_at_night.jpg'
    },
    {
      mascot: true, x: 4.65, z: -5.05,
      title: '巴黎奥运会吉祥物 Phryge', label: '11  奥运会吉祥物', kind: '数字雕塑 · 巴黎 2024',
      description: '巴黎 2024 奥运会吉祥物的造型来自弗里吉亚帽。这种红帽在法国大革命时期成为自由的象征。展台上的三维模型参考了奥运版的红帽轮廓、蓝色眼睛和运动鞋。',
      source: 'https://collections.museedusport.fr/en/artefacts/costume-phryge-olympique',
      gallery: [{path:'photos/phryge-reference.jpg', caption:'奥运马术赛场上的 Phryge · Eponimm · CC BY 4.0',
        source:'https://commons.wikimedia.org/wiki/File:OG2024-dressage-olympic-phryge.jpg'}]
    },
    {
      object: 'pins', x: 0, z: 2.25,
      title: '熊猫徽章收藏', label: '12  熊猫徽章收藏', kind: '旅程收藏 · 九枚项目徽章与一枚观赛徽章',
      description: '九枚项目熊猫徽章和一枚「中国队加油」观赛徽章横向陈列在同一个展柜。拖动可以换角度，放大能看清每枚徽章的动作。'
    },
    {
      object: 'medal', x: -3.1, z: -5.0,
      title: '巴黎 2024 奥运金牌', label: '13  巴黎 2024 奥运金牌', kind: '立体复原 · 奥运博物馆藏品 177270',
      description: '尼刻立在泛雅典体育场前方，右侧是埃菲尔铁塔。上方题字是 JEUX DE LA XXXIIIᵉ OLYMPIADE – PARIS 2024。另一面以放射纹包围六角形铁片，铁片取自埃菲尔铁塔。模型两面采用实物照片纹理，下方可比较巴黎造币厂展出的两面。',
      gallery: [
        { path:'photos/medal-obverse.jpg', caption:'正面 · 铜牌 · 尼刻、体育场与埃菲尔铁塔' },
        { path:'photos/medal-reverse.jpg', caption:'背面 · 金牌 · 铁塔原铁与放射纹' }
      ].map(photo=>({...photo, caption:photo.caption+' · AlSepPhoenix · CC BY-SA 4.0（裁切）',
        source:'https://commons.wikimedia.org/wiki/File:Medailles-olympiques-Paris2024.jpg'})),
      source: 'https://olympic-museum-artefacts.zetcom.net/en/collection/item/177270/'
    },
    {
      object: 'torch', x: 4.85, z: .25,
      title: '巴黎 2024 奥运火炬', label: '14  巴黎 2024 奥运火炬', kind: '立体复原 · 法国国家体育博物馆藏品 2024.2.2',
      description: '马蒂厄·勒阿纳尔以对称的轮廓表现平等，借下半部的波纹呼应水面。拖动可查看火炬轮廓和金属细节，也可从展卡返回第一章的塞纳河开幕式。',
      source: 'https://collections.museedusport.fr/en/artefacts/torche-paris-2024-1',
      gallery: [{path:'photos/torch-reference.jpg', caption:'巴黎 2024 火炬实拍 · Like tears in rain · CC BY-SA 4.0',
        source:'https://commons.wikimedia.org/wiki/File:2024_Summer_Olympics_torch_at_hospitality_(2).jpg'}]
    }
  ];
  const image = document.getElementById('exhibit-photo');
  const source = document.getElementById('exhibit-source');
  const photoSource = document.getElementById('exhibit-photo-source');
  const reportImage = document.getElementById('exhibit-report-image');
  const gallery = document.getElementById('exhibit-gallery');
  const favoriteButton = document.getElementById('favorite-exhibit');
  const favoriteStatus = document.getElementById('favorite-exhibit-status');
  const favoriteUnlock = document.getElementById('favorite-unlock');
  const favoriteKey = 'paris-2024-favorite-exhibit';
  let favoriteTitle, viewedExhibit;
  try { favoriteTitle = sessionStorage.getItem(favoriteKey); } catch {}
  function renderFavorite() {
    const selected = Boolean(viewedExhibit && favoriteTitle === viewedExhibit.title);
    favoriteButton.setAttribute('aria-pressed',String(selected));
    favoriteButton.textContent = selected ? '已选为最喜欢的展品' : '选为最喜欢的展品';
    favoriteStatus.textContent = favoriteTitle
      ? '你最喜欢的展品是「' + favoriteTitle + '」。可以打开另一件展品更换。'
      : '请挑选你最喜欢的展品。打开展品卡即可选择。';
  }
  favoriteButton.addEventListener('click',()=>{
    if (!viewedExhibit) return;
    favoriteTitle = favoriteTitle === viewedExhibit.title ? null : viewedExhibit.title;
    try {
      if (favoriteTitle) sessionStorage.setItem(favoriteKey,favoriteTitle);
      else sessionStorage.removeItem(favoriteKey);
    } catch {}
    renderFavorite();
    if (favoriteTitle && window.olympicPassport?.unlock('favorite-exhibit')) {
      favoriteUnlock.textContent = '解锁了「心中的展品」成就';
      favoriteUnlock.hidden = false;
    }
  });
  renderFavorite();
  const photoURL = path => window.exhibitionPhotos?.[path] || path;
  function openExhibit(exhibit) {
    viewedExhibit=exhibit;
    favoriteUnlock.hidden=true;
    renderFavorite();
    document.getElementById('exhibit-title').textContent = exhibit.title;
    document.getElementById('exhibit-kind').textContent = exhibit.kind;
    document.getElementById('exhibit-description').textContent = exhibit.description;
    image.hidden = !exhibit.photo;
    if (exhibit.photo) {
      image.src = photoURL(exhibit.photo);
      image.alt = exhibit.title;
    }
    source.hidden = !exhibit.source;
    if (exhibit.source) source.href = exhibit.source;
    photoSource.hidden = !exhibit.photoSource;
    if (exhibit.photoSource) {
      photoSource.href = exhibit.photoSource;
      photoSource.textContent = exhibit.photo ? `图片来源 · ${exhibit.credit}` : exhibit.credit;
    }
    reportImage.hidden = !exhibit.reportImage;
    if (exhibit.reportImage) {
      reportImage.href = exhibit.reportImage;
      reportImage.textContent = exhibit.reportLabel;
    }
    gallery.replaceChildren();
    gallery.hidden = !exhibit.gallery;
    for (const {path,caption,source} of exhibit.gallery || []) {
      const figure=document.createElement('figure');
      const photo=document.createElement('img');
      photo.src=photoURL(path);
      photo.alt=caption.split(' · ')[0];
      const credit=document.createElement('figcaption');
      const link=document.createElement('a');
      link.href=source;
      link.target='_blank';
      link.rel='noopener';
      link.textContent=caption;
      credit.append(link);
      figure.append(photo,credit);
      gallery.append(figure);
    }
    dialog.showModal();
    showObject(exhibit.object);
  }
  function showDirectory() {
    room.hidden = true;
    pad.hidden = true;
    const directory = document.getElementById('exhibition-directory');
    status.textContent = '当前环境无法启动三维展厅，可从下方打开各件展品。';
    directory.hidden = false;
    for (const exhibit of exhibits) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = exhibit.title;
      button.addEventListener('click', () => openExhibit(exhibit));
      directory.append(button);
    }
  }

  const T = window.THREE;
  const preview = document.getElementById('object-preview');
  const stage = document.getElementById('object-stage');
  const turn = document.getElementById('object-turn');
  const chapterOne = document.getElementById('exhibit-chapter-one');
  const ignition = document.getElementById('object-ignite');
  let roomFlame;
  let objectRenderer, objectScene, objectCamera, objectModel, objectKind, objectFactory;
  let pointerStart;
  function drawObject() {
    if (preview.hidden || !objectRenderer) return;
    const width=stage.clientWidth,height=stage.clientHeight;
    if (!width || !height) return;
    objectCamera.aspect=width/height;
    objectCamera.updateProjectionMatrix();
    objectRenderer.setSize(width,height,false);
    objectRenderer.render(objectScene,objectCamera);
  }
  function resetObject() {
    objectModel.rotation.set(objectKind==='pins' ? .92 : .08,0,0);
    objectCamera.position.z = objectKind==='pins' ? 6.8 : 3.9;
    drawObject();
  }
  function showObject(kind) {
    preview.hidden = !kind;
    chapterOne.hidden = kind!=='torch';
    ignition.hidden = kind!=='torch';
    pointerStart=undefined;
    if (!kind || !objectFactory) {
      preview.hidden=true;
      return;
    }
    if (!objectRenderer) {
      try {
        objectRenderer=new T.WebGLRenderer({antialias:true});
      } catch {
        preview.hidden=true;
        return;
      }
      objectRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.75));
      objectRenderer.outputColorSpace=T.SRGBColorSpace;
      stage.append(objectRenderer.domElement);
      objectScene=new T.Scene();
      objectScene.background=new T.Color('#352735');
      objectScene.add(new T.HemisphereLight('#fff1df','#997795',2.45));
      for (const [x,y,z,color] of [[-2,3,4,'#ffdea8'],[3,1,-4,'#ceddff']]) {
        const light=new T.DirectionalLight(color,2.1);
        light.position.set(x,y,z);
        objectScene.add(light);
      }
      objectCamera=new T.PerspectiveCamera(42,1,.05,30);
      new ResizeObserver(drawObject).observe(stage);
    }
    if (objectModel) objectScene.remove(objectModel);
    objectKind=kind;
    objectModel=previewModels[kind];
    objectScene.add(objectModel);
    turn.hidden=kind==='pins';
    turn.textContent=kind==='medal' ? '翻面' : '转半圈';
    resetObject();
    requestAnimationFrame(drawObject);
  }
  const previewModels={};
  function zoomObject(factor) {
    if (!objectModel) return;
    objectCamera.position.z=T.MathUtils.clamp(objectCamera.position.z*factor,1.5,12);
    drawObject();
  }
  turn.addEventListener('click',()=>{
    if (!objectModel) return;
    objectModel.rotation.y+=Math.PI;
    drawObject();
  });
  ignition.addEventListener('click',()=>{
    const flame=previewModels.torch.getObjectByName('torch-flame');
    flame.visible=!flame.visible;
    roomFlame.visible=flame.visible;
    ignition.setAttribute('aria-pressed',String(flame.visible));
    ignition.textContent=flame.visible ? '熄灭火炬' : '点亮火炬';
    if (flame.visible) window.olympicPassport?.unlock('torch-lit');
    drawObject();
  });
  document.getElementById('object-zoom-in').addEventListener('click',()=>zoomObject(.8));
  document.getElementById('object-zoom-out').addEventListener('click',()=>zoomObject(1.25));
  document.getElementById('object-reset').addEventListener('click',resetObject);
  stage.addEventListener('pointerdown',event=>{
    if (event.button!==0 || !objectModel) return;
    pointerStart={id:event.pointerId,x:event.clientX,y:event.clientY};
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove',event=>{
    if (pointerStart?.id!==event.pointerId) return;
    objectModel.rotation.y+=(event.clientX-pointerStart.x)*.012;
    objectModel.rotation.x+=(event.clientY-pointerStart.y)*.012;
    pointerStart.x=event.clientX;
    pointerStart.y=event.clientY;
    drawObject();
  });
  stage.addEventListener('lostpointercapture',()=>{pointerStart=undefined;});
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true });
  } catch {
    showDirectory();
    return;
  }
  objectFactory=window.createParisObjects(T);
  for (const kind of ['pins','medal','torch']) previewModels[kind]=objectFactory[kind]();
  room.append(renderer.domElement);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene();
  scene.background = new T.Color('#30252f');
  scene.fog = new T.Fog('#30252f', 13, 26);
  const camera = new T.PerspectiveCamera(60, 1, .08, 40);
  camera.rotation.order = 'YXZ';
  camera.position.set(0, 1.62, 4.85);
  camera.rotation.x = .015;
  scene.add(new T.HemisphereLight('#fff0dc', '#554153', 2.45));

  function block(parent, width, height, depth, x, y, z, material) {
    const mesh = new T.Mesh(new T.BoxGeometry(width,height,depth),
      typeof material === 'string' ? new T.MeshStandardMaterial({ color: material, roughness: .8 }) : material);
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  block(scene,14,.12,15,0,-.06,0,'#705867');
  block(scene,14,.14,15,0,4.35,0,'#7f6a78');
  block(scene,14,4.4,.15,0,2.18,-6.8,'#5e3c50');
  block(scene,.15,4.4,14,-6.8,2.18,0,'#755764');
  block(scene,.15,4.4,14,6.8,2.18,0,'#755764');
  block(scene,14,4.4,.15,0,2.18,6.8,'#765464');
  block(scene,3.4,.014,9.1,0,.011,1.3,'#9b6679');
  for (const x of [-4.6,0,4.6]) {
    const light = new T.PointLight('#ffd397', 55, 11, 2);
    light.position.set(x,3.99,-3.3);
    scene.add(light);
    block(scene,1.3,.04,.16,x,4.2,-3.3,new T.MeshBasicMaterial({color:'#fff1d2'}));
  }
  for (const x of [-6.65,6.65]) {
    block(scene,.045,.055,13,x,.26,0,new T.MeshBasicMaterial({color:'#e4ae82'}));
  }

  const textureLoader = new T.TextureLoader();
  function texture(path) {
    const tex = textureLoader.load(photoURL(path));
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }
  function panel(parent,width,height,x,y,z,tex) {
    const plate = new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({
      map:tex,side:T.DoubleSide, toneMapped:false, fog:false
    }));
    plate.position.set(x,y,z);
    parent.add(plate);
    return plate;
  }
  function placard(lines, color = '#2c2230') {
    const canvas = document.createElement('canvas');
    canvas.width=768; canvas.height=256;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=color; ctx.fillRect(0,0,768,256);
    ctx.strokeStyle='#cfae88'; ctx.lineWidth=3; ctx.strokeRect(12,12,744,232);
    ctx.fillStyle='#ffead8'; ctx.textAlign='center';
    ctx.font='44px Microsoft YaHei, sans-serif'; ctx.fillText(lines[0],384,118,690);
    ctx.fillStyle='#cfae88'; ctx.font='25px Microsoft YaHei, sans-serif'; ctx.fillText(lines[1],384,173,690);
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  const pickables = [];
  const zones = [];
  const glass = new T.MeshBasicMaterial({color:'#d6e5ff',transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide});
  function sculptMascot(group) {
    block(group,2.1,.68,1.55,0,.34,0,'#493241');
    block(group,2.2,.06,1.64,0,.71,0,'#d6b38d');
    const cap = new T.Shape();
    cap.moveTo(-.77,.04);
    cap.bezierCurveTo(-.91,.07,-.77,.27,-.63,.43);
    cap.bezierCurveTo(-.50,.65,-.48,.97,-.38,1.24);
    cap.bezierCurveTo(-.29,1.52,-.08,1.66,.14,1.6);
    cap.bezierCurveTo(.43,1.55,.51,1.26,.55,1.03);
    cap.bezierCurveTo(.61,.72,.68,.43,.83,.26);
    cap.bezierCurveTo(1.00,.08,.84,-.03,.60,.012);
    cap.bezierCurveTo(.31,.07,-.34,.08,-.77,.04);
    const fabric=document.createElement('canvas');
    fabric.width=fabric.height=64;
    const cloth=fabric.getContext('2d');
    cloth.fillStyle='#888888';
    cloth.fillRect(0,0,64,64);
    for (let y=0;y<64;y+=2) for (let x=0;x<64;x+=2) {
      cloth.fillStyle=(x+3*y)%7<3 ? '#a4a4a4' : '#747474';
      cloth.fillRect(x,y,1,1);
    }
    const weave=new T.CanvasTexture(fabric);
    weave.wrapS=weave.wrapT=T.RepeatWrapping;
    weave.repeat.set(3,3);
    const body = new T.Mesh(new T.ExtrudeGeometry(cap,{
      depth:.43, bevelThickness:.16, bevelSize:.12, bevelSegments:10, curveSegments:36
    }),new T.MeshStandardMaterial({color:'#c81835',roughness:.96,bumpMap:weave,bumpScale:.013}));
    body.position.set(0,1.18,-.25);
    group.add(body);
    const rounded = new T.SphereGeometry(1,32,24);
    function oval(color,x,y,z,sx,sy,sz,angle=0) {
      const mesh=new T.Mesh(rounded,
        new T.MeshStandardMaterial({color,roughness:.68}));
      mesh.position.set(x,y,z);
      mesh.scale.set(sx,sy,sz);
      mesh.rotation.z=angle;
      group.add(mesh);
    }
    for (const side of [-1,1]) {
      oval('#193b86',side*.25,1.02,0,.115,.22,.122);
      oval('#e2e0d9',side*.25,.834,.11,.177,.082,.258);
      oval('#686d78',side*.25,.812,.057,.168,.061,.215);
      oval('#f5f0e2',side*.25,.782,.116,.176,.033,.25);
      for (const [i,color] of ['#264b89','#fff2dd','#c5233b'].entries()) {
        oval(color,side*.25,.889,.093+i*.028,.081,.013,.012);
      }
      oval('#a81632',side*.55,1.56,0,.12,.27,.15,side*.56);
      oval('#cb2740',side*.67,1.43,.064,.13,.12,.16);
      oval('#c91a38',side*.219,2.095,.256,.195,.205,.117,-side*.12);
      oval('#fff7ee',side*.219,2.095,.329,.166,.175,.094,-side*.12);
      oval('#3172ab',side*.21,2.087,.413,.101,.113,.043);
      oval('#161c2b',side*.206,2.083,.447,.06,.073,.023);
      oval('#ffffff',side*.206-.027,2.126,.463,.026,.027,.009);
      for (const [i,color] of ['#264b89','#fff2dd','#ef4d53'].entries()) {
        oval(color,side*(.33+i*.038),2.278+i*.014,.274,.062,.025,.023,side*.4);
      }
    }
    oval('#64192c',0,1.85,.30,.15,.07,.032);
    oval('#fcf2e7',0,1.88,.325,.124,.022,.013);
    oval('#eb798b',.02,1.821,.328,.074,.022,.014);
    oval('#f5eadd',0,1.485,.298,.205,.197,.038);
    const badgeCanvas=document.createElement('canvas');
    badgeCanvas.width=badgeCanvas.height=256;
    const ink=badgeCanvas.getContext('2d');
    ink.fillStyle='#efe6d9';
    ink.fillRect(0,0,256,256);
    ink.fillStyle='#b79855';
    ink.beginPath();
    ink.arc(128,78,43,0,Math.PI*2);
    ink.fill();
    ink.fillStyle='#efe6d9';
    ink.beginPath();
    ink.moveTo(132,49);
    ink.bezierCurveTo(95,75,97,102,128,108);
    ink.bezierCurveTo(111,95,141,79,132,49);
    ink.fill();
    ink.font='bold 23px sans-serif';
    ink.textAlign='center';
    ink.fillStyle='#493d36';
    ink.fillText('PARIS 2024',128,146);
    for (const [x,y,color] of [[88,169,'#3586b5'],[128,169,'#333333'],[168,169,'#c63d53'],
      [108,188,'#b59443'],[148,188,'#408966']]) {
      ink.strokeStyle=color;
      ink.lineWidth=4;
      ink.beginPath();
      ink.arc(x,y,16,0,Math.PI*2);
      ink.stroke();
    }
    const badge=new T.CanvasTexture(badgeCanvas);
    badge.colorSpace=T.SRGBColorSpace;
    const seal = new T.Mesh(new T.CircleGeometry(.159,40),new T.MeshBasicMaterial({map:badge}));
    seal.position.set(0,1.485,.337);
    group.add(seal);
    const spotlight=new T.PointLight('#ffdbae',22,4);
    spotlight.position.set(0,3.54,1);
    group.add(spotlight);
    panel(group,1.95,.36,0,.44,.79,placard(['PHRYGE','巴黎 2024']));
  }
  for (const [i, exhibit] of exhibits.entries()) {
    const group = new T.Group();
    group.position.set(exhibit.x,0,exhibit.z);
    group.userData.exhibit = exhibit;
    scene.add(group);
    if (exhibit.object) {
      const kind=exhibit.object;
      const display=previewModels[kind].clone();
      if (kind==='torch') roomFlame=display.getObjectByName('torch-flame');
      const isTray=kind==='pins';
      const width=isTray ? 4.72 : 1.24;
      const top=isTray ? .94 : .81;
      block(group,width,top,1.47,0,top/2,0,'#4d3546');
      block(group,width+.05,.06,1.51,0,top,0,'#c7a17b');
      display.position.y=isTray ? 1.04 : kind==='torch' ? 1.9 : 1.58;
      if (kind==='medal') {
        display.scale.setScalar(.78);
        display.rotation.x=-.24;
        block(group,.57,.17,.48,0,.91,0,'#5b414b');
      }
      group.add(display);
      if (isTray) {
        block(group,width,.024,1.46,0,1.43,0,glass);
        for(const x of [-width/2,width/2]) block(group,.035,.43,1.46,x,1.21,0,glass);
        for(const z of [-.73,.73]) block(group,width,.43,.028,0,1.21,z,glass);
      }
      panel(group,isTray ? 2.48 : 1.15,.36,0,.53,.76,placard([exhibit.label,'靠近按 E']));
      const light=new T.PointLight('#ffdeb0',isTray ? 19 : 21,4.7);
      light.position.set(0,3.8,.38);
      group.add(light);
      zones.push({x:exhibit.x,z:exhibit.z,halfX:width/2+.24,halfZ:.98});
    } else if (exhibit.mascot) {
      group.rotation.y = -.45;
      sculptMascot(group);
      zones.push({x:exhibit.x,z:exhibit.z,halfX:1.4,halfZ:1.15});
    } else if (exhibit.wall) {
      group.rotation.y = exhibit.x < 0 ? Math.PI/2 : -Math.PI/2;
      const width = Math.min(1.55 * exhibit.ratio, 2.65);
      const height = width / exhibit.ratio;
      const art = exhibit.photo ? texture(exhibit.photo)
        : placard([exhibit.headline || '樊振东', exhibit.date || '巴黎 2024 · 乒乓球男单金牌'], '#794a5e');
      block(group,width+.12,height+.12,.07,0,2.24,0,'#c6a579');
      panel(group,width,height,0,2.24,.065,art);
      panel(group,2.35,.49,0,1.10,.04,placard([exhibit.label,exhibit.kind]));
    } else if (i===0) {
      block(group,2.2,2.84,.12,0,2.21,0,'#c6a579');
      panel(group,1.9,2.68,0,2.21,.067,texture(exhibit.photo));
      panel(group,2.34,.78,0,.58,.09,placard([exhibit.label,'PARIS 2024']));
    } else {
      block(group,2.25,.84,1.26,0,.42,0,'#483444');
      block(group,2.25,.065,1.26,0,.88,0,'#c29b79');
      if (exhibit.gallery) {
        for (const [index,photo] of exhibit.gallery.entries()) {
          const x=(index-.5)*1.01;
          const height=index===0 ? .62 : .70;
          const width=height*(index===0 ? 1.5 : 1.33);
          block(group,width+.05,height+.04,.045,x,1.15,-.16,'#c29b79');
          panel(group,width,height,x,1.15,-.132,texture(photo.path));
        }
      } else {
        const printed=panel(group,1.72,.57,0,1.04,-.05,texture(exhibit.photo));
        printed.rotation.x=-.52;
      }
      block(group,2.2,.045,1.18,0,1.54,0,glass);
      block(group,2.2,.63,.03,0,1.22,.58,glass);
      block(group,2.2,.63,.03,0,1.22,-.58,glass);
      for (const side of [-1,1]) {
        block(group,.025,.63,1.18,side*1.09,1.22,0,glass);
        for (const depth of [-.57,.57]) block(group,.037,.66,.037,side*1.09,1.22,depth,'#d7bc9a');
      }
      panel(group,1.94,.39,0,.57,.642,placard([exhibit.label,i===1?'SEINE · PARIS 2024':'MY PARIS 2024']));
      zones.push({x:exhibit.x, z:exhibit.z, halfX:1.42, halfZ:.96});
    }
    pickables.push(group);
  }

  const mapping = { w:'forward',arrowup:'forward',s:'back',arrowdown:'back',
    a:'left',arrowleft:'left',d:'right',arrowright:'right' };
  const keys = new Set();
  const buttons = new Map();
  let activeExhibit, pointer;
  function clearMotion() { keys.clear(); buttons.clear(); }
  window.addEventListener('blur', clearMotion);
  document.addEventListener('keydown', event => {
    if (dialog.open || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest('button,a,input,textarea,select')) return;
    const key = event.key.toLowerCase();
    if (mapping[key]) {
      keys.add(key);
      event.preventDefault();
    }
    if (key === 'e' && activeExhibit) {
      clearMotion();
      openExhibit(activeExhibit);
    }
  });
  document.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
  for (const button of pad.querySelectorAll('[data-move]')) {
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      buttons.set(event.pointerId,button.dataset.move);
      button.setPointerCapture(event.pointerId);
    });
    for (const action of ['pointerup','pointercancel','lostpointercapture']) {
      button.addEventListener(action, event => buttons.delete(event.pointerId));
    }
  }
  near.addEventListener('click', () => {
    if (activeExhibit) openExhibit(activeExhibit);
  });

  const ray = new T.Raycaster();
  const cursor = new T.Vector2();
  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointer) return;
    pointer={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer?.id) return;
    const dx=event.clientX-pointer.x, dy=event.clientY-pointer.y;
    if (!pointer.moved && Math.hypot(dx,dy)<5) return;
    pointer.moved=true;
    pointer.x=event.clientX;
    pointer.y=event.clientY;
    camera.rotation.y -= dx*.004;
    camera.rotation.x = T.MathUtils.clamp(camera.rotation.x-dy*.004,-1.15,1.15);
  });
  canvas.addEventListener('pointerup', event => {
    if (event.pointerId !== pointer?.id) return;
    const {moved}=pointer;
    pointer=undefined;
    if (moved) return;
    const rect=canvas.getBoundingClientRect();
    cursor.set(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height);
    camera.updateMatrixWorld();
    ray.setFromCamera(cursor,camera);
    const hit=ray.intersectObjects(pickables,true)[0];
    let object=hit?.object;
    while (object && !object.userData.exhibit) object=object.parent;
    if (object) openExhibit(object.userData.exhibit);
  });
  canvas.addEventListener('pointercancel', () => {pointer=undefined;});
  canvas.addEventListener('lostpointercapture', () => {pointer=undefined;});
  dialog.addEventListener('close',()=>room.focus({preventScroll:true}));

  function resize() {
    const width=room.clientWidth,height=room.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width,height,false);
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(room);
  resize();
  function allowed(x,z) {
    return Math.abs(x)<6.35 && z>-6.12 && z<6.35 &&
      !zones.some(area => Math.abs(x-area.x)<area.halfX && Math.abs(z-area.z)<area.halfZ);
  }
  let previous=performance.now();
  function frame(now) {
    objectFactory.flameClock.value=now/1000;
    if (roomFlame?.visible && dialog.open && objectKind==='torch' && !preview.hidden) {
      objectRenderer.render(objectScene,objectCamera);
    }
    const dt=Math.min(.05,(now-previous)/1000);
    previous=now;
    if (!dialog.open) {
      const actions=new Set([...Array.from(keys,key=>mapping[key]),...buttons.values()]);
      const lateral=Number(actions.has('right'))-Number(actions.has('left'));
      const forward=Number(actions.has('forward'))-Number(actions.has('back'));
      const speed=2.65*dt/(Math.hypot(lateral,forward)||1);
      const yaw=camera.rotation.y;
      const x=camera.position.x + speed*(Math.cos(yaw)*lateral-Math.sin(yaw)*forward);
      const z=camera.position.z + speed*(-Math.sin(yaw)*lateral-Math.cos(yaw)*forward);
      if (allowed(x,camera.position.z)) camera.position.x=x;
      if (allowed(camera.position.x,z)) camera.position.z=z;
      activeExhibit=undefined;
      let closestDistance=2.7;
      for (const exhibit of exhibits) {
        const distance=Math.hypot(camera.position.x-exhibit.x,camera.position.z-exhibit.z);
        if (distance<closestDistance) {
          closestDistance=distance;
          activeExhibit=exhibit;
        }
      }
      near.hidden=!activeExhibit;
      if (activeExhibit) near.textContent='查看'+activeExhibit.title+' · E';
    }
    renderer.render(scene,camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

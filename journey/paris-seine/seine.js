(() => {
  const get = id => document.getElementById(id);
  const city = 'https://www.paris.fr/en/reports/paris-2024-games-the-best-moments-from-the-opening-ceremony-147';
  const ioc = 'https://www.olympics.com/ioc/news/paris-2024-olympic-games-opening-ceremony-flame-cauldron';
  const scenes = [
    ['船队启航','奥斯特利茨桥','代表团船队从奥斯特利茨桥出发，沿塞纳河向西驶往特罗卡德罗。开幕式的观众席分布在河岸，桥梁和驳船也成了演出场地。',ioc,'#a4acbf','#f8c298'],
    ['粉羽歌舞','塞纳河畔','Lady Gaga 从粉色羽毛扇后亮相，演唱法国歌舞秀歌曲《Mon truc en plume》。留意这一幕的粉色灯光与羽扇。',city,'#ba9bac','#ff7ebd'],
    ['船队穿城','巴黎圣母院与卢浮宫一带','船队穿过巴黎市中心，沿途可见巴黎圣母院、卢浮宫及多座桥梁。艺术节目与运动员入场交织进行。',ioc,'#909ab9','#ffe0ac'],
    ['银骑穿水','塞纳河西段','一名身着银装的旗手乘机械马掠过河面。抵达特罗卡德罗后，她骑真马送上奥林匹克旗。',ioc,'#6e809d','#d5ecff'],
    ['旗帜抵达','特罗卡德罗','船队抵达埃菲尔铁塔对岸的特罗卡德罗，开幕式转入仪式环节。随后，圣火从这里再次乘船前往卢浮宫。',ioc,'#596481','#d4ade6'],
    ['圣火升空','尾声 · 杜乐丽花园与埃菲尔铁塔','泰迪·里内与玛丽-若泽·佩雷克在杜乐丽花园点燃主火炬。主火炬升起时，席琳·迪翁在埃菲尔铁塔演唱《爱的颂歌》。这一幕在两地同时展开。',ioc,'#414765','#ffd088']
  ];
  const stage=get('stage'),bubble=get('bubble'),dialog=get('program');
  const hint=get('hint'),touch=get('touch-water'),image=get('program-image');
  const village=get('enter-village');
  const pictures=['seine-dusk','pink-fans','river-panorama','silver-rider','seine-night','cauldron-finale'];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stops=[22,35,48,61,73,86];
  let index=0,state='river',lastRipple=0,ignoreMotionUntil=0;
  function announce(){
    if(state!=='river'||document.querySelector('.chapter-curtain')?.open)return;
    state='bubble';
    const point=stops[index];
    stage.style.setProperty('--boat-x',point+'%');
    stage.style.setProperty('--bubble-x',Math.min(83,point+10)+'%');
    bubble.classList.remove('burst');
    bubble.hidden=false;
    bubble.disabled=false;
    bubble.setAttribute('aria-label','观看节目：'+scenes[index][0]);
    hint.textContent='水面浮起了一个气泡。';
    touch.hidden=true;
  }
  stage.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch'||!seineWater.isWater(event.clientX,event.clientY))return;
    const now=performance.now();
    if(now-lastRipple>105){
      seineWater.ripple(event.clientX,event.clientY);
      lastRipple=now;
    }
    if(now>=ignoreMotionUntil)announce();
  });
  stage.addEventListener('pointerdown',event=>{
    if(event.target.closest('button')||!seineWater.isWater(event.clientX,event.clientY))return;
    seineWater.ripple(event.clientX,event.clientY);
    announce();
  });
  touch.addEventListener('click',()=>{
    announce();
    if(!bubble.hidden)bubble.focus();
  });
  bubble.addEventListener('click',()=>{
    if(state!=='bubble')return;
    state='opening';
    bubble.disabled=true;
    bubble.classList.add('burst');
    const [title,place,story,source]=scenes[index];
    get('chapter').textContent=title;
    get('place').textContent=place;
    get('description').textContent=story;
    get('source').href=source;
    image.src='art/'+pictures[index]+'.png';
    image.alt=title+'水彩插画';
    if(!reduce){
      for(let i=0;i<13;i++){
        const drop=document.createElement('i');
        const angle=i*Math.PI*2/13;
        const distance=48+(i%4)*17;
        drop.className='droplet';
        drop.style.setProperty('--dx',Math.cos(angle)*distance+'px');
        drop.style.setProperty('--dy',Math.sin(angle)*distance+'px');
        drop.style.setProperty('--tilt',angle+'rad');
        drop.style.setProperty('--drop-size',(5+(i%5)*2)+'px');
        stage.append(drop);
        drop.addEventListener('animationend',()=>drop.remove(),{once:true});
      }
    }
    setTimeout(()=>{
      bubble.hidden=true;
      state='program';
      dialog.showModal();
    },reduce?0:450);
  });
  function dock() {
    const awarded = window.olympicPassport?.unlock('opening');
    state='docked';
    hint.textContent=awarded ? '小船已靠岸。成就「塞纳河之夜」已收入护照。' : '小船已靠岸。';
    stage.dataset.arrived='true';
    touch.hidden=true;
    village.hidden=false;
  }
  dialog.addEventListener('close',()=>{
    index++;
    if(index===scenes.length){
      dock();
      history.replaceState({...history.state,seineDocked:true},'');
      village.focus({preventScroll:true});
      return;
    }
    touch.hidden=false;
    hint.textContent='轻划水面，继续沿河走。';
    // Wait until the pointer leaves the dialog controls before accepting another wake.
    ignoreMotionUntil=performance.now()+300;
    state='river';
    touch.focus({preventScroll:true});
  });
  if(history.state?.seineDocked)dock();
})();

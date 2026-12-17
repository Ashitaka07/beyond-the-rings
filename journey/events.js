(() => {
  const ui=document.getElementById("event");
  const skating=new URLSearchParams(location.search).get("sport")==="skate";
  const config=skating?{
    title:"男子单人滑", edition:"北京 2022", venue:"首都体育馆",
    players:[["陈巍","USA",332.60,113.97],["键山优真","JPN",310.05,108.12],["宇野昌磨","JPN",293.00,105.90],["羽生结弦","JPN",283.21,95.15]],
    source:"https://results.isu.org/events/owg2022_Men.htm"
  }:{
    title:"男子 200 米自由泳", edition:"伦敦 2012", venue:"伦敦水上运动中心",
    players:[["阿涅尔","FRA",103.14,[24.55,50.64,77.16,103.14]],["朴泰桓","KOR",104.93,[24.73,50.80,77.88,104.93]],["孙杨","CHN",104.93,[24.96,51.22,77.93,104.93]],["罗切特","USA",105.04,[24.72,51.19,77.79,105.04]]],
    source:"https://www.olympedia.org/results/322083"
  };
  const jumps=[
    ["triple","三周跳",3,6,.22],
    ["quad","四周跳",11,15,.15],
    ["combo","四周接三周",17,24,.10]
  ];
  const paces=[
    ["hold","控制节奏","消耗 12 体力，为后程留余量。",12,.38],
    ["rhythm","维持竞速","消耗 24 体力，稳定推进。",24,-.05],
    ["sprint","全力冲刺","消耗 42 体力，体力不足时动作效率下降。",42,-.95]
  ];
  const sum=values=>values.reduce((a,b)=>a+b,0);
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  const format=value=>skating?value.toFixed(2):Math.floor(value/60)+":"+((value%60).toFixed(2)).padStart(5,"0");
  const action=(key,label,value="",description="")=>'<button type="button" data-action="'+key+'" data-value="'+value+'">'+label+(description?'<small>'+description+'</small>':'')+'</button>';
  const source='<a href="'+config.source+'" target="_blank" rel="noopener noreferrer">查看当届赛果 ↗</a>';
  let player=null, steps=[], energy=100, notice="", planned=null, started=0, frame=0, skatingMode="timed";
  const isDone=()=>steps.length===(skating?5:4);
  function result() {
    const score=skating?config.players[player][3]+145+sum(steps):sum(steps);
    const rounded=value=>Math.round(value*100)/100;
    const mode=skating?-1:1;
    const order=config.players.map(([name,noc,original],i)=>({name,noc,original,value:rounded(i===player?score:original),mine:i===player}))
      .sort((a,b)=>(a.value-b.value)*mode);
    const rank=(value,key)=>1+order.filter(row=>(row[key]-value)*mode<0).length;
    return '<div class="panel"><h2>模拟结算 · 第 '+rank(rounded(score),"value")+' 名</h2><div class="events-results"><table><thead><tr><th>选手</th><th>本轮成绩</th><th>历史成绩</th></tr></thead><tbody>'+
      order.map(row=>'<tr><td>'+rank(row.value,"value")+' · '+row.name+(row.mine?'（你）':'')+' · '+row.noc+'</td><td>'+format(row.value)+'</td><td>'+format(row.original)+'</td></tr>').join("")+
      '</tbody></table></div><p>模拟名次按这四名选手计算。其余三名选手沿用真实成绩。</p>'+source+'<div class="actions">'+action("restart","选择选手重玩")+'</div></div>';
  }
  function race(){
    const elapsed=sum(steps), completed=steps.length;
    return '<div class="panel"><h2>'+completed*50+' / 200 米 · '+(completed?format(elapsed):'等待出发')+'</h2><p>体力 '+energy+' / 100'+(notice?' · '+notice:'')+'</p>'+
      '<div class="event-lanes" aria-label="泳道进度">'+config.players.map(([name,noc,time,splits],i)=>{
        let progress=0;
        if(i===player)progress=completed*25;
        else{
          const next=splits.findIndex(t=>t>elapsed);
          if(next<0)progress=100;
          else{
            const last=next===0?0:splits[next-1];
            progress=25*(next+(elapsed-last)/(splits[next]-last));
          }
        }
        return '<div class="lane" data-player="'+(i===player)+'"><span>'+name+(i===player?'（你）':'')+'</span><div class="lane-track"><i data-pos="'+progress+'"></i></div></div>';
      }).join("")+'</div>'+
      (isDone()?'</div>'+result():'<div class="choices">'+paces.map(([key,label,desc])=>action("pace",label,key,desc)).join("")+'</div></div>');
  }
  function ice(){
    const [name,noc,original,short]=config.players[player];
    if(isDone())return result();
    const [key,label]=planned||[];
    return '<div class="panel"><h2>自由滑 · 第 '+(steps.length+1)+' / 5 个动作</h2><p>短节目历史得分 '+short.toFixed(2)+' · 自由滑模拟动作累计 '+sum(steps).toFixed(2)+'</p>'+
      '<div class="rink" aria-hidden="true"><div class="rink-mark '+(notice?'glide':'')+'">✦</div></div>'+
      (notice?'<p role="status">'+notice+'</p>':'<p>选动作后，在光标经过绿色区时确认落冰。难度越高，时机窗口越窄。</p>')+
      (planned?'<p>'+label+'</p>'+(skatingMode==='timed'?'<div class="beat" aria-hidden="true"><i class="beat-window"></i><b class="beat-cursor"></b></div>':'')+
        action("land",skatingMode==="timed"?"确认落冰":"执行动作")+' '+action("cancel","换个动作")
        :'<div class="choices">'+jumps.map(([id,text],index)=>action("jump",text,id,["低风险 · 基础 6","较高风险 · 基础 15","高风险 · 基础 24"][index])).join("")+'</div>')+
      '</div><p>此关固定沿用短节目历史分，只模拟五个自由滑动作与简化分数。</p>';
  }
  function cycle(now){return ((now-started)%1500)/1500;}
  function animate(now){
    const meter=ui.querySelector(".beat");
    if(!meter)return;
    meter.style.setProperty("--beat",cycle(now)*100+"%");
    frame=requestAnimationFrame(animate);
  }
  function render(focus){
    cancelAnimationFrame(frame);
    const previous=Array.from(ui.querySelectorAll(".lane-track i"),i=>i.style.getPropertyValue("--pos"));
    ui.innerHTML='<p class="eyebrow">'+config.edition+' · '+config.venue+'</p><h1>'+config.title+'</h1>'+
      (player===null?'<p>选择一位当届选手，体验'+(skating?'简化自由滑编排。':'四段配速。')+'</p><div class="grid">'+
      config.players.map(([name,noc],i)=>action("player",name+" · "+noc,i)).join("")+'</div><p>'+source+'</p>'+
      (skating?'<label><input id="steady" type="checkbox" '+(reduced()?'checked':'')+'> 免计时模式，由系统判定落冰</label>':''):
      '<p>你正在扮演 '+config.players[player][0]+'。这是赛果重演游戏，分数与赛时为模拟。</p>'+(skating?ice():race()));
    if(planned&&skatingMode==="timed"){
      const window=ui.querySelector(".beat-window");
      const size=planned[4]*100;
      window.style.left=(50-size/2)+"%";
      window.style.width=size+"%";
      started=performance.now();
      frame=requestAnimationFrame(animate);
    }
    const dots=Array.from(ui.querySelectorAll(".lane-track i"));
    dots.forEach((dot,i)=>dot.style.setProperty("--pos",previous[i]||"0%"));
    if(dots.length)requestAnimationFrame(()=>{
      if(!dots[0].isConnected)return;
      dots[0].getBoundingClientRect();
      dots.forEach(dot=>dot.style.setProperty("--pos",dot.dataset.pos+"%"));
    });
    if(focus){
      const target=ui.querySelector('[data-action="'+focus+'"]')||ui.querySelector("h1");
      if(target.tagName==="H1")target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
  }
  ui.addEventListener("click",event=>{
    const button=event.target.closest("[data-action]");
    if(!button)return;
    const {action:key,value}=button.dataset;
    if(key==="player"){
      skatingMode=ui.querySelector("#steady")?.checked?"steady":"timed";
      player=Number(value);render(skating?"jump":"pace");
    } else if(key==="restart"){
      player=null;steps=[];energy=100;notice="";planned=null;render("player");
    } else if(key==="pace"&&!isDone()){
      const [,label,,cost,offset]=paces.find(([id])=>id===value);
      const split=steps.length;
      const penalty=Math.max(0,cost-energy)*.06+Math.max(0,30-energy)*.016;
      const course=[24.85,26.37,26.50,26.55][split];
      const ability=(config.players[player][2]-104.3)*.10;
      const timed=course+ability+offset+penalty;
      steps.push(timed);
      energy=Math.max(0,energy-cost);
      notice=label+' · 本段 '+timed.toFixed(2)+' 秒'+(penalty>.3?' · 体力不足，后程降速':'');
      render(isDone()?"restart":"pace");
    } else if(key==="jump"&&!isDone()){
      planned=jumps.find(([id])=>id===value);render("land");
    } else if(key==="cancel"){
      planned=null;render("jump");
    } else if(key==="land"&&planned){
      const accuracy=skatingMode==="steady"?.74+Math.random()*.25:clamp(1-Math.abs(cycle(performance.now())-.5)*2,0,1);
      const [,label,miss,base,width]=planned;
      const threshold=1-width;
      const clean=accuracy>=threshold||(skatingMode==="steady"&&base===6);
      const points=clean?base+accuracy*1.6:Math.max(0,base-miss-(threshold-accuracy)*3);
      steps.push(points);
      notice=label+' · '+(clean?'落冰稳定':'落冰失衡')+' · '+points.toFixed(2)+' 分';
      planned=null;render(isDone()?"restart":"jump");
    }
  });
  render();
})();

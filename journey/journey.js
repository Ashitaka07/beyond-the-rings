(() => {
  const ui=document.getElementById("game");
  const storageKey="beyond-the-rings-journey-v1";
  const fresh=()=>({ticket:null,torn:false,poster:false,answers:[],athlete:null});
  let state={edition:"london",records:{}};
  try {
    const saved=JSON.parse(localStorage.getItem(storageKey)||"null");
    if(saved&&editions[saved.edition]&&saved.records)state=saved;
  }catch{}
  let view="choose", busy=false, questionIndex=0;
  const e=()=>editions[state.edition];
  const record=()=>state.records[state.edition]??=(fresh());
  const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{}};
  const source=(url,label="查看史料")=>'<a href="'+url.replaceAll("&","&amp;")+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
  const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  const btn=(action,label,{value="",desc="",primary=false,disabled=false}={})=>
    '<button type="button" data-action="'+action+'" data-value="'+value+'" '+(primary?'class="primary" ':'')+(disabled?'disabled ':'')+'>'+label+(desc?'<small>'+desc+'</small>':'')+'</button>';
  const choice=(action,items)=>'<div class="choices">'+items.map(([id,label,desc])=>btn(action,label,{value:id,desc})).join("")+'</div>';
  function choose(){
    return '<h1>奥运旅程</h1><p>先选一届奥运会，再决定以什么身份入场。</p><div class="actions">'+
      Object.entries(editions).map(([id,row])=>btn("edition",row.title,{value:id,primary:id===state.edition})).join("")+
      '</div><div class="grid">'+btn("visit","游客 ↗",{desc:"抽取票样、检票入场，在海报和问答之间选择你的路线。"})+
      btn("athlete","运动员 ↗",{desc:"进入乒乓球、游泳或花样滑冰赛场。"})+'</div>';
  }
  function ticket(){
    const r=record(), t=e().tickets[r.ticket];
    const image="../olympic-tickets/images/"+e().ticketDir+"/"+t[0];
    return '<div class="ticket-machine '+(r.torn?"torn":"")+'"><div class="slot"></div><figure class="ticket"><div class="ticket-main">'+
      '<img src="'+image+'" alt="'+e().title+' · '+t[1]+'"><p>'+e().title+' · '+t[1]+'</p></div><div class="ticket-stub" aria-hidden="true">票根</div></figure></div>'+
      '<p>'+source(ticketSource,"票样出处")+' · 检票是互动演绎。'+(state.edition==="tokyo"?"展出东京 2020 票样不代表当时允许公众入场。":"")+'</p>';
  }
  function tourist(){
    const r=record(), count=e().quiz.length;
    if(view==="ticket")return '<h1>检票处</h1><div class="panel">'+(r.ticket===null?
      '<p>从本届馆藏随机领取一张票样。</p>'+btn("draw","抽取门票",{primary:true}):
      ticket()+btn("tear","撕票入场",{primary:true}))+'</div>';
    if(view==="stub")return '<h1>我的票根</h1><div class="panel">'+ticket()+btn("route","返回路线")+'</div>';
    if(view==="route"){
      const hits=r.answers.filter((answer,i)=>answer===e().quiz[i][2]).length;
      return '<h1>游客路线</h1><p>检票完成。你可以先去展厅，也可以直接参加问答。</p><div class="grid">'+
      btn("poster","海报展厅 ↗",{desc:r.poster?"已收藏 · 再次欣赏":"欣赏并收藏一张当届海报。"})+
      btn("quiz","奥运大事件 ↗",{desc:r.answers.length===count?"已完成 · 查看答卷":"回答三道当届史实题。"})+
      '</div><div class="actions">'+btn("stub","回看馆藏票样")+'</div>'+
      (r.poster&&r.answers.length===count?'<div class="panel"><h2>参观结束</h2><p>答对 '+hits+' / '+count+' 题。票样和海报已收进本届旅程。</p></div>':"");
    }
    if(view==="poster"){
      const [path,artist,page]=e().poster;
      return '<h1>海报展厅</h1><div class="panel"><figure><img class="poster" src="../olympic-posters/olympic-posters/image/'+path+
        '" alt="'+e().title+' 奥运海报"><figcaption>'+e().title+' · '+artist+' · '+source(posterSource+"#page="+page,"馆藏说明")+
        '</figcaption></figure>'+btn("collect",r.poster?"返回路线":"收藏海报并返回",{primary:true})+'</div>';
    }
    const [question,options,correct,explain,url]=e().quiz[questionIndex];
    const done=questionIndex<r.answers.length;
    return '<h1>奥运大事件</h1><div class="panel"><p class="eyebrow">'+(questionIndex+1)+' / '+count+'</p><h2>'+question+
      '</h2><div class="choices">'+options.map((opt,i)=>btn("answer",opt,{value:i,disabled:done,primary:done&&correct===i})).join("")+'</div>'+
      (done?'<p role="status" class="'+(r.answers[questionIndex]===correct?"correct":"wrong")+'">'+(r.answers[questionIndex]===correct?"答对了。":"这次选错了。")+explain+' '+source(url)+'</p>'+
      btn("next-question",questionIndex===count-1?"完成问答":"下一题",{primary:true}):"")+' '+btn("route","返回路线")+'</div>';
  }
  const prep=player=>({player,skills:{serve:1,receive:1,rally:1},energy:76,slots:4,match:null,rank:null,notice:"",semiScore:null});
  const playerName=id=>e().players[id][0];
  const ranks=()=>e().ranks.map(playerName).join("、");
  function village(a){
    return '<h1>奥运村</h1><div class="panel"><h2>'+playerName(a.player)+' · 备战日</h2><p>前往 '+e().venue+
      ' 前，你有四个时段可分配。训练提高技术，餐食和休息帮助恢复体能。</p><div class="meter"><span>体能 '+Math.round(a.energy)+
      ' / 100</span><span>发球 '+a.skills.serve+' / 5</span><span>接发 '+a.skills.receive+' / 5</span><span>相持 '+a.skills.rally+
      ' / 5</span><span>备战余量 '+a.slots+'</span></div><div class="choices">'+
      [["serve","发球多球"],["receive","接发球训练"],["rally","相持与步法"]].map(([value,label])=>btn("train",label,{
        value,desc:"技术 +1 · 体能 −10",disabled:!a.slots||a.energy<15||a.skills[value]>=5})).join("")+
      btn("train","餐食与补水",{value:"meal",desc:"体能 +12",disabled:!a.slots||a.energy>=100})+
      btn("train","回宿舍休息",{value:"rest",desc:"体能 +24",disabled:!a.slots||a.energy>=100})+
      '</div><p role="status">'+a.notice+'</p>'+btn("start","前往赛场 · 半决赛",{primary:true})+'</div><p>备战日程、技术等级和体能为模拟设定。</p>';
  }
  function finish(a){
    const m=a.match, pair=m.won?[a.player,m.opponent]:[m.opponent,a.player];
    const others=[m.opponent^1,a.player^1].sort((x,y)=>e().ranks.indexOf(x)-e().ranks.indexOf(y));
    const order=m.round==="gold"?[...pair,...others]:[...others,...pair];
    return '<h2>模拟名次 · 第 '+a.rank+' 名</h2><ol>'+order.map(i=>'<li>'+playerName(i)+(i===a.player?"（你）":"")+'</li>').join("")+
      '</ol><p>另一场半决赛沿用本届历史胜方。其余未参与的奖牌对阵按选手历史相对名次结算。</p>'+
      '<p>史实名次：'+ranks()+'。 '+source(e().source,"查看当届赛果")+'</p>'+btn("rematch","重新备战",{primary:true});
  }
  function match(a){
    const m=a.match, serving=tableTennis.server(m)===0;
    const round={semi:"半决赛",gold:"金牌赛",bronze:"铜牌赛"}[m.round];
    const controls=m.won===null?
      '<h2>'+(serving?"你发球":"你接发球")+'</h2><p>'+(serving?"选择旋转与落点。反复使用同一套路会被对手适应。":"观察来球："+tableTennis.spinNames[m.spin])+
      '</p>'+choice("strike",serving?tableTennis.serves:tableTennis.returns):
      a.rank===null?btn("next-match",m.won?"晋级金牌赛":"进入铜牌赛",{primary:true}):finish(a);
    return '<h1>'+round+'</h1><p>'+e().title+' · '+e().venue+' · 男单模拟</p><div class="panel"><div class="score"><span>'+
      playerName(a.player)+'（你）</span><strong>'+m.points.join(" : ")+'</strong><span>'+playerName(m.opponent)+'</span></div>'+
      '<p class="meter">大比分 '+m.games.join(" : ")+' · 已完各局 '+(m.history.map(pair=>pair.join(":")).join(" / ")||"—")+'</p>'+
      '<div class="court" aria-hidden="true"><div class="table"></div><div class="ball"></div></div><p role="status">'+(m.log||"比赛开始。")+'</p>'+controls+
      '</div><p>七局四胜。每局 11 分，10 平后领先 2 分胜出。通常每两分换发，10 平后每分换发。'+source(rulesSource,"ITTF 计分规则")+' · 对手策略为模拟参数。</p>';
  }
  function athleteMenu(){
    return '<h1>选择项目</h1><p>每个项目按卡片上的实际届次使用参赛名单。</p><div class="grid">'+
      btn("table-tennis","乒乓球 ↗",{desc:e().title+" · 男单半决赛与奖牌赛"})+
      '<a class="event-card" href="events.html?sport=swim">游泳 ↗<small>伦敦 2012 · 男子 200 米自由泳</small></a>'+
      '<a class="event-card" href="events.html?sport=skate">花样滑冰 ↗<small>北京 2022 · 男子单人滑</small></a></div>';
  }
  function athlete(){
    const a=record().athlete;
    if(a)return a.match?match(a):village(a);
    return '<h1>选择运动员</h1><p>重演 '+e().title+' 乒乓球男单奖牌轮。下列四人均进入了当届男单半决赛。</p><div class="grid">'+
      e().players.map(([name,noc],i)=>btn("player",name+" · "+noc,{value:i})).join("")+'</div><p>'+source(e().source,"当届赛果与对阵")+'</p>';
  }
  function render(focus=false){
    ui.innerHTML=view==="choose"?choose():
      '<div class="actions">'+btn("leave","← 返回身份选择")+'<span class="eyebrow">'+e().title+'</span></div>'+(view==="athlete"?athlete():view==="athlete-menu"?athleteMenu():tourist());
    if(focus){
      const title=ui.querySelector("h1");
      title.tabIndex=-1;
      title.focus({preventScroll:true});
      title.scrollIntoView({block:"start"});
    }
  }
  ui.addEventListener("click",event=>{
    const control=event.target.closest("[data-action]");
    if(!control||busy)return;
    const {action,value}=control.dataset;
    const r=record(),a=r.athlete;
    switch(action){
      case "edition":state.edition=value;break;
      case "visit":view=r.torn?"route":"ticket";break;
      case "athlete":view="athlete-menu";break;
      case "table-tennis":view="athlete";break;
      case "leave":view="choose";break;
      case "draw":r.ticket=Math.floor(Math.random()*e().tickets.length);break;
      case "tear":
        busy=true;
        control.disabled=true;
        ui.querySelector(".ticket-machine").classList.add("torn");
        setTimeout(()=>{r.torn=true;view="route";busy=false;persist();render(true);},reduced()?0:500);
        return;
      case "route":case "poster":case "stub":view=action;break;
      case "collect":r.poster=true;view="route";break;
      case "quiz":view="quiz";questionIndex=r.answers.length===e().quiz.length?0:r.answers.length;break;
      case "answer":if(questionIndex===r.answers.length)r.answers.push(Number(value));break;
      case "next-question":if(++questionIndex>=e().quiz.length)view="route";break;
      case "player":r.athlete=prep(Number(value));break;
      case "rematch":r.athlete=prep(a.player);break;
      case "train":
        if(!a.slots)return;
        a.slots--;
        if(value==="rest"||value==="meal"){
          a.energy=Math.min(100,a.energy+(value==="rest"?24:12));a.notice="体能已恢复。";
        }else{
          a.energy-=10;a.skills[value]++;a.notice="训练完成，相应技能提升一级。";
        }
        break;
      case "start":a.match=tableTennis.start(a.player^1,"semi");break;
      case "next-match":{
        const won=a.match.won;
        const otherHalf=a.player<2?2:0;
        a.semiScore=a.match.games.slice();
        a.match=tableTennis.start(otherHalf+(won?0:1),won?"gold":"bronze");
        break;
      }
      case "strike":{
        const m=a.match;
        const ball=ui.querySelector(".ball");
        ball.classList.add("move");
        if(tableTennis.server(m)===1)ball.classList.add("reverse");
        busy=true;
        ui.querySelectorAll("[data-action=strike]").forEach(b=>b.disabled=true);
        setTimeout(()=>{
          tableTennis.strike(m,value,a.skills,a.energy,e().players[m.opponent][2]);
          a.energy=Math.max(30,Math.round((a.energy-.28)*100)/100);
          if(m.won!==null&&m.round!=="semi")a.rank=(m.round==="gold"?1:3)+(m.won?0:1);
          busy=false;persist();render();
          ui.querySelector('[data-action="strike"][data-value="'+value+'"],[data-action=next-match],[data-action=rematch], [data-action=strike]')?.focus({preventScroll:true});
        },reduced()?0:390);
        return;
      }
      default:return;
    }
    persist();
    render(!["draw","answer","train","edition"].includes(action));
    if(action==="draw")ui.querySelector('[data-action=tear]')?.focus({preventScroll:true});
  });
  render();
})();

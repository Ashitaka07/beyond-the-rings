(() => {
const {editions,medals,names,notes,participation,cross}=NATIONS;
const get=id=>document.getElementById(id);
const byId=new Map(editions.map(e=>[e.edition_id,e]));
const game=e=>e ? e.year+' '+(e.season==='Summer'?'夏奥':'冬奥')+' · '+e.city : '—';
const named=code=>(flags[code]?.name&&flags[code].name!==code?flags[code].name:names[code]||code)+' · '+code;
const esc=text=>String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const on=(id,event,fn)=>get(id).addEventListener(event,fn);
const val=id=>get(id).value;
const n=x=>x==null?'—':Number(x).toLocaleString('zh-CN');
const opt=(id,items,label,key,prefer)=>{
  const old=prefer??val(id);
  get(id).innerHTML=items.map(e=>`<option value="${esc(key(e))}">${esc(label(e))}</option>`).join('');
  if(items.some(e=>key(e)===old))get(id).value=old;
};
const gameOptions=(id,items,prefer)=>opt(id,items,game,e=>e.edition_id,prefer);
const latest=editions.at(-1).edition_id;
const ed=(id)=>byId.get(val(id));
const season=(s)=>editions.filter(e=>e.season===s);
const entry=(e,c)=>e&&participation[e.edition_id]?.[c];
const award=(e,c)=>e&&medals[e.edition_id]?.[c];
const totals=(e,c)=>award(e,c)|| (entry(e,c)?[0,0,0,0]:null);
const bar=(value,max)=>`<span class="track" aria-hidden="true"><i style="width:${max?100*value/max:0}%"></i></span>`;
const table=(heads,rows)=>rows.length?`<table><thead><tr>${heads.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'<p>没有符合条件的记录。</p>';
const flags=window.DelegationFlags||{};
const flagImage=code=>flags[code]?.path
  ? `<img class="delegation-flag-image" src="../delegation-flags/${esc(flags[code].path)}" alt="" loading="lazy">` : '';
const flagArchive=code=>{
  const record=flags[code];
  return `<figure class="delegation-flag">${flagImage(code)}<figcaption>
    <strong>${esc(named(code))}</strong>
    <small>${record?.path?'档案旗帜或标志，仅供识别代表团。':'暂无已核实的旗帜或标志图像。'}</small>
    ${record?.credit?`<small>图片来源：${new URL(record.credit).hostname==='commons.wikimedia.org'?'Wikimedia Commons':'Olympedia'}</small>`:''}
  </figcaption></figure>`;
};
const profileButton=(code,e)=>`<button type="button" data-profile="${esc(code)}" data-edition="${e.edition_id}">${flagImage(code)}${esc(named(code))}</button>`;
const codeSort=(a,b)=>named(a).localeCompare(named(b));
const recorded=new Map(Object.keys(names).map(code=>[code,editions.filter(e=>entry(e,code)||award(e,code))]));
const firstMedal=new Map();
const chronology=editions.slice().sort((a,b)=>Number(a.year)-Number(b.year)||
  (a.opening_ceremony||a.year+'-99').localeCompare(b.opening_ceremony||b.year+'-99')||
  Number(a.edition_id)-Number(b.edition_id));
for(const e of chronology)for(const [code,tally] of Object.entries(medals[e.edition_id]||{}))
  if(tally[3]>0&&!firstMedal.has(code))firstMedal.set(code,e);
const historical=['URS','EUN','YUG','TCH','BOH','GDR','FRG','ANZ','UAR','MIX','IOA','EOR','ROC'].filter(code=>recorded.get(code)?.length);
const historyLabels={URS:'苏联',EUN:'联合队',YUG:'南斯拉夫',TCH:'捷克斯洛伐克',BOH:'波希米亚',GDR:'东德',FRG:'西德',ANZ:'澳大拉西亚',UAR:'阿拉伯联合共和国',MIX:'混合队',IOA:'独立奥运运动员',EOR:'难民奥运代表团',ROC:'俄罗斯奥委会'};
const historicalRelations={
  URS:['苏联代表团','部分前苏联共和国共同参赛', 'EUN'],
  EUN:['苏联代表团','部分前苏联共和国共同参赛', 'EUN'],
  GDR:['GDR 东德 + FRG 西德','两德统一后的奥运代表团', 'GER'],
  FRG:['GDR 东德 + FRG 西德','两德统一后的奥运代表团', 'GER'],
  TCH:['TCH 捷克斯洛伐克','解体后的代表团', 'CZE / SVK'],
  BOH:['BOH 波希米亚','纳入捷克斯洛伐克', 'TCH'],
  ANZ:['AUS 澳大利亚 + NZL 新西兰','部分届次联合参赛', 'ANZ'],
};
let selected=historical[0], careerPage=0;
function history(){
  const eds=season(val('history-season'));
  const position=get('time');position.min=0;position.max=eds.length-1;
  const observed=eds[Number(position.value)]||eds.at(-1);
  get('time-label').textContent=game(observed);
  get('historical').innerHTML=historical.map(code=>{
    const yes=entry(observed,code)||award(observed,code);
    return `<button type="button" data-history="${code}" aria-pressed="${selected===code}">${historyLabels[code]} · ${code}${yes?' ●':''}</button>`;
  }).join('');
  const series=eds.filter(e=>entry(e,selected)||award(e,selected));
  const visible=series.filter(e=>eds.indexOf(e)<=eds.indexOf(observed));
  const relation=historicalRelations[selected];
  const remarks=notes[selected]||[];
  get('history-detail').innerHTML=
  `${flagArchive(selected)}
  <p>${visible.length?`截至所选届次，首次见于 ${esc(game(visible[0]))}，最近见于 ${esc(game(visible.at(-1)))}。`:'截至所选届次，当前赛季尚无此代表团记录。'}</p>
  ${relation?`<p class="metric">${esc(relation[0])} → <small>${esc(relation[1])}</small> → <strong>${esc(relation[2])}</strong></p><p class="muted">关系示意根据源奖牌表备注整理。</p>`:''}
  ${remarks.map(note=>`<p lang="en" class="muted">${esc(note)}</p>`).join('')}
  <div class="scroll">${table(['届次','参赛人数','奖牌'],visible.map(e=>[esc(game(e)),n(entry(e,selected)?.[0]),n(totals(e,selected)?.[3])]))}</div>`;
}
function sports(){
  const e=ed('profile-game'), c=val('noc'), which=Number(val('sport-sort'));
  const s=Object.entries(entry(e,c)?.[1]||{}).sort((a,b)=>b[1][which]-a[1][which]||a[0].localeCompare(b[0]));
  const max=Math.max(0,...s.map(([,counts])=>counts[which]));
  get('sports').innerHTML=table(['项目','参赛人数','获奖运动员','比较'],s.map(([sport,counts])=>[esc(sport),n(counts[0]),n(counts[1]),bar(counts[which],max)]));
}
function profile(preferred){
  const c=val('noc'), all=recorded.get(c)||[], list=all.filter(e=>e.season===val('season'));
  get('delegation-flag').innerHTML=flagArchive(c);
  const first=firstMedal.get(c);
  const firstRecorded=chronology.find(e=>entry(e,c)||award(e,c));
  gameOptions('profile-game',list,typeof preferred==='string'?preferred:list.at(-1)?.edition_id);
  get('facts').innerHTML=`<span class="metric">首次记录 ${esc(game(firstRecorded))}</span><span class="metric">首次获牌 ${esc(game(first))}</span><span class="metric">本赛季有记录 ${list.length} 条</span>`;
  const maxPeople=Math.max(0,...list.map(e=>entry(e,c)?.[0]||0));
  const maxMedals=Math.max(0,...list.map(e=>totals(e,c)?.[3]||0));
  get('trend').innerHTML=table(['届次','参赛人数','金','银','铜','奖牌合计'],list.map(e=>{
    const p=entry(e,c)?.[0],m=totals(e,c);
    return [esc(game(e)),bar(p||0,maxPeople)+n(p),...[0,1,2].map(i=>n(m?.[i])),bar(m?.[3]||0,maxMedals)+n(m?.[3])];
  }));
  sports();
}
function board(){
  const e=ed('medal-game'), mode=val('medal-sort');
  const key=r=>mode==='total'?[r[3]]:r.slice(0,3);
  const compare=(a,b)=>key(a).reduce((diff,x,i)=>diff||key(b)[i]-x,0);
  const list=Object.entries(medals[e.edition_id]).sort((a,b)=>compare(a[1],b[1])||codeSort(a[0],b[0]));
  let rank=0;
  get('board').innerHTML=table(['排名','代表团','金','银','铜','合计'],list.map(([c,m],i)=>{
    if(!i||compare(list[i-1][1],m))rank=i+1;
    return [rank,profileButton(c,e),...m.map(n)];
  }));
}
function hosts(){
  const e=ed('host-game'), code=e.host_noc;
  if(!code){get('host-results').textContent='暂无主办代表团代码。';return;}
  const list=season(e.season).filter(item=>item.city!=='Stockholm'||item.year!=='1956');
  const i=list.indexOf(e);
  get('host-results').innerHTML=`<p>${esc(e.country)} · ${esc(named(code))}</p>`+
    table(['阶段','届次','参赛人数','金','银','铜','奖牌合计'],[-1,0,1].map((d,j)=>{
      const other=list[i+d], m=totals(other,code);
      return [['上一届','主办届','下一届'][j],esc(game(other)),n(entry(other,code)?.[0]),...[0,1,2,3].map(k=>n(m?.[k]))];
    }));
}
function small(){
  const e=ed('small-game'), threshold=Math.floor(Number(val('cap')));
  const list=Object.entries(participation[e.edition_id]||{}).filter(([c,[p]])=>p<=threshold&&
    (!get('first-only').checked||firstMedal.get(c)===e)).sort((a,b)=>a[1][0]-b[1][0]||codeSort(a[0],b[0]));
  get('small-results').innerHTML=table(['代表团','参赛人数','当届奖牌','首次获牌届次'],list.map(([c,[p]])=>
    [profileButton(c,e),n(p),n(totals(e,c)?.[3]),esc(game(firstMedal.get(c))) ]));
}
const searchText=s=>String(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().trim();
function nearWord(query,word){
  if(word.includes(query))return true;
  if(query.length<4||Math.abs(query.length-word.length)>2)return false;
  let previous=Array.from({length:word.length+1},(_,i)=>i);
  for(let i=1;i<=query.length;i++){
    const row=[i];
    for(let j=1;j<=word.length;j++)
      row[j]=Math.min(row[j-1]+1,previous[j]+1,previous[j-1]+Number(query[i-1]!==word[j-1]));
    previous=row;
  }
  return previous[word.length]<=(query.length>=7?2:1);
}
function careers(){
  const tokens=searchText(val('athlete-query')).split(/\s+/).filter(Boolean);
  const list=cross.filter(([,name,records])=>{
    if(!tokens.length)return true;
    const fields=searchText(name+' '+records.map(([,code])=>named(code)).join(' '));
    const words=fields.split(/[\s·,./-]+/).filter(Boolean);
    return tokens.every(q=>fields.includes(q)||words.some(word=>nearWord(q,word)));
  });
  const size=20;
  get('cross-count').textContent=`${n(list.length)} 条 · 第 ${careerPage+1} / ${Math.max(1,Math.ceil(list.length/size))} 页`;
  get('prev').disabled=careerPage===0;
  get('next').disabled=(careerPage+1)*size>=list.length;
  get('cross-results').innerHTML=table(['运动员','履历'],list.slice(careerPage*size,(careerPage+1)*size).map(([,name,records])=>[
    esc(name),records.map(([gid,code])=>esc(game(byId.get(gid))+' — '+named(code))).join('<br>')
  ]));
}
opt('noc',Object.keys(names).sort(codeSort),named,x=>x,'CHN');
gameOptions('medal-game',editions,latest);
gameOptions('host-game',editions.filter(e=>!(e.city==='Stockholm'&&e.year==='1956')),latest);
gameOptions('small-game',editions,latest);
get('time').max=season('Summer').length-1;
get('time').value=get('time').max;
document.addEventListener('click',event=>{
  const h=event.target.closest('[data-history]');
  if(h){selected=h.dataset.history;history();get('historical').querySelector(`[data-history="${selected}"]`)?.focus();}
  const b=event.target.closest('[data-profile]');
  if(b){get('noc').value=b.dataset.profile;get('season').value=byId.get(b.dataset.edition).season;profile(b.dataset.edition);location.hash='profile';window.olympicPassport?.unlock('archive-nations');}
});
on('time','input',history);
on('history-season','change',()=>{get('time').max=season(val('history-season')).length-1;get('time').value=get('time').max;history();});
for(const id of ['noc','season'])on(id,'change',profile);
for(const id of ['sport-sort','profile-game'])on(id,'change',sports);
for(const id of ['noc','profile-game'])on(id,'change',()=>{
  if(val('profile-game'))window.olympicPassport?.unlock('archive-nations');
});
for(const id of ['medal-game','medal-sort'])on(id,'change',board);
on('host-game','change',hosts);
for(const id of ['small-game','first-only'])on(id,'change',small);
on('cap','input',small);
on('athlete-query','input',()=>{careerPage=0;careers();});
on('prev','click',()=>{careerPage--;careers();});
on('next','click',()=>{careerPage++;careers();});
history();profile();board();hosts();small();careers();
})();

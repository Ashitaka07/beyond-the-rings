(() => {
const {projects,icons,editions,games,stats,countries,topics}=SPORT_DATA;
const $=id=>document.getElementById(id);
const value=id=>$(id).value;
const listen=(id,event,handler)=>$(id).addEventListener(event,handler);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const label=id=>projects[id]?.label||id;
const fmt=n=>n==null?'—':Number(n).toLocaleString('zh-CN',{maximumFractionDigits:1});
const seasons={Summer:'夏奥',Winter:'冬奥'};
const byProject=new Map();
for(const icon of icons){
  if(!icon.project)continue;
  if(!byProject.has(icon.project))byProject.set(icon.project,[]);
  byProject.get(icon.project).push(icon);
}
const isAux=i=>i.category==='ceremony_service'||i.category==='demonstration_or_special';
const knownSeason=s=>seasons[s]||s;
const hostCity=name=>name==='Mexico'?'Mexico City':name;
const city=i=>hostCity(editions[i.edition_id]?.city)||'—';
const date=i=>i.year+' '+city(i);
const sorted=(a,b)=>a.year-b.year||a.id.localeCompare(b.id);
const src=i=>'../olympic-pictograms/'+i.image_path.split('/').map(encodeURIComponent).join('/');
const image=(i,alt='')=>`<img src="${esc(src(i))}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const option=(id,text)=>`<option value="${esc(id)}">${esc(text)}</option>`;
const options=(id,rows,preferred)=> {
  $(id).innerHTML=rows.map(([key,title])=>option(key,title)).join('');
  $(id).value=rows.some(([key])=>key===preferred)?preferred:rows[0]?.[0]||'';
};
const projectChoices=Object.entries(projects).filter(([,p])=>p.category!=='ceremony_service')
  .sort((a,b)=>a[1].label.localeCompare(b[1].label,'zh-CN'));
const projectOptions=projectChoices.map(([id,p])=>[id,p.label+(p.parent?' · '+label(p.parent):'')]);
const galleryList=id=>(byProject.get(id)||[]).filter(i=>!isAux(i)).slice().sort(sorted);
const gameLabel=g=>games[g]?games[g].year+' '+hostCity(games[g].city)+' · '+knownSeason(games[g].season):g;
const table=(heads,rows)=>`<table><thead><tr>${heads.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const coverIcons=[[1964,'swimming'],[1964,'fencing'],[1972,'athletics'],[2008,'swimming']]
  .map(([year,project])=>galleryList(project).find(icon=>icon.year===year&&icon.asset_type==='official_pictogram_pdf'))
  .filter(Boolean);
$('hero-art').innerHTML=coverIcons.map(icon=>image(icon,label(icon.project)+' · '+date(icon))).join('');
let currentProject='swimming';

function iconCard(icon, caption, canInspect=false){
  const artwork=image(icon,caption);
  const preview=canInspect ? `<a href="${esc(src(icon))}" target="_blank" rel="noopener"
    data-view-project="${esc(icon.project)}" data-view-edition="${esc(icon.edition_id)}">${artwork}</a>` : artwork;
  return `<figure class="work pictogram-card">${preview}<figcaption>${esc(caption)}
    ${icon.source_url?`<a href="${esc(icon.source_url)}" data-icon-source target="_blank" rel="noopener">图片来源</a>`:''}
  </figcaption></figure>`;
}
function gallery(){
  const cards=galleryList(currentProject);
  $('gallery-count').textContent=`${cards.length} 张图像 · ${new Set(cards.map(i=>i.edition_id)).size} 个届次`;
  $('gallery-empty').hidden=Boolean(cards.length);
  $('gallery-empty').textContent='当前档案没有收录此项目的图标。';
  $('works').innerHTML=cards.map(i=>iconCard(i,date(i)+' · '+label(i.project),true)).join('');
}
const archiveEditions=Object.values(editions).slice().sort(sorted);
options('archive-edition',archiveEditions.map(e=>[e.id,e.year+' '+hostCity(e.city)+' · '+knownSeason(e.season)]),'tokyo-1964');
function archive(){
  const current=value('archive-edition'), files=icons.filter(i=>i.edition_id===current);
  $('archive-items').innerHTML=files.length?files.map((i,index)=>iconCard(i,i.source_label||'档案图像 '+(index+1))).join(''):'<p>本届暂无图片。</p>';
}
function selectProject(id, sync=true){
  currentProject=id;
  $('project').value=id;
  gallery();
  if(sync)chooseStats(id);
}
const measurements=[['年龄','岁'],['身高','cm'],['体重','kg']];
function distribution(m,i,total){
  const [name,unit]=measurements[i];
  const max=Math.max(1,...m.bins.map(([,n])=>n));
  return `<div class="distribution"><h3>${name}</h3><p>有效 ${fmt(m.n)} / ${fmt(total)} · 中位数 ${fmt(m.median)} ${unit}</p>${m.n?`<ul class="bars">${m.bins.map(([x,n])=>`<li><span>${x}–&lt;${x+m.width}</span><i style="width:${100*n/max}%"></i><strong>${fmt(n)}</strong></li>`).join('')}</ul>`:'<p>无有效样本。</p>'}</div>`;
}
let requestedYear=null;
function chooseStats(id,game,iconYear){
  $('encyclopedia-project').value=id;
  requestedYear=iconYear||null;
  const records=stats[id]||{};
  const all=Object.keys(games).filter(g=>games[g].status==='observed'&&projects[id].seasons.includes(games[g].season))
    .sort((a,b)=>games[a].year-games[b].year||a.localeCompare(b));
  const rows=all.map(g=>[g,gameLabel(g)+(records[g]?'':' · 无记录')]);
  if(requestedYear>2022)rows.unshift(['outside',requestedYear+' · 暂无参赛数据']);
  const defaultGame=Object.keys(records).sort((a,b)=>games[a].year-games[b].year).at(-1);
  options('stat-game',rows,requestedYear>2022?'outside':game||defaultGame||all.at(-1));
  renderStats();
}
function renderStats(){
  const id=value('encyclopedia-project'),g=value('stat-game'),r=stats[id]?.[g];
  if(!r){
    $('stats').innerHTML=`<h3>${esc(label(id))}</h3><p>${g==='outside'?'可浏览图标。暂无该届运动员数据。':projects[id]?.games?'这届暂无对应明细。':'现有数据没有这个分类层级的独立参赛明细。可从项目索引查看上一级。'}</p>`;
    return;
  }
  const f=r.genders.Female||0,m=r.genders.Male||0,unknown=r.n-f-m;
  const pct=n=>fmt(100*n/r.n)+'%';
  const max=r.nocs[0]?.[1]||1;
  $('stats').innerHTML=`<h3>${esc(label(id))} · ${esc(gameLabel(g))}</h3><div class="metrics">
   <span class="pill">有记录 ${fmt(r.n)} 人</span><span class="pill">女性 ${fmt(f)} · ${pct(f)}</span><span class="pill">男性 ${fmt(m)} · ${pct(m)}</span>
   ${unknown?`<span class="pill">性别缺失 ${fmt(unknown)} · ${pct(unknown)}</span>`:''}</div>
   ${r.body.length?`<div class="distributions">${r.body.map((item,i)=>distribution(item,i,r.n)).join('')}</div>`:'<p>这类历史竞赛仅显示参赛记录及代表团。</p>'}
   <h3>代表团构成 · ${r.nocs.length} 个代码</h3><div class="table-scroll">${table(['代表团','记录人数','相对规模'],r.nocs.map(([code,n])=>[
   esc((countries[code]||code)+' · '+code),fmt(n),`<span style="display:block;width:${100*n/max}%;height:7px;background:#a83227" aria-hidden="true"></span>`]))}</div>`;
}
$('topics').innerHTML=Object.entries(topics).map(([id,t])=>`<article><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p><a href="${esc(t.source)}" target="_blank" rel="noopener">Olympedia 档案</a> <button type="button" data-topic="${esc(id)}">看参赛记录</button></article>`).join('');
function directory(){
  const q=value('directory-query').trim().toLowerCase();
  const rows=Object.entries(projects).filter(([id,p])=>[id,p.label,p.parent,label(p.parent)].join(' ').toLowerCase().includes(q));
  $('directory-results').innerHTML=rows.length?table(['项目','归属／类别','图像','图标届数','有参赛记录的届数'],rows.map(([id,p])=>[
    p.category==='ceremony_service'?esc(p.label):`<button type="button" data-topic="${esc(id)}">${esc(p.label)}</button>`,
    esc(p.parent?label(p.parent):({ceremony_service:'仪式或服务',historical_or_cultural:'历史文化竞赛',demo_archive_label:'表演或特殊档案标签'})[p.category]||'—'),
    fmt(p.icons),fmt(p.icon_editions),fmt(p.games)
  ])):'<p>没有匹配的项目。</p>';
}
options('project',projectOptions,'swimming');
options('encyclopedia-project',projectOptions,'swimming');
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const {encyclopedia,game,topic,iconYear}=button.dataset;
  if(encyclopedia){
    chooseStats(encyclopedia,game,Number(iconYear));
    location.hash='encyclopedia';
  }
  if(topic){selectProject(topic);location.hash='encyclopedia';}
});
listen('project','change',()=>selectProject(value('project')));
listen('archive-edition','change',archive);
listen('encyclopedia-project','change',()=>chooseStats(value('encyclopedia-project')));
listen('stat-game','change',renderStats);
listen('directory-query','input',directory);
archive();selectProject('swimming');directory();
})();

document.addEventListener('click',event=>{
  const preview=event.target.closest('[data-view-project]');
  if(preview){
    const {viewProject,viewEdition}=preview.dataset;
    window.olympicPassport?.unlock('archive-pictograms');
    window.olympicPassport?.recordView('pictogram-pair',viewProject,viewEdition);
  }
  if(event.target.closest('[data-icon-source]'))window.olympicPassport?.unlock('archive-pictograms');
});

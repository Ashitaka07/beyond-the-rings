(() => {
const {editions,venues,links}=OLYMPIC_MAP;
const {records,types,present}=EDITION_ARCHIVE;
const $=id=>document.getElementById(id);
const tr=(zh,en)=>document.documentElement.lang==='en'?en:zh;
const lang=()=>document.documentElement.lang==='en'?'en':'zh';
const status=()=>tr('待核定位','Approximate or unverified coordinates');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const season=e=>e.season==='Summer'?tr('夏奥','Summer'):tr('冬奥','Winter');
const namesZh={"Athina":"雅典","Paris":"巴黎","St. Louis":"圣路易斯","London":"伦敦","Stockholm":"斯德哥尔摩","Antwerpen":"安特卫普","Chamonix":"霞慕尼","Amsterdam":"阿姆斯特丹","Sankt Moritz":"圣莫里茨","Los Angeles":"洛杉矶","Lake Placid":"普莱西德湖","Berlin":"柏林","Garmisch-Partenkirchen":"加米施-帕滕基兴","Helsinki":"赫尔辛基","Oslo":"奥斯陆","Melbourne":"墨尔本","Cortina d'Ampezzo":"科尔蒂纳丹佩佐","Roma":"罗马","Squaw Valley":"斯阔谷","Tokyo":"东京","Innsbruck":"因斯布鲁克","Ciudad de México":"墨西哥城","Grenoble":"格勒诺布尔","München":"慕尼黑","Sapporo":"札幌","Montréal":"蒙特利尔","Moskva":"莫斯科","Sarajevo":"萨拉热窝","Seoul":"首尔","Calgary":"卡尔加里","Barcelona":"巴塞罗那","Albertville":"阿尔贝维尔","Lillehammer":"利勒哈默尔","Atlanta":"亚特兰大","Nagano":"长野","Sydney":"悉尼","Salt Lake City":"盐湖城","Torino":"都灵","Beijing":"北京","Vancouver":"温哥华","Sochi":"索契","Rio de Janeiro":"里约热内卢","PyeongChang":"平昌","Greece":"希腊","France":"法国","United States":"美国","Great Britain":"英国","Sweden":"瑞典","Belgium":"比利时","Netherlands":"荷兰","Switzerland":"瑞士","Germany":"德国","Finland":"芬兰","Norway":"挪威","Australia":"澳大利亚","Italy":"意大利","Japan":"日本","Austria":"奥地利","Mexico":"墨西哥","West Germany":"西德","Canada":"加拿大","Soviet Union":"苏联","Yugoslavia":"南斯拉夫","Republic of Korea":"韩国","Spain":"西班牙","People's Republic of China":"中华人民共和国","Russian Federation":"俄罗斯联邦","Brazil":"巴西","Archery":"射箭","Athletics":"田径","Swimming":"游泳","Diving":"跳水","Water Polo":"水球","Artistic Swimming":"花样游泳","Fencing":"击剑","Tennis":"网球","Table Tennis":"乒乓球","Shooting":"射击","Gymnastics":"体操","Artistic Gymnastics":"竞技体操","Rhythmic Gymnastics":"艺术体操","Football":"足球","Hockey":"曲棍球","Ice Hockey":"冰球","Opening ceremony":"开幕式","Closing ceremony":"闭幕式","Boxing":"拳击","Wrestling":"摔跤","Weightlifting":"举重","Rowing":"赛艇","Sailing":"帆船","Equestrian Dressage":"马术盛装舞步","Equestrian Jumping":"马术场地障碍","Equestrian Eventing":"马术三项赛","Basketball":"篮球","Volleyball":"排球","Baseball":"棒球","Golf":"高尔夫","Cycling Road":"公路自行车","Cycling Track":"场地自行车","Figure Skating":"花样滑冰","Speed Skating":"速度滑冰","Alpine Skiing":"高山滑雪","Biathlon":"冬季两项","Bobsleigh":"雪车","Curling":"冰壶","Luge":"雪橇","Skeleton":"钢架雪车","Cross Country Skiing":"越野滑雪","Nordic Combined":"北欧两项","Freestyle Skiing":"自由式滑雪","Snowboarding":"单板滑雪","Ski Jumping":"跳台滑雪","Short Track Speed Skating":"短道速滑","Cricket":"板球","Tug-Of-War":"拔河"};
const citiesEn={"Athina":"Athens","Antwerpen":"Antwerp","Sankt Moritz":"St. Moritz","Roma":"Rome","Ciudad de M\u00e9xico":"Mexico City","M\u00fcnchen":"Munich","Moskva":"Moscow","Torino":"Turin"};
const label=value=>tr(window.SiteEntityData.cities[value]||window.SiteEntityData.countries[value]||window.SiteEntityData.sports[value]||namesZh[value]||value,value);
const city=e=>tr(label(e.host_city),citiesEn[e.host_city]||e.host_city);
const title=e=>e.year+' '+city(e)+' · '+season(e)+(e.hosting_scope==='equestrian_sub_edition'?tr('（马术）',' (Equestrian)'):'');
const yearList=[...editions].sort((a,b)=>a.year-b.year||a.season.localeCompare(b.season)||Number(a.edition_id)-Number(b.edition_id));
const groups=new Map(editions.map(e=>[e.edition_id,[]]));
for(const row of links)groups.get(row.edition_id).push(row);
const apt=el=>el.closest('button');
let selected=yearList[0], filter='all', overview=false, timer=null, layerBounds=null, openVenue=null;
let map, points;
if(window.L){
  map=L.map('map',{worldCopyJump:true,minZoom:2,scrollWheelZoom:false}).setView([25,12],2);
  const retry=$('retry-tiles');
  const status=$('base-map-status');
  const online=L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{
    maxZoom:19,
    attribution:'Tiles &copy; Esri, HERE, Garmin, USGS and other contributors'
  });
  let loaded=0, failed=0, baseState='loading';
  const baseLabels={
    loading:['正在加载 Esri 在线街道底图…','Loading Esri street map…'],
    online:['Esri 在线街道底图已加载','Esri street map loaded'],
    partial:['部分在线瓦片加载失败，可以重试。','Some map tiles failed to load. You can retry.'],
    unavailable:['在线底图连接失败，可以重试。','Could not connect to the online map. You can retry.']
  };
  function showBase(state=baseState){
    baseState=state;
    status.textContent=tr(...baseLabels[state]);
    retry.hidden=state==='loading'||state==='online';
    retry.textContent=tr('重试在线底图','Retry online map');
  }
  online.on('loading',()=>{loaded=0;failed=0;showBase('loading');});
  online.on('tileload',()=>loaded++);
  online.on('tileerror',()=>failed++);
  online.on('load',()=>showBase(failed?(loaded?'partial':'unavailable'):'online'));
  retry.addEventListener('click',()=>online.redraw());
  window.addEventListener('site-language-change',()=>showBase());
  showBase();
  online.addTo(map);

  points=L.layerGroup().addTo(map);
}else $('map').textContent=tr('地图组件加载失败，仍可使用场馆名录。','Map unavailable. The venue directory is still available.');
const available=()=>yearList.filter(e=>filter==='all'||e.season===filter);
function scrollTimeline(){
  const chosen=$('timeline').querySelector('[aria-current=true]');
  if(chosen)$('timeline').scrollLeft=chosen.offsetLeft-$('timeline').firstElementChild.offsetLeft;
}
function timeline(){
  $('timeline').innerHTML=available().map(e=>`<button data-edition="${e.edition_id}" type="button" aria-current="${e===selected&&!overview}"><strong>${e.year} · ${season(e)}</strong><small>${esc(city(e))}${e.hosting_scope==='equestrian_sub_edition'?tr(' · 马术',' · Equestrian'):''}</small></button>`).join('');
  for(const button of document.querySelectorAll('[data-season]'))button.setAttribute('aria-pressed',String(button.dataset.season===filter));
  $('overview').setAttribute('aria-pressed',String(overview));
}
function coordinates(v){
  return [v.lat??v.source_lat,v.lon??v.source_lon];
}
function fit(){
  if(!map||!layerBounds?.isValid())return;
  map.fitBounds(layerBounds,{padding:[40,45],maxZoom:12,animate:false});
}
function mapView(refit){
  if(points)points.clearLayers();
  const loc=[];
  const point=(coords,style,name,action)=>{
    if(coords.some(a=>a==null)||!points)return;
    const marker=L.circleMarker(coords,style).addTo(points);
    marker.bindTooltip(esc(name),{direction:'top'});
    marker.on('click',action);
    loc.push(coords);
  };
  if(overview){
    const cities=new Map();
    for(const e of available()){
      const list=cities.get(e.host_city)||[];
      list.push(e);cities.set(e.host_city,list);
    }
    for(const list of cities.values()){
      const [e]=list;
      point([e.host_city_lat,e.host_city_lon],{radius:8,color:'#124b58',fillColor:'#91e5d6',fillOpacity:.9},list.map(title).join(' / '),()=>{
        if(list.length===1){select(e);return;}
        const container=document.createElement('div');
        for(const ed of list){
          const button=document.createElement('button');button.type='button';button.textContent=title(ed);
          button.addEventListener('click',()=>select(ed));container.append(button,document.createElement('br'));
        }
        L.popup().setLatLng([e.host_city_lat,e.host_city_lon]).setContent(container).openOn(map);
      });
    }
    $('active-edition').textContent=tr('举办地总览','Host locations');
    $('map-status').textContent=tr(`${cities.size} 个举办地 · 点击进入某届`,`${cities.size} host locations · Select a marker`);
  }else{
    const rows=groups.get(selected.edition_id);
    for(const row of rows){
      const v=venues[row.venue_id], exact=v.lat!=null;
      point(coordinates(v),{radius:exact?6:8,weight:2,color:exact?'#143f59':'#a65a25',
        fillColor:exact?'#21a58f':'#e59647',fillOpacity:exact ? .73 : .24,dashArray:exact?null:'3 3'},
        (v.english_name||v.name)+(exact?'':' · '+status()),()=>venue(row));
    }
    point([selected.host_city_lat,selected.host_city_lon],{radius:4,color:'#2a5265',weight:2,fillColor:'#fff',fillOpacity:1},city(selected),()=>{
      $('postcard-heading').scrollIntoView({block:'start'});
    });
    const exact=rows.filter(r=>venues[r.venue_id].lat!=null).length;
    const plotted=rows.filter(r=>coordinates(venues[r.venue_id]).every(x=>x!=null)).length;
    $('active-edition').textContent=title(selected);
    $('map-status').textContent=tr(`${plotted} 个场馆落图 · ${plotted-exact} 个坐标待核`,`${plotted} venues on map · ${plotted-exact} coordinates unverified`)+
      (selected.venue_list_status==='collected'?'':tr(' · 名单不完整',' · Partial venue list'));
  }
  layerBounds=map&&L.latLngBounds(loc);
  if(refit)fit();
}
function archive(){
  const r=records[selected.edition_id];
  const n=x=>Number(x).toLocaleString(lang()==='en'?'en':'zh-CN');
  const metrics=r.stats?`<div class="facts"><span>${tr('运动员','Athletes')} ${n(r.stats[0])}</span><span>${tr('代表团','Delegations')} ${n(r.nocs)}</span>
    <span>${tr('女性','Women')} ${(r.stats[1]/r.stats[0]*100).toFixed(1)}%</span><span>${tr('男性','Men')} ${(r.stats[2]/r.stats[0]*100).toFixed(1)}%</span></div>`:
    `<p>${tr('暂无该届参赛人数与年龄数据。','Participation and age data are unavailable for this edition.')}</p>`;
  const max=Math.max(1,...(r.age||[]).map(x=>x[1]));
  const medal=[...r.medals].sort((a,b)=>b[2]-a[2]||b[3]-a[3]||b[4]-a[4]);
  const dates=[selected.opening,selected.closing].filter(Boolean).join(' — ');
  $('postcard').innerHTML=`<div class="postcard-grid"><div><h3>${esc(title(selected))}</h3>
   <p>${esc(label(selected.historical_host_country))} · ${dates?esc(dates):tr('开闭幕日期未收录','Ceremony dates unavailable')}</p>${metrics}
   </div>
   ${r.poster?`<a href="../olympic-posters/olympic-posters/${esc(r.poster)}"><img alt="${tr('本届海报','Edition poster')}" src="../olympic-posters/olympic-posters/${esc(r.poster)}"></a>`:''}</div>
   ${r.age?.length?`<details><summary>${tr('年龄分布','Age distribution')} · ${n(r.age.reduce((a,b)=>a+b[1],0))} ${tr('个有效样本','valid records')}</summary><ul class="age">${r.age.map(([a,c])=>`<li><span>${a}</span><i style="width:${100*c/max}%"></i><strong>${n(c)}</strong></li>`).join('')}</ul><small>${tr('按届次标称年末计算年龄。','Age at the end of the edition year.')}</small></details>`:''}
   ${medal.length?`<details><summary>${tr('奖牌榜','Medal table')}</summary><div class="scroll"><table><thead><tr>${[tr('代表团','Delegation'),tr('金','Gold'),tr('银','Silver'),tr('铜','Bronze'),tr('合计','Total')].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${medal.map(m=>`<tr><td>${esc(m[0])} · ${esc(m[1])}</td>${m.slice(2).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`:''}`;
}
function directory(){
  const rows=groups.get(selected.edition_id);
  $('venue-list').innerHTML=`<p>${tr(`已收录 ${rows.length} 个场馆。`,`${rows.length} venues listed.`)} ${selected.venue_list_status==='collected'?'':tr('本届仅有部分来源记录。','Only part of this edition’s venue list is available.')}</p><ul class="venues-list">${rows.map(row=>{
    const v=venues[row.venue_id];
    return `<li><button type="button" data-venue="${row.venue_id}">${esc(v.english_name||v.name)}<small>${esc(v.place||'')}${v.lat==null?' · '+status():''}</small></button></li>`;
  }).join('')}</ul>`;
}
function venue(row,show=true){
  if(show)stop();
  openVenue=row;
  const v=venues[row.venue_id], type=types[row.venue_id]||{}, use=present[row.venue_id], pos=coordinates(v);
  $('venue-title').textContent=v.english_name||v.name;
  const facts=[
    [tr('原名与所在地','Original name and location'),[v.name,v.place].filter(Boolean).join(' · ')],
    [tr('场馆类型','Venue type'),type.indoor==null?tr('来源未注明','Unspecified'):type.indoor?tr('室内场馆','Indoor venue'):tr('露天场馆','Outdoor venue')],
    [tr('档案列出的比赛与活动','Activities listed in the venue archive'),row.sports_listed_for_venue?.split(' / ').map(label).join(' / ')||tr('见来源的赛事清单','See the source event list')],
    [tr('涉及届次','Listed editions'),row.other_editions_listed||title(selected)],
    [tr('启用','Opened'),v.opened],
    [tr('当前用途或沿革','Current use or subsequent history'),use?.[lang()]||(v.demolished?tr('来源记载拆除时间：','Demolition recorded: ')+v.demolished:v.temporary===true?tr('档案标记为临时场地，现用途未核实。','Listed as a temporary venue. Current use is unverified.'):tr('现用途暂无可核实资料。','Current use has not been verified.'))],
    [tr('档案备注','Archival note'),v.notes],
    [tr('经纬度','Coordinates'),pos[0]==null?tr('未收录','Unavailable'):pos.join(', ')+(v.lat==null?' · '+status():'')],
  ];
  $('venue-detail').innerHTML=`<p>${esc(title(selected))} · ${tr('活动列表可能包含同一场馆的其他届次。','The activity list may include other editions at this venue.')}</p>
   <dl>${facts.filter(([,v])=>v).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
   <p><a href="${esc(v.olympedia_url)}" target="_blank" rel="noopener">Olympedia</a> ${use?`· <a href="${esc(use.source)}" target="_blank" rel="noopener">${tr('现用途来源','Current use source')}</a>`:''}
   ${v.osm_object_url||v.osm_view_url?`· <a href="${esc(v.osm_object_url||v.osm_view_url)}" target="_blank" rel="noopener">OpenStreetMap</a>`:''}</p>`;
  if(show&&!$('venue-dialog').open)$('venue-dialog').showModal();
}
function render(refit=true,scroll=false){
  timeline();mapView(refit);archive();directory();
  $('content').hidden=overview;
  if(scroll)scrollTimeline();
}
function select(e,stopPlayback=true){
  if(stopPlayback)stop();
  selected=e;overview=false;map?.closePopup();render(true,true);
}
function stop(){
  if(timer!==null)clearInterval(timer);
  timer=null;$('play').textContent=tr('自动播放','Play');
}
document.addEventListener('click',event=>{
  const button=apt(event.target);
  if(!button)return;
  if(button.dataset.season){
    stop();filter=button.dataset.season;
    if(!available().includes(selected))selected=available()[0];
    render();
  }
  if(button.dataset.edition)select(available().find(e=>e.edition_id===button.dataset.edition));
  if(button.dataset.venue)venue(groups.get(selected.edition_id).find(r=>r.venue_id===button.dataset.venue));
});
$('overview').onclick=()=>{stop();overview=!overview;render(true,true);};
$('fit').onclick=fit;
$('play').onclick=()=>{
  if(timer!==null){stop();return;}
  if(overview){overview=false;render();}
  $('play').textContent=tr('暂停','Pause');
  timer=setInterval(()=>{
    const list=available(),i=list.indexOf(selected);
    select(list[(i+1)%list.length],false);
  },3000);
};
window.addEventListener('site-language-change',()=>{
  $('play').textContent=timer===null?tr('自动播放','Play'):tr('暂停','Pause');
  render(false,true);
  if($('venue-dialog').open&&openVenue)venue(openVenue,false);
});
render();
})();
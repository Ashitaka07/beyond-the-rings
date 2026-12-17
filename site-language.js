(() => {
const storageKey='beyond-the-rings-language';
const languages=['zh','en'];
const params=new URLSearchParams(location.search);
const requested=params.get('lang');
let saved;
try{saved=localStorage.getItem(storageKey);}catch{}
let language=languages.includes(requested)?requested:languages.includes(saved)?saved:'zh';
const entries={...window.SiteEnglish,...{
  '五环之外':'Beyond the Rings','她们的赛场':'Her Arena','身体的尺度':'The Human Body',
  '国家与世界':'Nations in Games','运动的语言':'The Language of Sport','奥运美学':'The Art of Olympics','世界在流动':'The World in Motion',
  '吉祥物展厅':'Mascot Gallery','图像来源':'Image credits','代表团出处':'Delegation source',
  '档案旗帜或标志，仅供识别代表团。':'Archival flag or symbol for delegation identification.',
  '暂无已核实的旗帜或标志图像。':'No verified flag or symbol image is available.',
  '数据来源':'Data source','图片来源':'Image source','海报图像来自奥林匹克研究中心的 PDF 及各展品标注的网站。':'Poster images come from Olympic Studies Centre PDFs and the websites credited on individual exhibits.',
  '夏奥':'Summer','冬奥':'Winter','海报展厅':'Poster Gallery','奥运色谱':'Olympic Colour Spectrum',
  '届次明信片':'Edition Postcard','场馆名录':'Venue Directory','全部':'All','举办地总览':'Host Overview',
  '显示全部点位':'Fit All Locations','自动播放':'Play','暂停':'Pause','关闭':'Close','资料来源':'Sources',
  '返回五环之外':'Back to Beyond the Rings','返回首页 · 五环之外':'Home · Beyond the Rings','切换语言':'Switch language','女性':'Women','男性':'Men','代表团':'Delegation',
  '年龄分布':'Age Distribution','全部馆藏':'Full Collection','古典意象':'Classical Imagery','现代主义与几何':'Modernism and Geometry',
  '波普与当代艺术':'Pop and Contemporary Art','地方文化表达':'Local Cultural Expression','档案来源':'Archive Sources',
  '专题切页':'Explore modules','专题导航':'Module navigation','奥运届次时间轴':'Olympic edition timeline',
  '奥运举办地与场馆地图':'Map of Olympic host cities and venues','场馆':'Venue','坐标待核场馆':'Unverified venue coordinates','举办地':'Host location',
  '从缺席到参与':'From Absence to Participation','打开赛场的大门':'Opening the Arena','代表团之间的差异':'Differences Between Delegations'
}};
const cmatch=/[\u3400-\u9fff](?:[\u3400-\u9fff，。！？、；：（）「」《》·\s]*[\u3400-\u9fff])?/g;
const punctuation={'，':', ','。':'. ','！':'! ','？':'? ','、':', ','；':'; ','：':': ','（':' (','）':') '};
const keys=Object.keys(entries).filter(k=>k&&entries[k]).sort((a,b)=>b.length-a.length);
const buckets=new Map();
for(const k of keys){
  const list=buckets.get(k[0])||[]; list.push(k); buckets.set(k[0],list);
}
const phrases={
  '从雅典走到米兰-科尔蒂纳':'From Athens to Milano Cortina',
  '单板滑雪·U 型场地':'Snowboard Halfpipe',
  '自由式滑雪·U 型场地':'Freestyle Ski Halfpipe',
  '拔河曾出现在奥运会':'Tug of War at the Olympics',
  '当建筑、文学和音乐也能获奖':'When architecture, literature and music could win medals',
  'Olympedia 将 1900、1904、1908、1912 和 1920 各届拔河列在田径赛程背景下。本展沿用主站统计范围，1906 届不计入。':'Olympedia lists tug of war alongside athletics for 1900, 1904, 1908, 1912 and 1920. This exhibit follows the main site’s statistical scope and excludes the 1906 Games.',
  '奥运艺术竞赛包括建筑、文学、音乐、绘画与雕塑。Olympedia 另记录 1952 年艺术竞赛，但注明该届没有正式奥运地位。参赛统计只反映当前项目数据所收录的记录。':'Olympic art competitions included architecture, literature, music, painting and sculpture. Olympedia also records a 1952 art competition and identifies it as unofficial. Participation statistics cover the records in the project dataset.'
};
function translate(input){
  for(const [zh,en] of Object.entries(phrases))if(input.includes(zh))input=input.replaceAll(zh,en);
  return input.replace(cmatch,(part,offset)=>{
    const exact=entries[part];

    let result=exact||'', pos=exact?part.length:0;
    while(pos<part.length){
      const key=buckets.get(part[pos])?.find(item=>part.startsWith(item,pos));
      if(key){result+=entries[key]+(pos+key.length<part.length&&/[\u3400-\u9fff]/.test(part[pos+key.length])?' ':'');pos+=key.length;}
      else {result+=punctuation[part[pos]]||part[pos];pos++;}
    }
    const before=input[offset-1],after=input[offset+part.length];
    return (before&&/[A-Za-z0-9]/.test(before)?' ':'')+result+(after&&/[A-Za-z0-9]/.test(after)?' ':'');
  });
}
const entities=window.SiteEntityData;
const chineseNames=new Map(Object.entries({
  ...entities?.sports,...entities?.countries,...entities?.cities
}).map(([name,label])=>[name.toLowerCase(),label]));
const escaped=name=>name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const namesPattern=chineseNames.size?new RegExp(
  '(?<![\\p{Script=Latin}\\p{N}])(?:'+[...chineseNames.keys()]
    .sort((a,b)=>b.length-a.length).map(escaped).join('|')+')(?![\\p{Script=Latin}\\p{N}])','giu'
):null;
function chineseEntities(input){
  if(!namesPattern)return input;
  return input.replace(namesPattern,match=>chineseNames.get(match.toLowerCase()))
    .replace(/\b([A-Z]{3})(\s*·\s*)\1\b/g,(match,code,separator)=>
      entities.noc[code]?entities.noc[code]+separator+code:match);
}
const texts=new WeakMap(), attributes=new WeakMap();
const translatable=['title','aria-label','placeholder','alt','data-tooltip'];
function ignored(node){return node.closest('script,style,[data-language-ignore],[data-site-no-translate],.leaflet-container');}
function updateText(node){
  const parent=node.parentElement;
  if(!parent||ignored(parent))return;
  const before=node.data, stored=texts.get(node);
  const original=stored&&stored.shown===before?stored.original:before;
  if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))parent.value=original;
  const result=language==='en'?translate(original):chineseEntities(original);
  if(result!==before)node.data=result;
  if(result!==original||stored)texts.set(node,{original,shown:result});
}
function updateElement(node){
  if(ignored(node))return;
  let cache=attributes.get(node);
  for(const name of translatable){
    const val=node.getAttribute(name);
    if(val==null)continue;
    const saved=cache?.[name], original=saved?.shown===val?saved.original:val;
    const result=language==='en'?translate(original):chineseEntities(original);
    if(val!==result)node.setAttribute(name,result);
    if(saved||result!==original){cache??={};cache[name]={original,shown:result};}
  }
  if(cache)attributes.set(node,cache);
}
function visit(root){
  if(!root)return;
  if(root.nodeType===Node.TEXT_NODE){updateText(root);return;}
  if(root.nodeType!==Node.ELEMENT_NODE||ignored(root))return;
  updateElement(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
    acceptNode(node){return node.nodeType===Node.ELEMENT_NODE&&ignored(node)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}
  });
  for(let n=walker.nextNode();n;n=walker.nextNode()){
    if(n.nodeType===Node.TEXT_NODE)updateText(n);else updateElement(n);
  }
}
function apply(next){
  language=next;
  document.documentElement.lang=next==='en'?'en':'zh-CN';
  button.textContent=next==='en'?'中文':'English';
  button.setAttribute('aria-label',next==='en'?'切换到中文':'Switch to English');
  visit(document.body);
  visit(document.querySelector('title'));
  window.dispatchEvent(new CustomEvent('site-language-change',{detail:next}));
}
const button=document.createElement('button');
button.type='button';
button.dataset.languageIgnore='';
button.id='site-language-toggle';
button.style.cssText='position:fixed;right:14px;bottom:15px;z-index:1100;padding:8px 13px;border:1px solid #76909b;border-radius:6px;color:#102b38;background:#f4fffc;font:600 14px system-ui;cursor:pointer;box-shadow:0 2px 8px #0003';
button.addEventListener('click',()=>{
  const next=language==='en'?'zh':'en';
  try{localStorage.setItem(storageKey,next);}catch{}
  const url=new URL(location.href);
  url.searchParams.set('lang',next);
  try{history.replaceState(null,'',url);}catch{}
  apply(next);
});
document.body.append(button);
apply(language);
new MutationObserver(records=>{
  for(const mutation of records){
    if(mutation.type==='characterData')updateText(mutation.target);
    if(mutation.type==='attributes')updateElement(mutation.target);
    for(const node of mutation.addedNodes)visit(node);
  }
}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:translatable});
document.addEventListener('click',event=>{
  const anchor=event.target.closest('a[href]');
  if(!anchor||anchor.hasAttribute('download'))return;
  const href=anchor.getAttribute('href');
  if(!href||href.startsWith('#'))return;
  const target=new URL(href,location.href);
  if(target.protocol!==location.protocol||target.origin!==location.origin||!target.pathname.toLowerCase().endsWith('.html'))return;
  target.searchParams.set('lang',language);
  anchor.href=target.href;
},true);
})();

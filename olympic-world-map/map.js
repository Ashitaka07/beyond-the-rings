(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const { countries, hosts } = window.OlympicWorldMap;
  const archive = window.OlympicPosterArchive;
  const editions = new Map(archive.map(p => [p.id, p]));
  const ns = "http://www.w3.org/2000/svg";
  const svg = $("world");
  const make = (tag, attrs, parent, text) => {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  };
  const html = (tag, text, parent, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    parent.append(node);
    return node;
  };
  const posterPath = p => "../olympic-posters/olympic-posters/" + p.official_poster.path;
  const season = p => p.season === "Winter" ? "冬奥会" : "夏奥会";
  const name = p => (p.cityZh || p.city) + " · " + p.year + " " + season(p);
  const entries = Object.entries(hosts).sort((a,b) => a[1].name.localeCompare(b[1].name, "zh-CN"));
  const historicalNotes = {
    RUS: "1980 年莫斯科奥运会举办时，俄罗斯属于苏联。",
    BIH: "1984 年萨拉热窝冬奥会举办时，当地属于南斯拉夫。"
  };
  $("host-count").textContent = entries.length;
  $("edition-count").textContent = archive.length;
  let selected = "";
  const europe = new Set(["GRC","FRA","GBR","SWE","BEL","CHE","NLD","DEU","NOR","FIN","ITA","AUT","BIH","ESP"]);
  let seasonFilter = "all", startYear = 1896, endYear = 2026, insetCountry = "FRA";
  const visibleIds = code => hosts[code].editions.filter(id => {
    const p = editions.get(id);
    return (seasonFilter === "all" || p.season === seasonFilter) && p.year >= startYear && p.year <= endYear;
  });

  // A restrained coordinate grid sits behind the Natural Earth country shapes.
  for (let y = 55; y < 510; y += 45)
    make("path", {d: "M0,"+y+"H1100", class: "grid-line"}, $("grid"));
  for (let x = 55; x < 1100; x += 55)
    make("path", {d: "M"+x+",0V550", class: "grid-line"}, $("grid"));

  for (const c of countries) {
    const path = make("path", {d: c.path, class: hosts[c.code] ? "land host-land" : "land",
      "data-country": c.code, "fill-rule": "evenodd"}, $("land"));
    make("title", {}, path, hosts[c.code]?.name || c.name);
    if (hosts[c.code]) path.addEventListener("click", () => { if (!dragged) openCountry(c.code); });
  }
  function openCountry(code) {
    if (!visibleIds(code).length) return;
    selected = code;
    document.querySelectorAll("[data-country]").forEach(n => n.classList.toggle("selected", n.dataset.country === code));
    const host = hosts[code];
    $("country-title").textContent = host.name;
    $("country-meta").textContent = visibleIds(code).length + " 条举办地海报档案" +
      (historicalNotes[code] ? " · " + historicalNotes[code] : "");
    const grid = $("country-posters");
    grid.replaceChildren();
    for (const id of visibleIds(code)) {
      const p = editions.get(id);
      const button = html("button", "", grid, "poster-card");
      const img = html("img", "", button);
      img.src = posterPath(p); img.alt = name(p); img.loading = "lazy";
      html("strong", name(p), button);
      html("span", "查看海报档案 ↗", button);
      button.addEventListener("click", () => openPoster(p));
    }
    if (!$("country-dialog").open) $("country-dialog").showModal();
  }
  let flipTimer;
  function openPoster(p) {
    const origin = document.activeElement?.getBoundingClientRect();
    const dialog = $("flip-dialog"), inner = $("flip-inner");
    inner.replaceChildren();
    const front = html("span", "", inner, "poster-face poster-front");
    const img = html("img", "", front);
    img.src = posterPath(p); img.alt = name(p);
    const back = window.makeTimelineBack(p);
    if (p.id === "2024-paris") {
      const heading = back.querySelector(".poster-heading");
      heading.classList.add("paris-heading");
      const entry = html("a", "巴黎沉浸式游玩 ↗", heading, "paris-journey-entry");
      entry.href = "../journey/index.html";
      entry.target = "_top";
    }
    const colors = [...(p.official_poster.palette || [])].sort((a,b)=>b.share-a.share);
    const color = colors[0]?.hex || "#e5d7c2";
    const rgb = color.slice(1).match(/../g).map(v=>parseInt(v,16)/255)
      .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
    inner.style.setProperty("--poster-color", color);
    inner.style.setProperty("--poster-ink", rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722>.179?"#000":"#fff");
    inner.append(back);
    inner.classList.remove("flipped");
    $("enter-edition").hidden = true;
    $("enter-edition").onclick = () => { dialog.close(); showDetails(p); };
    dialog.showModal();
    if (p.id === "2024-paris") window.olympicPassport?.unlock("paris-2024-ticket");
    const card = dialog.querySelector(".flip-card");
    if (origin && origin.width && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const target = card.getBoundingClientRect();
      card.animate([
        {transform:"translate("+ (origin.x+origin.width/2-target.x-target.width/2) +"px,"+
          (origin.y+origin.height/2-target.y-target.height/2) +"px) scale("+Math.min(.95,origin.width/target.width)+")",opacity:.7},
        {transform:"none",opacity:1}
      ], {duration:500,easing:"ease-out"});
    }
    clearTimeout(flipTimer);
    flipTimer = setTimeout(() => { inner.classList.add("flipped"); $("enter-edition").hidden=false; }, 550);
  }
  $("flip-dialog").addEventListener("close", () => { clearTimeout(flipTimer); $("flip-inner").classList.remove("flipped"); });
  function showDetails(p) {
    const dialog = $("poster-dialog");
    dialog.classList.add("guide-only");
    $("guide-panel").hidden = false;
    $("guide-frame").src = "../edition-guide.html?" + new URLSearchParams({edition:p.id, embed:"1"});
    dialog.showModal();
  }
  $("poster-dialog").addEventListener("close", () => {
    $("guide-frame").removeAttribute("src");
    $("guide-panel").hidden = true;
  });
  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => $(b.dataset.close).close()));
  function directory() {
    const list = $("country-list");
    list.replaceChildren();
    const q = $("search").value.trim().toLowerCase();
    for (const [code, host] of entries) {
      if (!visibleIds(code).length) continue;
      const english = countries.find(c => c.code === code).name;
      if (!(host.name + english + code).toLowerCase().includes(q)) continue;
      const b = html("button", "", list, "country-button");
      html("span", host.name, b);
      html("small", visibleIds(code).length + " 档案", b);
      b.addEventListener("click", () => openCountry(code));
    }
    if (!list.childElementCount) html("p", "没有匹配的举办国家。", list);
  }
  $("search").addEventListener("input", directory);
  directory();

  let view = {x:0,y:0,w:1100,h:550}, drag = null, dragged = false;
  const countryByCode = new Map(countries.map(c => [c.code, c]));
  const latest = codes => codes.flatMap(visibleIds).map(id => editions.get(id))
    .sort((a,b) => b.year-a.year || a.season.localeCompare(b.season))[0];
  function focusEurope() {
    view = {x:480,y:40,w:190,h:95};
    update();
  }
  function renderPins() {
    const layer = $("poster-pins");
    layer.replaceChildren();
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const active = entries.map(([code]) => code).filter(c => visibleIds(c).length);
    const groupedEurope = false;
    const groups = [];
    for (const code of active) {
      if (groupedEurope && europe.has(code)) continue;
      const [x,y] = countryByCode.get(code).label;
      const px = (x-view.x)/view.w*rect.width, py = (y-view.y)/view.h*rect.height;
      if (px < 0 || px > rect.width || py < 0 || py > rect.height) continue;
      groups.push({codes:[code], x:px, y:py});
    }
    const euroCodes = active.filter(c => europe.has(c));
    if (groupedEurope && euroCodes.length)
      groups.push({codes:euroCodes, x:(575-view.x)/view.w*rect.width, y:(95-view.y)/view.h*rect.height, europe:true});
    // Combine overlapping previews. A cluster opens a closer view or a country list.
    for (let i=0; i<groups.length; i++) {
      for (let j=i+1; j<groups.length; j++) {
        const a=groups[i], b=groups[j];
        if (a.europe || b.europe || [...a.codes,...b.codes].some(c=>c==="USA" || c==="MEX")) continue;
        if (Math.abs(a.x-b.x)<48 && Math.abs(a.y-b.y)<65) {
          a.x=(a.x+b.x)/2; a.y=(a.y+b.y)/2; a.codes.push(...b.codes);
          groups.splice(j,1); j=i;
        }
      }
    }
    const groupsToDraw = [];
    if (view.w <= 150) {
      for (const group of groups) {
        if (group.codes.length !== 1) continue;
        const code = group.codes[0], ids = visibleIds(code);
        const path = $("land").querySelector('[data-country="'+code+'"]');
        const spots = [];
        for (let y=35; y<rect.height-8; y+=58) for (let x=22; x<rect.width-22; x+=43) {
          const point = new DOMPoint(view.x+x/rect.width*view.w, view.y+y/rect.height*view.h);
          if (path?.isPointInFill(point)) spots.push({x,y});
        }
        if (spots.length >= ids.length) {
          group.expanded = true;
          ids.forEach((id,i) => groupsToDraw.push({codes:[code], ...spots[i], edition:id}));
        }
      }
    }
    for (const group of [...groups.filter(g=>!g.expanded), ...groupsToDraw]) {
      const p = group.edition ? editions.get(group.edition) : latest(group.codes);
      if (!p) continue;
      const button = html("button", "", layer, "map-pin" + (group.codes.length>1 ? " clustered" : ""));
      const label = group.europe ? "欧洲" : group.codes.length>1 ? "邻近国家" : hosts[group.codes[0]].name;
      button.style.left = Math.max(22, Math.min(rect.width-22, group.x)) + "px";
      button.style.top = Math.max(60, Math.min(rect.height-5, group.y)) + "px";
      button.title = label + (group.codes.length>1 ? " · 点击展开" : " · 查看海报");
      button.setAttribute("aria-label", button.title);
      const img = html("img", "", button);
      img.src = posterPath(p); img.alt = "";
      if (group.codes.length>1) html("span", group.codes.length, button, "pin-count");
      html("span", label, button, "pin-label");
      button.onclick = () => {
        if (group.europe) { focusEurope(); $("europe-country").focus(); return; }
        if (group.edition) { openPoster(p); return; }
        if (group.codes.length === 1) { openCountry(group.codes[0]); return; }
        if (group.codes.length === 1 && view.w <= 20) { openCountry(group.codes[0]); return; }
        if (view.w > 20) {
          const width = Math.max(20, view.w*.45);
          view = {x:view.x+group.x/rect.width*view.w-width/2,
            y:view.y+group.y/rect.height*view.h-width/4,w:width,h:width/2};
          update();
        } else openCluster(group.codes);
      };
      if (!group.edition && group.codes.length === 1 && visibleIds(group.codes[0]).length > 1) {
        const code = group.codes[0];
        const count = html("button", visibleIds(code).length, layer, "pin-collection");
        count.style.left = button.style.left;
        count.style.top = button.style.top;
        count.title = hosts[code].name + "全部海报";
        count.setAttribute("aria-label", count.title);
        count.onclick = () => openCountry(code);
      }
    }
  }
  function openCluster(codes) {
    $("country-title").textContent = "邻近举办国家";
    $("country-meta").textContent = "选择国家查看海报";
    const grid = $("country-posters");
    grid.replaceChildren();
    for (const code of codes) {
      const b = html("button", hosts[code].name, grid, "country-button");
      b.onclick = () => { $("country-dialog").close(); openCountry(code); };
    }
    $("country-dialog").showModal();
  }
  function drawInset() {
    const land = $("europe-land"), markers = $("europe-markers");
    land.replaceChildren(); markers.replaceChildren();
    for (const c of countries) {
      const active = europe.has(c.code) && visibleIds(c.code).length;
      const p = make("path", {d:c.path, "fill-rule":"evenodd",
        class:active ? "land host-land" : "land"}, land);
      if (active) p.onclick = () => { insetCountry=c.code; drawInset(); };
    }
    for (const code of europe) {
      if (!visibleIds(code).length) continue;
      const c = countryByCode.get(code);
      const m = make("circle", {cx:c.label[0],cy:c.label[1],r:code===insetCountry?1.8:1.1,
        class:"inset-dot"+(code===insetCountry?" active":"")}, markers);
      make("title", {}, m, hosts[code].name);
      m.onclick = () => { insetCountry=code; drawInset(); };
    }
    const choices = entries.filter(([code]) => europe.has(code) && visibleIds(code).length);
    const select = $("europe-country");
    select.replaceChildren();
    if (!choices.some(([code]) => code===insetCountry)) insetCountry=choices[0]?.[0] || "";
    for (const [code, host] of choices) {
      const option = html("option", host.name, select);
      option.value=code; option.selected=code===insetCountry;
    }
    select.disabled = !choices.length;
    const shelf = $("europe-posters");
    shelf.replaceChildren();
    if (!insetCountry) { html("p", "当前筛选无欧洲档案。", shelf); return; }
    const insetIds = visibleIds(insetCountry).sort((a,b) => editions.get(b).year-editions.get(a).year);
    for (const id of insetIds) {
      const p = editions.get(id);
      const b = html("button", "", shelf, "inset-poster");
      const img = html("img", "", b);
      img.src=posterPath(p); img.alt="";
      html("span", p.year+" · "+(p.season==="Winter"?"冬":"夏"), b);
      b.title=name(p); b.onclick=()=>openPoster(p);
    }
  }
  $("europe-country").onchange = e => { insetCountry=e.target.value; drawInset(); };
  $("focus-europe").onclick = focusEurope;
  function refresh() {
    document.querySelectorAll("[data-season]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.season===seasonFilter)));
    const count = entries.reduce((n,[code]) => n+visibleIds(code).length, 0);
    $("filter-count").textContent = count + " 条海报档案";
    $("land").querySelectorAll("[data-country]").forEach(p => {
      const code=p.dataset.country;
      if (hosts[code]) p.classList.toggle("inactive", !visibleIds(code).length);
    });
    renderPins(); directory();
  }
  const years = [...new Set(archive.map(p=>p.year))].sort((a,b)=>a-b);
  for (const year of years) {
    for (const id of ["year-start","year-end"]) {
      const opt=html("option", String(year), $(id)); opt.value=year;
    }
  }
  $("year-start").value=startYear; $("year-end").value=endYear;
  $("year-start").onchange = e => {
    startYear=Number(e.target.value);
    if (startYear>endYear) { endYear=startYear; $("year-end").value=endYear; }
    refresh();
  };
  $("year-end").onchange = e => {
    endYear=Number(e.target.value);
    if (endYear<startYear) { startYear=endYear; $("year-start").value=startYear; }
    refresh();
  };
  document.querySelectorAll("[data-season]").forEach(b => b.onclick=()=>{seasonFilter=b.dataset.season; refresh();});
  function update() {
    view.x = Math.max(0, Math.min(1100-view.w, view.x));
    view.y = Math.max(0, Math.min(550-view.h, view.y));
    svg.setAttribute("viewBox", [view.x,view.y,view.w,view.h].join(" "));
    renderPins();
  }
  function zoom(factor) {
    const width = Math.max(20, Math.min(1100, view.w * factor));
    const height = width/2;
    view.x += (view.w-width)/2; view.y += (view.h-height)/2;
    view.w = width; view.h = height; update();
  }
  $("zoom-in").onclick = () => zoom(.7);
  $("zoom-out").onclick = () => zoom(1/.7);
  $("reset").onclick = () => { view = {x:0,y:0,w:1100,h:550}; update(); };
  svg.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    dragged = false;
    drag = {x:e.clientX,y:e.clientY,vx:view.x,vy:view.y};
  });
  window.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if (Math.hypot(dx,dy)>5) dragged = true;
    if (!dragged) return;
    const rect=svg.getBoundingClientRect();
    view.x=drag.vx-dx*view.w/rect.width;
    view.y=drag.vy-dy*view.h/rect.height;
    update();
  });
  window.addEventListener("pointerup", () => { drag=null; setTimeout(() => { dragged=false; }, 0); });
  window.addEventListener("pointercancel", () => { drag=null; dragged=false; });
  new ResizeObserver(renderPins).observe(svg);
  refresh();
  const requestedEdition = new URLSearchParams(location.search).get("edition");
  if (requestedEdition && editions.has(requestedEdition)) openPoster(editions.get(requestedEdition));
})();

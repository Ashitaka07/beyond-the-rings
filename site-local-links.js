// External references remain readable, without outbound navigation.
(() => {
  function external(raw) {
    if (!raw || !/^(https?:)?\/\//i.test(raw.trim())) return false;
    try { return new URL(raw, location.href).origin !== location.origin; }
    catch { return true; }
  }
  function clean(root) {
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    const links = [...root.querySelectorAll('a')];
    if (root.matches?.('a')) links.push(root);
    for (const a of links) {
      if (/^查看(?:资料|史料|设计资料|图档出处|海报资料来源|当届赛果|来源)/.test(a.textContent.trim())) {
        a.hidden = true;
        a.style.setProperty('display', 'none', 'important');
        a.removeAttribute('href');
        a.removeAttribute('target');
        continue;
      }
      if (!external(a.getAttribute('href'))) continue;
      if (a.textContent.includes('↗') || /^(?:Olympedia 档案|打开 ArcGIS 在线地图)/.test(a.textContent.trim())) {
        a.hidden = true;
        a.style.setProperty('display', 'none', 'important');
        a.removeAttribute('href');
        a.removeAttribute('target');
        continue;
      }
      if (a.textContent.trim().includes('查看史料')) { a.remove(); continue; }
      a.removeAttribute('href');
      a.removeAttribute('target');
      a.removeAttribute('rel');
    }
  }
  clean(document);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') clean(record.target);
      else for (const node of record.addedNodes) clean(node);
    }
  }).observe(document.documentElement, {subtree:true, childList:true, attributes:true, attributeFilter:['href']});
})();

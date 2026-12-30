// Chapter activities stay on their own page. Keep only the fixed home navigation.
(() => {
  function clean(root) {
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    const links = [...root.querySelectorAll('a[href]')];
    if (root.matches?.('a[href]')) links.push(root);
    for (const link of links) {
      if (link.closest('.site-home-return')) continue;
      const href = link.getAttribute('href') || '';
      if (!/\.html(?:[?#]|$)/i.test(href)) continue;
      link.hidden = true;
      link.setAttribute('data-page-jump', '');
      link.removeAttribute('href');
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

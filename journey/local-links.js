// Keep the Paris experience within the site. Preserve source labels as text.
(() => {
  const external = value => /^(?:https?:)?\/\//i.test((value || '').trim());
  function clean(root) {
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    const links = [...root.querySelectorAll('a[href]')];
    if (root.matches?.('a[href]')) links.push(root);
    for (const link of links) {
      if (!link.closest('.site-home-return') && /\.html(?:[?#]|$)/i.test(link.getAttribute('href') || '')) {
        link.hidden = true;
        link.setAttribute('data-page-jump', '');
        link.removeAttribute('href');
        continue;
      }
      if (!external(link.getAttribute('href'))) continue;
      link.removeAttribute('href');
      link.removeAttribute('target');
      link.removeAttribute('rel');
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

(() => {
  const { tickets, editions } = window.OlympicTickets;
  const get = id => document.getElementById(id);
  const grid = get('ticket-grid');
  const filter = get('ticket-edition');
  const search = get('ticket-search');
  const dialog = get('ticket-dialog');
  const pageSize = 24;
  let limit = pageSize;
  let openIndex = null;
  const en = () => document.documentElement.lang === 'en';
  const tr = (zh, english) => en() ? english : zh;
  const season = value => ({summer:tr('夏奥','Summer'),winter:tr('冬奥','Winter'),intercalated:tr('届间运动会','Intercalated Games')})[value];
  const title = ticket => [ticket.year, ticket.host, season(ticket.season)].join(' · ');
  function photo(ticket) {
    const img = document.createElement('img');
    img.src = 'olympic-tickets/' + ticket.path;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = title(ticket);
    return img;
  }
  function options() {
    const selected = filter.value;
    filter.replaceChildren(new Option(tr('全部届次','All editions'),''), ...editions.map(edition => new Option(title(edition),edition.edition_id)));
    filter.value = selected;
  }
  function render() {
    if (get('ticket-gallery').hidden) return;
    const query = search.value.trim().toLowerCase();
    const matches = tickets.map((ticket,index) => ({ticket,index})).filter(({ticket}) =>
      (!filter.value || ticket.edition_id === filter.value) &&
      [title(ticket),window.SiteEntityData.cities[ticket.host],ticket.source_caption].join(' ').toLowerCase().includes(query));
    const years = yearGallery.group(matches, ({ticket}) => ticket.year);
    grid.replaceChildren(...Array.from(years).slice(0,limit).map(([year,items]) => yearGallery.card(year, items.map(({ticket,index}) => ({
      src: 'olympic-tickets/' + ticket.path,
      label: title(ticket),
      color: ticket.theme_color,
      open: () => show(index)
    })), tr)));
    get('ticket-count').textContent = tr(years.size+' 个年份 · '+matches.length+' 张图像',years.size+' years · '+matches.length+' images');
    get('ticket-more').hidden = limit >= years.size;
    grid.hidden = !matches.length;
  }
  function show(index) {
    const ticket = tickets[index];
    openIndex = index;
    get('ticket-dialog-title').textContent = title(ticket);
    const img = photo(ticket);
    img.loading = 'eager';
    get('ticket-image').replaceChildren(img);
    get('ticket-caption').textContent = ticket.source_caption || '';
    get('ticket-source').href = ticket.source_url;
    get('ticket-source').textContent = tr('图片来源：','Image source: ') + new URL(ticket.source_url).hostname;
    get('ticket-note').textContent = ticket.year === 1900 || ticket.year === 1904
      ? tr('博览会相关票件，赛事入场用途待核。','Exposition-era artefact. Admission to a particular Olympic event is unverified.')
      : ticket.year === 2026 ? tr('票种依据 Agon 拍卖目录。','Ticket attribution follows the Agon auction catalogue.') : '';
    if (!dialog.open) dialog.showModal();
  }
  function reset() { limit = pageSize; render(); }
  filter.addEventListener('change',reset);
  search.addEventListener('input',reset);
  get('ticket-more').addEventListener('click',() => { limit += pageSize; render(); });
  dialog.addEventListener('close',() => { openIndex = null; });
  window.addEventListener('site-language-change',() => { options(); render(); if (openIndex !== null) show(openIndex); });
  window.addEventListener('hashchange',render);
  options();
  render();
})();

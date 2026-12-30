(() => {
  const params = new URLSearchParams(location.search);
  const posters = window.OlympicPosterArchive.filter(item => item.official_poster?.path);
  const poster = posters.find(item => item.id === params.get('edition'));
  const $ = id => document.getElementById(id);
  let content = $('guide-content');
  const data = EDITION_GUIDE_DATA;
  const entities = window.SiteEntityData;
  const fmt = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 1 });
  const count = value => fmt.format(Number(value));
  const pct = (part, total) => count(100 * part / total) + '%';
  const topics = new Set(['women', 'body', 'nations', 'language', 'art']);

  function el(tag, label, parent, className) {
    const element = document.createElement(tag);
    if (label) element.textContent = label;
    if (className) element.className = className;
    parent?.append(element);
    return element;
  }
  function link(label, href, parent, className) {
    const anchor = el('a', label, parent, className);
    anchor.href = href;
    return anchor;
  }
  function image(path, label, parent) {
    const img = el('img', '', parent);
    img.src = path;
    img.alt = label;
    img.loading = 'lazy';
  }
  function table(parent, headers, rows) {
    const wrapper = el('div', '', parent, 'table-scroll');
    const result = el('table', '', wrapper);
    const head = el('tr', '', el('thead', '', result));
    for (const label of headers) el('th', label, head).scope = 'col';
    const body = el('tbody', '', result);
    for (const row of rows) {
      const tr = el('tr', '', body);
      for (const cell of row) el('td', String(cell), tr);
    }
  }
  function missing(label, parent = content) {
    el('p', label + '暂未收录。', parent, 'guide-meta');
  }
  function gallery(items) {
    const grid = el('div', '', content, 'guide-gallery');
    for (const [path, name, source] of items) {
      const card = el('figure', '', grid);
      const preview = link('', path, card);
      image(path, name, preview);
      const caption = el('figcaption', '', card);
      if (source) link(name, source, caption);
      else caption.textContent = name;
    }
  }

  if (!poster) {
    el('h1', '请选择一届奥运会', content);
    link('前往海报浏览', 'poster-timeline.html', content);
    return;
  }
  const game = poster.year + ' ' + poster.season + ' Olympics';
  const separateSummer = poster.year === 1956 && poster.season === 'Summer';
  const archiveId = Object.keys(EDITION_ARCHIVE.records).find(
    id => EDITION_ARCHIVE.records[id].poster === poster.official_poster.path);
  const editionId = archiveId || ({'2024-paris': '63', '2026-milano-cortina': '72'})[poster.id];
  const meta = data.meta[editionId];
  const theme = params.get('topic');
  const topic = topics.has(theme) ? theme : '';
  const posterRoot = 'olympic-posters/olympic-posters/';
  const name = (poster.cityZh || poster.city) + ' ' + poster.year + ' ' +
    (poster.season === 'Winter' ? '冬奥会' : '夏奥会');
  document.title = name + ' · 单届导览';
  const heading = $('guide-heading');
  const title = el('div', '', heading);
  el('h1', name, title);
  if (params.get('embed') === '1' && poster.id === '2024-paris') {
    const entry = link('巴黎沉浸式游玩 ↗', 'journey/index.html', heading, 'paris-journey-entry');
    entry.target = '_top';
  }
  if (meta) el('p', [entities.countries[meta.country] || meta.country,
    meta.opening_ceremony + ' 至 ' + meta.closing_ceremony].join(' · '), title, 'guide-meta');

  function discovery(id, ending) {
    const button = window.olympicPassport?.discoveryButton(id);
    if (button) el('p', '', content, 'archive-discovery-line').append(button, ending);
  }

  const render = {
    women() {
      if (poster.id === '1912-stockholm') discovery('women-swim-1912', '，设有个人和接力两项比赛。');
      const row = participation;
      if (!row) {
        missing(separateSummer ? '可区分墨尔本与斯德哥尔摩的分性别参赛统计' : '该届分性别参赛统计');
        return;
      }
      const [total, female, male] = row;
      table(content, ['参赛统计', '人数', '占比'], [
        ['女性', count(female), pct(female, total)], ['男性', count(male), pct(male, total)],
        ['合计', count(total), '100%']
      ]);
      if (poster.year >= 2024 && editionId) {
        link('Olympedia 运动员统计', 'https://www.olympedia.org/counts/edition/' + editionId, content);
      }
      const sports = data.sports[game];
      if (!sports?.length) {
        missing('该届分项目参赛统计');
        return;
      }
      const details = el('details', '', content);
      el('summary', '查看各项目的女性参赛比例', details);
      table(details, ['项目', '女性', '参赛总数', '女性占比'], sports.map(([sport, f, t]) =>
        [entities.sports[sport] || sport, count(f), count(t), pct(f, t)]));
    },
    body() {
      link('寻找我的奥运分身', 'index.html#body-match', content);
      const rows = bodyRows;
      if (!rows?.length) {
        missing(separateSummer ? '可区分墨尔本与斯德哥尔摩的身体数据' : '该届年龄、身高和体重样本');
        return;
      }
      const metrics = {height_cm: ['身高', ' cm'], weight_kg: ['体重', ' kg'], age_at_year_end: ['年龄（年末）', ' 岁']};
      table(content, ['指标', '中位数', '有效样本', '样本总数'], rows.filter(([key]) => metrics[key]).map(
        ([key, median, valid, total]) => [metrics[key][0], count(median) + metrics[key][1], count(valid), count(total)]));
      if (!data.ages[game]?.length) {
        missing('该届年龄分布');
        return;
      }
      const details = el('details', '', content);
      el('summary', '查看年龄分布', details);
      table(details, ['年龄区间（岁，含下限）', '人数'], data.ages[game].map(
        ([start, end, size]) => [start + '–' + end, count(size)]));
    },
    nations() {
      const teamDiscovery = {
        '1908-london': 'australasia-1908',
        '1992-barcelona': 'unified-1992',
        '2016-rio': 'refugee-2016'
      }[poster.id];
      if (teamDiscovery) discovery(teamDiscovery, '。');
      if (poster.id === '1956-stockholm') discovery('stockholm-equestrian-1956', '，当年其他比赛在墨尔本举行。');
      if (meta?.nocs) el('p', count(meta.nocs) + ' 个参赛代表团或参赛单位', content);
      else missing('该届代表团数');
      const medals = data.medals[editionId];
      if (medals?.length) {
        const sorted = [...medals].sort((a, b) => b[2] - a[2] || b[3] - a[3] || b[4] - a[4]);
        table(content, ['代表团', '金', '银', '铜', '总计'], sorted.map(
          ([code, team, ...values]) => [entities.noc[code] || entities.countries[team] || code, ...values]));
      } else missing('该届奖牌档案');
      if (meta?.source) link('Olympedia 届次总览', meta.source, content);
    },
    language() {
      if (!icons.length) {
        missing('该届项目图标');
        return;
      }
      gallery(icons.map(icon => ['olympic-pictograms/' + icon.image_path,
        SPORT_DATA.projects[icon.project]?.label || icon.source_label || '档案图像', icon.source_url]));
    },
    art() {
      el('h3', '海报', content);
      gallery(artwork.map((item, index) => [posterRoot + item.path,
        index === 0 ? '主海报' : '海报版本 ' + (index + 1), item.source_url]));
      if (poster.id === '1912-stockholm') discovery('poster-1912', '。');
      if (poster.id === '1968-mexico') discovery('poster-1968', '。');
      el('h3', '门票', content);
      if (tickets.length) gallery(tickets.map((item, index) =>
        ['olympic-tickets/' + item.path, '门票 ' + (index + 1), item.source_url]));
      else missing('该届门票');
    }
  };

  if (poster.id === '1896-athens') discovery('athens-1896', '，现代奥运由此走过百年。');
  if (poster.id === '1896-athens' || poster.id === '1996-atlanta') {
    window.olympicPassport?.recordView('olympic-century', 'editions', poster.id);
  }
  const grid = el('div', '', content, 'edition-cards');
  const participation = separateSummer ? null : data.arena[game];
  const bodyRows = separateSummer ? [] : (data.body[game] || []);
  const icons = SPORT_DATA.icons.filter(icon =>
    icon.year === poster.year && icon.season === poster.season && (!separateSummer ||
      (poster.id === '1956-melbourne' && icon.edition_id === 'melbourne-1956')));
  const artwork = [poster.official_poster, ...(poster.additional_posters || [])].filter(item => item.path);
  const tickets = window.OlympicTickets.tickets.filter(item =>
    item.year === poster.year && item.season === poster.season.toLowerCase() &&
    (!separateSummer || item.edition_id.endsWith(poster.id === '1956-stockholm' ? '-stockholm' : '-melbourne')));
  const metrics = {height_cm: '身高中位数 · cm', weight_kg: '体重中位数 · kg', age_at_year_end: '年龄中位数 · 岁'};
  const leader = [...(data.medals[editionId] || [])].sort((a, b) => b[2] - a[2] || b[3] - a[3] || b[4] - a[4])[0];
  const cards = {
    women: ['参赛记录', participation ? [['档案记录人数', participation[0]], ['女性人数', participation[1]]] : [], '分性别参赛统计暂未收录'],
    body: ['运动员样本', bodyRows.filter(([key]) => metrics[key]).map(
      ([key, median]) => [metrics[key], median]), '身体样本暂未收录'],
    nations: ['代表团与奖牌', [
      ...(meta?.nocs ? [['参赛单位', meta.nocs]] : []),
      ...(leader ? [[(entities.noc[leader[0]] || leader[1]) + ' · 金牌', leader[2]]] : [])
    ], '代表团与奖牌资料暂未收录'],
    language: ['项目图标', icons.length ? [['馆藏图标', icons.length]] : [], '本届图标档案暂未收录'],
    art: ['馆藏展品', [
      ['海报', artwork.length],
      ['门票', tickets.length]
    ], '海报与门票暂未收录']
  };
  for (const [key, [label, values, empty]] of Object.entries(cards)) {
    const card = el('details', '', grid, 'edition-card');
    card.id = 'edition-' + key;
    card.dataset.topic = key;
    const summary = el('summary', '', card);
    el('span', label, summary, 'edition-card-label');
    el('span', '', summary, 'edition-toggle').setAttribute('aria-hidden', 'true');
    const stats = el('span', '', summary, 'edition-stats');
    for (const [caption, value] of values) {
      const metric = el('span', '', stats, 'edition-metric');
      el('strong', count(value), metric);
      el('span', caption, metric);
    }
    if (!values.length) el('span', empty, stats, 'guide-meta');
    if (key === 'art') image(posterRoot + poster.official_poster.path, name + '馆藏海报', summary);
    const panel = el('div', '', card, 'edition-detail');
    function populate() {
      if (!card.open || panel.childElementCount) return;
      const previous = content;
      content = panel;
      try { render[key](); } finally { content = previous; }
    }
    card.addEventListener('toggle', populate);
    if (topic === key) {
      card.open = true;
      populate();
      requestAnimationFrame(() => card.scrollIntoView({ block: 'start' }));
    }
  }
})();

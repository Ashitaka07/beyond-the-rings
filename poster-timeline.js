(() => {
  const rail = document.getElementById('poster-rail');
  const years = document.getElementById('poster-years');
  const guideLink = document.getElementById('open-edition-guide');
  const yearsScroll = document.getElementById('years-scroll');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const entries = window.OlympicPosterArchive.filter(item => item.official_poster?.path)
    .sort((a, b) => a.year - b.year || b.season.localeCompare(a.season));
  const season = item => item.season === 'Winter' ? '冬奥会' : '夏奥会';
  const city = item => item.cityZh || item.city;
  const { records } = EDITION_ARCHIVE;
  const { editions } = OLYMPIC_MAP;
  // Olympedia's edition overview and athlete-count pages supply these newer records.
  const newerEditions = {
    '2024-Summer': {
      historical_host_country: '法国', opening: '2024-07-26', closing: '2024-08-11',
      record: {
        overview: 'https://www.olympedia.org/editions/63',
        athleteCounts: 'https://www.olympedia.org/counts/edition/63',
        nocs: 206, stats: [10762, 5272, 5490],
        medals: [
          ['United States', 'USA', 40, 44, 42, 126],
          ["People's Republic of China", 'CHN', 40, 27, 24, 91],
          ['Japan', 'JPN', 20, 12, 13, 45]
        ]
      }
    },
    '2026-Winter': {
      historical_host_country: '意大利', opening: '2026-02-06', closing: '2026-02-22',
      record: {
        overview: 'https://www.olympedia.org/editions/72',
        athleteCounts: 'https://www.olympedia.org/counts/edition/72',
        // 92 national delegations plus Individual Neutral Athletes (AIN).
        nocs: 93, stats: [2807, 1313, 1494],
        medals: [
          ['Norway', 'NOR', 18, 12, 11, 41],
          ['United States', 'USA', 12, 12, 9, 33],
          ['Netherlands', 'NED', 10, 7, 3, 20]
        ]
      }
    }
  };
  const entities = window.SiteEntityData;
  const number = new Intl.NumberFormat('zh-CN');
  const formatCount = value => value == null ? '—' : number.format(value);
  const hex = color => /^#[0-9a-f]{6}$/i.test(color);
  const yearCounts = new Map();
  for (const { year } of entries) yearCounts.set(year, (yearCounts.get(year) || 0) + 1);
  let active = -1;
  let flipped;
  let frame;

  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  }
  function ink(hexColor) {
    const channels = hexColor.slice(1).match(/../g).map(pair => parseInt(pair, 16) / 255)
      .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722 > .179 ? '#000' : '#fff';
  }
  function jump(index, behavior = reduced.matches ? 'instant' : 'smooth') {
    const slide = slides[index];
    if (!slide) return;
    rail.scrollTo({ left: slide.offsetLeft + slide.offsetWidth / 2 - rail.clientWidth / 2, behavior });
  }
  function highlight(index) {
    if (index === active) return;
    if (active >= 0) {
      slides[active].classList.remove('active');
      ticks[active].removeAttribute('aria-current');
    }
    active = index;
    slides.forEach((slide, i) => {
      const tilt = i < index ? '13deg' : '-13deg';
      if (slide.style.getPropertyValue('--tilt') !== tilt) slide.style.setProperty('--tilt', tilt);
    });
    slides[index].classList.add('active');
    ticks[index].setAttribute('aria-current', 'true');
    syncGuideLink();
    centerTick();
  }
  function syncGuideLink() {
    guideLink.hidden = !flipped || flipped.parentElement !== slides[active];
    if (!guideLink.hidden) {
      guideLink.href = 'edition-guide.html?' + new URLSearchParams({ edition: entries[active].id });
    }
  }
  function centerTick() {
    const tick = ticks[active];
    years.scrollLeft += tick.getBoundingClientRect().left - years.getBoundingClientRect().left
      - (years.clientWidth - tick.offsetWidth) / 2;
  }
  const slides = entries.map((item, index) => {
    const poster = item.official_poster;
    const name = item.year + ' 年' + city(item) + season(item);
    const palette = (poster.palette || []).filter(color => hex(color.hex)).sort((a, b) => b.share - a.share);
    const color = palette[0]?.hex || '#e5d7c2';
    const slide = node('div', 'poster-slide');
    const trigger = node('button', 'poster-trigger');
    trigger.type = 'button';
    trigger.setAttribute('aria-pressed', 'false');
    trigger.setAttribute('aria-label', name + '海报，点击翻面');
    trigger.style.setProperty('--poster-color', color);
    trigger.style.setProperty('--poster-ink', ink(color));
    const flip = node('span', 'poster-flip');
    const front = node('span', 'poster-face poster-front');
    const image = node('img');
    image.src = 'olympic-posters/olympic-posters/' + poster.path;
    image.alt = '';
    image.loading = 'lazy';
    front.append(image);
    const back = node('span', 'poster-face poster-back');
    back.id = 'poster-facts-' + index;
    const facts = node('span', 'poster-facts');
    const candidates = editions.filter(edition => edition.year === item.year && edition.season === item.season);
    const edition = candidates.find(row => records[row.edition_id]?.poster === poster.path)
      || (candidates.length === 1 ? candidates[0] : newerEditions[item.year + '-' + item.season]);
    const record = records[edition?.edition_id] ?? edition?.record;
    const stats = record?.stats;
    const host = edition?.historical_host_country;
    const percent = count => stats?.[0] > 0 && count != null ? (count / stats[0] * 100).toFixed(1) + '%' : '—';
    const dates = [edition?.opening, edition?.closing].filter(Boolean).join(' — ');
    const medals = [...(record?.medals || [])].sort((a, b) => b[2] - a[2] || b[3] - a[3] || b[4] - a[4]).slice(0, 3);
    for (const [label, value] of [
      ['代表团', formatCount(record?.nocs)], ['运动员', formatCount(stats?.[0])],
      ['女性', percent(stats?.[1])], ['男性', percent(stats?.[2])]
    ]) {
      const fact = node('span', 'poster-fact');
      fact.append(node('b', '', label), node('span', '', value));
      facts.append(fact);
    }
    const ranking = node('span', 'poster-ranking');
    ranking.append(node('b', '', '金牌榜前三'));
    if (!medals.length) ranking.append(node('span', 'poster-meta', '暂无该届奖牌档案'));
    for (const [i, [team, code, gold, silver, bronze]] of medals.entries()) {
      const row = node('span', 'poster-medal-row');
      const label = entities?.noc?.[code] || entities?.countries?.[team] || code;
      row.append(node('span', '', (i + 1) + '  ' + label), node('span', '', gold + ' 金'));
      row.title = gold + ' 金 · ' + silver + ' 银 · ' + bronze + ' 铜';
      ranking.append(row);
    }
    const heading = node('span', 'poster-heading');
    heading.append(node('strong', '', name), node('span', 'poster-meta',
      [host && (entities?.countries?.[host] || host), dates].filter(Boolean).join(' · ') || '开闭幕日期未收录'));
    const source = node('span', 'poster-meta', record ? '数据来源 · Olympedia' : '暂无该届参赛档案');
    if (record?.overview) source.title = [record.overview, record.athleteCounts].join('\n');
    back.append(heading, facts, ranking, source);
    flip.append(front, back);
    trigger.append(flip);
    slide.append(trigger);
    trigger.addEventListener('click', () => {
      if (dragged) return;
      stopHover(false);
      const open = trigger.getAttribute('aria-pressed') === 'true';
      flipped?.setAttribute('aria-pressed', 'false');
      flipped?.removeAttribute('aria-describedby');
      flipped = open ? undefined : trigger;
      if (flipped) {
        flipped.setAttribute('aria-pressed', 'true');
        flipped.setAttribute('aria-describedby', back.id);
      }
      syncGuideLink();
      jump(index);
    });
    return slide;
  });
  const ticks = entries.map((item, index) => {
    const tick = node('button', '', String(item.year) + (yearCounts.get(item.year) > 1 ? ' · ' + season(item)[0] : ''));
    tick.type = 'button';
    tick.setAttribute('aria-label', item.year + ' 年' + city(item) + season(item));
    tick.addEventListener('click', () => { stopHover(false); jump(index); });
    return tick;
  });
  let drag;
  let dragged = false;
  let hoverFrame;
  let edgeSpeed = 0;
  let velocity = 0;
  let lastTime;
  let hoverPosition;
  function stopHover(snap = true) {
    if (hoverFrame === undefined) return;
    cancelAnimationFrame(hoverFrame);
    hoverFrame = undefined;
    edgeSpeed = velocity = 0;
    lastTime = undefined;
    rail.style.removeProperty('scroll-snap-type');
    if (snap) jump(nearestSlide());
  }
  function slideOnHover(time) {
    const elapsed = lastTime === undefined ? 0 : Math.min(time - lastTime, 32);
    lastTime = time;
    velocity += (edgeSpeed - velocity) * (1 - Math.exp(-elapsed / 110));
    hoverPosition = Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, hoverPosition + velocity * elapsed));
    rail.scrollLeft = hoverPosition;
    if (!edgeSpeed && Math.abs(velocity) < .02) stopHover();
    else hoverFrame = requestAnimationFrame(slideOnHover);
  }
  rail.addEventListener('dragstart', event => event.preventDefault());
  rail.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button === 0) {
      stopHover(false);
      drag = { x: event.clientX, left: rail.scrollLeft };
    }
  });
  rail.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && !event.buttons && !reduced.matches) {
      const bounds = rail.getBoundingClientRect();
      const ratio = (event.clientX - bounds.left) / bounds.width;
      edgeSpeed = Math.max(0, ratio - .72) * 3.4 - Math.max(0, .28 - ratio) * 3.4;
      if (edgeSpeed && hoverFrame === undefined) {
        hoverPosition = rail.scrollLeft;
        rail.style.scrollSnapType = 'none';
        hoverFrame = requestAnimationFrame(slideOnHover);
      }
    }
    if (!drag || !event.buttons) return;
    const distance = event.clientX - drag.x;
    if (!dragged && Math.abs(distance) < 6) return;
    dragged = true;
    rail.style.scrollSnapType = 'none';
    rail.scrollLeft = drag.left - distance;
  });
  rail.addEventListener('pointerleave', () => { edgeSpeed = 0; });
  function stopDrag() {
    drag = undefined;
    if (!dragged) return;
    rail.style.removeProperty('scroll-snap-type');
    setTimeout(() => { dragged = false; }, 0);
  }
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
  rail.replaceChildren(...slides);
  years.replaceChildren(...ticks);
  const yearsOverflow = () => years.scrollWidth - years.clientWidth;
  function syncYearsScroll() {
    const overflow = yearsOverflow();
    yearsScroll.hidden = overflow <= 0;
    yearsScroll.value = overflow > 0 ? Math.round(years.scrollLeft / overflow * 1000) : 0;
    if (overflow > 0) yearsScroll.style.setProperty('--thumb-width', 100 * years.clientWidth / years.scrollWidth + '%');
  }
  years.addEventListener('scroll', syncYearsScroll, { passive: true });
  yearsScroll.addEventListener('input', () => {
    years.scrollLeft = Number(yearsScroll.value) / 1000 * yearsOverflow();
  });
  window.addEventListener('resize', syncYearsScroll);
  syncYearsScroll();
  function nearestSlide() {
    const center = rail.scrollLeft + rail.clientWidth / 2;
    const distance = slide => Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
    return slides.reduce((best, slide, index) => distance(slide) < distance(slides[best]) ? index : best, 0);
  }
  rail.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { if (slides.length) highlight(nearestSlide()); });
  }, { passive: true });
  rail.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    stopHover(false);
    const index = Math.max(0, Math.min(slides.length - 1, active + (event.key === 'ArrowLeft' ? -1 : 1)));
    slides[index].querySelector('button').focus({ preventScroll: true });
    jump(index);
  });
  if (!slides.length) {
    rail.textContent = '暂无海报档案。';
    return;
  }
  const requested = new URLSearchParams(location.search).get('edition');
  const initial = Math.max(0, entries.findIndex(item => item.id === requested));
  highlight(initial);
  jump(initial, 'instant');
  if (requested === entries[initial].id) slides[initial].querySelector('button').click();
})();

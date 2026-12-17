(() => {
  const root = new URL('../', document.currentScript.src);

  const athletes = [
    {
      id: 'cooper-1900', photo: 'cooper', file: 'Charlotte_cooper_sterry.jpg', upload: '8/83',
      name: '夏洛特·库珀', original: 'Charlotte Cooper', edition: '巴黎 1900', nation: '英国',
      event: '网球 · 女子单打／混合双打', result: '两项冠军',
      story: '库珀在女子单打决赛击败法国选手埃莱娜·普雷沃，随后与雷金纳德·多尔蒂赢下混双。她也是五届温布尔登女单冠军。',
      source: 'https://www.olympedia.org/athletes/45', credit: '作者不详 · 1910 年出版 · 公有领域'
    },
    {
      id: 'radke-1928', photo: 'radke', file: 'Lina_Radke_1928.jpg', upload: 'b/b5',
      name: '莉娜·拉德克', original: 'Lina Radke', edition: '阿姆斯特丹 1928', nation: '德国',
      event: '田径 · 女子 800 米', result: '金牌 · 2 分 16.8 秒',
      story: '1928 年，女子田径首次进入奥运会。拉德克赢得首场奥运女子 800 米决赛，并创造世界纪录。这项比赛在下一届奥运会上被移出赛程。',
      source: 'https://worldathletics.org/heritage/plaque/list/lina-radke', credit: '作者不详 · 1928 年 · Commons 标注公有领域'
    },
    {
      id: 'benoit-1984', photo: 'benoit', file: 'Joan_Benoit_2008.jpg', upload: '9/9a',
      name: '琼·贝诺伊特', original: 'Joan Benoit', edition: '洛杉矶 1984', nation: '美国',
      event: '田径 · 女子马拉松', result: '金牌 · 2 小时 24 分 52 秒',
      story: '在首场奥运女子马拉松中，贝诺伊特早早脱离领先集团，独自领跑。她最终率先进入洛杉矶纪念体育场，赢得金牌。',
      source: 'https://www.olympedia.org/results/63097', credit: 'Goyk · 2008 芝加哥马拉松赛前',
      license: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/']
    },
    {
      id: 'adams-2012', photo: 'adams', file: 'Nicola_Adams_London_2012.jpg', upload: '1/1c',
      name: '尼古拉·亚当斯', original: 'Nicola Adams', edition: '伦敦 2012', nation: '英国',
      event: '拳击 · 女子蝇量级（48–51 公斤）', result: '金牌',
      story: '亚当斯在伦敦决赛战胜中国选手任灿灿。四年后，她在里约卫冕。照片拍摄于她在伦敦与玛丽·科姆的半决赛，亚当斯身穿蓝色。',
      source: 'https://www.olympedia.org/athletes/122651', credit: 'cormac70 · 伦敦 2012（蓝方为亚当斯）',
      license: ['CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/']
    }
  ];

  const nations = [
  {
    "id": "australasia-1908",
    "name": "澳大拉西亚联合队",
    "original": "Australasia · ANZ",
    "edition": "伦敦 1908",
    "nation": "澳大利亚、 新西兰",
    "event": "联合代表团",
    "result": "1908 与 1912 两届夏奥会",
    "story": "澳大利亚与新西兰曾组成同一支代表团。这张卡以 1908 年伦敦奥运会海报为封面，记录两国第一次以同一队名参加夏奥会。",
    "source": "https://www.olympedia.org/countries/AUS",
    "art": "1908-london-official.jpg",
    "credit": "伦敦 1908 · 馆藏海报"
  },
  {
    "id": "unified-1992",
    "name": "联合队",
    "original": "Unified Team · EUN",
    "edition": "巴塞罗那 1992",
    "nation": "多个前苏联共和国",
    "event": "转型时期的代表团",
    "result": "同年参加夏奥与冬奥",
    "story": "苏联解体后，多个前苏联共和国的运动员以联合队名义参赛。联合队出现在 1992 年阿尔贝维尔冬奥会和巴塞罗那夏奥会的档案中。",
    "source": "https://www.olympedia.org/countries/EUN",
    "art": "1992-barcelona-official.jpg",
    "credit": "巴塞罗那 1992 · 馆藏海报"
  },
  {
    "id": "refugee-2016",
    "name": "难民奥林匹克代表团",
    "original": "Refugee Olympic Team",
    "edition": "里约 2016",
    "nation": "难民代表团",
    "event": "田径、游泳、柔道",
    "result": "首届代表团共 10 人",
    "story": "这支代表团首次亮相奥运会，10 位运动员原籍埃塞俄比亚、南苏丹、叙利亚和刚果民主共和国。",
    "source": "https://www.olympedia.org/countries/EOR",
    "art": "2016-rio-official.jpg",
    "credit": "里约 2016 · 馆藏海报"
  }
];
  const body = [...[
  {
    "id": "swahn-1920",
    "photo": "swahn",
    "file": "Oscar_Swahn_1912_Olympic_games.jpg",
    "name": "奥斯卡·斯万",
    "original": "Oscar Swahn",
    "edition": "安特卫普 1920",
    "nation": "瑞典",
    "event": "射击 · 团体双发跑鹿",
    "result": "银牌 · 72 岁",
    "story": "斯万在安特卫普赢得团体银牌时已经 72 岁。他在 1912 年斯德哥尔摩奥运会夺得团体金牌时也已 64 岁。封面照片摄于 1912 年。",
    "source": "https://www.olympedia.org/athletes/44288",
    "credit": "1912 年档案照 · Wikimedia Commons"
  },
  {
    "id": "bikila-1960",
    "photo": "bikila",
    "file": "Abebe_Bikila_1960_Olympics.jpg",
    "name": "阿贝贝·比基拉",
    "original": "Abebe Bikila",
    "edition": "罗马 1960",
    "nation": "埃塞俄比亚",
    "event": "田径 · 男子马拉松",
    "result": "金牌 · 2 小时 15 分 16.2 秒",
    "story": "比基拉赤脚跑过罗马古道，在夜色中冲过君士坦丁凯旋门下的终点。四年后，他在东京穿鞋参赛并卫冕。",
    "source": "https://www.olympedia.org/results/59715",
    "credit": "罗马 1960 比赛照 · 作者不详（ANSA.it）"
  }
], athletes.find(athlete => athlete.id === 'radke-1928')];

  function element(tag, text, parent, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    if (parent) parent.append(node);
    return node;
  }
  function link(text, url, parent) {
    const node = element('a', text, parent);
    node.href = url;
    return node;
  }
  function mountDeck(container, entries, theme, title, intro) {
  if (!container) return;
    const section = element('section', '', null, 'athlete-deck');
    section.dataset.deck = theme;
    section.id = theme === 'women' ? 'athlete-cards' : theme + '-cards';
    const copy = element('div', '', section, 'athlete-deck-copy');
    element('h2', title, copy);
    element('p', intro, copy);
    const controls = element('div', '', copy, 'athlete-deck-controls');
    const draw = element('button', '抽一张', controls);
    const flip = element('button', '翻到背面', controls);
    draw.type = flip.type = 'button';
    flip.hidden = true;
    flip.setAttribute('aria-pressed', 'false');
    const status = element('p', '', copy, 'athlete-deck-status');
    status.setAttribute('aria-live', 'polite');
    const stage = element('div', '', section, 'athlete-deck-stage');
    const placeholder = element('button', '抽牌', stage, 'athlete-deck-placeholder');
    placeholder.type = 'button';
    placeholder.addEventListener('click', () => next(true));
    const card = element('div', '', stage, 'athlete-deck-card');
    card.hidden = true;
    const front = element('div', '', card, 'athlete-deck-face athlete-deck-front');
    const back = element('div', '', card, 'athlete-deck-face athlete-deck-back');
    container.before(section);

    let current;
    let shown = 0;
    let remaining = [];
    function shuffle() {
      const order = [...entries];
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      if (current && order[0] === current) [order[0], order[1]] = [order[1], order[0]];
      return order;
    }
    function showBack(visible) {
      card.classList.toggle('is-flipped', visible);
      front.inert = visible;
      back.inert = !visible;
      front.setAttribute('aria-hidden', String(visible));
      back.setAttribute('aria-hidden', String(!visible));
      flip.setAttribute('aria-pressed', String(visible));
      flip.textContent = visible ? '翻回正面' : '翻到背面';
    }
    function render(athlete, reveal = false) {
      current = athlete;
      front.replaceChildren();
      back.replaceChildren();
          const art = athlete.art && new URL('olympic-posters/olympic-posters/image/' + athlete.art, root).href;
      const imageSource = art || 'https://commons.wikimedia.org/wiki/File:' + athlete.file;
      const photo = element('img', '', front);
      photo.alt = art ? athlete.credit : athlete.name + '的档案照片';
      photo.src = art || new URL('her_arena/portraits/' + athlete.photo + '.jpg', root).href;
      photo.addEventListener('error', () => {
        if (!art && athlete.upload && !photo.dataset.remote) {
          photo.dataset.remote = 'true';
          photo.src = 'https://upload.wikimedia.org/wikipedia/commons/' + athlete.upload + '/' + athlete.file;
        } else {
          photo.replaceWith(link('查看原图', imageSource));
        }
      });
      const caption = element('div', '', front, 'athlete-deck-caption');
      element('p', athlete.edition + ' · ' + athlete.nation, caption);
      element('h3', athlete.name, caption);
      element('p', athlete.original, caption);
      element('p', athlete.edition + ' · ' + athlete.nation, back);
      element('h3', athlete.name, back);
      element('p', athlete.event + ' · ' + athlete.result, back, 'athlete-deck-result');
      element('p', athlete.story, back);
      const clue = window.olympicPassport?.discoveryButton(athlete.id);
      if (clue) back.append(clue);
      const sources = element('p', '', back, 'athlete-deck-sources');
      link('竞赛史料', athlete.source, sources);
      sources.append(' · ');
      link(athlete.credit, imageSource, sources);
      if (athlete.license) {
        sources.append(' · ');
        link(...athlete.license, sources);
      }
      placeholder.hidden = true;
      card.hidden = false;
      flip.hidden = false;
      draw.textContent = '再抽一张';
      status.textContent = '本轮 ' + shown + ' / ' + entries.length + ' · ' + athlete.name;
      showBack(reveal);
    }
    function next(fromStack = false) {
      if (!remaining.length) {
        remaining = shuffle();
        shown = 0;
      }
      shown++;
      render(remaining.shift());
      if (fromStack) flip.focus();
    }
    draw.addEventListener('click', () => next());
    flip.addEventListener('click', () => showBack(!card.classList.contains('is-flipped')));
    const requested = new URLSearchParams(location.search).get('athlete');
    const selected = entries.find(athlete => athlete.id === requested);
    if (selected) {
      remaining = shuffle().filter(athlete => athlete !== selected);
      shown = 1;
      render(selected, true);
    }
  }

  mountDeck(document.querySelector('#her-arena .intro'), athletes, 'women', '抽一张运动员身份卡',
    '翻开卡片，读一位运动员的故事。点亮下划线里的线索，收藏她的赛场发现。');
  mountDeck(document.querySelector('.module-nations main > .hero'), nations, 'nations', '抽一张代表团档案',
    '从一张当届海报出发，翻开代表团背后的故事。点击下划线文字可收藏发现。');
  mountDeck(document.querySelector('#the-body > .body-cover'), body, 'body', '抽一张运动员档案',
    '翻面查看比赛记录，发现年龄、装备和赛程背后的故事。');
})();
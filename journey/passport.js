(() => {
  const key = 'beyond-the-rings.paris2024.achievements';
  const root = new URL('../', document.currentScript.src);
  const opening = { id: 'opening', title: '塞纳河之夜', description: '看完巴黎奥运会开幕式', image: 'journey/olympic-village/art/opening-achievement.png' };
  const sports = [
    ['diving', '跳水'], ['archery', '射箭'], ['badminton', '羽毛球'],
    ['gymnastics', '竞技体操'], ['basketball', '篮球'], ['boxing', '拳击'],
    ['canoeing', '皮划艇'], ['cycling', '自行车'], ['sport-climbing', '运动攀岩']
  ];
  const archive = [
    ['olympic-double', '找到奥运分身', '成功匹配一位奥运运动员', 'index.html#body-match'],
    ['archive-her-arena', '她们的赛场', '查看热力图里的一条女性参赛记录', 'index.html#her-arena'],
    ['archive-nations', '代表团档案员', '在国家档案中切换代表团或观察届次', 'nations_in_games/index.html#profile'],
    ['archive-pictograms', '读懂运动图标', '打开一件项目图标藏品', 'language_of_sport/index.html#gallery'],
    ['archive-poster', '海报寻珍', '打开一张奥运海报的档案', 'index.html#the-art'],
    ['archive-explorer', '档案馆探索家', '完成五个专题的探索任务', 'index.html#archive']
  ];
  const archiveGoal = archive.at(-1)[0];
  const discoveries = {
    'olympic-century': {
      title: '百年回望', clue: '看过雅典 1896 和亚特兰大 1996 两届档案',
      fact: '你从雅典 1896 出发，翻到了相隔一百年的亚特兰大 1996。',
      icon: 'journey/art/discoveries/olympic-century.svg',
      href: 'edition-guide.html?edition=1896-athens'
    },
    'pictogram-pair': {
      title: '同一项目，两种画法', clue: '打开同一项目在两届奥运会的图标',
      fact: '你对照了同一项运动在不同届次的图标，看到了设计师如何用不同方式描绘运动。',
      icon: 'journey/art/discoveries/pictogram-pair.svg',
      href: 'language_of_sport/index.html#gallery'
    },
    'paris-poster-puzzle': {
      title: '纸上巴黎', clue: '拼完巴黎 2024 海报并打开设计说明',
      fact: '你拼好了巴黎 2024 海报，并翻开了它的设计档案。',
      icon: 'journey/art/discoveries/paris-poster-puzzle.svg',
      href: 'index.html#poster-puzzle'
    },
    'torch-lit': {
      title: '最后一棒', clue: '在巴黎奥运展馆点亮火炬',
      fact: '你在展馆里点亮了巴黎 2024 火炬的数字模型。',
      icon: 'journey/art/discoveries/torch-lit.svg',
      href: 'journey/exhibition/index.html'
    },
    'spectator-double-ticket': {
      title: '看台双票', clue: '收藏跳水和竞技体操的两张纪念票',
      fact: '两张纪念票记录了你在跳水和竞技体操看台上的体验。',
      icon: 'journey/art/discoveries/spectator-double-ticket.svg',
      href: 'journey/spectator/index.html?event=diving'
    },
    'favorite-exhibit': {
      title: '心中的展品', clue: '在巴黎奥运展馆选定一件最喜欢的展品',
      phrase: '心中的展品', mark: '♥',
      fact: '你在巴黎奥运展馆挑出了一件最想记住的展品。',
      href: 'journey/exhibition/index.html'
    },
    'judge-experience': {
      title: '评委体验卡', clue: '看完跳水短片并完成一次亮分',
      phrase: '评委体验卡', mark: '📝',
      fact: '你完成了一次单人跳水评委练习，体验了如何打完成分、去掉两端分数并按难度计算单跳成绩。',
      href: 'journey/spectator/index.html?event=diving'
    },

    ...{
      "swahn-1920": {
        "title": "72 岁登上领奖台",
        "clue": "翻开奥斯卡·斯万的身体档案",
        "phrase": "72 岁时仍能赢得奥运奖牌",
        "fact": "瑞典射击选手奥斯卡·斯万在安特卫普赢得团体银牌时已 72 岁。他 64 岁时赢得了斯德哥尔摩奥运会团体金牌。",
        "source": "https://www.olympedia.org/athletes/44288",
        "icon": "journey/art/discoveries/swahn-1920.svg",
        "href": "index.html?athlete=swahn-1920#the-body"
      },
      "bikila-1960": {
        "title": "赤脚跑过罗马",
        "clue": "翻开阿贝贝·比基拉的身体档案",
        "phrase": "他赤脚跑完了奥运马拉松",
        "fact": "阿贝贝·比基拉赤脚跑完罗马奥运会马拉松，在君士坦丁凯旋门下夺冠。",
        "source": "https://www.olympedia.org/results/59715",
        "icon": "journey/art/discoveries/bikila-1960.svg",
        "href": "index.html?athlete=bikila-1960#the-body"
      }
    },
    ...{
      "cooper-1900": {
        "title": "第一位单项女冠军",
        "clue": "巴黎 1900 · 女子网球",
        "phrase": "首位奥运个人项目女冠军",
        "fact": "夏洛特·库珀在巴黎 1900 赢得女子网球单打，成为首位获得奥运个人项目冠军的女性。她还与雷金纳德·多尔蒂赢得混双。",
        "source": "https://www.olympedia.org/athletes/45",
        "icon": "journey/art/discoveries/cooper-1900.svg",
        "href": "index.html?athlete=cooper-1900#her-arena"
      },
      "radke-1928": {
        "title": "隔了 32 年的下一圈",
        "clue": "阿姆斯特丹 1928 · 女子田径",
        "phrase": "女子 800 米等了 32 年才回归",
        "fact": "莉娜·拉德克在阿姆斯特丹赢得首届奥运女子 800 米冠军。该项目直到罗马 1960 才重新列入奥运赛程。",
        "source": "https://www.olympedia.org/definitions/129",
        "icon": "journey/art/discoveries/radke-1928.svg",
        "href": "index.html?athlete=radke-1928#her-arena"
      },
      "benoit-1984": {
        "title": "她们的第一条 42 公里赛道",
        "clue": "洛杉矶 1984 · 女子马拉松",
        "phrase": "首届奥运女子马拉松",
        "fact": "琼·贝诺伊特赢得奥运史上首场女子马拉松，成绩为 2 小时 24 分 52 秒。",
        "source": "https://www.olympedia.org/results/63097",
        "icon": "journey/art/discoveries/benoit-1984.svg",
        "href": "index.html?athlete=benoit-1984#her-arena"
      },
      "adams-2012": {
        "title": "第一声开赛铃",
        "clue": "伦敦 2012 · 女子拳击",
        "phrase": "女子拳击首次成为奥运奖牌项目",
        "fact": "女子拳击在伦敦 2012 首次成为奥运正式奖牌项目。英国选手尼古拉·亚当斯在女子蝇量级决赛战胜任灿灿，赢得金牌。",
        "source": "https://www.olympedia.org/results/305373",
        "icon": "journey/art/discoveries/adams-2012.svg",
        "href": "index.html?athlete=adams-2012#her-arena"
      },
      "australasia-1908": {
        "title": "两国共用一个队名",
        "clue": "伦敦 1908 · 代表团档案",
        "phrase": "澳大利亚和新西兰曾以同一队名参赛",
        "fact": "澳大利亚与新西兰在伦敦 1908 和斯德哥尔摩 1912 两届夏奥会上，以 Australasia 的名义联合参赛。",
        "source": "https://www.olympedia.org/countries/AUS",
        "icon": "journey/art/discoveries/australasia-1908.svg",
        "href": "edition-guide.html?edition=1908-london&topic=nations"
      },
      "unified-1992": {
        "title": "只属于 1992 的队名",
        "clue": "巴塞罗那 1992 · 代表团档案",
        "phrase": "EUN 是一支跨越夏冬奥的联合队",
        "fact": "苏联解体后，多个前苏联共和国的运动员以联合队身份，参加同年的阿尔贝维尔冬奥会和巴塞罗那夏奥会。",
        "source": "https://www.olympedia.org/countries/EUN",
        "icon": "journey/art/discoveries/unified-1992.svg",
        "href": "edition-guide.html?edition=1992-barcelona&topic=nations"
      },
      "refugee-2016": {
        "title": "十个人，一支新队伍",
        "clue": "里约 2016 · 代表团档案",
        "phrase": "首支难民奥林匹克代表团有 10 位运动员",
        "fact": "这 10 位运动员原籍埃塞俄比亚、南苏丹、叙利亚和刚果民主共和国。他们在里约参加田径、游泳和柔道比赛。",
        "source": "https://www.olympedia.org/countries/EOR",
        "icon": "journey/art/discoveries/refugee-2016.svg",
        "href": "edition-guide.html?edition=2016-rio&topic=nations"
      },
      "poster-1912": {
        "title": "一张海报，十六种语言",
        "clue": "斯德哥尔摩 1912 · 海报馆藏",
        "phrase": "这张海报发行过 16 种语言版本",
        "fact": "斯德哥尔摩 1912 官方海报最初有 8 种语言版本，应各国要求增至 16 种。",
        "source": "https://stillmed.olympic.org/media/Document%20Library/OlympicOrg/Factsheets-Reference-Documents/Games/Posters/Reference-document-OG-Posters-from-Athens-1896-to-Rio-2016.pdf#page=12",
        "icon": "journey/art/discoveries/poster-1912.svg",
        "href": "edition-guide.html?edition=1912-stockholm&topic=art"
      },
      "poster-1968": {
        "title": "五环藏在「68」里",
        "clue": "墨西哥城 1968 · 海报馆藏",
        "phrase": "找一找「68」里相接的五环",
        "fact": "墨西哥 1968 的设计团队把年份数字 68 和奥运五环结合，形成海报中央的标志。",
        "source": "https://stillmed.olympic.org/media/Document%20Library/OlympicOrg/Factsheets-Reference-Documents/Games/Posters/Reference-document-OG-Posters-from-Athens-1896-to-Rio-2016.pdf#page=34",
        "icon": "journey/art/discoveries/poster-1968.svg",
        "href": "edition-guide.html?edition=1968-mexico&topic=art"
      }
    },
    'athens-1896': {
      title: '雅典初见', clue: '翻开雅典 1896，重访首届现代奥运会',
      phrase: '1896 年，首届现代奥运会在雅典开幕',
      fact: '1896 年 4 月 6 日，首届现代奥运会在雅典开幕。古代奥运会在现代以新的形式重启，雅典由此成为现代奥运百年历程的起点。',
      source: 'https://www.olympedia.org/editions/1', mark: '1896',
      href: 'edition-guide.html?edition=1896-athens'
    },
    'women-swim-1912': {
      title: '她们第一次跃入泳池', clue: '翻开斯德哥尔摩 1912 的女性参赛档案',
      phrase: '女子游泳在这一届首次进入奥运会',
      fact: '1912 年斯德哥尔摩奥运会首次设置女子游泳比赛，包括女子 100 米自由泳和女子 4×100 米自由泳接力。',
      source: 'https://www.olympedia.org/editions/6/sports/SWM', mark: '1912',
      href: 'edition-guide.html?edition=1912-stockholm&topic=women'
    },
    'stockholm-equestrian-1956': {
      title: '马术为何去了瑞典？', clue: '查看斯德哥尔摩 1956 马术档案',
      phrase: '1956 年的奥运马术在瑞典举行',
      fact: '澳大利亚对入境动物实行严格的六个月检疫。国际奥委会另选斯德哥尔摩举办马术，墨尔本承办该届的其他比赛。',
      source: 'https://www.olympedia.org/editions/48/sports/EJP', mark: '1956',
      href: 'edition-guide.html?edition=1956-stockholm&topic=nations'
    },
    'olympic-double': {
      title: '找到奥运分身', phrase: '收藏我的奥运分身',
      fact: '你在真实参赛记录中找到了身高、体重和年末年龄与你接近的运动员。',
      mark: '∞'
    }
  };
  const discoveryEntries = Object.entries(discoveries).filter(([id]) => id !== 'olympic-double')
    .map(([id, discovery]) => ({ ...discovery, id, description: discovery.clue }));
  const entries = [opening, {id:'paris-2024-ticket', title:'巴黎奥运入场券', description:'打开巴黎 2024 夏奥会档案', ticket:'paris', image:'journey/spectator/art/tickets.png'}, ...archive.map(([id, title, description, href], index) => ({
    id, title, description, href, index, image: 'journey/art/archive-achievements.png'
  })), ...discoveryEntries, ...sports.map(([id, title]) => ({
    id, title, description: '完成' + title + '指路', image: 'pin/' + id + '.png'
  })), ...[['diving', '跳水'], ['gymnastics', '竞技体操']].map(([event, title]) => ({
    id: 'spectator-' + event, title: title + '纪念票', description: '看完' + title + '并收藏纪念票',
    image: 'journey/spectator/art/tickets.png', ticket: event
  }))];
  const known = new Set(entries.map(entry => entry.id));
  const travelIds = new Set([opening.id, 'paris-2024-ticket', 'judge-experience', 'favorite-exhibit', 'torch-lit', 'spectator-double-ticket']);
  const archiveIds = new Set([...archive.map(([id]) => id), 'pictogram-pair', 'paris-poster-puzzle']);
  const badgeIds = new Set(sports.map(([id]) => id));
  const categories = [
    ['档案馆探索', entry => archiveIds.has(entry.id)],
    ['奥运历史发现', entry => !travelIds.has(entry.id) && Boolean(discoveries[entry.id]) && !archiveIds.has(entry.id)],
    ['巴黎奥运旅程', entry => travelIds.has(entry.id) || Boolean(entry.ticket)],
    ['奥运村问路徽章', entry => badgeIds.has(entry.id)]
  ];
  const earned = new Set();
  const notices = [];
  let toastTimer;
  function showUnlock(id) {
    notices.push(entries.find(entry => entry.id === id).title);
    if (toastTimer) return;
    let toast = document.querySelector('.achievement-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'achievement-toast';
      toast.setAttribute('role', 'status');
    }
    function nextNotice() {
      const title = notices.shift();
      const dialogs = document.querySelectorAll('dialog[open]');
      (dialogs[dialogs.length - 1] || document.body).append(toast);
      toast.textContent = title === '巴黎奥运入场券' ? '恭喜获得了一张巴黎奥运的入场券！' : title ? '解锁了「' + title + '」成就' : '';
      toastTimer = title ? setTimeout(nextNotice, 3300) : undefined;
    }
    nextNotice();
  }
  function read() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) || '[]');
      if (Array.isArray(saved)) {
        saved.map(id => id === 'athens-usa' ? 'athens-1896' : id)
          .filter(id => known.has(id)).forEach(id => earned.add(id));
      }
    } catch { /* The passport still works for the open page. */ }
    return earned;
  }
  function unlock(id) {
    if (!known.has(id) || read().has(id)) return false;
    earned.add(id);
    try { sessionStorage.setItem(key, JSON.stringify([...earned])); } catch {}
    showUnlock(id);
    window.dispatchEvent(new Event('olympic-passport-change'));
    if (id !== archiveGoal && archive.slice(0, -1).every(([entryId]) => earned.has(entryId))) unlock(archiveGoal);
    if ((id === 'spectator-diving' || id === 'spectator-gymnastics') &&
        earned.has('spectator-diving') && earned.has('spectator-gymnastics')) unlock('spectator-double-ticket');
    return true;
  }
  const viewedPairs = new Map();
  function recordView(id, group, item) {
    if (read().has(id)) return;
    const progressKey = key + '.viewed.' + id + '.' + group;
    let views = viewedPairs.get(progressKey);
    if (!views) {
      let saved;
      try { saved = JSON.parse(sessionStorage.getItem(progressKey) || '[]'); } catch {}
      views = new Set(Array.isArray(saved) ? saved : []);
      viewedPairs.set(progressKey, views);
    }
    views.add(item);
    try { sessionStorage.setItem(progressKey, JSON.stringify([...views])); } catch {}
    if (views.size >= 2) unlock(id);
  }
  function discoveryButton(id, detail = '') {
    const discovery = discoveries[id];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'archive-discovery';
    button.textContent = discovery.phrase;
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => openDiscovery(id, detail, true));
    return button;
  }
  function openDiscovery(id, detail, collect = false) {
    const discovery = discoveries[id];
    let card = document.getElementById('archive-discovery-card');
    if (!card) {
      card = document.createElement('dialog');
      card.id = 'archive-discovery-card';
      card.className = 'archive-discovery-card';
      card.setAttribute('aria-labelledby', 'archive-discovery-title');
      document.body.append(card);
    }
    card.replaceChildren();
    const form = document.createElement('form');
    form.method = 'dialog';
    const close = document.createElement('button');
    close.textContent = '关闭';
    close.autofocus = true;
    form.append(close);
    const heading = document.createElement('h2');
    heading.id = 'archive-discovery-title';
    heading.textContent = discovery.title;
    const status = document.createElement('p');
    status.className = 'archive-discovery-status';
    status.textContent = (collect && unlock(id) ? '已收藏 · ' : '护照藏品 · ') + (discovery.mark || discovery.clue);
    const story = document.createElement('p');
    story.textContent = discovery.fact;
    card.append(form);
    if (discovery.icon) {
      const badge = document.createElement('img');
      badge.className = 'archive-discovery-badge';
      badge.src = new URL(discovery.icon, root).href;
      badge.alt = '';
      card.append(badge);
    }
    card.append(status, heading);
    if (detail) {
      const athlete = document.createElement('p');
      athlete.className = 'archive-discovery-detail';
      athlete.textContent = detail;
      card.append(athlete);
      try { sessionStorage.setItem(key + '.double', detail); } catch {}
    }
    card.append(story);
    card.showModal();
  }
  window.olympicPassport = { read, unlock, recordView, discoveryButton };
  if (read().has('spectator-diving') && earned.has('spectator-gymnastics')) unlock('spectator-double-ticket');
  const dialog = document.querySelector('#olympic-passport');
  if (!dialog) return;
  const groups = dialog.querySelector('.passport-groups');
  const openButton = document.querySelector('[data-open-passport]');
  function render() {
    const unlocked = read();
    openButton.querySelector('span').textContent = unlocked.size + ' / ' + entries.length;
    dialog.querySelector('#passport-continue').hidden = !unlocked.has(opening.id);
    function makeCard(entry) {
      const card = document.createElement('li');
      card.className = unlocked.has(entry.id) ? 'earned' : 'locked';
      const icon = document.createElement(entry.id !== 'paris-2024-ticket' && !entry.icon && (entry.ticket || entry.href) ? 'span' : 'img');
      const image = new URL(entry.icon || entry.image || '', root).href;
      if (entry.id === 'paris-2024-ticket') {
        icon.src = new URL('olympic-mascots/images/2024-82041367.jpg', root).href;
        icon.alt = '巴黎奥运吉祥物弗里热';
        icon.className = 'passport-mascot';
      } else if (entry.icon) {
        icon.src = image;
        icon.alt = '';
        icon.className = 'passport-discovery-icon';
      } else if (entry.mark) {
        icon.className = 'passport-discovery-mark';
        icon.textContent = entry.mark;
        icon.setAttribute('aria-hidden', 'true');
      } else if (entry.href) {
        icon.className = 'passport-medal';
        icon.style.backgroundImage = 'url("' + image + '")';
        icon.style.backgroundPosition = (entry.index % 3 * 50) + '% ' + (Math.floor(entry.index / 3) * 100) + '%';
        icon.setAttribute('aria-hidden', 'true');
      } else if (entry.ticket) {
        icon.className = 'passport-ticket';
        icon.dataset.event = entry.ticket;
        icon.style.backgroundImage = 'url("' + image + '")';
        icon.setAttribute('aria-hidden', 'true');
      } else {
        icon.src = image;
        icon.alt = '';
      }
      const title = document.createElement('strong');
      const destinations = {
        opening:'journey/paris-seine/index.html',
        'paris-2024-ticket':'olympic-world-map/index.html?edition=2024-paris',
        'olympic-double':'index.html#body-match'
      };
      const destination = entry.href || destinations[entry.id] ||
        (entry.ticket ? 'journey/spectator/index.html?event=' + entry.ticket :
          sports.some(([id]) => id === entry.id) ? 'journey/olympic-village/index.html?sport=' + entry.id : 'index.html#archive');
      const link = document.createElement('a');
      link.href = new URL(destination, root).href;
      link.textContent = entry.title;
      link.addEventListener('click', () => dialog.close());
      title.append(link);
      if (unlocked.has(entry.id) && discoveries[entry.id]) {
        const view = document.createElement('button');
        view.type = 'button';
        view.className = 'archive-discovery';
        view.textContent = '查看藏品';
        view.addEventListener('click', () => {
          let detail = '';
          if (entry.id === 'olympic-double') {
            try { detail = sessionStorage.getItem(key + '.double') || ''; } catch {}
          }
          openDiscovery(entry.id, detail);
        });
        title.append(view);
      }
      const status = document.createElement('small');
      status.textContent = unlocked.has(entry.id) ? '已收录' : entry.description;
      card.append(icon, title, status);
      return card;
    }
    groups.replaceChildren(...categories.map(([label, includes], index) => {
      const items = entries.filter(includes);
      const section = document.createElement('section');
      section.className = 'passport-section';
      const heading = document.createElement('div');
      heading.className = 'passport-section-heading';
      const title = document.createElement('h3');
      title.id = 'passport-category-' + index;
      title.textContent = label;
      const progress = document.createElement('span');
      progress.textContent = items.filter(entry => unlocked.has(entry.id)).length + ' / ' + items.length;
      heading.append(title, progress);
      const cards = document.createElement('ul');
      cards.setAttribute('aria-labelledby', title.id);
      cards.append(...items.map(makeCard));
      section.append(heading, cards);
      return section;
    }));
  }
  openButton.addEventListener('click', () => { render(); dialog.showModal(); });
  window.addEventListener('olympic-passport-change', render);
  window.addEventListener('storage', render);
  window.addEventListener('pageshow', render);
  render();
})();

(() => {
  const get = id => document.getElementById(id);
  const passport = window.olympicPassport;
  const start = [837, 293];
  const venues = {
    aquatics: ['圣但尼奥林匹克水上运动中心', 968, 302, '步行', [[885, 310], [928, 310]]],
    invalides: ['荣军院', 842, 592, '地铁 → 步行', [[806, 364], [799, 449], [842, 505], [824, 553]]],
    chapel: ['拉沙佩勒门竞技场', 941, 393, '地铁 → 步行', [[851, 345], [902, 374]]],
    bercy: ['贝尔西竞技场', 1234, 606, '地铁 → 步行', [[850, 370], [929, 464], [1083, 511], [1176, 567]]],
    roland: ['罗兰·加洛斯体育场', 452, 547, '地铁 → 步行', [[753, 341], [640, 417], [537, 469], [481, 490]]],
    vaires: ['马恩河畔韦尔水上运动场', 1458, 456, '市郊铁路 → 步行', [[920, 363], [1084, 404], [1210, 407], [1375, 433]]],
    velodrome: ['圣康坦昂伊夫林国家自行车馆', 119, 665, '市郊铁路 → 步行', [[754, 367], [632, 446], [543, 519], [383, 576], [246, 626]]],
    bourget: ['勒布尔热攀岩场', 1270, 197, '公共交通 → 步行', [[915, 264], [1035, 242], [1176, 219]]],
    defense: ['拉德芳斯竞技场', 376, 376],
    stade: ['法兰西体育场', 979, 257],
    north: ['北巴黎竞技场', 1467, 188],
    south: ['南巴黎竞技场 4 号馆', 654, 770],
    concorde: ['协和广场', 911, 468]
  };
  const tasks = [
    ['diving', '跳水', 'aquatics', '我得去跳水比赛的场馆，能帮我在地图上指一下吗？'],
    ['archery', '射箭', 'invalides', '我带着弓出来了，射箭比赛该往哪儿走？'],
    ['badminton', '羽毛球', 'chapel', '我的搭档已经出发了。羽毛球比赛在哪座场馆？'],
    ['gymnastics', '竞技体操', 'bercy', '今天轮到我上场了。请问竞技体操的场馆在哪儿？'],
    ['basketball', '五人制篮球淘汰赛', 'bercy', '小组赛打完了，这场是五人制篮球淘汰赛。我们该去哪儿？'],
    ['boxing', '拳击决赛', 'roland', '我这回要去打拳击决赛，能帮我圈出场馆吗？'],
    ['canoeing', '皮划艇静水', 'vaires', '我是比皮划艇静水的。我们从奥运村往哪边走？'],
    ['cycling', '场地自行车', 'velodrome', '我参加的是场地自行车。自行车馆在哪儿？'],
    ['sport-climbing', '运动攀岩', 'bourget', '我去参加运动攀岩，哪一站是攀岩场？']
  ];
  const buttons = new Map();
  const routeLine = get('route-line');
  let task;
  let round = [];
  let roundIndex = 0;
  let phase = 'waiting';

  function drawRound() {
    const earned = passport.read();
    const remaining = [...tasks];
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
    remaining.sort(([a], [b]) => Number(earned.has(a)) - Number(earned.has(b)));
    const requested = new URLSearchParams(location.search).get('sport');
    if (requested) remaining.sort(([a], [b]) => Number(b === requested) - Number(a === requested));
    round = remaining.slice(0, 2);
    roundIndex = 0;
    showTask();
  }

  function showTask() {
    const earned = passport.read();
    get('badge-count').textContent = '问路徽章 ' + tasks.filter(([id]) => earned.has(id)).length + ' / ' + tasks.length;
    task = round[roundIndex];
    phase = 'waiting';
    routeLine.removeAttribute('d');
    for (const button of buttons.values()) {
      button.classList.remove('correct', 'incorrect');
      button.disabled = !task;
    }
    for (const id of ['hint-card', 'route-card', 'reward-card', 'next-athlete']) get(id).hidden = true;
    get('show-hint').hidden = !task;
    get('show-hint').setAttribute('aria-expanded', 'false');
    get('next-athlete').textContent = roundIndex + 1 >= round.length ? '结束本轮' : '下一位运动员';
    get('desk-finished').hidden = Boolean(task);
    get('village-home').hidden = !task;
    if (!task) {
      const event = Math.random() < .5 ? 'diving' : 'gymnastics';
      get('go-spectate').href = '../spectator/index.html?event=' + event;
    }
    get('desk-feedback').textContent = '';
    get('round-status').textContent = task ? '本轮 ' + (roundIndex + 1) + ' / ' + round.length : '';
    get('sport-name').textContent = task ? task[1] : '本轮指路完成';
    get('athlete-question').textContent = task ? '「' + task[3] + '」' : '';
  }

  function chooseVenue(id) {
    if (!task || phase !== 'waiting') return;
    const [name, x, y, transport, bends] = venues[id];
    for (const button of buttons.values()) button.classList.remove('incorrect');
    if (id !== task[2]) {
      buttons.get(id).classList.add('incorrect');
      get('desk-feedback').textContent = '你选了' + name + '。再找找，也可以翻开提示。';
      return;
    }
    phase = 'routed';
    buttons.get(id).classList.add('correct');
    get('desk-feedback').textContent = '找到了，比赛在' + name + '。';
    get('route-steps').textContent = '奥运村 → ' + transport + ' → ' + name;
    get('route-card').hidden = false;
    routeLine.setAttribute('d', 'M' + [start, ...bends, [x, y]].map(point => point.join(',')).join(' L'));
    get('reward-image').src = '../../pin/' + task[0] + '.png';
    get('reward-image').alt = task[1] + '熊猫徽章';
    const claimed = passport.read().has(task[0]);
    get('collect-badge').hidden = claimed;
    get('next-athlete').hidden = !claimed;
    get('reward-card').hidden = false;
  }

  for (const [id, [name, x, y]] of Object.entries(venues)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'venue-pin';
    button.style.left = x / 1536 * 100 + '%';
    button.style.top = y / 1024 * 100 + '%';
    button.title = name;
    button.setAttribute('aria-label', name);
    button.addEventListener('click', () => chooseVenue(id));
    get('venue-pins').append(button);
    buttons.set(id, button);
  }
  document.querySelector('.chapter-curtain').addEventListener('close', () => {
    get('village-desk').hidden = false;
    drawRound();
    get('sport-name').focus();
  });
  get('show-hint').addEventListener('click', () => {
    if (!task) return;
    const hint = get('hint-card');
    hint.hidden = !hint.hidden;
    hint.textContent = task[1] + '在' + venues[task[2]][0] + '举行。';
    get('show-hint').setAttribute('aria-expanded', String(!hint.hidden));
  });
  get('collect-badge').addEventListener('click', () => {
    if (phase !== 'routed') return;
    passport.unlock(task[0]);
    const earned = passport.read();
    get('badge-count').textContent = '问路徽章 ' + tasks.filter(([id]) => earned.has(id)).length + ' / ' + tasks.length;
    get('desk-feedback').textContent = '徽章已收入护照。';
    get('collect-badge').hidden = true;
    get('next-athlete').hidden = false;
    get('next-athlete').focus();
  });
  get('next-athlete').addEventListener('click', () => {
    roundIndex++;
    showTask();
    (task ? get('sport-name') : get('replay-desk')).focus();
  });
  get('replay-desk').addEventListener('click', () => {
    drawRound();
    get('sport-name').focus();
  });
})();

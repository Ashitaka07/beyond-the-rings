(() => {
  const get = id => document.getElementById(id);
  const id = new URLSearchParams(location.search).get('event');
  const events = window.spectatorEvents;
  if (!Object.hasOwn(events, id)) {
    location.replace('../olympic-village/index.html');
    return;
  }
  const event = events[id];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const passport = window.olympicPassport;
  const phone = get('phone');
  const competition = get('competition');
  const play = get('play');
  const replay = get('replay');
  const film = get('event-film');
  const { source, cuts, replayFrom } = event.film;
  get('ticket-sport').textContent = event.name;
  get('sport').textContent = event.name;
  get('venue').textContent = event.venue;
  replay.textContent = event.replay;
  competition.dataset.event = id;
  get('paper-ticket').dataset.event = id;
  get('paper-ticket').setAttribute('aria-label', '巴黎 2024 ' + event.name + '水彩纪念票');
  film.src = source;
  film.setAttribute('aria-label', event.name + '动作演示短片');
  film.hidden = false;

  phone.addEventListener('click', () => {
    phone.disabled = true;
    get('scan-scene').classList.add('scanning');
    get('scan-status').textContent = '正在读取电子票…';
    setTimeout(() => {
      get('scan-scene').classList.add('accepted');
      get('scan-status').textContent = '✓ 检票通过';
      setTimeout(() => {
        get('gate').hidden = true;
        get('stands').hidden = false;
        get('sport').focus();
      }, reduce ? 0 : 550);
    }, reduce ? 0 : 1050);
  });

  const scoreType = id === 'diving' ? 'dive' : 'gym';
  const scoreCard = get(scoreType + '-score');
  const nextChapter = get('next-chapter');
  const rulesCard = get(scoreType + '-rules');
  get('stands').append(rulesCard);
  rulesCard.hidden = false;

  function showReaction(score, happyThreshold) {
    const reaction = get(scoreType + '-score-reaction');
    reaction.textContent = score >= happyThreshold ? '😊 运动员笑着向看台致意。' :
      '😢 运动员有些失落，下次继续努力。';
    reaction.hidden = false;
    nextChapter.hidden = false;
  }

  if (id === 'diving') {
    const form = get('dive-score-form');
    const award = form.elements.award;
    // World Aquatics July 2024 diving rules §7.8: replace one of the five 7.5 marks.
    const exampleAwards = [8, 7.5, 7.5, 7.5, 7.5, 7];
    const difficulty = 2;
    const panel = get('dive-panel-scores');
    const result = get('dive-score-result');
    for (let halfPoints = 0; halfPoints <= 20; halfPoints++) {
      const value = (halfPoints / 2).toFixed(1);
      award.add(new Option(value, value));
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!award.value) return;
      const score = Number(award.value);
      const ranked = [...exampleAwards.map(value => ({ value })), { value: score, own: true }]
        .sort((a, b) => a.value - b.value);
      const retained = ranked.slice(2, 5);
      const total = retained.reduce((sum, judge) => sum + judge.value, 0) * difficulty;
      panel.replaceChildren(...ranked.map((judge, index) => {
        const chip = document.createElement('span');
        const retainedScore = index >= 2 && index < 5;
        chip.className = retainedScore ? 'is-counted' : 'is-discarded';
        if (judge.own) chip.classList.add('is-yours');
        chip.textContent = (judge.own ? '你 ' : '') + judge.value.toFixed(1) + (retainedScore ? '' : '（去掉）');
        return chip;
      }));
      panel.hidden = false;
      result.textContent = '本跳模拟得分：' + total.toFixed(2) + ' 分（' +
        retained.map(judge => judge.value.toFixed(1)).join(' + ') + '）× ' + difficulty.toFixed(1);
      showReaction(score, 7);
      passport?.unlock('judge-experience');
    });
    form.addEventListener('change', () => {
      panel.hidden = true;
      result.textContent = '';
      get('dive-score-reaction').hidden = true;
      nextChapter.hidden = true;
    });
  }
  if (id === 'gymnastics') {
    const scoreForm = get('gym-score-form');
    const result = get('gym-score-result');
    scoreForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!scoreForm.checkValidity()) return;
      const scores = new FormData(scoreForm);
      const height = Number(scores.get('height'));
      const tuck = Number(scores.get('tuck'));
      const landing = Number(scores.get('landing'));
      const deductions = height + tuck + landing;
      const total = (1000 - deductions) / 100;
      const amount = value => (value / 100).toFixed(2);
      result.textContent = '完成分练习（E） · ' + total.toFixed(2) + ' 分。共扣 ' + amount(deductions) +
        ' 分（高度 ' + amount(height) + ' · 团身 ' + amount(tuck) + ' · 落地 ' + amount(landing) + '）。';
      showReaction(total, 9.5);
    });
    scoreForm.addEventListener('change', () => {
      result.textContent = '';
      get('gym-score-reaction').hidden = true;
      nextChapter.hidden = true;
    });
  }

  function finishViewing() {
    play.hidden = true;
    replay.hidden = false;
    if (scoreCard.hidden) {
      scoreCard.hidden = false;
      get(scoreType + '-score-title').focus();
    }
    get('cheer').hidden = false;
    get('collect').hidden = false;
    get('collect').textContent = passport.read().has(event.reward) ? '查看纪念票' : '收藏纪念票';
  }
  async function playFilm(start, rate, button) {
    button.disabled = true;
    try {
      film.currentTime = start;
      film.playbackRate = rate;
      await film.play();
    } catch {
      get('play-caption').textContent = '短片暂时无法播放，请重试。';
    } finally {
      button.disabled = false;
    }
  }
  film.addEventListener('timeupdate', () => {
    const time = film.currentTime;
    const caption = event.shots[time < cuts[0] ? 0 : time < cuts[1] ? 1 : 2];
    if (get('play-caption').textContent !== caption) get('play-caption').textContent = caption;
  });
  film.addEventListener('ended', finishViewing);
  play.addEventListener('click', () => playFilm(0, 1, play));
  replay.addEventListener('click', () => {
    get('replay-note').hidden = false;
    get('replay-note').textContent = event.detail;
    playFilm(replayFrom, .5, replay);
  });
  get('cheer').addEventListener('click', () => {
    get('cheer-pin').hidden = false;
  });
  get('collect').addEventListener('click', () => {
    passport.unlock(event.reward);
    get('keepsake').hidden = false;
    get('collect').hidden = true;
    get('keepsake-title').focus();
  });
})();

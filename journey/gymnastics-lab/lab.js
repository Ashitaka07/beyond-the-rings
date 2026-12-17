(() => {
  const film = document.getElementById('lab-film');
  const controls = document.getElementById('lab-phases');
  const caption = document.getElementById('lab-caption');
  const slow = document.getElementById('lab-slow');
  const choices = [...document.querySelectorAll('[data-clip]')];
  const clips = {
    ribbon: {
      category: '艺术体操', name: '带操',
      phases: [[0,'举带起势','看手里的带棍和身侧的彩带。'],[1.6,'行进画带','脚步向前，彩带随手臂上下改变轨迹。'],[4.9,'提带收势','看手臂抬高时，波纹怎样沿着带身向末端移动。']],
      observation: '把注意力放在带尾。手臂已经改变方向时，带尾仍沿着前一拍的轨迹移动一小段。'
    },
    beam: {
      category: '竞技体操', name: '平衡木',
      phases: [[0,'上木行进','手臂打开，双脚沿木面依次向前。'],[2.9,'单腿后举','躯干向前倾，另一条腿向后伸。观察支撑脚的位置。'],[5.85,'恢复站立','后腿收回，身体回到直立姿态。']],
      observation: '慢看单腿后举。躯干前倾与后腿抬起同时发生，视线仍然朝着木的前方。'
    },
    trampoline: {
      category: '蹦床', name: '团身空翻',
      phases: [[0,'建立节奏','先看两次直体弹跳和回到床面的时机。'],[3.17,'团身旋转','离开床面后收拢四肢，身体在空中翻转。'],[4.52,'打开回床','先打开身体，再以双脚回到床面。']],
      observation: '比较直体跳与团身空翻。先找出身体收紧的瞬间，再看双脚触床前何时重新伸展。'
    }
  };
  let active;
  function showCaption() {
    const phase = active.phases.findLast(([start]) => film.currentTime >= start);
    if (caption.textContent !== phase[2]) caption.textContent = phase[2];
  }
  function select(key) {
    active = clips[key];
    film.src = 'art/' + key + '.webm';
    film.setAttribute('aria-label', active.category + ' · ' + active.name + '动作短片');
    document.getElementById('lab-category').textContent = active.category;
    document.getElementById('lab-name').textContent = active.name;
    document.getElementById('lab-observation').textContent = active.observation;
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.clip === key)));
    controls.replaceChildren(...active.phases.map(([start, title]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = title;
      button.addEventListener('click', () => {
        film.currentTime = start;
        film.play().catch(() => { caption.textContent = '短片暂时无法播放，请重试。'; });
      });
      return button;
    }));
    slow.setAttribute('aria-pressed', 'false');
    slow.textContent = '半速播放';
    film.defaultPlaybackRate = 1;
    film.playbackRate = 1;
    showCaption();
  }
  film.addEventListener('timeupdate', showCaption);
  choices.forEach(button => button.addEventListener('click', () => select(button.dataset.clip)));
  slow.addEventListener('click', () => {
    const reduced = film.playbackRate !== .5;
    film.playbackRate = reduced ? .5 : 1;
    slow.setAttribute('aria-pressed', String(reduced));
    slow.textContent = reduced ? '恢复原速' : '半速播放';
    if (film.ended) film.currentTime = 0;
    film.play().catch(() => { caption.textContent = '短片暂时无法播放，请重试。'; });
  });
  select('ribbon');
})();
(() => {
  const puzzle = document.getElementById('poster-puzzle');
  const posters = window.OlympicPosterArchive.filter(item => item.official_poster?.path);
  if (!puzzle || !posters.length) return;

  const reward = document.getElementById('poster-puzzle-reward');
  const size = 3;
  const solved = Array.from({ length: size * size }, (_, i) => i);
  const board = puzzle.querySelector('.poster-puzzle-board');
  const caption = puzzle.querySelector('.poster-puzzle-caption');
  const status = puzzle.querySelector('[role="status"]');
  const preview = puzzle.querySelector('[data-preview]');
  const tiles = solved.map(index => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.dataset.position = index;
    tile.addEventListener('click', event => {
      if (!event.detail) pick(index);
    });
    tile.addEventListener('pointerdown', event => startDrag(event, index, tile));
    tile.addEventListener('pointermove', moveDrag);
    tile.addEventListener('pointerup', endDrag);
    tile.addEventListener('pointercancel', cancelDrag);
    tile.addEventListener('lostpointercapture', cancelDrag);
    tile.addEventListener('animationend', () => tile.classList.remove('just-placed'));
    board.append(tile);
    return tile;
  });
  let poster = posters.find(item => item.id === '2024-paris') || posters[0];
  let order, selected, moves, complete, showingPreview, drag;

  function render() {
    board.classList.toggle('is-preview', showingPreview);
    preview.setAttribute('aria-pressed', String(showingPreview));
    preview.textContent = showingPreview ? '返回拼图' : '查看原图';
    for (const [index, tile] of tiles.entries()) {
      const piece = showingPreview ? index : order[index];
      tile.style.backgroundPosition = (piece % size) * 50 + '% ' + Math.floor(piece / size) * 50 + '%';
      const locked = order[index] === index;
      tile.disabled = showingPreview || locked;
      tile.classList.toggle('is-locked', locked && !showingPreview);
      tile.setAttribute('aria-pressed', String(index === selected && !showingPreview));
      tile.setAttribute('aria-label', '第 ' + (index + 1) + ' 格，图块 ' + (piece + 1) + (locked && !showingPreview ? '，已归位' : ''));
    }
    status.textContent = showingPreview ? '正在查看原图' :
      complete ? '拼图已完成 · 共交换 ' + moves + ' 次' :
      '已交换 ' + moves + ' 次' + (selected === null ? '' : ' · 已选中第 ' + (selected + 1) + ' 格');
  }

  function reset() {
    clearDrag();
    for (const tile of tiles) tile.classList.remove('just-placed');
    order = [...solved];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.every((piece, index) => piece === index)) {
      [order[0], order[1]] = [order[1], order[0]];
    }
    selected = null;
    complete = showingPreview = false;
    moves = 0;
    const image = poster.official_poster;
    board.style.aspectRatio = image.width > 0 && image.height > 0 ? image.width + ' / ' + image.height : '3 / 4';
    board.style.setProperty('--puzzle-image', 'url("' + encodeURI('olympic-posters/olympic-posters/' + image.path) + '")');
    caption.textContent = poster.year + ' · ' + (poster.cityZh || poster.city);
    render();
  }

  function canMove(index) {
    return Number.isInteger(index) && index >= 0 && index < size * size &&
      !showingPreview && !complete && order[index] !== index;
  }

  function swap(from, to) {
    if (from === to || !canMove(from) || !canMove(to)) return;
    [order[from], order[to]] = [order[to], order[from]];
    moves++;
    selected = null;
    complete = order.every((piece, position) => piece === position);
    for (const index of [from, to]) {
      if (order[index] === index) tiles[index].classList.add('just-placed');
    }
    render();
    if (complete) showReward();
  }

  function showReward() {
    const image = poster.official_poster;
    const name = poster.year + ' · ' + (poster.cityZh || poster.city);
    const translated = image.zh || {};
    const artist = translated.artist || image.artist;
    const description = translated.description || translated.creation_context ||
      image.description || image.creation_context;
    const source = image.description_source || image.source_url || poster.sources?.find(item => item.url)?.url;
    const colors = (image.palette || []).filter(item => /^#[0-9a-f]{6}$/i.test(item.hex)).slice(0, 5);
    const photo = reward.querySelector('#poster-reward-image');
    photo.src = 'olympic-posters/olympic-posters/' + image.path;
    photo.alt = name + '馆藏海报';
    reward.querySelector('#poster-reward-title').textContent = name;
    const credit = reward.querySelector('#poster-reward-artist');
    credit.hidden = !artist || artist === 'Unknown';
    credit.textContent = credit.hidden ? '' : '设计者 · ' + artist;
    reward.querySelector('#poster-reward-description').textContent = description ||
      (colors.length ? '馆藏暂未收录设计说明。下方色样提取自这张海报。' : '馆藏暂未收录设计说明。');
    const palette = reward.querySelector('#poster-reward-palette');
    palette.replaceChildren(...colors.map(({hex}) => {
      const swatch = document.createElement('span');
      swatch.style.backgroundColor = hex;
      swatch.title = hex;
      return swatch;
    }));
    palette.hidden = !colors.length;
    palette.setAttribute('aria-label', '馆藏海报主要色彩');
    const link = reward.querySelector('#poster-reward-source');
    link.hidden = !source;
    if (source) link.href = source;
    preview.focus();
    reward.showModal();
    if (poster.id === '2024-paris') window.olympicPassport?.unlock('paris-poster-puzzle');
  }

  function startDrag(event, index, tile) {
    if (event.button !== 0 || drag || !canMove(index)) return;
    event.preventDefault();
    selected = null;
    render();
    drag = { id: event.pointerId, index, tile, x: event.clientX, y: event.clientY };
    tile.setPointerCapture(event.pointerId);
    tile.classList.add('is-dragging');
  }

  function moveDrag(event) {
    if (event.pointerId !== drag?.id) return;
    drag.tile.style.transform = 'translate(' + (event.clientX - drag.x) + 'px,' +
      (event.clientY - drag.y) + 'px)';
  }

  function clearDrag() {
    if (!drag) return;
    const { tile, id } = drag;
    drag = undefined;
    tile.classList.remove('is-dragging');
    tile.style.removeProperty('transform');
    if (tile.hasPointerCapture(id)) tile.releasePointerCapture(id);
  }

  function cancelDrag(event) {
    if (event.pointerId === drag?.id) clearDrag();
  }

  function endDrag(event) {
    if (event.pointerId !== drag?.id) return;
    const from = drag.index;
    clearDrag();
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-position]');
    if (target && board.contains(target)) swap(from, Number(target.dataset.position));
  }

  function pick(index) {
    if (!canMove(index)) return;
    if (selected !== null && selected !== index) {
      swap(selected, index);
    } else {
      selected = selected === index ? null : index;
      render();
    }
  }
  puzzle.querySelector('[data-shuffle]').addEventListener('click', reset);
  puzzle.querySelector('[data-change]').addEventListener('click', () => {
    const choices = posters.filter(item => item !== poster);
    if (!choices.length) return;
    poster = choices[Math.floor(Math.random() * choices.length)];
    reset();
  });
  preview.addEventListener('click', () => {
    clearDrag();
    showingPreview = !showingPreview;
    render();
  });
  reset();
})();

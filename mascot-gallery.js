(() => {
  const section = document.getElementById('art-mascots');
  const get = id => document.getElementById(id);
  const dialog = get('mascot-dialog');
  const entries = window.OlympicMascots || [];
  const en = () => document.documentElement.lang === 'en';
  const tr = (zh, english) => en() ? english : zh;
  const title = item => [
    item.year, tr(item.city_zh, item.city),
    item.season === 'summer' ? tr('夏奥', 'Summer') : tr('冬奥', 'Winter'),
    tr(item.name_zh, item.name)
  ].join(' · ');
  const path = item => item.path ? 'olympic-mascots/' + item.path : item.image_source;
  let active;
  function show(item) {
    active = item;
    get('mascot-title').textContent = title(item);
    const image = new Image();
    image.src = path(item);
    image.alt = tr(item.name_zh, item.name);
    get('mascot-image').replaceChildren(image);
    const kind = item.image_type === 'collection_photo'
      ? tr('藏品照片', 'Collection photograph')
      : tr('官方新闻资料插图', 'Official press illustration');
    get('mascot-description').textContent = tr(item.description_zh,item.description) + ' · ' + kind;
    get('mascot-source').textContent = tr('图片来源：', 'Image source: ') + (item.image_type === 'official_press_illustration' ? tr('PDF 第 6 页','PDF p. 6') : 'Olympic Collection');
    get('mascot-source').href = item.source;
    get('mascot-close').textContent = tr('关闭', 'Close');
    if (!dialog.open) dialog.showModal();
  }
  function render() {
    if (section.hidden) return;
    get('mascot-heading').textContent = tr('吉祥物展厅', 'Mascot Gallery');
    get('mascot-intro').textContent = tr(
      '从 1968 年格勒诺布尔的早期形象到 2026 年米兰-科尔蒂纳丹佩佐。左右切换同一年的角色。',
      'From the early Grenoble 1968 character to Milano Cortina 2026. Use the arrows to browse characters from the same year.'
    );
    const download = document.createElement('a');
    download.href = 'olympic-mascots/olympic-mascots-1968-2026.png';
    download.download = '';
    download.textContent = tr('下载吉祥物图鉴（PNG）', 'Download the mascot collection (PNG)');
    get('mascot-intro').append(' ', download);
    const years = yearGallery.group(entries, item => item.year);
    get('mascot-grid').replaceChildren(...Array.from(years, ([year, items]) =>
      yearGallery.card(year, items.map(item => ({
        src: path(item), label: title(item), open: () => show(item)
      })), tr)
    ));
    if (dialog.open && active) show(active);
  }
  window.addEventListener('hashchange', render);
  window.addEventListener('site-language-change', render);
  render();
})();

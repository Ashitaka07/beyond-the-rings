window.yearGallery = {
  group(items, getYear) {
    const years = new Map();
    for (const item of items) {
      const year = getYear(item);
      if (!years.has(year)) years.set(year, []);
      years.get(year).push(item);
    }
    return years;
  },

  card(year, slides, tr) {
    const article = document.createElement('article');
    article.className = 'year-card';
    const heading = document.createElement('h4');
    heading.textContent = year;
    const imageButton = document.createElement('button');
    imageButton.type = 'button';
    imageButton.className = 'year-image';
    imageButton.setAttribute('aria-haspopup', 'dialog');
    const caption = document.createElement('p');
    caption.setAttribute('aria-live', 'polite');
    const controls = document.createElement('div');
    controls.className = 'year-controls';
    let index = 0;
    function draw() {
      const slide = slides[index];
      const image = new Image();
      image.loading = 'lazy';
      image.decoding = 'async';
      image.src = slide.src;
      image.alt = slide.label;
      imageButton.replaceChildren(image);
      imageButton.setAttribute('aria-label', tr('查看图像：', 'View image: ') + slide.label);
      caption.textContent = slide.label;
      if (slide.color) {
        const color = document.createElement('span');
        color.className = 'year-color';
        color.style.setProperty('--swatch', slide.color);
        color.textContent = slide.color + ' ';
        caption.prepend(color);
      }
      counter.textContent = (index + 1) + ' / ' + slides.length;
    }
    const counter = document.createElement('span');
    for (const [step, arrow, label] of [[-1, '←', tr('上一张', 'Previous image')], [1, '→', tr('下一张', 'Next image')]]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = arrow;
      button.setAttribute('aria-label', label);
      button.disabled = slides.length < 2;
      button.addEventListener('click', () => {
        index = (index + step + slides.length) % slides.length;
        draw();
      });
      if (step === 1) controls.append(counter);
      controls.append(button);
    }
    imageButton.addEventListener('click', () => slides[index].open());
    article.append(heading, imageButton, caption, controls);
    draw();
    return article;
  }
};

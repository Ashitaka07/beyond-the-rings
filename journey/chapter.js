(() => {
  const curtain = document.querySelector('.chapter-curtain');
  if (!curtain) return;
  const enter = curtain.querySelector('button');
  const play = document.querySelector('[data-chapter-start]');
  function finish() {
    if (!curtain.open) return;
    curtain.close();
    play?.focus({ preventScroll: true });
  }
  enter.addEventListener('click', () => {
    if (enter.disabled) return;
    enter.disabled = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }
    curtain.classList.add('leaving');
    curtain.addEventListener('animationend', finish, { once: true });
    setTimeout(finish, 450);
  });
  curtain.addEventListener('cancel', event => event.preventDefault());
  curtain.showModal();
})();

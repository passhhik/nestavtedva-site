(() => {
  const box = document.querySelector('.night-media');
  if (!box) return;
  const video = box.querySelector('video');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const save = navigator.connection?.saveData;
  let enabled = !reduce.matches && !save;
  let visible = true;
  let failed = false;

  // Диалог следует за взглядом героя. На статичной обложке доступны обе реплики.
  function sync() {
    const t = video.currentTime;
    const state = !enabled || failed || !box.classList.contains('ready') ? 'still' :
      t < .3 || t > 7 ? 'quiet' : t < 2.42 ? 'question' : 'answer';
    if (box.dataset.chat !== state) box.dataset.chat = state;
  }
  video.addEventListener('timeupdate', sync);
  video.addEventListener('playing', () => {
    box.classList.add('ready');
    sync();
  });
  function update() {
    if (failed) return;
    sync();
    if (!enabled) box.classList.remove('ready');
    if (!enabled || document.hidden || !visible) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.play().catch(err => {
      if (err.name !== 'AbortError') { enabled = false; box.classList.remove('ready'); sync(); }
    });
  }
  video.addEventListener('error', () => {
    failed = true;
    sync();
    box.classList.remove('ready');
  });
  reduce.addEventListener('change', () => { enabled = !reduce.matches && !save; update(); });
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(box);
  } else update();
  sync();
})();

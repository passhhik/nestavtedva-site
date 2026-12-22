(() => {
  'use strict';
  const header = document.querySelector('header.wrap');
  if (!header || header.closest('.ns-mast')) return;
  const hero = header.closest('.hero');
  const menu = header.querySelector('nav');
  const shell = document.createElement('div');
  shell.className = 'ns-mast';
  if (hero) {
    document.body.insertBefore(shell, document.querySelector('main'));
  } else {
    // Preserve the space occupied by the in-flow lesson header.
    const space = document.createElement('div');
    space.className = 'ns-head-space';
    header.before(shell, space);
    shell.classList.add('ns-lesson');
  }
  shell.append(header);
  const steps = document.getElementById('steps');
  let anchor = 0, queued = false, hidden = false;
  const reveal = () => {
    hidden = false;
    anchor = Math.max(0, window.scrollY);
    shell.classList.remove('is-away');
  };
  function paint() {
    queued = false;
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const y = Math.min(max, Math.max(0, scrollY));
    const box = steps?.getBoundingClientRect();
    const dark = (hero && hero.getBoundingClientRect().bottom > 34)
      || (box && box.top < 34 && box.bottom > 34);
    const locked = menu?.classList.contains('open') || header.querySelector(':focus-visible');
    if (locked || y <= 10) {
      hidden = false;
      anchor = y;
    } else if (hidden) {
      anchor = Math.max(y, anchor);
      if (anchor - y >= 13) { hidden = false; anchor = y; }
    } else {
      anchor = Math.min(y, anchor);
      if (y > 48 && y - anchor >= 30) { hidden = true; anchor = y; }
    }
    shell.classList.toggle('is-night', !!dark);
    shell.classList.toggle('is-flying', y > 12);
    shell.classList.toggle('is-away', hidden);
  }
  const queue = () => {
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  };
  header.addEventListener('focusin', reveal);
  header.addEventListener('focusout', queue);
  window.addEventListener('pageshow', queue);
  window.addEventListener('resize', queue);
  window.addEventListener('scroll', queue, {passive:true});
  paint();
})();

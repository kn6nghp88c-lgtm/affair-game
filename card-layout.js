(() => {
  'use strict';
  const stage = document.querySelector('.stage');
  const cards = ['marco', 'meiyun', 'manman'].map(name => document.querySelector(`.card-${name}`));
  const svg = document.querySelector('.relationship-lines');
  const threads = [...svg.querySelectorAll('path')].slice(0, 2);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const layouts = {
    green: ['top', 'right', 'left'],
    purple: ['left', 'top', 'right'],
    orange: ['right', 'left', 'top']
  };
  let signal, frame, until = 0;
  function drawThreads() {
    const bounds = svg.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    // Read all geometry first, then write the two taut threads behind the cards.
    const points = cards.map(card => {
      const r = card.getBoundingClientRect();
      return [((r.left + r.width / 2 - bounds.left) / bounds.width * 480).toFixed(2),
        ((r.top + r.height * .42 - bounds.top) / bounds.height * 400).toFixed(2)];
    });
    threads.forEach((path, i) => {
      const offset = i * 2;
      path.setAttribute('d', points.map(([x, y], index) => `${index ? 'L' : 'M'}${Number(x) + offset} ${Number(y) + offset}`).join(' ') + ' Z');
    });
  }
  function followThreads(now) {
    drawThreads();
    if (now < until && !document.hidden) frame = requestAnimationFrame(followThreads);
  }
  function updateLayout() {
    const next = stage.classList.contains('orange') ? 'orange' : stage.classList.contains('night') ? 'purple' : 'green';
    if (next === signal) return;
    signal = next;
    cards.forEach((card, i) => { card.dataset.slot = layouts[next][i]; });
    cancelAnimationFrame(frame);
    until = performance.now() + (reducedMotion.matches || stage.classList.contains('reduce-motion') ? 0 : 1750);
    frame = requestAnimationFrame(followThreads);
  }
  updateLayout();
  // Initial load starts at the saved destinations, without flying in from defaults.
  requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('cards-ready')));
  new MutationObserver(updateLayout).observe(stage, { attributes: true, attributeFilter: ['class'] });
  new ResizeObserver(drawThreads).observe(svg);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) drawThreads(); });
})();

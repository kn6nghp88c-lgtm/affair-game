(() => {
  const card = document.querySelector('#dialog');
  const stage = document.querySelector('.stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame;
  function reset() {
    cancelAnimationFrame(frame);
    ['--card-rx', '--card-ry', '--foil-x', '--foil-y'].forEach(name => card.style.removeProperty(name));
  }
  card.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !card.open || card.classList.contains('location-preview') || reduce.matches || stage.classList.contains('reduce-motion')) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      card.style.setProperty('--card-rx', `${3 + (0.5 - y) * 3}deg`);
      card.style.setProperty('--card-ry', `${-4 + (x - 0.5) * 3}deg`);
      card.style.setProperty('--foil-x', `${20 + x * 55}%`);
      card.style.setProperty('--foil-y', `${10 + y * 65}%`);
    });
  });
  card.addEventListener('pointerleave', reset);
  card.addEventListener('close', reset);
  reduce.addEventListener('change', reset);
})();

// Lightweight domain filter for Selected Systems & Shipped Work
(() => {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const items = Array.from(document.querySelectorAll('.work-item'));
  const status = document.getElementById('filter-status');
  if (!buttons.length || !items.length) return;
  function applyFilter(cat) {
    let shown = 0;
    for (const item of items) {
      const cats = (item.dataset.categories || '').split(/\s+/);
      const match = cat === 'all' || cats.includes(cat);
      item.hidden = !match;
      if (match) shown++;
    }
    for (const btn of buttons) {
      const active = btn.dataset.filter === cat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    if (status) {
      const activeBtn = buttons.find((b) => b.dataset.filter === cat);
      const label = activeBtn ? activeBtn.textContent.trim() : cat;
      status.textContent = cat === 'all' ? ('Showing all ' + shown + ' shipped systems.') : ('Showing ' + shown + ' system' + (shown === 1 ? '' : 's') + ' in ' + label + '.');
    }
  }
  for (const btn of buttons) {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  }
})();

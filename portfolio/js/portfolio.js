/* ================================================================
   PORTOFOLIO — filter kategori + modal detail proyek
   (kartu dirender di js/main.js dari array PORTFOLIO)
   - modal: Esc / klik latar / tombol ×  untuk menutup
   - fokus dikunci di dalam modal & dikembalikan ke kartu saat ditutup
   ================================================================ */
(function () {
  'use strict';
  const grid = document.getElementById('portfolio-grid');
  const filters = document.getElementById('pf-filters');
  const modal = document.getElementById('project-modal');
  if (!grid || !modal) return;
  const panel = modal.querySelector('.modal-panel');
  const media = document.getElementById('pm-media');
  const body = document.getElementById('pm-body');
  let lastFocus = null;

  /* ---------- Filter ---------- */
  filters.addEventListener('click', e => {
    const b = e.target.closest('.pf-chip'); if (!b) return;
    filters.querySelectorAll('.pf-chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    const g = b.dataset.filter;
    grid.querySelectorAll('.pf-card').forEach(card => {
      const show = g === 'all' || card.dataset.group === g;
      clearTimeout(card._t);
      if (show) {
        card.classList.remove('gone');
        requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('is-out')));
      } else {
        card.classList.add('is-out');
        card._t = setTimeout(() => card.classList.add('gone'), 320);
      }
    });
  });

  /* ---------- Modal ---------- */
  const chips = (arr, cls) => `<div class="modal-chips ${cls || ''}">${arr.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;
  function open(i, trigger) {
    const p = PORTFOLIO[i]; if (!p) return;
    lastFocus = trigger || document.activeElement;
    media.innerHTML = thumbHTML(p, i, 'm' + i);
    body.innerHTML = `
      <span class="tagline">${esc(p.tag)}</span>
      <h3 id="pm-title">${esc(p.title)}</h3>
      <p class="lede">${esc(p.desc)}</p>
      <h4>Prinsip &amp; ringkasan</h4>
      <p class="principle">${esc(p.principle)}</p>
      <h4>Metode</h4>${chips(p.methods, 'acc')}
      ${p.tools && p.tools.length ? `<h4>Alat yang digunakan</h4>${chips(p.tools)}` : ''}`;
    const sbw = window.innerWidth - document.documentElement.clientWidth;   // cegah layout bergeser saat scroll dikunci
    document.body.style.paddingRight = sbw > 0 ? sbw + 'px' : '';
    document.body.classList.add('modal-open');
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    panel.scrollTop = 0;
    setTimeout(() => modal.querySelector('.modal-close').focus(), 60);
  }
  function close() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open'); document.body.style.paddingRight = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  grid.addEventListener('click', e => {
    const card = e.target.closest('.pf-card'); if (!card) return;
    open(+card.dataset.index, card.querySelector('.pf-more'));
  });
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {                                       // kunci fokus di dalam modal
      const f = [...modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();

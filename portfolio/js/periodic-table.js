/* ================================================================
   TABEL PERIODIK INTERAKTIF
   - 118 unsur dari js/elements-data.js, tata letak 18 kolom standar
   - klik / Enter / Spasi pada unsur → panel detail (nama, simbol, nomor atom,
     massa atom relatif, konfigurasi elektron, kegunaan) + model kulit Bohr
   - navigasi keyboard: tombol panah memindahkan fokus antar-unsur
   - legenda kategori untuk menyorot jenis unsur
   - di layar kecil, panel detail muncul sebagai "bottom sheet"
   ================================================================ */
(function () {
  'use strict';
  const grid = document.getElementById('pt-grid');
  const detail = document.getElementById('pt-detail');
  const legend = document.getElementById('pt-legend');
  const board = document.getElementById('pt-board');
  if (!grid || !detail || typeof ELEMENTS === 'undefined') return;

  const small = matchMedia('(max-width: 719px)');
  const byPos = new Map();
  let current = null;

  /* ---------- Legenda ---------- */
  legend.innerHTML = Object.entries(ELEMENT_CATEGORIES).map(([id, c]) =>
    `<button type="button" class="pt-leg" data-cat="${id}" style="--h:${c.hue}" aria-pressed="false"><i></i>${c.label}</button>`).join('');
  legend.addEventListener('click', e => {
    const b = e.target.closest('.pt-leg'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    legend.querySelectorAll('.pt-leg').forEach(x => x.setAttribute('aria-pressed', 'false'));
    if (on) { b.setAttribute('aria-pressed', 'true'); board.dataset.filter = b.dataset.cat; }
    else delete board.dataset.filter;
  });

  /* ---------- Sel unsur ---------- */
  let html = '';
  ELEMENTS.forEach(e => {
    byPos.set(e.row + ',' + e.col, e.z);
    const h = ELEMENT_CATEGORIES[e.category].hue;
    html += `<button type="button" class="pt-cell" data-z="${e.z}" data-cat="${e.category}" tabindex="-1" aria-pressed="false"
      aria-label="${e.name}, simbol ${e.symbol}, nomor atom ${e.z}"
      style="grid-row:${e.row};grid-column:${e.col};--h:${h};--i:${e.col + e.row * 2}">
      <span class="z" aria-hidden="true">${e.z}</span><span class="sy" aria-hidden="true">${e.symbol}</span><span class="nm" aria-hidden="true">${e.name}</span></button>`;
  });
  // penanda lantanida & aktinida pada tabel utama
  [[6, 3, 'lanthanide', '57–71'], [7, 3, 'actinide', '89–103']].forEach(([r, c, cat, txt]) => {
    html += `<div class="pt-ph" data-cat="${cat}" aria-hidden="true" style="grid-row:${r};grid-column:${c};--h:${ELEMENT_CATEGORIES[cat].hue};--i:${c + r * 2}">${txt}</div>`;
  });
  grid.innerHTML = html;
  const cell = z => grid.querySelector(`.pt-cell[data-z="${z}"]`);

  /* ---------- Model kulit Bohr (SVG) ---------- */
  function bohr(e) {
    const n = e.shells.length, rMin = 24, rMax = 92;
    let g = '';
    e.shells.forEach((k, i) => {
      const r = n === 1 ? 46 : rMin + i * (rMax - rMin) / (n - 1);
      let dots = '';
      for (let j = 0; j < k; j++) {
        const a = j / k * Math.PI * 2;
        dots += `<circle class="el" cx="${(100 + r * Math.cos(a)).toFixed(1)}" cy="${(100 + r * Math.sin(a)).toFixed(1)}" r="${n > 5 ? 2.3 : 3}"/>`;
      }
      g += `<circle class="orbit-c" cx="100" cy="100" r="${r.toFixed(1)}"/><g class="shell${i % 2 ? ' rev' : ''}" style="--d:${10 + i * 5}s">${dots}</g>`;
    });
    return `<svg viewBox="0 0 200 200" role="img" aria-label="Model kulit atom ${e.name}: ${e.shells.join(', ')} elektron per kulit">${g}<circle class="nuc" cx="100" cy="100" r="8"/></svg>`;
  }

  /* ---------- Panel detail ---------- */
  const fmtMass = m => m.charAt(0) === '[' ? m + ' <small class="muted">(isotop paling stabil)</small>' : m.replace('.', ',');
  function render(e) {
    const cat = ELEMENT_CATEGORIES[e.category];
    const pos = (e.group ? 'Golongan ' + e.group : 'Blok f') + ' · Periode ' + e.period;
    detail.innerHTML = `
      <button type="button" class="pt-close" aria-label="Tutup detail unsur">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="pt-visual">
        <div class="pt-big" style="--h:${cat.hue}" aria-hidden="true">
          <span class="n">${e.z}</span><span class="m">${e.mass.replace('.', ',')}</span>
          <span class="s">${e.symbol}</span><span class="nm">${e.name}</span>
        </div>
        <div class="pt-bohr">${bohr(e)}<span class="pt-bohr-cap">Model kulit (Bohr)</span></div>
      </div>
      <dl class="pt-facts">
        <div><dt>Nama unsur</dt><dd>${e.name}</dd></div>
        <div><dt>Simbol kimia</dt><dd>${e.symbol}</dd></div>
        <div><dt>Nomor atom</dt><dd>${e.z}</dd></div>
        <div><dt>Massa atom relatif (Ar)</dt><dd>${fmtMass(e.mass)}</dd></div>
        <div><dt>Kategori</dt><dd>${cat.label}</dd></div>
        <div><dt>Posisi</dt><dd>${pos}</dd></div>
        <div class="wide">
          <dt>Konfigurasi elektron</dt>
          <dd class="cfg">${e.config}</dd>
          <div class="cfg-full">Lengkap: ${e.configFull}${e.predicted ? ' (prediksi teoretis)' : ''}</div>
        </div>
      </dl>
      <div class="pt-uses"><h3>Kegunaan</h3><p>${e.uses}</p></div>`;
  }

  function select(z, opts) {
    opts = opts || {};
    const e = ELEMENTS[z - 1]; if (!e) return;
    if (current) { const p = cell(current); if (p) { p.setAttribute('aria-pressed', 'false'); p.tabIndex = -1; } }
    current = z;
    const c = cell(z); c.setAttribute('aria-pressed', 'true'); c.tabIndex = 0;
    render(e);
    if (small.matches && opts.open) detail.classList.add('open');
    if (opts.focus) c.focus({ preventScroll: false });
  }

  grid.addEventListener('click', ev => { const b = ev.target.closest('.pt-cell'); if (b) select(+b.dataset.z, { open: true }); });
  detail.addEventListener('click', ev => { if (ev.target.closest('.pt-close')) detail.classList.remove('open'); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && detail.classList.contains('open')) detail.classList.remove('open'); });

  /* ---------- Navigasi panah ---------- */
  const DIRS = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
  grid.addEventListener('keydown', ev => {
    const d = DIRS[ev.key]; if (!d) return;
    const b = ev.target.closest('.pt-cell'); if (!b) return;
    const e = ELEMENTS[+b.dataset.z - 1];
    let r = e.row, c = e.col;
    for (let s = 0; s < 18; s++) {                      // lompati sel kosong
      r += d[0]; c += d[1];
      if (r < 1 || r > 10 || c < 1 || c > 18) return;
      const z = byPos.get(r + ',' + c);
      if (z) { ev.preventDefault(); const t = cell(z); t.tabIndex = 0; b.tabIndex = b.getAttribute('aria-pressed') === 'true' ? 0 : -1; t.focus(); return; }
    }
  });

  /* ---------- Indikator geser: bayangan tepi, petunjuk, dan penunjuk posisi ---------- */
  const wrap = document.getElementById('pt-wrap'), sc = document.getElementById('pt-scroll'), thumb = document.getElementById('pt-prog-thumb');
  function scrollState() {
    const max = sc.scrollWidth - sc.clientWidth, can = max > 4;
    wrap.classList.toggle('is-scrollable', can);
    wrap.classList.toggle('can-left', can && sc.scrollLeft > 4);
    wrap.classList.toggle('can-right', can && sc.scrollLeft < max - 4);
    if (can && thumb) {
      const w = sc.clientWidth / sc.scrollWidth;
      thumb.style.width = (w * 100).toFixed(1) + '%';
      thumb.style.transform = 'translateX(' + ((sc.scrollLeft / sc.clientWidth) * 100).toFixed(1) + '%)';
    }
  }
  sc.addEventListener('scroll', () => requestAnimationFrame(scrollState), { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(scrollState).observe(sc); else window.addEventListener('resize', scrollState);
  scrollState();

  // unsur awal: Karbon (dasar kimia organik); di HP panel baru terbuka setelah unsur diklik
  select(6);
})();

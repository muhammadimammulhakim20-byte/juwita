/* ================================================================
   A) KONFIGURASI — bagian yang paling sering kamu ubah
   ================================================================ */
const CONFIG = {
  name: 'Juwita Nur Cahyani',          // nama yang diketik di hero
  typeSpeed: 95,                       // kecepatan ketik (ms per huruf)
  contact: {
    email: 'juwita@email.com',                         // GANTI
    whatsapp: '+62 812-0000-0000',                     // GANTI
    whatsappLink: 'https://wa.me/628120000000',        // GANTI (format: 62 + nomor tanpa 0)
    linkedin: 'linkedin.com/in/username',              // GANTI (teks tampilan)
    linkedinLink: 'https://www.linkedin.com/in/username', // GANTI
    location: 'Indonesia'                              // GANTI
  }
};

// Keahlian: tampilan card + ikon kimia (tanpa persen)
// icon: flask | beaker | microscope | spectrum | molecule | scale | drop | shield
const SKILLS = [
  { name: 'Titrasi', desc: 'Asidimetri, alkalimetri & kompleksometri', icon: 'drop' },
  { name: 'Analisis Gravimetri', desc: 'Penentuan kadar air, abu & residu', icon: 'scale' },
  { name: 'Pembuatan Larutan', desc: 'Standarisasi larutan baku primer & sekunder', icon: 'beaker' },
  { name: 'Neraca & pH Meter', desc: 'Pengoperasian neraca analitik dan pH meter', icon: 'flask' },
  { name: 'Spektrofotometri UV-Vis', desc: 'Kurva kalibrasi & penentuan konsentrasi', icon: 'spectrum' },
  { name: 'HPLC & GC-MS', desc: 'Pengenalan instrumen kromatografi', icon: 'microscope' },
  { name: 'Validasi Metode', desc: 'Dasar validasi metode analisis', icon: 'shield' },
  { name: 'K3 & GLP', desc: 'Keselamatan kerja & Good Laboratory Practice', icon: 'molecule' }
];

const TOOLS = ['Buret', 'Pipet Volume', 'Labu Ukur', 'Neraca Analitik', 'pH Meter', 'Spektrofotometer', 'Oven', 'Furnace', 'Desikator', 'Hot Plate'];

// Portofolio: icon = flask | beaker | microscope | spectrum | molecule | scale | drop | shield
const PORTFOLIO = [
  { icon: 'drop',       tag: 'Titrasi',        title: 'Penetapan Kadar Asam Cuka', desc: 'Titrasi asidimetri-alkalimetri dengan standarisasi NaOH dan perhitungan kadar.' },
  { icon: 'scale',      tag: 'Gravimetri',     title: 'Penentuan Kadar Air & Abu', desc: 'Analisis gravimetri menggunakan oven, furnace, dan neraca analitik.' },
  { icon: 'spectrum',   tag: 'Instrumen',      title: 'Analisis dengan Spektrofotometer', desc: 'Pembuatan kurva kalibrasi dan penentuan konsentrasi sampel.' },
  { icon: 'beaker',     tag: 'Larutan',        title: 'Pembuatan & Standarisasi Larutan', desc: 'Persiapan larutan baku primer dan sekunder sesuai prosedur.' },
  { icon: 'flask',      tag: 'Air',            title: 'Uji Parameter Kualitas Air', desc: 'Pengukuran pH, kesadahan, dan parameter dasar air.' },
  { icon: 'microscope', tag: 'Praktik Industri', title: 'Praktik Kerja Lapangan (PKL)', desc: 'Pengalaman bekerja di laboratorium dan mengikuti SOP industri.' }
];

/* ================================================================
   B) IKON SVG (ringan, gaya garis tipis)
   ================================================================ */
const ICONS = {
  flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7.5 15h9"/>',
  beaker: '<path d="M6 3h12M8 3v6l-4 10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2l-4-10V3"/><path d="M6.5 14h11"/>',
  microscope: '<path d="M6 21h12"/><path d="M9 21a6 6 0 0 0 6-6"/><path d="M8 3l4 2-2.5 6.5-4-2z"/><path d="M10 11l3.5 1.5"/>',
  spectrum: '<polyline points="3 19 7 19 9 7 11.5 19 14 19 16 12 18 19 21 19"/><path d="M3 21h18"/>',
  molecule: '<circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="7" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8.2 7h7.6M7 9l4 7M17 9l-4 7"/>',
  scale: '<path d="M12 4v16M6 20h12M5 8h14"/><path d="M5 8l-3 7a3 3 0 0 0 6 0zM19 8l-3 7a3 3 0 0 0 6 0z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13a3 3 0 0 1 6 0v4"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
};
function icon(name, size = 24) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* ================================================================
   C) RENDER KONTEN DARI KONFIGURASI
   ================================================================ */
document.querySelectorAll('[data-icon]').forEach(el => {
  el.innerHTML = icon(el.dataset.icon, +el.dataset.size || 24);
});
document.getElementById('year').textContent = new Date().getFullYear();

// Portofolio
document.getElementById('portfolio-grid').innerHTML = PORTFOLIO.map((p, i) => `
  <article class="card card-hover pf-card reveal" data-delay="${(i % 3) * 110}">
    <div class="pf-top">
      <span class="pf-ic">${icon(p.icon, 34)}</span>
      <span class="pf-tag">${p.tag}</span>
    </div>
    <h3 class="pf-title">${p.title}</h3>
    <p class="pf-desc">${p.desc}</p>
    <div class="pf-more">
      Selengkapnya
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    </div>
  </article>`).join('');

// Keahlian (card + ikon, tanpa persen)
document.getElementById('skills-list').innerHTML = SKILLS.map((s, i) => `
  <div class="card card-hover skill-card reveal" data-delay="${(i % 4) * 90}">
    <span class="skill-ic accent">${icon(s.icon, 28)}</span>
    <div class="skill-body">
      <b>${s.name}</b>
      <small>${s.desc}</small>
    </div>
  </div>`).join('');

document.getElementById('tools-list').innerHTML = TOOLS.map(t => `<span class="chip">${t}</span>`).join('');

// Kontak
const C = CONFIG.contact;
const contactItems = [
  { ic: 'mail',     label: 'Email',    text: C.email,    href: 'mailto:' + C.email },
  { ic: 'phone',    label: 'WhatsApp', text: C.whatsapp, href: C.whatsappLink },
  { ic: 'linkedin', label: 'LinkedIn', text: C.linkedin, href: C.linkedinLink },
  { ic: 'pin',      label: 'Lokasi',   text: C.location, href: null }
];
document.getElementById('contact-info').innerHTML = contactItems.map((c, i) => {
  const inner = `
    <span class="ci-ic">${icon(c.ic, 26)}</span>
    <div class="ci-body"><p class="ci-label">${c.label}</p><p class="ci-val">${c.text}</p></div>`;
  return c.href
    ? `<a href="${c.href}" target="_blank" rel="noopener" class="card card-hover ci reveal" data-r="right" data-delay="${i * 100}">${inner}</a>`
    : `<div class="card ci reveal" data-r="right" data-delay="${i * 100}">${inner}</div>`;
}).join('');

// Form kontak → membuka aplikasi email (mailto)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, note = document.getElementById('form-note');
  const name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
    note.textContent = 'Mohon isi nama, email yang valid, dan pesan.';
    note.classList.remove('hidden'); return;
  }
  note.classList.add('hidden');
  const subject = encodeURIComponent('Pesan dari ' + name);
  const body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
  window.location.href = `mailto:${CONFIG.contact.email}?subject=${subject}&body=${body}`;
});

/* ================================================================
   D) DARK / LIGHT MODE (matahari + bulan + simpan di localStorage)
   ================================================================ */
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const moon = document.getElementById('moon-icon');
  const sun  = document.getElementById('sun-icon');
  function paint() {
    const dark = root.classList.contains('dark');
    btn.setAttribute('aria-pressed', dark);
    // Mode gelap → tampilkan matahari (klik untuk terang)
    // Mode terang → tampilkan bulan (klik untuk gelap)
    if (moon) moon.style.display = dark ? 'none' : 'block';
    if (sun)  sun.style.display  = dark ? 'block' : 'none';
    window.dispatchEvent(new Event('themechange'));
  }
  btn.addEventListener('click', () => {
    root.classList.add('theme-transition');
    root.classList.toggle('dark');
    try { localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
    paint();
    setTimeout(() => root.classList.remove('theme-transition'), 650);
  });
  paint();
})();

/* ================================================================
   E) NAVIGASI: bar solid saat scroll, menu mobile, link aktif
   ================================================================ */
(function () {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('solid', window.scrollY > 24);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  const btn = document.getElementById('menu-btn'), panel = document.getElementById('menu-mobile');
  btn.addEventListener('click', () => {
    const open = panel.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', open);
  });
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { panel.classList.add('hidden'); btn.setAttribute('aria-expanded', 'false'); }));

  // Tandai menu aktif sesuai section
  const links = [...document.querySelectorAll('#menu-desktop .nav-link')];
  const map = new Map(links.map(l => [l.getAttribute('href').slice(1), l]));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { links.forEach(l => l.classList.remove('active')); map.get(en.target.id)?.classList.add('active'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });
  }
})();

/* ================================================================
   F) TEKS & ELEMEN MUNCUL SAAT DIBUKA / DI-SCROLL
      - teks dipecah per kata lalu muncul bergantian (slide + blur)
      - elemen lain (card, bar) fade + slide
      - semuanya baru mulai SETELAH loading selesai
   ================================================================ */
(function () {
  // 1) Pecah teks menjadi kata-kata
  function splitWords(el, gap, base) {
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    const words = text.split(' ');
    const step = Math.min(gap, 900 / words.length);        // paragraf panjang tetap cepat
    el.setAttribute('aria-label', text);
    el.innerHTML = words.map((w, i) =>
      `<span class="w" aria-hidden="true"><span style="transition-delay:${Math.round(base + i * step)}ms">${w}</span></span>`
    ).join(' ');
  }
  const SPLIT_SELECTOR = [
    '.section-label', 'section h2', '.about-text > p', '.head > p.muted',
    '#portfolio-grid h3', '#portfolio-grid p', '[data-step].split'
  ].join(',');
  document.querySelectorAll(SPLIT_SELECTOR).forEach(el => {
    if (el.children.length) return;
    const base = +el.dataset.delay || 0;
    const gap = el.tagName === 'H2' ? 70 : el.tagName === 'H3' ? 55 : el.classList.contains('section-label') ? 60 : 28;
    splitWords(el, gap, base);
    if (el.classList.contains('reveal')) { el.classList.remove('reveal'); el.classList.add('split'); }
  });

  // 2) Delay untuk elemen reveal biasa
  document.querySelectorAll('.reveal').forEach(el => { if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms'; });

  function showBars(scope) {
    scope.querySelectorAll('[data-level]').forEach(b => { b.style.width = b.dataset.level + '%'; });
  }

  // 3) Mulai mengamati setelah loading selesai
  onSiteReady(() => {
    const items = document.querySelectorAll('.reveal, .split:not([data-step])');
    if (!('IntersectionObserver' in window)) { items.forEach(el => { el.classList.add('in'); showBars(el); }); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in'); showBars(en.target);
        io.unobserve(en.target);                    // animasi sekali saja
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => io.observe(el));
  });

  // 4) Parallax ringan: elemen dengan data-parallax="0.1" bergeser pelan saat scroll
  const px = [...document.querySelectorAll('[data-parallax]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;
  function update() {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.3) px.forEach(el => { el.style.transform = `translate3d(0, ${(y * parseFloat(el.dataset.parallax)).toFixed(1)}px, 0)`; });
    ticking = false;
  }
  if (!reduce) window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
})();

/* ================================================================
   G) TYPEWRITER (nama) → kalimat muncul bertahap — mulai setelah loading
   ================================================================ */
(function () {
  const nameEl = document.getElementById('typed-name');
  const steps = [...document.querySelectorAll('[data-step]')];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function run() {
    await new Promise(r => onSiteReady(r));          // tunggu loading selesai
    if (reduce) { nameEl.textContent = CONFIG.name; steps.forEach(s => s.classList.add('show', 'in')); return; }
    await sleep(900);                                 // beri waktu label "Analytical Chemistry" muncul dulu
    for (const ch of CONFIG.name) {
      nameEl.textContent += ch;
      await sleep(CONFIG.typeSpeed + Math.random() * 45);   // sedikit acak agar terasa natural
    }
    await sleep(450);
    for (const s of steps) { s.classList.add('show', 'in'); await sleep(850); }
  }
  run();
})();

/* ================================================================
   H) ANIMASI MOLEKUL 3D (Canvas)
      - molekul sungguhan: rantai atom + cincin benzena, tiap molekul berputar di sumbunya sendiri
      - proyeksi perspektif 3D: atom dekat lebih besar & jelas, yang jauh kecil & samar
      - seluruh scene bergoyang pelan, mengikuti mouse/sentuhan, dan ikut berputar saat scroll
      - ringan: sprite bola di-cache, ~55 atom, berhenti saat tab disembunyikan,
        kualitas turun otomatis kalau perangkat terasa berat
      - warna otomatis mengikuti mode gelap/terang
   ================================================================ */
(function () {
  const cv = document.getElementById('mol-canvas');
  const ctx = cv.getContext('2d');
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CAM = 1100;                 // jarak kamera (perspektif)
  const FRAME_MS = 15;              // batas ~60 FPS
  let W = 0, H = 0, S = 1, dpr = 1, quality = 1;
  let mols = [], dust = [];
  let col = '25,25,25', acc = '13,148,136', sprA = null, sprB = null;
  let raf = 0, last = 0, started = false;
  let tx = 0, ty = 0, tiltX = 0, tiltY = 0, scrollY = window.scrollY;
  let fpsSum = 0, fpsN = 0, downgrades = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---- sprite bola (atom) dengan highlight supaya terlihat 3D ----
  function makeSprite(rgb) {
    const s = 72, c = document.createElement('canvas'); c.width = c.height = s;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(s * .36, s * .33, s * .03, s * .5, s * .5, s * .5);
    gr.addColorStop(0, 'rgba(255,255,255,.95)');
    gr.addColorStop(.32, `rgba(${rgb},.95)`);
    gr.addColorStop(1, `rgba(${rgb},.5)`);
    g.fillStyle = gr; g.beginPath(); g.arc(s / 2, s / 2, s / 2 - 1, 0, 6.2832); g.fill();
    return c;
  }
  function readColors() {
    const cs = getComputedStyle(root);
    col = cs.getPropertyValue('--mol').trim() || col;
    acc = cs.getPropertyValue('--mol-acc').trim() || acc;
    sprA = makeSprite(col); sprB = makeSprite(acc);
  }

  // ---- pembuat struktur molekul ----
  function rv() { const u = rnd(-1, 1), t = rnd(0, 6.2832), q = Math.sqrt(1 - u * u); return [q * Math.cos(t), u, q * Math.sin(t)]; }
  function centered(atoms) {
    const n = atoms.length; let cx = 0, cy = 0, cz = 0;
    atoms.forEach(a => { cx += a.x; cy += a.y; cz += a.z; });
    atoms.forEach(a => { a.x -= cx / n; a.y -= cy / n; a.z -= cz / n; });
  }
  function chain(L) {
    const n = 4 + Math.floor(Math.random() * 4);
    const atoms = [{ x: 0, y: 0, z: 0, r: rnd(5, 8), acc: Math.random() < .2 }], bonds = [];
    for (let i = 1; i < n; i++) {
      const par = (Math.random() < .3 && i > 2) ? Math.floor(Math.random() * i) : i - 1;
      const p = atoms[par], v = rv();
      atoms.push({ x: p.x + v[0] * L, y: p.y + v[1] * L, z: p.z + v[2] * L, r: rnd(4, 8), acc: Math.random() < .2 });
      bonds.push([par, i, Math.random() < .2]);              // true = ikatan rangkap
    }
    centered(atoms); return { atoms, bonds };
  }
  function ring(L) {                                          // cincin benzena + 2 gugus samping
    const atoms = [], bonds = [];
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      atoms.push({ x: Math.cos(a) * L, y: Math.sin(a) * L, z: 0, r: 5.5, acc: k === 0 });
      bonds.push([k, (k + 1) % 6, k % 2 === 0]);
    }
    [0, 3].forEach(k => {
      const a = k * Math.PI / 3;
      atoms.push({ x: Math.cos(a) * L * 2, y: Math.sin(a) * L * 2, z: rnd(-8, 8), r: rnd(4, 6.5), acc: k === 3 });
      bonds.push([k, atoms.length - 1, false]);
    });
    centered(atoms); return { atoms, bonds };
  }

  function build() {
    const small = W < 640, mid = W < 1024;
    S = small ? .62 : mid ? .82 : 1;
    const L = 56 * S;
    const nChain = Math.round((small ? 5 : mid ? 7 : 9) * quality);
    const nRing = Math.max(1, Math.round((small ? 2 : 4) * quality));
    const defs = [];
    for (let i = 0; i < nChain; i++) defs.push(chain(L));
    for (let i = 0; i < nRing; i++) defs.push(ring(L * .8));

    // sebar pusat molekul (tidak terlalu berdempetan)
    const placed = [], minD = 210 * S;
    mols = defs.map(d => {
      let best = null, bestD = -1;
      for (let t = 0; t < 40; t++) {
        const c = { x: rnd(-.5, .5) * W, y: rnd(-.5, .5) * H, z: rnd(-380, 380) };
        let md = 1e9; placed.forEach(p => { md = Math.min(md, Math.hypot(p.x - c.x, p.y - c.y)); });
        if (md > bestD) { bestD = md; best = c; }
        if (md > minD) break;
      }
      placed.push(best);
      d.atoms.forEach(a => { a.r *= S; });
      return Object.assign(d, {
        cx: best.x, cy: best.y, cz: best.z,
        ax: rnd(0, 6.28), ay: rnd(0, 6.28),
        vx: rnd(-1, 1) * 0.00032, vy: rnd(-1, 1) * 0.00042,   // kecepatan putar sendiri
        da: rnd(18, 46) * S, f1: rnd(.00018, .00036), f2: rnd(.00016, .0003), f3: rnd(.00014, .00028),
        p1: rnd(0, 6.28), p2: rnd(0, 6.28), p3: rnd(0, 6.28)
      });
    });
    dust = Array.from({ length: Math.round((small ? 26 : 46) * quality) }, () => ({
      x: rnd(-.55, .55) * W, y: rnd(-.55, .55) * H, z: rnd(-450, 450), r: rnd(.8, 2), v: rnd(.02, .08)
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  const depthAlpha = z => 0.9 - 0.62 * clamp((z + 520) / 1040, 0, 1);

  function frame(t) {
    const cxs = W / 2, cys = H / 2;
    tiltX += (tx - tiltX) * .045; tiltY += (ty - tiltY) * .045;
    const gy = Math.sin(t * .00018) * .45 + tiltX * .8 + scrollY * .0008;
    const gx = Math.sin(t * .00013) * .16 + tiltY * .5 + Math.sin(scrollY * .0011) * .1;
    const cGy = Math.cos(gy), sGy = Math.sin(gy), cGx = Math.cos(gx), sGx = Math.sin(gx);

    const atomsOut = [], bondsOut = [];
    for (const m of mols) {
      m.ax += m.vx * 16; m.ay += m.vy * 16;
      const cA = Math.cos(m.ax), sA = Math.sin(m.ax), cB = Math.cos(m.ay), sB = Math.sin(m.ay);
      const bx = m.cx + Math.sin(t * m.f1 + m.p1) * m.da;
      const by = m.cy + Math.cos(t * m.f2 + m.p2) * m.da;
      const bz = m.cz + Math.sin(t * m.f3 + m.p3) * m.da * 2;
      for (const a of m.atoms) {
        // putar di sumbu sendiri (Y lalu X)
        const x1 = a.x * cB + a.z * sB, z1 = -a.x * sB + a.z * cB;
        const y1 = a.y * cA - z1 * sA, z2 = a.y * sA + z1 * cA;
        const X = x1 + bx, Y = y1 + by, Z = z2 + bz;
        // putar seluruh scene (Y lalu X)
        const X2 = X * cGy + Z * sGy, Z2 = -X * sGy + Z * cGy;
        const Y3 = Y * cGx - Z2 * sGx, Z3 = Y * sGx + Z2 * cGx;
        const f = CAM / (CAM + Z3);
        a.sx = cxs + X2 * f; a.sy = cys + Y3 * f; a.sz = Z3; a.f = f;
        atomsOut.push(a);
      }
      for (const b of m.bonds) bondsOut.push([m.atoms[b[0]], m.atoms[b[1]], b[2]]);
    }

    ctx.clearRect(0, 0, W, H);

    // debu halus (kedalaman tambahan)
    ctx.fillStyle = `rgba(${col},.28)`;
    for (const d of dust) {
      d.y -= d.v; if (d.y < -.58 * H) d.y = .58 * H;
      const X2 = d.x * cGy + d.z * sGy, Z2 = -d.x * sGy + d.z * cGy;
      const Y3 = d.y * cGx - Z2 * sGx, Z3 = d.y * sGx + Z2 * cGx;
      const f = CAM / (CAM + Z3);
      ctx.globalAlpha = depthAlpha(Z3) * .8;
      ctx.beginPath(); ctx.arc(cxs + X2 * f, cys + Y3 * f, d.r * f, 0, 6.2832); ctx.fill();
    }

    // ikatan (garis; ikatan rangkap = dua garis sejajar)
    ctx.lineCap = 'round';
    for (const [p, q, dbl] of bondsOut) {
      const z = (p.sz + q.sz) / 2, f = (p.f + q.f) / 2;
      ctx.globalAlpha = depthAlpha(z) * .75;
      ctx.strokeStyle = `rgb(${col})`;
      ctx.lineWidth = 1.5 * f * Math.max(S, .8);
      const dx = q.sx - p.sx, dy = q.sy - p.sy, len = Math.hypot(dx, dy) || 1;
      if (dbl) {
        const ox = -dy / len * 2.6 * f, oy = dx / len * 2.6 * f;
        ctx.beginPath();
        ctx.moveTo(p.sx + ox, p.sy + oy); ctx.lineTo(q.sx + ox, q.sy + oy);
        ctx.moveTo(p.sx - ox, p.sy - oy); ctx.lineTo(q.sx - ox, q.sy - oy);
        ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(p.sx, p.sy); ctx.lineTo(q.sx, q.sy); ctx.stroke();
      }
    }

    // atom: urut dari yang terjauh, supaya yang dekat menimpa
    atomsOut.sort((a, b) => b.sz - a.sz);
    for (const a of atomsOut) {
      const r = a.r * a.f;
      ctx.globalAlpha = depthAlpha(a.sz);
      ctx.drawImage(a.acc ? sprB : sprA, a.sx - r, a.sy - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;
  }

  function tick(t) {
    raf = requestAnimationFrame(tick);
    const dt = t - last;
    if (dt < FRAME_MS) return;
    last = t;
    frame(t);
    // kualitas adaptif: kalau rata-rata frame lambat, kurangi jumlah molekul (maks. 2x)
    fpsSum += dt; fpsN++;
    if (fpsN >= 90) {
      if (fpsSum / fpsN > 34 && downgrades < 2) { downgrades++; quality *= .7; build(); }
      fpsSum = 0; fpsN = 0;
    }
  }
  const start = () => { if (!raf && started && !reduce && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  // opacity canvas: penuh di hero, makin samar saat scroll agar teks tetap terbaca
  function fadeByScroll() {
    scrollY = window.scrollY;
    cv.style.opacity = (1 - clamp(scrollY / (H * .9), 0, 1) * .7).toFixed(2);
  }

  readColors(); resize();
  if (reduce) frame(0);
  window.addEventListener('themechange', () => { readColors(); if (reduce) frame(0); });
  let rt, lastW = W, lastH = H;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {                                  // abaikan perubahan kecil (address bar HP)
      if (window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 150) { lastW = window.innerWidth; lastH = window.innerHeight; resize(); if (reduce) frame(0); }
    }, 200);
  });
  window.addEventListener('scroll', fadeByScroll, { passive: true });
  window.addEventListener('pointermove', e => { tx = e.clientX / window.innerWidth - .5; ty = e.clientY / window.innerHeight - .5; }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());

  // mulai setelah loading selesai; canvas memudar masuk
  onSiteReady(() => { started = true; fadeByScroll(); start(); });
})();


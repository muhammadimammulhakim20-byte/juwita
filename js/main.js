/* ================================================================
   MAIN — konfigurasi, render konten, tema, navigasi, animasi muncul, typewriter.
   File lain (dimuat setelah file ini):
     js/molecules.js      → animasi molekul 3D (Canvas)
     js/elements-data.js  → data 118 unsur
     js/periodic-table.js → tabel periodik interaktif
     js/portfolio.js      → filter & modal detail proyek
     js/interactions.js   → progress, kursor, magnetic, tilt, counter, back-to-top
   ================================================================ */

/* ================================================================
   A) KONFIGURASI — bagian yang paling sering kamu ubah
   ================================================================ */
const CONFIG = {
  name: 'Juwita Nur Cahyani',          // nama yang diketik di hero
  typeSpeed: 95,                       // kecepatan ketik (ms per huruf)
  // Kata-kata yang diketik bergantian di bawah deskripsi hero
  taglines: ['Titrasi', 'Analisis Gravimetri', 'Pembuatan Larutan', 'Spektrofotometri UV-Vis', 'K3 & GLP'],
  // Playlist Spotify: tempel link Spotify apa pun (playlist / album / track) — player akan menyesuaikan.
  // Cara dapat link: Spotify → klik ••• pada playlist → Share → Copy link to playlist
  spotify: {
    url: 'https://open.spotify.com/playlist/283KZyG7jACw7AVbmBXE3h?si=b9bMeaU1TJqlfdVeNN0AlA',
    height: 352                        // tinggi player (px). 352 = lengkap, 152 = ringkas
  },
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
// icon: flask | beaker | microscope | spectrophotometer | burette | balance | ph | column | molecule | goggles | shield | drop | scale | spectrum
const SKILLS = [
  { name: 'Titrasi', desc: 'Asidimetri, alkalimetri & kompleksometri', icon: 'burette' },
  { name: 'Analisis Gravimetri', desc: 'Penentuan kadar air, abu & residu', icon: 'balance' },
  { name: 'Pembuatan Larutan', desc: 'Standarisasi larutan baku primer & sekunder', icon: 'beaker' },
  { name: 'Neraca & pH Meter', desc: 'Pengoperasian neraca analitik dan pH meter', icon: 'ph' },
  { name: 'Spektrofotometri UV-Vis', desc: 'Kurva kalibrasi & penentuan konsentrasi', icon: 'spectrophotometer' },
  { name: 'HPLC & GC-MS', desc: 'Pengenalan instrumen kromatografi', icon: 'column' },
  { name: 'Validasi Metode', desc: 'Dasar validasi metode analisis', icon: 'shield' },
  { name: 'K3 & GLP', desc: 'Keselamatan kerja & Good Laboratory Practice', icon: 'goggles' }
];

const TOOLS = ['Buret', 'Pipet Volume', 'Labu Ukur', 'Neraca Analitik', 'pH Meter', 'Spektrofotometer', 'Oven', 'Furnace', 'Desikator', 'Hot Plate'];

// Portofolio. Field:
//   icon, tag, title, desc   → tampil di kartu
//   group                    → untuk filter: klasik | instrumen | industri
//   methods / tools          → chip di kartu & modal
//   principle                → ringkasan metode di modal (penjelasan teknik, bukan klaim hasil)
//   image                    → OPSIONAL. Isi path foto asli, mis. 'assets/projects/titrasi.jpg'
//                              (rasio 16:10 paling pas). Kosong = tampil ilustrasi bawaan.
const PORTFOLIO_GROUPS = [
  { id: 'all', label: 'Semua' },
  { id: 'klasik', label: 'Analisis Klasik' },
  { id: 'instrumen', label: 'Instrumental' },
  { id: 'industri', label: 'Praktik Industri' }
];
const PORTFOLIO = [
  { icon: 'burette', group: 'klasik', tag: 'Titrasi', title: 'Penetapan Kadar Asam Cuka',
    desc: 'Titrasi asidimetri-alkalimetri dengan standarisasi NaOH dan perhitungan kadar.',
    methods: ['Asidimetri-alkalimetri', 'Standarisasi NaOH', 'Perhitungan kadar'], tools: ['Buret', 'Pipet Volume', 'Labu Ukur'],
    principle: 'Asam cuka (CH₃COOH) direaksikan dengan larutan NaOH baku. Titik akhir titrasi ditandai perubahan warna indikator, lalu kadar dihitung dari volume dan konsentrasi NaOH yang terpakai.',
    image: '' },
  { icon: 'balance', group: 'klasik', tag: 'Gravimetri', title: 'Penentuan Kadar Air & Abu',
    desc: 'Analisis gravimetri menggunakan oven, furnace, dan neraca analitik.',
    methods: ['Gravimetri', 'Pemanasan oven', 'Pengabuan furnace'], tools: ['Oven', 'Furnace', 'Desikator', 'Neraca Analitik'],
    principle: 'Kadar air dan abu ditentukan dari selisih massa sampel sebelum dan sesudah pemanasan (oven untuk air, furnace untuk abu), dengan penimbangan teliti pada neraca analitik dan pendinginan di desikator.',
    image: '' },
  { icon: 'spectrophotometer', group: 'instrumen', tag: 'Instrumen', title: 'Analisis dengan Spektrofotometer',
    desc: 'Pembuatan kurva kalibrasi dan penentuan konsentrasi sampel.',
    methods: ['Spektrofotometri UV-Vis', 'Kurva kalibrasi'], tools: ['Spektrofotometer', 'Labu Ukur', 'Pipet Volume'],
    principle: 'Absorbansi larutan standar diukur pada panjang gelombang tertentu untuk membuat kurva kalibrasi (hukum Lambert–Beer). Konsentrasi sampel kemudian dibaca dari kurva tersebut.',
    image: '' },
  { icon: 'beaker', group: 'klasik', tag: 'Larutan', title: 'Pembuatan & Standarisasi Larutan',
    desc: 'Persiapan larutan baku primer dan sekunder sesuai prosedur.',
    methods: ['Larutan baku primer', 'Larutan baku sekunder', 'Standarisasi'], tools: ['Neraca Analitik', 'Labu Ukur', 'Pipet Volume'],
    principle: 'Larutan baku primer dibuat dari zat murni yang ditimbang teliti. Larutan baku sekunder distandarisasi terhadap baku primer untuk mengetahui konsentrasi sebenarnya.',
    image: '' },
  { icon: 'ph', group: 'klasik', tag: 'Air', title: 'Uji Parameter Kualitas Air',
    desc: 'Pengukuran pH, kesadahan, dan parameter dasar air.',
    methods: ['Pengukuran pH', 'Kesadahan (titrasi)'], tools: ['pH Meter', 'Buret'],
    principle: 'pH diukur dengan pH meter. Kesadahan air (kandungan Ca²⁺ dan Mg²⁺) umumnya ditentukan dengan titrasi kompleksometri menggunakan EDTA.',
    image: '' },
  { icon: 'microscope', group: 'industri', tag: 'Praktik Industri', title: 'Praktik Kerja Lapangan (PKL)',
    desc: 'Pengalaman bekerja di laboratorium dan mengikuti SOP industri.',
    methods: ['SOP industri', 'K3', 'GLP'], tools: [],
    principle: 'Pengalaman bekerja di lingkungan laboratorium dengan mengikuti SOP industri, penerapan keselamatan kerja (K3), dan prinsip Good Laboratory Practice (GLP).',
    image: '' }
];

// Timeline perjalanan. Isi hanya dengan data yang benar.
//   type   : edu | exp | act | now        (menentukan ikon)
//   period : OPSIONAL, mis. '2022 – 2025'. Kosong = tidak ditampilkan (jangan diisi bila tidak yakin)
//   place  : OPSIONAL, mis. nama sekolah / perusahaan
const TIMELINE = [
  { type: 'edu', label: 'Pendidikan', title: 'SMK Kimia Analisis', place: '', period: '',
    desc: 'Mempelajari dasar kimia analisis: pembuatan larutan, titrasi, analisis gravimetri, dan pengenalan instrumen laboratorium.' },
  { type: 'act', label: 'Praktikum', title: 'Praktikum Laboratorium', place: '', period: '',
    desc: 'Titrasi, gravimetri, spektrofotometri, serta pembuatan dan standarisasi larutan (lihat bagian Portofolio).' },
  { type: 'exp', label: 'Pengalaman', title: 'Praktik Kerja Lapangan (PKL)', place: '', period: '',
    desc: 'Bekerja di laboratorium dan mengikuti SOP industri.' },
  { type: 'now', label: 'Saat ini', title: 'Siap terjun ke dunia industri', place: '', period: '',
    desc: 'Siap berkembang dan berkontribusi sebagai analis laboratorium.' }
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
  burette: '<path d="M9 2h6v12l-3 4-3-4z"/><path d="M9 5.5h2.5M9 8.5h2.5M9 11.5h2.5"/><path d="M15 15h3"/><path d="M12 20.2s1.2 1.2 1.2 2a1.2 1.2 0 0 1-2.4 0c0-.8 1.2-2 1.2-2z"/>',
  spectrophotometer: '<rect x="2.5" y="9" width="19" height="10" rx="2"/><rect x="10.3" y="11.3" width="3.4" height="5.4" rx=".7"/><path d="M5 14h4M15 14h4"/><path d="M12 9V5.5M9.5 5.5h5"/>',
  balance: '<rect x="3" y="3" width="18" height="11" rx="1.5"/><path d="M8 10.5h8M12 10.5V8"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 17.5h4"/><circle cx="16.5" cy="17.5" r=".7"/>',
  ph: '<rect x="3" y="3" width="18" height="8" rx="1.5"/><path d="M6.5 7h6M17 7h.01"/><path d="M10 11v6a2 2 0 0 0 4 0v-6"/><path d="M12 11v5"/>',
  column: '<path d="M8 2h8M9.5 2v14.5L12 20l2.5-3.5V2"/><path d="M9.5 6.5h5M9.5 10.5h5"/><path d="M12 21.5v.01"/>',
  goggles: '<path d="M3 10a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a3 3 0 0 1-3 3h-2.5a3 3 0 0 1-2.5-1.5 1.5 1.5 0 0 0-2 0A3 3 0 0 1 8.5 16H6a3 3 0 0 1-3-3z"/><path d="M3 11H1.5M21 11h1.5"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13a3 3 0 0 1 6 0v4"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
};
function icon(name, size = 24) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
// escape teks sebelum disisipkan ke HTML
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Ilustrasi thumbnail proyek (dipakai bila `image` kosong): gradien + jaringan molekul + ikon.
   Deterministik per proyek, jadi tidak berubah-ubah setiap dimuat. */
function thumbSVG(p, i, uid) {
  const hues = [[174, 192], [190, 208], [165, 186], [200, 222], [180, 198], [170, 205]];
  const [h1, h2] = hues[i % hues.length];
  let seed = (i + 3) * 9301;
  const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const nodes = Array.from({ length: 8 }, () => [Math.round(r() * 800), Math.round(r() * 500), Math.round(4 + r() * 8)]);
  const lines = nodes.slice(1).map((n, k) => `<line x1="${nodes[k][0]}" y1="${nodes[k][1]}" x2="${n[0]}" y2="${n[1]}"/>`).join('');
  const dots = nodes.map(n => `<circle cx="${n[0]}" cy="${n[1]}" r="${n[2]}"/>`).join('');
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi ${esc(p.title)}">
    <defs>
      <linearGradient id="tg${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h1} 70% 14%)"/><stop offset="1" stop-color="hsl(${h2} 75% 30%)"/></linearGradient>
      <radialGradient id="tr${uid}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="hsl(${h1} 90% 65%)" stop-opacity=".45"/><stop offset="1" stop-color="hsl(${h1} 90% 65%)" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="800" height="500" fill="url(#tg${uid})"/>
    <circle cx="400" cy="250" r="230" fill="url(#tr${uid})"/>
    <g stroke="rgba(255,255,255,.22)" stroke-width="1.5" fill="none">${lines}</g>
    <g fill="rgba(255,255,255,.28)">${dots}</g>
    <g transform="translate(296 146) scale(8.5)" fill="none" stroke="#e8f8f6" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${ICONS[p.icon] || ''}</g>
  </svg>`;
}
function thumbHTML(p, i, uid) {
  return p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" width="800" height="500" loading="lazy" decoding="async" />`
    : thumbSVG(p, i, uid);
}

/* ================================================================
   C) RENDER KONTEN DARI KONFIGURASI
   ================================================================ */
document.querySelectorAll('[data-icon]').forEach(el => {
  el.innerHTML = icon(el.dataset.icon, +el.dataset.size || 24);
});
document.getElementById('year').textContent = new Date().getFullYear();

// Portofolio: filter + kartu (klik kartu / tombol → modal di js/portfolio.js)
document.getElementById('pf-filters').innerHTML = PORTFOLIO_GROUPS.map((g, i) =>
  `<button type="button" class="pf-chip" data-filter="${g.id}" aria-pressed="${i === 0}">${g.label}</button>`).join('');
document.getElementById('portfolio-grid').innerHTML = PORTFOLIO.map((p, i) => `
  <article class="card card-hover tilt pf-card reveal" data-delay="${(i % 3) * 110}" data-group="${p.group}" data-index="${i}">
    <div class="pf-thumb">${thumbHTML(p, i, 'c' + i)}</div>
    <div class="pf-body">
      <div class="pf-top">
        <span class="pf-ic">${icon(p.icon, 30)}</span>
        <span class="pf-tag">${p.tag}</span>
      </div>
      <h3 class="pf-title">${p.title}</h3>
      <p class="pf-desc">${p.desc}</p>
      <div class="pf-methods">${p.methods.slice(0, 3).map(m => `<span>${m}</span>`).join('')}</div>
      <button type="button" class="pf-more" data-open="${i}" aria-haspopup="dialog" aria-label="Lihat detail: ${esc(p.title)}">
        Lihat detail
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </button>
    </div>
  </article>`).join('');

// Keahlian (card + ikon, tanpa persen)
document.getElementById('skills-list').innerHTML = SKILLS.map((s, i) => `
  <div class="card card-hover tilt skill-card reveal" data-delay="${(i % 4) * 90}">
    <span class="skill-ic accent">${icon(s.icon, 28)}</span>
    <div class="skill-body">
      <b>${s.name}</b>
      <small>${s.desc}</small>
    </div>
  </div>`).join('');

document.getElementById('tools-list').innerHTML = TOOLS.map(t => `<span class="chip">${t}</span>`).join('');

// Statistik: angka dihitung langsung dari data di atas (bukan angka karangan)
document.getElementById('stats').innerHTML = [
  { n: SKILLS.length, label: 'Kompetensi teknis' },
  { n: TOOLS.length, label: 'Peralatan dikenal' },
  { n: PORTFOLIO.length, label: 'Kegiatan praktik' }
].map((s, i) => `<div class="card stat reveal" data-delay="${i * 120}"><b data-count="${s.n}">${s.n}</b><small>${s.label}</small></div>`).join('');

// Timeline
document.getElementById('tl-list').innerHTML = TIMELINE.map((t, i) => `
  <li class="tl-item reveal" data-delay="${Math.min(i, 2) * 80}">
    <span class="tl-dot">${icon({ edu: 'cap', exp: 'briefcase', act: 'flask', now: 'spark' }[t.type] || 'spark', 20)}</span>
    <div class="card card-hover tl-card">
      <div class="tl-meta"><span>${esc(t.label)}</span>${t.period ? `<span class="period">${esc(t.period)}</span>` : ''}</div>
      <h3>${esc(t.title)}</h3>
      ${t.place ? `<p class="where">${esc(t.place)}</p>` : ''}
      <p>${esc(t.desc)}</p>
    </div>
  </li>`).join('');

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

// Tautan sosial di footer (memakai kontak yang sama)
document.getElementById('footer-socials').innerHTML = contactItems.filter(c => c.href).map(c =>
  `<a href="${c.href}" target="_blank" rel="noopener" aria-label="${c.label}">${icon(c.ic, 18)}</a>`).join('');

// Spotify: player resmi (iframe embed). Tautan apa pun dari open.spotify.com bisa ditempel di CONFIG.spotify.url
(function () {
  const frame = document.getElementById('spotify-frame'), link = document.getElementById('spotify-link');
  const m = /open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|track|artist|episode|show)\/([A-Za-z0-9]+)/.exec(CONFIG.spotify.url || '');
  if (!frame || !m) { if (frame) frame.remove(); return; }
  const h = Math.max(152, Math.min(+CONFIG.spotify.height || 352, 600));
  frame.style.minHeight = h + 'px';
  frame.innerHTML = `<iframe title="Pemutar Spotify: Teman Fokus" src="https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0" width="100%" height="${h}" style="height:${h}px" frameborder="0" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
  if (link) link.href = `https://open.spotify.com/${m[1]}/${m[2]}`;
})();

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
  const meta = document.querySelector('meta[name="theme-color"]');
  function paint() {
    const dark = root.classList.contains('dark');
    btn.setAttribute('aria-pressed', dark);
    // Mode gelap → tampilkan matahari (klik untuk terang); mode terang → bulan (klik untuk gelap)
    if (moon) moon.style.display = dark ? 'none' : 'block';
    if (sun)  sun.style.display  = dark ? 'block' : 'none';
    if (meta) meta.setAttribute('content', dark ? '#060d1a' : '#f2f7fa');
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
  const setMenu = open => { panel.classList.toggle('hidden', !open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu'); };
  btn.addEventListener('click', () => setMenu(panel.classList.contains('hidden')));
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.classList.contains('hidden')) { setMenu(false); btn.focus(); } });

  // Tandai menu aktif sesuai section (desktop & mobile)
  const links = [...document.querySelectorAll('#menu-desktop .nav-link, #menu-mobile a')];
  const ids = [...new Set(links.map(l => l.getAttribute('href').slice(1)))];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(l => {
          const on = l.getAttribute('href') === '#' + en.target.id;
          l.classList.toggle('active', on);
          if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const s = document.getElementById(id); s && io.observe(s); });
  }
})();

/* ================================================================
   F) TEKS & ELEMEN MUNCUL SAAT DIBUKA / DI-SCROLL
      - teks dipecah per kata lalu muncul bergantian (slide + blur)
      - elemen lain (card, dll.) fade + slide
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

  // 3) Mulai mengamati setelah loading selesai
  onSiteReady(() => {
    const items = document.querySelectorAll('.reveal, .split:not([data-step])');
    const sections = document.querySelectorAll('.section');
    if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); sections.forEach(s => s.classList.add('in-view')); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        // setelah animasi masuk selesai, lepaskan delay agar hover/tilt tidak terasa lambat
        const d = (parseFloat(en.target.style.transitionDelay) || 0) + 1000;
        setTimeout(() => { en.target.style.transitionDelay = ''; }, d);
        io.unobserve(en.target);                    // animasi sekali saja
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => io.observe(el));

    const sio = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in-view'); sio.unobserve(en.target); } });
    }, { threshold: 0.05 });
    sections.forEach(s => sio.observe(s));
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
   G) TYPEWRITER (nama) → kalimat muncul bertahap → tagline mengetik bergantian
   ================================================================ */
(function () {
  const nameEl = document.getElementById('typed-name');
  const tagEl = document.getElementById('typed-tagline');
  const tagSr = document.getElementById('typed-sr');
  const steps = [...document.querySelectorAll('[data-step]')];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const words = CONFIG.taglines || [];
  if (tagSr) tagSr.textContent = 'Fokus pada ' + words.join(', ');

  // mengetik → jeda → menghapus → kata berikutnya (berhenti saat tab disembunyikan)
  async function loopTagline() {
    if (!tagEl || !words.length) return;
    if (reduce) { tagEl.textContent = words[0]; return; }
    let i = 0;
    for (;;) {
      const w = words[i % words.length];
      for (let c = 1; c <= w.length; c++) { while (document.hidden) await sleep(500); tagEl.textContent = w.slice(0, c); await sleep(70 + Math.random() * 40); }
      await sleep(1600);
      for (let c = w.length - 1; c >= 0; c--) { while (document.hidden) await sleep(500); tagEl.textContent = w.slice(0, c); await sleep(32); }
      await sleep(350); i++;
    }
  }

  async function run() {
    await new Promise(r => onSiteReady(r));          // tunggu loading selesai
    if (reduce) { nameEl.textContent = CONFIG.name; steps.forEach(s => s.classList.add('show', 'in')); loopTagline(); return; }
    await sleep(900);                                 // beri waktu label "Analytical Chemistry" muncul dulu
    for (const ch of CONFIG.name) {
      nameEl.textContent += ch;
      await sleep(CONFIG.typeSpeed + Math.random() * 45);   // sedikit acak agar terasa natural
    }
    await sleep(450);
    for (const s of steps) { s.classList.add('show', 'in'); await sleep(700); }
    loopTagline();
  }
  run();
})();

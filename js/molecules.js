/* ================================================================
   ANIMASI MOLEKUL 3D (Canvas 2D, tanpa library)
   ----------------------------------------------------------------
   Pengembangan dari animasi Canvas yang sudah ada:
   - Struktur sungguhan (koordinat dalam Å): benzena, asam asetat, etanol,
     alkana rantai lurus, air, metana, amonia, karbon dioksida.
   - Atom berbeda unsur (C, H, N, O) dengan ukuran & warna berbeda + simbol
     unsur pada atom yang dekat dengan kamera.
   - Ikatan tunggal / rangkap / aromatik dengan efek cahaya; titik cahaya
     kecil mengalir pelan di sepanjang sebagian ikatan.
   - Partikel debu, gelembung, dan ion yang melayang (H⁺, OH⁻, Na⁺, Cl⁻ …).
   - Seluruh scene mengikuti mouse/sentuhan dengan halus (parallax kedalaman).
   - Performa: sprite di-cache, 1 requestAnimationFrame, berhenti saat tab
     disembunyikan, FPS turun saat di luar hero, kualitas turun otomatis bila
     perangkat berat, dan statis bila prefers-reduced-motion.
   Mengapa bukan Three.js? Efek yang dibutuhkan (bola berpencahayaan, ikatan,
   kedalaman, parallax) sudah tercapai dengan Canvas 2D; Three.js menambah
   ratusan KB dan beban GPU tanpa peningkatan visual yang sebanding.
   ================================================================ */
(function () {
  'use strict';
  const cv = document.getElementById('mol-canvas');
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext('2d');
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1) Definisi molekul (koordinat Å) ---------- */
  function benzene() {
    const atoms = [], bonds = [];
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; atoms.push(['C', 1.4 * Math.cos(a), 1.4 * Math.sin(a), 0]); }
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; atoms.push(['H', 2.48 * Math.cos(a), 2.48 * Math.sin(a), 0]); }
    for (let k = 0; k < 6; k++) { bonds.push([k, (k + 1) % 6, k % 2 === 0 ? 2 : 1]); bonds.push([k, k + 6, 1]); }
    return { atoms, bonds, scale: 1 };
  }
  function alkane(n) {                                    // rantai zig-zag n karbon + hidrogen
    const atoms = [], bonds = [];
    for (let i = 0; i < n; i++) atoms.push(['C', i * 1.25, (i % 2 ? .44 : -.44), 0]);
    for (let i = 0; i < n - 1; i++) bonds.push([i, i + 1, 1]);
    for (let i = 0; i < n; i++) {
      const s = i % 2 ? 1 : -1, y = atoms[i][2];
      [.89, -.89].forEach(z => { atoms.push(['H', i * 1.25, y + s * .63, z]); bonds.push([i, atoms.length - 1, 1]); });
    }
    atoms.push(['H', -1.02, -.44 - .35, 0]); bonds.push([0, atoms.length - 1, 1]);
    const last = n - 1, ys = atoms[last][2] + (last % 2 ? .35 : -.35);
    atoms.push(['H', last * 1.25 + 1.02, ys, 0]); bonds.push([last, atoms.length - 1, 1]);
    return { atoms, bonds, scale: .95 };
  }
  const MOL_DEFS = {
    water: { scale: 1.25, atoms: [['O', 0, 0, 0], ['H', .757, .586, 0], ['H', -.757, .586, 0]], bonds: [[0, 1, 1], [0, 2, 1]] },
    methane: { scale: 1.2, atoms: [['C', 0, 0, 0], ['H', .63, .63, .63], ['H', -.63, -.63, .63], ['H', -.63, .63, -.63], ['H', .63, -.63, -.63]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
    ammonia: { scale: 1.2, atoms: [['N', 0, 0, .12], ['H', .94, 0, -.26], ['H', -.47, .81, -.26], ['H', -.47, -.81, -.26]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
    co2: { scale: 1.15, atoms: [['C', 0, 0, 0], ['O', 1.16, 0, 0], ['O', -1.16, 0, 0]], bonds: [[0, 1, 2], [0, 2, 2]] },
    ethanol: {
      scale: 1.05,
      atoms: [['C', -1.26, -.25, 0], ['C', 0, .55, 0], ['O', 1.2, -.25, 0], ['H', 1.95, .28, .15],
              ['H', 0, 1.2, .88], ['H', 0, 1.2, -.88], ['H', -2.12, .28, 0], ['H', -1.3, -.9, .88], ['H', -1.3, -.9, -.88]],
      bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [1, 4, 1], [1, 5, 1], [0, 6, 1], [0, 7, 1], [0, 8, 1]]
    },
    aceticAcid: {                                        // CH3COOH — asam cuka (titrasi)
      scale: 1.05,
      atoms: [['C', -1.5, 0, 0], ['C', 0, 0, 0], ['O', .65, 1.1, 0], ['O', .75, -1.15, 0], ['H', 1.7, -1.05, 0],
              ['H', -1.9, 1, 0], ['H', -1.9, -.5, .9], ['H', -1.9, -.5, -.9]],
      bonds: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]]
    }
  };
  const BUILDERS = {
    benzene, alkane5: () => alkane(5), alkane4: () => alkane(4),
    water: () => MOL_DEFS.water, methane: () => MOL_DEFS.methane, ammonia: () => MOL_DEFS.ammonia,
    co2: () => MOL_DEFS.co2, ethanol: () => MOL_DEFS.ethanol, aceticAcid: () => MOL_DEFS.aceticAcid
  };
  // urutan pemilihan (variasi struktur); diacak mulai dari posisi acak
  const SEQUENCE = ['benzene', 'aceticAcid', 'water', 'ethanol', 'alkane5', 'methane', 'benzene', 'ammonia', 'co2', 'water', 'alkane4', 'ethanol'];
  const ION_LABELS = ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻', 'H₂O', 'pH', 'Ca²⁺', 'NO₃⁻', 'SO₄²⁻', 'e⁻'];

  /* ---------- 2) Gaya atom ---------- */
  const EL_R = { C: 8.5, N: 8, O: 7.6, H: 4.8 };            // jari-jari dasar (px)
  const PALETTE = {
    dark:  { C: '148,184,206', H: '226,240,248', N: '56,189,248', O: '45,212,191', bond: '120,200,215', text: '226,240,248', glow: true },
    light: { C: '48,76,104',   H: '110,140,160', N: '2,132,199',   O: '15,118,110',  bond: '40,90,110',   text: '10,22,38',    glow: false }
  };

  /* ---------- 3) State ---------- */
  const CAM = 1100;
  let W = 0, H = 0, S = 1, U = 44, dpr = 1, quality = 1;
  let mols = [], dust = [], bubbles = [], ions = [];
  let pal = PALETTE.dark, spr = {}, halo = {};
  let raf = 0, last = 0, started = false;
  let tx = 0, ty = 0, tiltX = 0, tiltY = 0, scrollY = window.scrollY;
  let fpsSum = 0, fpsN = 0, downgrades = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const TAU = Math.PI * 2;

  /* ---------- 4) Sprite (bola 3D & halo cahaya) ---------- */
  function makeSphere(rgb) {
    const s = 64, c = document.createElement('canvas'); c.width = c.height = s;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(s * .36, s * .32, s * .02, s * .5, s * .5, s * .5);
    gr.addColorStop(0, 'rgba(255,255,255,.95)');
    gr.addColorStop(.3, `rgba(${rgb},.96)`);
    gr.addColorStop(1, `rgba(${rgb},.55)`);
    g.fillStyle = gr; g.beginPath(); g.arc(s / 2, s / 2, s / 2 - 1, 0, TAU); g.fill();
    return c;
  }
  function makeHalo(rgb) {
    const s = 96, c = document.createElement('canvas'); c.width = c.height = s;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, `rgba(${rgb},.55)`); gr.addColorStop(.4, `rgba(${rgb},.16)`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    return c;
  }
  function readTheme() {
    pal = root.classList.contains('dark') ? PALETTE.dark : PALETTE.light;
    ['C', 'H', 'N', 'O'].forEach(e => { spr[e] = makeSphere(pal[e]); halo[e] = makeHalo(pal[e]); });
    halo.bond = makeHalo(pal.bond);
    // atom "aksen" untuk sedikit variasi warna (O) sudah memakai teal tema
  }

  /* ---------- 5) Membangun scene ---------- */
  function instance(def, S) {
    const atoms = def.atoms.map(a => ({
      el: a[0], x: a[1] * U * def.scale, y: a[2] * U * def.scale, z: a[3] * U * def.scale, r: EL_R[a[0]] * S * Math.sqrt(def.scale),
      sx: 0, sy: 0, sz: 0, f: 1
    }));
    let cx = 0, cy = 0, cz = 0; atoms.forEach(a => { cx += a.x; cy += a.y; cz += a.z; });
    atoms.forEach(a => { a.x -= cx / atoms.length; a.y -= cy / atoms.length; a.z -= cz / atoms.length; });
    const bonds = def.bonds.map(b => ({ p: atoms[b[0]], q: atoms[b[1]], o: b[2], ph: Math.random(), pulse: Math.random() < .28 }));
    return { atoms, bonds };
  }
  function build() {
    const small = W < 640, mid = W < 1024;
    S = small ? .72 : mid ? .88 : 1;
    U = 44 * S;
    const count = Math.max(3, Math.round((small ? 5 : mid ? 7 : 9) * quality));
    const off = Math.floor(Math.random() * SEQUENCE.length);
    const placed = [], minD = 230 * S;
    mols = [];
    for (let i = 0; i < count; i++) {
      const key = SEQUENCE[(off + i) % SEQUENCE.length];
      const m = instance(BUILDERS[key](), S);
      let best = null, bestD = -1;
      for (let t = 0; t < 40; t++) {
        const c = { x: rnd(-.5, .5) * W, y: rnd(-.5, .5) * H, z: rnd(-360, 360) };
        let md = 1e9; placed.forEach(p => { md = Math.min(md, Math.hypot(p.x - c.x, p.y - c.y)); });
        if (md > bestD) { bestD = md; best = c; }
        if (md > minD) break;
      }
      placed.push(best);
      Object.assign(m, {
        cx: best.x, cy: best.y, cz: best.z,
        ax: rnd(0, TAU), ay: rnd(0, TAU),
        vx: rnd(-1, 1) * .00024, vy: rnd(-1, 1) * .00032,       // rad/ms (pelan)
        da: rnd(16, 40) * S, f1: rnd(.00016, .0003), f2: rnd(.00014, .00026), f3: rnd(.00012, .00024),
        p1: rnd(0, TAU), p2: rnd(0, TAU), p3: rnd(0, TAU)
      });
      mols.push(m);
    }
    dust = Array.from({ length: Math.round((small ? 22 : 40) * quality) }, () => ({
      x: rnd(-.55, .55) * W, y: rnd(-.55, .55) * H, z: rnd(-450, 450), r: rnd(.8, 2), v: rnd(.015, .06)
    }));
    bubbles = Array.from({ length: Math.round((small ? 5 : 9) * quality) }, () => ({
      x: rnd(-.5, .5) * W, y: rnd(-.55, .55) * H, z: rnd(-300, 300), r: rnd(3, 9), v: rnd(.03, .09), ph: rnd(0, TAU)
    }));
    ions = Array.from({ length: Math.round((small ? 4 : 8) * quality) }, (_, i) => ({
      x: rnd(-.5, .5) * W, y: rnd(-.5, .5) * H, z: rnd(-300, 300), t: ION_LABELS[(i + off) % ION_LABELS.length],
      v: rnd(.01, .035), ph: rnd(0, TAU)
    }));
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  /* ---------- 6) Render ---------- */
  const depthAlpha = z => .92 - .62 * clamp((z + 520) / 1040, 0, 1);
  const P = { x: 0, y: 0, z: 0, f: 1, ok: true };          // hasil proyeksi (dipakai ulang, tanpa alokasi)
  let cGy = 1, sGy = 0, cGx = 1, sGx = 0, cxs = 0, cys = 0;
  function project(X, Y, Z) {
    const X2 = X * cGy + Z * sGy, Z2 = -X * sGy + Z * cGy;
    const Y3 = Y * cGx - Z2 * sGx, Z3 = Y * sGx + Z2 * cGx;
    const d = CAM + Z3;
    P.ok = d > 260;
    P.f = clamp(CAM / Math.max(d, 260), .4, 1.9);
    P.x = cxs + X2 * P.f - tx * 70 * P.f * P.f;             // parallax: yang dekat bergeser lebih jauh
    P.y = cys + Y3 * P.f - ty * 50 * P.f * P.f;
    P.z = Z3;
  }

  function frame(t, dt) {
    cxs = W / 2; cys = H / 2;
    tiltX += (tx - tiltX) * .04; tiltY += (ty - tiltY) * .04;
    // rotasi scene dibatasi (osilasi halus + mouse + sedikit scroll) agar tidak pernah berputar liar
    const gy = Math.sin(t * .00016) * .38 + tiltX * .7 + Math.sin(scrollY * .0006) * .32;
    const gx = Math.sin(t * .00012) * .14 + tiltY * .4 + Math.sin(scrollY * .0009) * .08;
    cGy = Math.cos(gy); sGy = Math.sin(gy); cGx = Math.cos(gx); sGx = Math.sin(gx);

    const atomsOut = [], bondsOut = [];
    for (const m of mols) {
      m.ax += m.vx * dt; m.ay += m.vy * dt;
      const cA = Math.cos(m.ax), sA = Math.sin(m.ax), cB = Math.cos(m.ay), sB = Math.sin(m.ay);
      const bx = m.cx + Math.sin(t * m.f1 + m.p1) * m.da;
      const by = m.cy + Math.cos(t * m.f2 + m.p2) * m.da;
      const bz = m.cz + Math.sin(t * m.f3 + m.p3) * m.da * 2;
      for (const a of m.atoms) {
        const x1 = a.x * cB + a.z * sB, z1 = -a.x * sB + a.z * cB;       // putar sumbu Y
        const y1 = a.y * cA - z1 * sA, z2 = a.y * sA + z1 * cA;          // putar sumbu X
        project(x1 + bx, y1 + by, z2 + bz);
        a.sx = P.x; a.sy = P.y; a.sz = P.z; a.f = P.f; a.ok = P.ok;
        if (a.ok) atomsOut.push(a);
      }
      for (const b of m.bonds) if (b.p.ok && b.q.ok) bondsOut.push(b);
    }

    ctx.clearRect(0, 0, W, H);
    const glow = pal.glow;

    // gelembung (lingkaran tipis naik pelan)
    ctx.lineWidth = 1; ctx.strokeStyle = `rgb(${pal.bond})`;
    for (const b of bubbles) {
      b.y -= b.v * dt * .06; if (b.y < -.6 * H) b.y = .6 * H;
      project(b.x + Math.sin(t * .0004 + b.ph) * 14, b.y, b.z);
      if (!P.ok) continue;
      ctx.globalAlpha = depthAlpha(P.z) * .45;
      ctx.beginPath(); ctx.arc(P.x, P.y, b.r * P.f, 0, TAU); ctx.stroke();
    }

    // debu halus
    ctx.fillStyle = `rgba(${pal.bond},1)`;
    for (const d of dust) {
      d.y -= d.v * dt * .06; if (d.y < -.58 * H) d.y = .58 * H;
      project(d.x, d.y, d.z);
      if (!P.ok) continue;
      ctx.globalAlpha = depthAlpha(P.z) * .55;
      ctx.beginPath(); ctx.arc(P.x, P.y, d.r * P.f, 0, TAU); ctx.fill();
    }

    // ion melayang
    ctx.font = '500 12px "Space Grotesk", Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = `rgb(${pal.text})`;
    for (const i of ions) {
      i.y -= i.v * dt * .06; if (i.y < -.58 * H) i.y = .58 * H;
      project(i.x + Math.sin(t * .0003 + i.ph) * 20, i.y, i.z);
      if (!P.ok) continue;
      ctx.globalAlpha = depthAlpha(P.z) * .38;
      ctx.fillText(i.t, P.x, P.y);
    }

    // ikatan: lapisan cahaya (lebar, samar) lalu garis tajam
    ctx.lineCap = 'round'; ctx.strokeStyle = `rgb(${pal.bond})`;
    if (glow) ctx.globalCompositeOperation = 'lighter';
    for (const b of bondsOut) {
      const p = b.p, q = b.q, f = (p.f + q.f) / 2, al = depthAlpha((p.sz + q.sz) / 2);
      const dx = q.sx - p.sx, dy = q.sy - p.sy, len = Math.hypot(dx, dy) || 1;
      if (glow) { ctx.globalAlpha = al * .12; ctx.lineWidth = 6 * f * S; ctx.beginPath(); ctx.moveTo(p.sx, p.sy); ctx.lineTo(q.sx, q.sy); ctx.stroke(); }
      ctx.globalAlpha = al * .8; ctx.lineWidth = 1.5 * f * Math.max(S, .8);
      ctx.beginPath();
      if (b.o === 2) {
        const ox = -dy / len * 2.8 * f, oy = dx / len * 2.8 * f;
        ctx.moveTo(p.sx + ox, p.sy + oy); ctx.lineTo(q.sx + ox, q.sy + oy);
        ctx.moveTo(p.sx - ox, p.sy - oy); ctx.lineTo(q.sx - ox, q.sy - oy);
      } else { ctx.moveTo(p.sx, p.sy); ctx.lineTo(q.sx, q.sy); }
      ctx.stroke();
    }
    // titik cahaya yang mengalir pelan pada sebagian ikatan
    for (const b of bondsOut) {
      if (!b.pulse) continue;
      const k = (t * .00018 + b.ph) % 1, p = b.p, q = b.q, f = (p.f + q.f) / 2;
      const x = p.sx + (q.sx - p.sx) * k, y = p.sy + (q.sy - p.sy) * k, r = 7 * f * S;
      ctx.globalAlpha = depthAlpha((p.sz + q.sz) / 2) * (glow ? .9 : .5);
      ctx.drawImage(halo.bond, x - r, y - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';

    // atom: urut dari yang terjauh agar yang dekat menimpa
    atomsOut.sort((a, b) => b.sz - a.sz);
    for (const a of atomsOut) {
      const r = a.r * a.f, al = depthAlpha(a.sz);
      if (glow) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = al * .5; const hr = r * 2.6; ctx.drawImage(halo[a.el], a.sx - hr, a.sy - hr, hr * 2, hr * 2); ctx.globalCompositeOperation = 'source-over'; }
      ctx.globalAlpha = al;
      ctx.drawImage(spr[a.el], a.sx - r, a.sy - r, r * 2, r * 2);
      if (a.el !== 'H' && r > 8.5) {                         // simbol unsur hanya pada atom yang cukup besar
        ctx.globalAlpha = al * .85; ctx.fillStyle = a.el === 'C' && !glow ? '#fff' : '#06131f';
        ctx.font = `700 ${Math.round(r * .95)}px "Space Grotesk", Inter, sans-serif`;
        ctx.fillText(a.el, a.sx, a.sy + r * .06);
      }
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- 7) Loop & siklus hidup ---------- */
  function tick(t) {
    raf = requestAnimationFrame(tick);
    const far = scrollY > H * .9;                              // di bawah hero → 30 FPS cukup
    const dt = t - last;
    if (dt < (far ? 32 : 15)) return;
    last = t;
    frame(t, Math.min(dt, 50));
    fpsSum += dt; fpsN++;
    if (fpsN >= 90) {                                          // kualitas adaptif (maks. 2x turun)
      if (fpsSum / fpsN > (far ? 50 : 34) && downgrades < 2) { downgrades++; quality *= .7; build(); }
      fpsSum = 0; fpsN = 0;
    }
  }
  const start = () => { if (!raf && started && !reduce && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  // canvas penuh di hero, makin samar saat scroll agar teks tetap terbaca
  function fadeByScroll() {
    scrollY = window.scrollY;
    cv.style.opacity = (1 - clamp(scrollY / (H * .9), 0, 1) * .66).toFixed(2);
  }

  readTheme(); resize();
  if (reduce) frame(1500, 16);
  window.addEventListener('themechange', () => { readTheme(); if (reduce) frame(1500, 16); });
  let rt, lastW = W, lastH = H;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {                                    // abaikan perubahan kecil (address bar HP)
      if (window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 150) { lastW = window.innerWidth; lastH = window.innerHeight; resize(); if (reduce) frame(1500, 16); }
    }, 200);
  });
  window.addEventListener('scroll', fadeByScroll, { passive: true });
  window.addEventListener('pointermove', e => { tx = e.clientX / window.innerWidth - .5; ty = e.clientY / window.innerHeight - .5; }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  onSiteReady(() => { started = true; fadeByScroll(); start(); });
})();

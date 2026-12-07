/* ================================================================
   INTERAKSI — progress scroll, tombol kembali ke atas, progress timeline,
   kursor interaktif, tombol magnetik, kartu tilt 3D + sorotan cahaya,
   penghitung angka. Semua listener dipasang sekali (tidak menumpuk),
   scroll dibatasi lewat requestAnimationFrame, dan efek gerak dimatikan
   bila prefers-reduced-motion aktif.
   ================================================================ */
(function () {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- 1) Scroll: progress bar, back-to-top, timeline ---------- */
  const bar = document.getElementById('scroll-progress');
  const toTop = document.getElementById('to-top');
  const tl = document.getElementById('timeline');
  const tlItems = tl ? [...tl.querySelectorAll('.tl-item')] : [];
  let ticking = false;

  function onScroll() {
    ticking = false;
    const doc = document.documentElement, vh = window.innerHeight;
    const max = Math.max(1, doc.scrollHeight - vh), p = clamp(window.scrollY / max, 0, 1);
    if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (toTop) { toTop.classList.toggle('show', window.scrollY > vh * .8); toTop.style.setProperty('--p', (p * 100).toFixed(1)); }
    if (tl) {                                                // garis timeline "terisi" mengikuti scroll
      const r = tl.getBoundingClientRect(), mark = vh * .6;
      tl.style.setProperty('--tl', clamp((mark - r.top) / r.height, 0, 1).toFixed(4));
      tlItems.forEach(it => it.classList.toggle('reached', it.querySelector('.tl-dot').getBoundingClientRect().top + 20 < mark));
    }
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---------- 2) Penghitung angka (statistik) ---------- */
  const counters = [...document.querySelectorAll('[data-count]')];
  function runCount(el) {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1100;
    (function step(now) {
      const k = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  if (!reduce && 'IntersectionObserver' in window) {
    counters.forEach(c => { c.textContent = '0'; });
    const cio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); } }), { threshold: .6 });
    counters.forEach(c => cio.observe(c));
  }

  /* ---------- 3) Hanya perangkat dengan mouse & tanpa reduced-motion ---------- */
  if (!finePointer || reduce) return;

  /* 3a) Kursor interaktif: cincin mengikuti dengan lembut; kursor asli tetap ada */
  const ring = document.querySelector('.cursor-ring'), dot = document.querySelector('.cursor-dot');
  if (ring && dot) {
    document.documentElement.classList.add('has-cursor');
    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0;
    const HOVER = 'a, button, input, textarea, .card-hover, .pt-cell, [data-magnetic]';
    const loop = () => {
      rx += (mx - rx) * .18; ry += (my - ry) * .18;
      ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      raf = (Math.abs(mx - rx) > .1 || Math.abs(my - ry) > .1) ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      ring.classList.toggle('hover', !!e.target.closest(HOVER));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    window.addEventListener('pointerdown', () => ring.classList.add('down'));
    window.addEventListener('pointerup', () => ring.classList.remove('down'));
    document.addEventListener('mouseleave', () => document.documentElement.classList.add('cursor-hidden'));
    document.addEventListener('mouseenter', () => document.documentElement.classList.remove('cursor-hidden'));
  }

  /* 3b) Tombol magnetik */
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * .22, y = (e.clientY - (r.top + r.height / 2)) * .3;
      el.style.transform = 'translate(' + clamp(x, -9, 9).toFixed(1) + 'px,' + clamp(y, -7, 7).toFixed(1) + 'px)';
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* 3c) Sorotan cahaya pada kartu + tilt 3D */
  let pending = null, f = 0;
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    pending = e;
    if (!f) f = requestAnimationFrame(() => {
      f = 0;
      const card = pending.target.closest && pending.target.closest('.card-hover');
      if (!card) return;
      const r = card.getBoundingClientRect(), px = (pending.clientX - r.left) / r.width, py = (pending.clientY - r.top) / r.height;
      card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      if (card.classList.contains('tilt') && card.classList.contains('in')) {
        card.style.transitionDelay = '0ms';
        card.style.transition = 'transform .12s ease-out, border-color .35s ease, box-shadow .45s ease, opacity .9s ease';
        card.style.transform = 'perspective(900px) rotateX(' + ((.5 - py) * 8).toFixed(2) + 'deg) rotateY(' + ((px - .5) * 10).toFixed(2) + 'deg) translateY(-6px)';
      }
    });
  }, { passive: true });
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('pointerleave', () => {
      card.style.transition = 'transform .6s cubic-bezier(.2,.7,.2,1), border-color .35s ease, box-shadow .45s ease, opacity .9s ease';
      card.style.transform = '';
    });
  });
})();

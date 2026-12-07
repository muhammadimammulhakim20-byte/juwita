/* Logika loading: bar jalan halus, tunggu halaman benar-benar selesai dimuat,
   lalu loader memudar dan mengirim event "siteready" (memulai typewriter & animasi lain). */
(function () {
  var L = document.getElementById('loader'), bar = document.getElementById('loader-bar'), pct = document.getElementById('loader-pct');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN = reduce ? 500 : 2300;            // durasi minimum loading (ms) — ubah sesuka hati
  var p = 0, loaded = document.readyState === 'complete', done = false, t0 = performance.now();
  window.siteIsReady = false;
  window.onSiteReady = function (fn) { window.siteIsReady ? fn() : window.addEventListener('siteready', fn, { once: true }); };
  window.addEventListener('load', function () { loaded = true; });
  setTimeout(function () { loaded = true; }, 7000);   // jaga-jaga kalau koneksi lambat
  function finish() {
    if (done) return; done = true;
    L.classList.add('out'); document.body.classList.remove('loading');
    setTimeout(function () { window.siteIsReady = true; window.dispatchEvent(new Event('siteready')); }, 450);
    setTimeout(function () { L.remove(); }, 1300);
  }
  function step(now) {
    var target = Math.min((now - t0) / MIN, 1) * 100;
    if (!loaded) target = Math.min(target, 92);
    p += (target - p) * 0.1;
    if (target >= 100 && p > 99.3) p = 100;
    bar.style.transform = 'scaleX(' + (p / 100) + ')';
    pct.textContent = Math.round(p);
    p >= 100 ? finish() : requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();

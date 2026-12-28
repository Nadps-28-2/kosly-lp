/* Kosly landing page */

/* 1. Terapkan tema tersimpan sedini mungkin (dipanggil di <head>) agar tidak berkedip */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    if (localStorage.getItem('kosly-theme') === 'dark') root.classList.add('dark');
  } catch (e) {}
})();

document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* 2. Ganti tema terang/gelap (tombol navbar dan drawer) */
  $$('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dark = root.classList.toggle('dark');
      try { localStorage.setItem('kosly-theme', dark ? 'dark' : 'light'); } catch (e) {}
      document.dispatchEvent(new CustomEvent('kosly-theme-change'));
    });
  });

  /* 3. Navbar transparan di puncak, solid saat scroll >= 24px */
  var header = $('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY >= 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 4. Drawer mobile */
  var drawer = $('#drawer'), openBtn = $('#menu-open');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
  $$('[data-drawer-close]').forEach(function (el) { el.addEventListener('click', function () { setDrawer(false); }); });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) { if (e.matches) setDrawer(false); });

  /* 5. Tab pratinjau dashboard */
  var tabs = $$('[data-tab]'), panels = $$('[data-tab-panel]');
  function showTab(id) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.tab === id ? 'true' : 'false'); });
    panels.forEach(function (p) { p.hidden = p.dataset.tabPanel !== id; });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { showTab(t.dataset.tab); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return;
      var next = tabs[(n + tabs.length) % tabs.length];
      next.focus(); showTab(next.dataset.tab);
    });
  });

  /* 6. Scroll reveal kartu fitur (berurutan sedikit) */
  var items = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, idx = items.indexOf(el) % 3;
        el.style.transitionDelay = idx * 80 + 'ms';
        el.classList.add('is-visible');
        setTimeout(function () { el.style.transitionDelay = ''; }, 700);
        io.unobserve(el);
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 7. FAQ: animasi buka/tutup halus pada <details> */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('details').forEach(function (d) {
    var sum = $('summary', d), anim = null;
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (reduce || !d.animate) { d.open = !d.open; return; }
      if (anim) anim.cancel();
      var start = d.offsetHeight, opening = !d.open, end;
      if (opening) { d.open = true; end = d.offsetHeight; }
      else { end = sum.offsetHeight + parseFloat(getComputedStyle(d).paddingTop) + parseFloat(getComputedStyle(d).paddingBottom); }
      anim = d.animate({ height: [start + 'px', end + 'px'] }, { duration: 280, easing: 'ease' });
      anim.onfinish = function () { d.open = opening; anim = null; d.style.height = ''; };
      anim.oncancel = function () { anim = null; };
    });
  });

  /* 8. Modal Syarat & Ketentuan / Kebijakan Privasi */
  var lastFocus = null;
  function closeModals() {
    $$('.modal').forEach(function (m) { m.hidden = true; });
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  $$('[data-modal-open]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var m = $('#modal-' + a.dataset.modalOpen);
      if (!m) return;
      e.preventDefault(); lastFocus = a; m.hidden = false;
      document.body.style.overflow = 'hidden';
      var c = $('[data-modal-close][aria-label]', m); if (c) c.focus();
    });
  });
  $$('[data-modal-close]').forEach(function (el) { el.addEventListener('click', closeModals); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeModals(); setDrawer(false);
  });

  /* 9. Tombol salin + toast "Tersalin" */
  var toast = $('#toast'), timer;
  function showToast() {
    if (!toast) return;
    toast.classList.add('is-show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('is-show'); }, 1800);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); }
      document.body.removeChild(ta);
    });
  }
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () { copyText(b.dataset.copy).then(showToast).catch(function () {}); });
  });

  /* 10. Vanta FOG pada hero: statis saat hemat baterai/dikurangi gerak */
  (function initHeroVanta() {
    var hero = $('#hero'), target = $('#hero-vanta');
    if (!hero || !target) return;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var mobile = window.matchMedia('(max-width: 767px)');
    var effect = null;
    var videoPlaying = false;

    function hasWebGL() {
      try {
        var canvas = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      } catch (e) { return false; }
    }

    function destroyEffect() {
      if (effect && typeof effect.destroy === 'function') effect.destroy();
      effect = null;
    }

    function startEffect() {
      if (effect || reduceMotion.matches || mobile.matches || document.visibilityState !== 'visible') return;
      if (!hasWebGL() || !window.THREE || !window.VANTA || !window.VANTA.FOG) {
        hero.classList.add('vanta-fallback');
        return;
      }
      try {
        effect = window.VANTA.FOG({
          el: target,
          mouseControls: false,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          highlightColor: root.classList.contains('dark') ? 0x84D6B9 : 0xB9E6D5,
          midtoneColor: 0x198764,
          lowlightColor: root.classList.contains('dark') ? 0x0B1712 : 0xEAF4EF,
          baseColor: root.classList.contains('dark') ? 0x070B09 : 0xF9FAF9,
          blurFactor: .55,
          speed: .55,
          zoom: .85
        });
      } catch (e) {
        destroyEffect();
        hero.classList.add('vanta-fallback');
      }
    }

    function syncEffect() {
      if (reduceMotion.matches || mobile.matches || document.visibilityState !== 'visible' || videoPlaying) {
        destroyEffect();
        hero.classList.add('vanta-fallback');
      } else {
        hero.classList.remove('vanta-fallback');
        startEffect();
      }
    }

    document.addEventListener('visibilitychange', syncEffect);
    mobile.addEventListener('change', syncEffect);
    reduceMotion.addEventListener('change', syncEffect);
    document.addEventListener('kosly:video-state', function (event) {
      videoPlaying = !!(event.detail && event.detail.playing);
      syncEffect();
    });
    document.addEventListener('kosly-theme-change', function () {
      destroyEffect();
      syncEffect();
    });
    syncEffect();
  })();

  /* 11. Video.js walkthrough & chapter jump */
  (function initWalkthrough() {
    var video = $('#kosly-walkthrough');
    if (!video || !window.videojs) return;
    var player = window.videojs(video, { preload: 'none', fluid: true, responsive: true });
    player.on('play', function () { document.dispatchEvent(new CustomEvent('kosly:video-state', { detail: { playing: true } })); });
    player.on('pause', function () { document.dispatchEvent(new CustomEvent('kosly:video-state', { detail: { playing: false } })); });
    player.on('ended', function () { document.dispatchEvent(new CustomEvent('kosly:video-state', { detail: { playing: false } })); });
    $$('[data-video-chapter]').forEach(function (button) {
      button.addEventListener('click', function () {
        var seconds = Number(button.dataset.videoChapter || 0);
        var seekAndPlay = function () {
          player.currentTime(seconds);
          if (typeof player.play === 'function') player.play();
        };
        if (player.readyState() > 0) seekAndPlay();
        else player.one('loadedmetadata', seekAndPlay);
      });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState !== 'visible' && !player.paused()) player.pause();
    });
  })();
});

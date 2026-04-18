/**
 * Simple loader: bar + % go to 100%, then fade out. Uses setInterval (reliable on Webflow).
 */
(function () {
  'use strict';

  var CONFIG = {
    FILL_DURATION_MS: 1800,
    HOLD_AT_100_MS: 250,
    FADE_MS: 400,
    TICK_MS: 32,
    RUN_ONLY_ON_HOME: true,
    HOME_PATHNAMES: ['/', '/index.html'],
  };

  function normalizePathname() {
    var p = location.pathname || '/';
    if (p !== '/' && p.length > 1 && p.slice(-1) === '/') {
      p = p.slice(0, -1);
    }
    return p || '/';
  }

  function isHomePath() {
    if (!CONFIG.RUN_ONLY_ON_HOME) return true;
    var current = normalizePathname().toLowerCase();
    var list = CONFIG.HOME_PATHNAMES;
    for (var i = 0; i < list.length; i++) {
      var allowed = list[i];
      if (typeof allowed !== 'string') continue;
      var a = allowed.charAt(0) === '/' ? allowed : '/' + allowed;
      if (a !== '/' && a.length > 1 && a.slice(-1) === '/') {
        a = a.slice(0, -1);
      }
      if (current === a.toLowerCase()) return true;
    }
    return false;
  }

  if (!isHomePath()) return;

  /** One run per full page load (new navigation clears `window`). Blocks duplicate embeds / re-entry. */
  if (window.__HPL_INIT__) return;
  window.__HPL_INIT__ = true;

  function buildOverlay() {
    var root = document.createElement('div');
    root.id = 'honest-page-loader';
    root.setAttribute('role', 'status');
    root.setAttribute('aria-busy', 'true');
    root.innerHTML =
      '<div class="hpl__inner">' +
      '<div class="hpl__percent"><span class="hpl__value" id="hpl-loader-pct" aria-live="polite">1</span><span class="hpl__suffix">%</span></div>' +
      '<p class="hpl__hint">Loading</p>' +
      '</div>' +
      '<div class="hpl__bar-wrap" aria-hidden="true"><div class="hpl__bar" id="hpl-loader-bar"></div></div>';
    return root;
  }

  function whenBodyReady(fn) {
    var fired = false;
    var mo = null;
    function cleanup() {
      document.removeEventListener('DOMContentLoaded', onDC);
      if (mo) {
        try {
          mo.disconnect();
        } catch (e) {}
        mo = null;
      }
    }
    function run() {
      if (fired || !document.body) return;
      fired = true;
      cleanup();
      fn();
    }
    function onDC() {
      run();
    }
    if (document.body) {
      run();
      return;
    }
    mo = new MutationObserver(function () {
      if (document.body) run();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', onDC, false);
  }

  var removed = false;
  var tickTimer = 0;
  var safetyTimer = 0;
  var overlay;
  var valueEl;
  var barEl;
  var bodyPrevOverflow = '';
  var t0 = 0;

  function applyProgressUI(n) {
    var s = String(Math.max(0, Math.min(100, n)));
    if (valueEl) valueEl.textContent = s;
    if (barEl) barEl.style.width = s + '%';
  }

  function tearDown() {
    if (removed) return;
    removed = true;
    if (tickTimer) {
      window.clearInterval(tickTimer);
      tickTimer = 0;
    }
    if (safetyTimer) {
      window.clearTimeout(safetyTimer);
      safetyTimer = 0;
    }
    if (!overlay || !overlay.parentNode) {
      document.body.style.overflow = bodyPrevOverflow;
      return;
    }
    var fade = CONFIG.FADE_MS + 'ms';
    overlay.style.transitionProperty = 'opacity';
    overlay.style.transitionDuration = fade;
    overlay.style.transitionTimingFunction = 'ease-out';
    overlay.classList.add('is-done');
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (overlay && overlay.parentNode) {
          overlay.style.opacity = '0';
        }
      });
    });
    window.setTimeout(function () {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      document.body.style.overflow = bodyPrevOverflow;
    }, CONFIG.FADE_MS + 80);
  }

  function easeOutQuad(t) {
    return 1 - (1 - t) * (1 - t);
  }

  function tick() {
    if (removed) return;
    var elapsed = Date.now() - t0;
    var fill = CONFIG.FILL_DURATION_MS;
    var hold = CONFIG.HOLD_AT_100_MS;

    if (elapsed < fill) {
      var p = easeOutQuad(elapsed / fill);
      var v = 1 + p * 99;
      applyProgressUI(Math.min(99, Math.floor(v)));
    } else if (elapsed < fill + hold) {
      applyProgressUI(100);
    } else {
      applyProgressUI(100);
      tearDown();
    }
  }

  whenBodyReady(function () {
    overlay = buildOverlay();
    bodyPrevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.insertBefore(overlay, document.body.firstChild);
    valueEl = overlay.querySelector('#hpl-loader-pct') || overlay.querySelector('.hpl__value');
    barEl = overlay.querySelector('#hpl-loader-bar') || overlay.querySelector('.hpl__bar');
    t0 = Date.now();
    tickTimer = window.setInterval(tick, CONFIG.TICK_MS);
    tick();
    var maxMs = CONFIG.FILL_DURATION_MS + CONFIG.HOLD_AT_100_MS + CONFIG.FADE_MS + 2000;
    safetyTimer = window.setTimeout(function () {
      safetyTimer = 0;
      if (!removed) tearDown();
    }, maxMs);
  });
})();

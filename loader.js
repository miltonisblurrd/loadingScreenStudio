(function () {
  if (window.__HPL__) return;
  window.__HPL__ = 1;
  var pl = ((location.pathname || '/').replace(/\/+$/, '') || '/').toLowerCase();
  if (pl !== '/' && pl !== '/index.html') return;

  var FILL = 1800;
  var HOLD = 250;
  var FADE = 400;

  function init() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }
    var el = document.createElement('div');
    el.id = 'hpl';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-busy', 'true');
    el.innerHTML =
      '<div class="hpl__in"><div class="hpl__n"><span id="hpl-n">1</span>%</div>' +
      '<p class="hpl__t">Loading</p></div>' +
      '<div class="hpl__b"><div id="hpl-bf"></div></div>';
    document.body.insertBefore(el, document.body.firstChild);
    document.body.style.overflow = 'hidden';
    var n = document.getElementById('hpl-n');
    var b = document.getElementById('hpl-bf');
    var t0 = Date.now();
    function tick() {
      var e = Date.now() - t0;
      var r = Math.min(1, e / FILL);
      var q = 1 - (1 - r) * (1 - r);
      var v = Math.min(99, Math.floor(1 + q * 99));
      if (r < 1) {
        n.textContent = String(v);
        b.style.width = v + '%';
        requestAnimationFrame(tick);
      } else {
        n.textContent = '100';
        b.style.width = '100%';
        setTimeout(function () {
          el.classList.add('is-done');
          setTimeout(function () {
            el.remove();
            document.body.style.overflow = '';
          }, FADE);
        }, HOLD);
      }
    }
    requestAnimationFrame(tick);
  }
  init();
})();

/* ===========================================================================
   Untangle — core behaviors (collapse threads, helpful counter, theme).
   Self-contained, no dependencies. Inlined into generated explainers.
   =========================================================================== */
(function () {
  var thread = document.querySelector('.thread');

  /* Collapse a message + its replies. Triggered by the chevron or the spine line. */
  function toggle(msg) {
    var collapsed = msg.classList.toggle('collapsed');
    var chev = msg.querySelector(':scope > .msg-main > .msg-head > .chev');
    if (chev) {
      chev.textContent = collapsed ? '[+]' : '[–]';
      chev.setAttribute('aria-expanded', String(!collapsed));
    }
  }

  if (thread) {
    thread.addEventListener('click', function (e) {
      var t = e.target;

      if (t.classList.contains('chev') || t.classList.contains('line')) {
        var msg = t.closest('.msg');
        if (msg) { toggle(msg); e.preventDefault(); }
        return;
      }

      /* "helpful 💡" counter — toggles a personal +1 (no server, session only). */
      var helped = t.closest('.helped');
      if (helped) {
        var b = helped.querySelector('b');
        var base = parseInt(helped.dataset.count || '0', 10);
        var on = helped.classList.toggle('on');
        b.textContent = base + (on ? 1 : 0);
      }
    });

    /* keyboard: Enter/Space on a focused chevron */
    thread.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('chev')) {
        var msg = e.target.closest('.msg');
        if (msg) { toggle(msg); e.preventDefault(); }
      }
    });
  }

  /* Theme toggle (dark <-> light) */
  var btn = document.getElementById('themeBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      var root = document.documentElement;
      var light = root.getAttribute('data-theme') === 'light';
      root.setAttribute('data-theme', light ? 'dark' : 'light');
      btn.textContent = light ? 'Light mode' : 'Dark mode';
    });
  }
})();

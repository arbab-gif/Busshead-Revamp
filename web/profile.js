(function () {
  // ---- Theme ----
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    root.style.colorScheme = t;
    toggle.textContent = t === 'dark' ? 'Light' : 'Dark';
  }
  setTheme(localStorage.getItem('bussit:theme') || 'light');
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('bussit:theme', next);
    setTheme(next);
  });

  // ---- Status bar: white over the cover, normal ink once past it ----
  var scrollEl = document.getElementById('scroll');
  var statusBar = document.getElementById('statusBar');
  var coverEl = document.querySelector('.p-cover');
  function syncStatus() {
    var threshold = coverEl.offsetHeight - statusBar.offsetHeight;
    statusBar.classList.toggle('past-cover', scrollEl.scrollTop >= threshold);
  }
  scrollEl.addEventListener('scroll', syncStatus, { passive: true });
  syncStatus();

  // ---- Profile tabs ----
  var tabs = Array.from(document.querySelectorAll('.p-tab'));
  var panels = Array.from(document.querySelectorAll('.p-panel'));
  var ink = document.getElementById('tabInk');

  function selectTab(name) {
    tabs.forEach(function (t, i) {
      var on = t.dataset.tab === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        ink.style.width = (100 / tabs.length) + '%';
        ink.style.transform = 'translateX(' + (i * 100) + '%)';
      }
    });
    panels.forEach(function (p) { p.hidden = p.dataset.panel !== name; });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { selectTab(t.dataset.tab); });
  });
  selectTab('posts');

  // ---- Action rows (same behaviour as the feed) ----
  document.querySelectorAll('.actions').forEach(function (row) {
    var like = row.querySelector('[data-toggle="like"]');
    var dislike = row.querySelector('[data-toggle="dislike"]');

    function bump(btn, delta) {
      var el = btn.querySelector('.count');
      if (!el) return;
      el.textContent = Math.max(0, parseInt(el.textContent, 10) + delta);
    }
    function vote(btn, other) {
      var wasOn = btn.classList.contains('on');
      if (other && other.classList.contains('on')) { other.classList.remove('on'); bump(other, -1); }
      btn.classList.toggle('on', !wasOn);
      bump(btn, wasOn ? -1 : 1);
    }
    if (like) like.addEventListener('click', function () { vote(like, dislike); });
    if (dislike) dislike.addEventListener('click', function () { vote(dislike, like); });

    var save = row.querySelector('[data-toggle="save"]');
    if (save) save.addEventListener('click', function () { save.classList.toggle('on'); });
  });

  // ---- Inline "…more" ----
  function syncMore() {
    document.querySelectorAll('.post-copy').forEach(function (wrap) {
      var body = wrap.querySelector('.post-body');
      var btn = wrap.querySelector('.more-inline');
      if (!body || !btn) return;
      if (wrap.closest('.post').classList.contains('expanded')) { btn.hidden = true; return; }
      btn.hidden = body.scrollHeight <= body.clientHeight + 1;
    });
  }
  document.querySelectorAll('.more-inline').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.closest('.post').classList.add('expanded');
      btn.hidden = true;
    });
  });
  syncMore();
  window.addEventListener('resize', syncMore);
  window.addEventListener('load', syncMore);
})();

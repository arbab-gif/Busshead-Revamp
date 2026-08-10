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

  // ---- Action row: like / dislike are mutually exclusive, save is independent ----
  document.querySelectorAll('.actions').forEach(function (row) {
    var like = row.querySelector('[data-toggle="like"]');
    var dislike = row.querySelector('[data-toggle="dislike"]');

    function bumpCount(btn, delta) {
      var el = btn.querySelector('.count');
      if (!el) return;
      el.textContent = Math.max(0, parseInt(el.textContent, 10) + delta);
    }

    function vote(btn, other) {
      var wasOn = btn.classList.contains('on');
      if (other && other.classList.contains('on')) {
        other.classList.remove('on');
        bumpCount(other, -1);
      }
      btn.classList.toggle('on', !wasOn);
      bumpCount(btn, wasOn ? -1 : 1);
    }

    if (like) like.addEventListener('click', function () { vote(like, dislike); });
    if (dislike) dislike.addEventListener('click', function () { vote(dislike, like); });

    var save = row.querySelector('[data-toggle="save"]');
    if (save) save.addEventListener('click', function () { save.classList.toggle('on'); });
  });

  // ---- Inline "…more": only shown when the copy actually overflows 2 lines ----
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

  // ---- Dock tabs ----
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('on'); });
      tab.classList.add('on');
    });
  });

  // ---- Viewers sheet: who saw the ad ----
  var viewers = [
    { name: 'Zack Morrison', sub: 'Wholesaler', img: 'assets/story1.png', following: true },
    { name: 'Allis Bennett', sub: 'Retail partner', img: 'assets/story2.png', following: false },
    { name: 'Amara Osei', sub: 'Wholesaler', img: 'assets/me.png', following: true },
    { name: 'William Jackson', sub: 'Wholesaler', img: 'assets/avatar1.png', following: false },
    { name: 'Dani Okafor', sub: 'Shop owner', img: 'assets/story2.png', following: false },
    { name: 'Tobi Adeyemi', sub: 'Community', img: 'assets/story1.png', following: true },
    { name: 'Marcus Reed', sub: 'Retail partner', img: 'assets/me.png', following: false },
    { name: 'Nia Campbell', sub: 'Community', img: 'assets/avatar1.png', following: false }
  ];

  var viewersSheet = document.getElementById('viewersSheet');
  var viewersBackdrop = document.getElementById('viewersBackdrop');
  var viewersList = document.getElementById('viewersList');

  function buildViewers() {
    if (viewersList.childElementCount) return;
    viewers.forEach(function (v) {
      var row = document.createElement('div');
      row.className = 'viewer';
      row.innerHTML =
        '<span class="viewer-avatar"><img src="' + v.img + '" alt=""></span>' +
        '<span class="viewer-who"><span class="viewer-name">' + v.name + '</span>' +
        '<span class="viewer-sub">' + v.sub + '</span></span>';

      var btn = document.createElement('button');
      btn.className = 'viewer-follow' + (v.following ? ' following' : '');
      btn.textContent = v.following ? 'Following' : 'Follow';
      btn.addEventListener('click', function () {
        var now = btn.classList.toggle('following');
        btn.textContent = now ? 'Following' : 'Follow';
      });
      row.appendChild(btn);
      viewersList.appendChild(row);
    });
    // name/sub are spans inside a span — make them stack
    viewersList.querySelectorAll('.viewer-name, .viewer-sub').forEach(function (el) {
      el.style.display = 'block';
    });
  }

  function openViewers() {
    buildViewers();
    viewersSheet.classList.add('open');
    viewersBackdrop.classList.add('open');
    viewersSheet.setAttribute('aria-hidden', 'false');
  }
  function closeViewers() {
    viewersSheet.classList.remove('open');
    viewersBackdrop.classList.remove('open');
    viewersSheet.setAttribute('aria-hidden', 'true');
  }

  var adReach = document.getElementById('adReach');
  if (adReach) adReach.addEventListener('click', openViewers);
  document.getElementById('viewersClose').addEventListener('click', closeViewers);
  viewersBackdrop.addEventListener('click', closeViewers);

  // ---- Create actions: speed dial ----
  var dial = document.getElementById('speedDial');
  var backdrop = document.getElementById('dialBackdrop');
  var fab = document.getElementById('fab');

  function openSheet() {
    dial.classList.add('open');
    backdrop.classList.add('open');
    fab.classList.add('open');
    fab.setAttribute('aria-label', 'Close create menu');
  }
  function closeSheet() {
    dial.classList.remove('open');
    backdrop.classList.remove('open');
    fab.classList.remove('open');
    fab.setAttribute('aria-label', 'Create');
  }
  fab.addEventListener('click', function () {
    if (dial.classList.contains('open')) closeSheet(); else openSheet();
  });
  backdrop.addEventListener('click', closeSheet);

  document.querySelectorAll('.dial-item').forEach(function (item) {
    item.addEventListener('click', function () {
      closeSheet();
      if (item.dataset.action === 'Post') setTimeout(openComposer, 200);
    });
  });

  // ---- Composer ----
  var composer = document.getElementById('composer');
  var input = document.getElementById('composerInput');
  var postBtn = document.getElementById('postBtn');
  var grid = document.getElementById('mediaGrid');
  var media = [];

  function syncPostBtn() {
    postBtn.disabled = input.value.trim().length === 0 && media.length === 0;
  }

  function renderMedia() {
    grid.innerHTML = '';
    media.forEach(function (m, i) {
      var tile = document.createElement('div');
      tile.className = 'media-tile';

      var img = document.createElement('img');
      img.src = m.src;
      img.alt = '';
      tile.appendChild(img);

      if (m.kind === 'video') {
        var kind = document.createElement('span');
        kind.className = 'media-kind';
        kind.textContent = 'VIDEO';
        tile.appendChild(kind);
      }

      var rm = document.createElement('button');
      rm.className = 'media-remove';
      rm.setAttribute('aria-label', 'Remove attachment');
      rm.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      rm.addEventListener('click', function () {
        media.splice(i, 1);
        renderMedia();
        syncPostBtn();
      });
      tile.appendChild(rm);

      grid.appendChild(tile);
    });
  }

  function openComposer() {
    composer.classList.add('open');
    composer.setAttribute('aria-hidden', 'false');
    setTimeout(function () { input.focus(); }, 260);
  }
  function closeComposer() {
    composer.classList.remove('open');
    composer.setAttribute('aria-hidden', 'true');
    input.value = '';
    media = [];
    renderMedia();
    syncPostBtn();
  }

  document.getElementById('composerClose').addEventListener('click', closeComposer);
  input.addEventListener('input', syncPostBtn);

  // Stand-in picker: the native sheet isn't reproducible on the web
  var samples = { photo: ['assets/post1.png', 'assets/post2.png'], video: ['assets/post2.png'] };
  document.querySelectorAll('.attach').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.dataset.attach;
      var pool = samples[kind];
      media.push({ src: pool[media.length % pool.length], kind: kind });
      renderMedia();
      syncPostBtn();
    });
  });

  postBtn.addEventListener('click', closeComposer);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (composer.classList.contains('open')) closeComposer();
    else if (viewersSheet.classList.contains('open')) closeViewers();
    else closeSheet();
  });
})();

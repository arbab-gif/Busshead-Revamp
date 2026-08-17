(function () {

  // ---- Verified badge ----
  var VERIFIED = ['Busshead Grabba', 'Amara Osei', 'Zack Morrison'];
  function isVerified(name) { return VERIFIED.indexOf(name) !== -1; }
  function badgeHTML() {
    return '<svg class="verified" width="15" height="15" viewBox="0 0 24 24" role="img" aria-label="Verified">' +
      '<path fill="#1d9bf0" d="M12 1.5l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.3 2.9 1.3 2.9-2.8 1.6-.9 3.1-3.2-.3L12 22.5l-2.4-2.1-3.2.3-.9-3.1L2.7 16l1.3-2.9L2.7 10.2 5.5 8.6l.9-3.1 3.2.3z"/>' +
      '<path fill="#fff" d="M10.6 15.4 7.5 12.3l1.35-1.35 1.75 1.75 4.05-4.05L16 10z"/></svg>';
  }
  function withBadge(el, name) { if (isVerified(name)) el.insertAdjacentHTML('beforeend', badgeHTML()); return el; }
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

  // ---- Whose profile is this? ----
  // No ?user= means it's yours; anything else renders that person and swaps the actions.
  var PEOPLE = {
    williamjackson: { name: 'William Jackson', handle: 'williamjackson', img: 'assets/avatar1.png',
      bio: 'Stocking Busshead minis since day one. Drops every Friday — ask me anything about the collection.',
      followers: '1,248', following: '340' },
    amaraosei: { name: 'Amara Osei', handle: 'amaraosei', img: 'assets/me.png',
      bio: 'Fashion and lifestyle. Reviewing every drop before it sells out.',
      followers: '4,910', following: '212' },
    tobiadeyemi: { name: 'Tobi Adeyemi', handle: 'tobiadeyemi', img: 'assets/avatar1.png',
      bio: 'Here for the restocks. Ask me where to find the minis.',
      followers: '386', following: '921' },
    daniokafor: { name: 'Dani Okafor', handle: 'daniokafor', img: 'assets/story2.png',
      bio: 'Corner shop in Peckham. New stock in every Thursday morning.',
      followers: '2,077', following: '148' },
    zackmorrison: { name: 'Zack Morrison', handle: 'zackmorrison', img: 'assets/story1.png',
      bio: 'Bulk orders and trade enquiries. DMs open.',
      followers: '812', following: '405' }
  };

  // Accept ?user= or #user= — the hash survives hosts that drop query strings
  var slug = new URLSearchParams(location.search).get('user')
          || (location.hash.match(/user=([a-z]+)/) || [])[1];
  var person = slug ? PEOPLE[slug] : null;
  var isOwnProfile = !person;

  if (person) {
    document.querySelector('.p-name').textContent = person.name;
    withBadge(document.querySelector('.p-name'), person.name);
    document.querySelector('.p-bio').textContent = person.bio;
    document.querySelector('.p-avatar img').src = person.img;
    document.title = 'Bussit — ' + person.name;

    var stats = document.querySelectorAll('.p-stat-n');
    if (stats[0]) stats[0].textContent = person.followers;
    if (stats[1]) stats[1].textContent = person.following;

    // Someone else's profile: Follow / Message, not Edit profile / Share
    var actions = document.querySelector('.p-actions');
    actions.innerHTML =
      '<button class="p-btn follow-btn" id="followBtn">Follow</button>' +
      '<button class="p-btn secondary" id="messageBtn">Message</button>';

    var followBtn = document.getElementById('followBtn');
    followBtn.addEventListener('click', function () {
      var now = followBtn.classList.toggle('following');
      followBtn.textContent = now ? 'Following' : 'Follow';
    });
    // A pushed screen needs a way back; your own profile is a dock destination and doesn't
    var back = document.createElement('button');
    back.className = 'icon-btn';
    back.setAttribute('aria-label', 'Back');
    back.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#i-back"/></svg>';
    back.addEventListener('click', function () { history.length > 1 ? history.back() : (location.href = 'community.html'); });
    var bar = document.querySelector('.p-topbar');
    bar.classList.add('has-back');
    bar.insertBefore(back, bar.firstChild);

    // Someone else's profile is a pushed screen, not a tab destination — no bottom nav
    var dock = document.querySelector('.dock-row');
    var dockWrap = document.querySelector('.dock-wrap');
    var homeBar = document.querySelector('.home-indicator');
    if (dock) dock.remove();
    if (dockWrap) dockWrap.remove();
    if (homeBar) homeBar.remove();
    var scroller = document.getElementById('scroll');
    if (scroller) scroller.style.paddingBottom = '32px';

    document.getElementById('messageBtn').addEventListener('click', function () {
      var t = document.getElementById('toast');
      if (!t) return;
      t.textContent = 'Messages are not built yet';
      t.classList.add('show');
      setTimeout(function () { t.classList.remove('show'); }, 1800);
    });
  }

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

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

  // ---- Toast ----
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }

  // kind: like | comment | follow | mention | reel
  var GROUPS = [
    { label: 'Today', early: false, items: [
      { who: 'Zack Morrison',   img: 'assets/story1.png',  kind: 'like',    text: 'liked your post.',                         when: '12h', unread: true,  thumb: 'assets/post1.png' },
      { who: 'Amara Osei',      img: 'assets/me.png',      kind: 'comment', text: 'commented: “Which size did you go for?”',  when: '3h',  unread: true,  thumb: 'assets/post2.png' },
      { who: 'Dani Okafor',     img: 'assets/story2.png',  kind: 'follow',  text: 'followed you back.',                        when: '5h',  unread: true,  following: true },
      { who: 'Marcus Reed',     img: 'assets/avatar1.png', kind: 'mention', text: 'mentioned you in a comment.',               when: '8h',  unread: false, thumb: 'assets/post1.png' }
    ]},
    { label: 'Yesterday', early: false, items: [
      { who: 'Allis Bennett',   img: 'assets/story2.png',  kind: 'like',    text: 'liked your reel.',                          when: '22h', unread: false, thumb: 'assets/post2.png' },
      { who: 'Nia Campbell',    img: 'assets/story1.png',  kind: 'follow',  text: 'started following you.',                    when: '1d',  unread: false, following: false },
      { who: 'Tobi Adeyemi',    img: 'assets/avatar1.png', kind: 'comment', text: 'replied to your comment.',                  when: '1d',  unread: false, thumb: 'assets/post1.png' }
    ]},
    { label: 'Earlier', early: true, items: [
      { who: 'Busshead Grabba', img: 'assets/logo.png',    kind: 'like',    text: 'liked your post.',                          when: '3d',  unread: false, thumb: 'assets/post2.png' },
      { who: 'William Jackson', img: 'assets/avatar1.png', kind: 'follow',  text: 'started following you.',                    when: '4d',  unread: false, following: true },
      { who: 'Zack Morrison',   img: 'assets/story1.png',  kind: 'comment', text: 'commented: “Setting an alarm for 9.”',      when: '6d',  unread: false, thumb: 'assets/post1.png' }
    ]}
  ];

  var SUGGESTED = [
    { name: 'Busshead Sprinter', img: 'assets/story1.png',  mutual: 'Followed by Zack Morrison' },
    { name: 'Marshall Huiett',   img: 'assets/story2.png',  mutual: 'Followed by Dani Okafor + 1 other' },
    { name: 'Nostrand Ave',      img: 'assets/avatar1.png', mutual: 'Followed by Amara Osei' }
  ];

  var list = document.getElementById('activityList');
  var suggestedList = document.getElementById('suggestedList');
  var earlierBtn = document.getElementById('showEarlier');
  var earlierShown = false;

  function row(item) {
    var el = document.createElement('div');
    el.className = 'act-row' + (item.unread ? ' unread' : '');

    var av = document.createElement('span');
    av.className = 'act-avatar';
    av.innerHTML = '<img src="' + item.img + '" alt="">';
    el.appendChild(av);

    var body = document.createElement('span');
    body.className = 'act-body';
    var line = document.createElement('span');
    line.className = 'act-text';
    var strong = document.createElement('b');
    strong.textContent = item.who;
    line.appendChild(strong);
    withBadge(strong, item.who);
    line.appendChild(document.createTextNode(' ' + item.text));
    var time = document.createElement('span');
    time.className = 'act-time';
    time.textContent = item.when;
    body.appendChild(line);
    body.appendChild(time);
    el.appendChild(body);

    // follow notifications get an action; content notifications get the thumbnail
    if (item.kind === 'follow') {
      var btn = document.createElement('button');
      btn.className = 'person-follow' + (item.following ? ' following' : '');
      btn.textContent = item.following ? 'Following' : 'Follow';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        item.following = !item.following;
        btn.classList.toggle('following', item.following);
        btn.textContent = item.following ? 'Following' : 'Follow';
        toast(item.following ? 'Following ' + item.who : 'Unfollowed ' + item.who);
      });
      el.appendChild(btn);
    } else if (item.thumb) {
      var thumb = document.createElement('span');
      thumb.className = 'act-thumb';
      thumb.innerHTML = '<img src="' + item.thumb + '" alt="">';
      el.appendChild(thumb);
    }

    el.addEventListener('click', function () {
      if (item.unread) { item.unread = false; el.classList.remove('unread'); }
      location.href = item.kind === 'follow' ? 'profile.html' : 'post.html';
    });

    return el;
  }

  function render() {
    list.innerHTML = '';
    GROUPS.forEach(function (g) {
      if (g.early && !earlierShown) return;
      var h = document.createElement('p');
      h.className = 'act-group';
      h.textContent = g.label;
      list.appendChild(h);
      g.items.forEach(function (it) { list.appendChild(row(it)); });
    });
    earlierBtn.hidden = earlierShown;
  }

  earlierBtn.addEventListener('click', function () {
    earlierShown = true;
    render();
  });

  document.getElementById('markRead').addEventListener('click', function () {
    var n = 0;
    GROUPS.forEach(function (g) { g.items.forEach(function (i) { if (i.unread) { i.unread = false; n++; } }); });
    render();
    toast(n ? n + (n === 1 ? ' notification marked read' : ' notifications marked read') : 'Nothing unread');
  });

  SUGGESTED.forEach(function (p) {
    var el = document.createElement('div');
    el.className = 'person';
    el.innerHTML =
      '<span class="person-avatar"><img src="' + p.img + '" alt=""></span>' +
      '<span class="person-who">' +
        '<span class="person-name"></span>' +
        '<span class="person-handle"></span>' +
      '</span>';
    el.querySelector('.person-name').textContent = p.name;
    withBadge(el.querySelector('.person-name'), p.name);
    el.querySelector('.person-handle').textContent = p.mutual;

    var btn = document.createElement('button');
    btn.className = 'person-follow';
    btn.textContent = 'Follow';
    btn.addEventListener('click', function () {
      var now = btn.classList.toggle('following');
      btn.textContent = now ? 'Following' : 'Follow';
      toast(now ? 'Following ' + p.name : 'Unfollowed ' + p.name);
    });
    el.appendChild(btn);
    suggestedList.appendChild(el);
  });

  document.getElementById('seeAll').addEventListener('click', function () { location.href = 'search.html'; });

  render();
})();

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

  var PEOPLE = [
    { name: 'Zack Morrison',   handle: 'zackmorrison', img: 'assets/story1.png',  following: true },
    { name: 'Amara Osei',      handle: 'amaraosei', img: 'assets/me.png',      following: false },
    { name: 'Allis Bennett',   handle: 'allisbennett', img: 'assets/story2.png',  following: false },
    { name: 'William Jackson', handle: 'williamjackson', img: 'assets/avatar1.png', following: true },
    { name: 'Dani Okafor',     handle: 'daniokafor', img: 'assets/story2.png',  following: false },
    { name: 'Tobi Adeyemi',    handle: 'tobiadeyemi', img: 'assets/avatar1.png', following: false },
    { name: 'Marcus Reed',     handle: 'marcusreed', img: 'assets/me.png',      following: false },
    { name: 'Nia Campbell',    handle: 'niacampbell', img: 'assets/story1.png',  following: true },
    { name: 'Busshead Grabba', handle: 'bussheadgrabba', img: 'assets/logo.png',    following: true }
  ];

  var results = document.getElementById('results');
  var input = document.getElementById('searchInput');
  var clearBtn = document.getElementById('searchClear');
  var label = document.getElementById('resultLabel');
  var empty = document.getElementById('searchEmpty');

  function highlight(text, term) {
    if (!term) return document.createTextNode(text);
    var i = text.toLowerCase().indexOf(term.toLowerCase());
    if (i === -1) return document.createTextNode(text);
    var frag = document.createDocumentFragment();
    frag.appendChild(document.createTextNode(text.slice(0, i)));
    var mark = document.createElement('mark');
    mark.textContent = text.slice(i, i + term.length);
    frag.appendChild(mark);
    frag.appendChild(document.createTextNode(text.slice(i + term.length)));
    return frag;
  }

  function render(term) {
    var q = term.trim().replace(/^@/, '').toLowerCase();
    var list = q
      ? PEOPLE.filter(function (p) {
          return p.name.toLowerCase().indexOf(q) !== -1 || p.handle.toLowerCase().indexOf(q) !== -1;
        })
      : PEOPLE;

    label.textContent = q ? (list.length + (list.length === 1 ? ' result' : ' results')) : 'Suggested for you';
    empty.hidden = list.length > 0;
    results.innerHTML = '';

    list.forEach(function (p) {
      var row = document.createElement('div');
      row.className = 'person';

      var av = document.createElement('span');
      av.className = 'person-avatar';
      av.innerHTML = '<img src="' + p.img + '" alt="">';
      row.appendChild(av);

      var who = document.createElement('span');
      who.className = 'person-who';
      var nameEl = document.createElement('span');
      nameEl.className = 'person-name';
      nameEl.appendChild(highlight(p.name, q));
      withBadge(nameEl, p.name);
      who.appendChild(nameEl);
      row.appendChild(who);

      // Opening the person is the row's job; Follow must not trigger it
      [av, who].forEach(function (el) {
        el.style.cursor = 'pointer';
        el.addEventListener('click', function () {
          location.href = 'profile.html' + '#user=' + p.handle;
        });
      });

      var btn = document.createElement('button');
      btn.className = 'person-follow' + (p.following ? ' following' : '');
      btn.textContent = p.following ? 'Following' : 'Follow';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        p.following = !p.following;
        btn.classList.toggle('following', p.following);
        btn.textContent = p.following ? 'Following' : 'Follow';
        toast(p.following ? 'Following ' + p.name : 'Unfollowed ' + p.name);
      });
      row.appendChild(btn);

      results.appendChild(row);
    });
  }

  input.addEventListener('input', function () {
    clearBtn.hidden = input.value.length === 0;
    render(input.value);
  });
  clearBtn.addEventListener('click', function () {
    input.value = '';
    clearBtn.hidden = true;
    render('');
    input.focus();
  });

  render('');
})();

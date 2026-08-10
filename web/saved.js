/* Saved
 *
 * Grid of saved posts, in the Instagram shape.
 *
 * Tapping a cell opens the post, and unsaving happens there, the way it does
 * on Instagram. The grid itself carries no remove control: the earlier one was
 * revealed on :hover, which does not exist on a touch device, so on a phone it
 * was unreachable and on a desktop it read as a stray glyph.
 *
 * Unsaving is undoable rather than confirmed. It is a private, cheap act, so a
 * dialog per removal would weigh more than it deserves.
 */
(function () {
  // ---- theme, shared behaviour with the other pages ----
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

  // The prototype ships four real images, so the grid cycles them. Each entry
  // still carries its own kind so the badges are not decorative.
  var IMGS = ['assets/post1.png', 'assets/post2.png', 'assets/story1.png', 'assets/story2.png'];
  var KINDS = ['carousel', 'video', 'photo', 'photo', 'carousel', 'photo', 'video', 'photo', 'photo', 'carousel', 'photo', 'video'];

  var saved = KINDS.map(function (kind, i) {
    return { id: i + 1, img: IMGS[i % IMGS.length], kind: kind, removed: false };
  });


  var grid = document.getElementById('savedGrid');
  var sub = document.getElementById('savedSub');
  var toast = document.getElementById('savedToast');
  var toastText = document.getElementById('toastText');
  var undoBtn = document.getElementById('undoBtn');
  var lastRemoved = null;
  var toastTimer = null;

  function badge(kind) {
    if (kind === 'video') {
      return '<span class="s-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><use href="#i-play"/></svg></span>';
    }
    if (kind === 'carousel') {
      return '<span class="s-badge"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">' +
        '<rect x="8" y="3" width="13" height="13" rx="2.5"/><path d="M16 19.5H5.5A1.5 1.5 0 0 1 4 18V7.5"/></svg></span>';
    }
    return '';
  }

  function live() { return saved.filter(function (s) { return !s.removed; }); }

  function renderGrid() {
    var items = live();
    sub.textContent = items.length
      ? items.length + (items.length === 1 ? ' saved post' : ' saved posts') + ' · only you can see these'
      : 'Only you can see what you save';

    if (!items.length) {
      grid.className = '';
      grid.innerHTML =
        '<div class="s-empty">' +
          '<div class="ring"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><use href="#i-save"/></svg></div>' +
          '<h3>Nothing saved yet</h3>' +
          '<p>Tap the bookmark on any post to keep it here.</p>' +
        '</div>';
      return;
    }

    grid.className = 's-grid';
    grid.innerHTML = '';
    items.forEach(function (item) {
      var cell = document.createElement('button');
      cell.className = 's-cell';
      cell.dataset.id = item.id;
      cell.setAttribute('aria-label', 'Saved post');
      cell.innerHTML = '<img src="' + item.img + '" alt="">' + badge(item.kind);
      grid.appendChild(cell);
    });
  }


  function showToast(text) {
    toastText.textContent = text;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('on'); }, 4000);
  }

  var CAPTIONS = {
    carousel: 'Just tried out the new collection from Busshead. The quality is amazing and delivery was super fast.',
    video: 'Stock check on the minis. These move fastest on a Friday.',
    photo: 'Fresh in this week. Ask me anything about the collection.'
  };

  grid.addEventListener('click', function (e) {
    var cell = e.target.closest('.s-cell');
    if (!cell) return;
    var id = parseInt(cell.dataset.id, 10);
    var item = saved.filter(function (s) { return s.id === id; })[0];
    if (!item || !window.BussitPostView) return;

    window.BussitPostView.open({
      media: item.kind === 'carousel' ? [item.img, 'assets/post2.png'] : [item.img],
      avatar: 'assets/avatar1.png',
      name: 'William Jackson',
      meta: '2h ago',
      body: CAPTIONS[item.kind] || CAPTIONS.photo,
      saved: true,
      counts: { like: 8, dislike: 2, comment: 12 },
      onSave: function (isSaved) {
        if (isSaved) return;
        item.removed = true;
        lastRemoved = item;
        renderGrid();
        window.BussitPostView.close();
        showToast('Removed from Saved');
      }
    });
  });

  undoBtn.addEventListener('click', function () {
    if (!lastRemoved) return;
    lastRemoved.removed = false;
    lastRemoved = null;
    toast.classList.remove('on');
    renderGrid();
  });


  renderGrid();
})();

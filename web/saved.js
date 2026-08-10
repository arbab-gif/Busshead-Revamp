/* Saved
 *
 * Grid of saved posts, in the Instagram shape.
 *
 * Unsaving is the destructive act here and it is one tap from a grid of
 * thumbnails, so it is undoable rather than confirmed: a dialog for every
 * removal would be heavier than the action deserves.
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
      cell.innerHTML =
        '<img src="' + item.img + '" alt="">' + badge(item.kind) +
        '<span class="s-remove" role="button" tabindex="0" aria-label="Remove from saved">' +
          '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><use href="#i-save"/></svg>' +
        '</span>';
      grid.appendChild(cell);
    });
  }


  function showToast(text) {
    toastText.textContent = text;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('on'); }, 4000);
  }

  grid.addEventListener('click', function (e) {
    var cell = e.target.closest('.s-cell');
    if (!cell) return;
    var id = parseInt(cell.dataset.id, 10);
    var item = saved.filter(function (s) { return s.id === id; })[0];
    if (!item) return;

    if (e.target.closest('.s-remove')) {
      item.removed = true;
      lastRemoved = item;
      renderGrid();
      showToast('Removed from Saved');
      return;
    }
    // tapping the thumbnail itself would open the post; the detail view lives
    // on the feed page, so this returns there rather than faking a route
    location.href = 'community.html';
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

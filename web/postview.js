/* Post view
 *
 * Immersive detail: the photograph is the ground, chrome floats over it.
 * Opened by tapping a post's media in the feed.
 *
 * Media comes from the post's data-media attribute so the feed's carousel
 * badge and this carousel are driven by the same list. Previously the badge
 * read "1 / 3" while only two photographs existed.
 */
(function () {
  var el = {
    panel: document.getElementById('postView'),
    stage: document.getElementById('pvImg'),
    seg: document.getElementById('pvSeg'),
    back: document.getElementById('pvBack'),
    more: document.getElementById('pvMore'),
    prev: document.getElementById('pvPrev'),
    next: document.getElementById('pvNext'),
    avatar: document.getElementById('pvAvatar'),
    name: document.getElementById('pvName'),
    meta: document.getElementById('pvMeta'),
    follow: document.getElementById('pvFollow'),
    body: document.getElementById('pvBody'),
    chev: document.getElementById('pvChev'),
    actions: document.querySelectorAll('.pv-action')
  };
  if (!el.panel) return;

  var state = { post: null, data: null, media: [], i: 0 };

  function mediaFor(post) {
    var declared = post.getAttribute('data-media');
    if (declared) {
      return declared.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    }
    var img = post.querySelector('.media img');
    return img ? [img.getAttribute('src')] : [];
  }

  function paintSegments() {
    el.seg.innerHTML = '';
    if (state.media.length < 2) return;          // a single photo needs no progress
    state.media.forEach(function (_, n) {
      var bar = document.createElement('i');
      if (n === state.i) bar.className = 'on';
      el.seg.appendChild(bar);
    });
  }

  function show(n) {
    if (!state.media.length) return;
    state.i = Math.max(0, Math.min(state.media.length - 1, n));
    el.stage.src = state.media[state.i];
    paintSegments();
    var solo = state.media.length < 2;
    el.prev.hidden = solo;
    el.next.hidden = solo;
  }

  // Keep the feed badge honest: it reflects the media that actually exists.
  function syncBadge(post) {
    var badge = post.querySelector('.carousel-index');
    var list = mediaFor(post);
    if (!badge) return;
    if (list.length < 2) { badge.hidden = true; return; }
    badge.hidden = false;
    badge.textContent = '1 / ' + list.length;
  }

  function copyAction(post, kind, target) {
    var src = post.querySelector('[data-toggle="' + kind + '"]');
    if (!src) {
      if (kind === 'comment') {
        // comment has no data-toggle; find it by its glyph
        var found = null;
        post.querySelectorAll('.actions .action').forEach(function (b) {
          var u = b.querySelector('use');
          if (u && u.getAttribute('href') === '#i-comment') found = b;
        });
        src = found;
      }
      if (!src) return;
    }
    var n = target.querySelector('.n');
    var c = src.querySelector('.count');
    if (n) n.textContent = c ? c.textContent : '';
    target.classList.toggle('on', src.classList.contains('on'));
    target._source = src;
  }

  // data form: { media[], avatar, name, meta, body, saved, counts:{}, onSave }
  function openData(data) {
    state.post = null;
    state.data = data;
    state.media = data.media || [];
    state.i = 0;

    if (data.avatar) el.avatar.src = data.avatar;
    el.name.textContent = data.name || '';
    el.meta.textContent = data.meta || '';
    el.body.textContent = data.body || '';

    el.panel.classList.remove('expanded');
    el.actions.forEach(function (a) {
      var kind = a.dataset.pv;
      var n = a.querySelector('.n');
      if (n) n.textContent = (data.counts && data.counts[kind] != null) ? data.counts[kind] : '';
      a.classList.toggle('on', kind === 'save' ? !!data.saved : false);
      a._source = null;
    });

    show(0);
    var shell = el.panel.closest('.phone');
    if (shell) { shell.scrollTop = 0; shell.classList.add('pv-open'); }
    el.panel.classList.add('open');
    el.panel.setAttribute('aria-hidden', 'false');
  }

  function open(post) {
    state.post = post;
    state.data = null;
    state.media = mediaFor(post);
    state.i = 0;

    var av = post.querySelector('.credit .avatar img');
    var nm = post.querySelector('.credit .name');
    var mt = post.querySelector('.credit .meta');
    var body = post.querySelector('.post-body');

    if (av) el.avatar.src = av.getAttribute('src');
    el.name.textContent = nm ? nm.textContent : '';
    el.meta.textContent = mt ? mt.textContent.replace(/\s*·.*$/, '') : '';
    el.body.textContent = body ? body.textContent : '';

    el.panel.classList.remove('expanded');
    el.actions.forEach(function (a) {
      var kind = a.dataset.pv;
      if (kind === 'save' || kind === 'like' || kind === 'dislike' || kind === 'comment') copyAction(post, kind, a);
    });

    show(0);
    var shell = el.panel.closest('.phone');
    if (shell) { shell.scrollTop = 0; shell.classList.add('pv-open'); }
    el.panel.classList.add('open');
    el.panel.setAttribute('aria-hidden', 'false');
  }

  function close() {
    var shell = el.panel.closest('.phone');
    if (shell) shell.classList.remove('pv-open');
    el.panel.classList.remove('open');
    el.panel.setAttribute('aria-hidden', 'true');
  }

  el.back.addEventListener('click', close);
  el.prev.addEventListener('click', function () { show(state.i - 1); });
  el.next.addEventListener('click', function () { show(state.i + 1); });

  el.chev.addEventListener('click', function () {
    var open = el.panel.classList.toggle('expanded');
    el.chev.setAttribute('aria-label', open ? 'Collapse caption' : 'Expand caption');
  });

  el.follow.addEventListener('click', function () {
    var on = el.follow.classList.toggle('on');
    el.follow.textContent = on ? 'Following' : 'Follow';
  });

  // Actions mirror the feed row, so a like here is the same like there.
  el.actions.forEach(function (a) {
    a.addEventListener('click', function () {
      if (a.dataset.pv === 'comment') {
        if (a._source) a._source.click();          // hands off to the comments panel
        return;
      }
      if (!a._source) {
        if (!state.data) return;
        var on = a.classList.toggle('on');
        if (a.dataset.pv === 'save' && state.data.onSave) state.data.onSave(on);
        return;
      }
      a._source.click();
      el.actions.forEach(function (other) {
        var kind = other.dataset.pv;
        if (kind && kind !== 'comment') copyAction(state.post, kind, other);
      });
    });
  });

  document.addEventListener('keydown', function (e) {
    if (!el.panel.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(state.i - 1);
    else if (e.key === 'ArrowRight') show(state.i + 1);
  });

  window.BussitPostView = { open: openData, close: close };

  // Tapping a post's media opens it.
  document.querySelectorAll('.post').forEach(function (post) {
    syncBadge(post);
    var media = post.querySelector('.media');
    if (!media) return;
    media.style.cursor = 'pointer';
    media.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;      // don't hijack the mute control
      open(post);
    });
  });
})();

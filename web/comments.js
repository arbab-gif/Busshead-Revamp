/* Comments
 *
 * Rules this implements, per spec:
 *  - one level of replies only. Replying to a reply stays in the same thread
 *    and prefixes the handle, rather than nesting a third time.
 *  - edit and delete are owner-only. Non-owned comments have no menu at all,
 *    not a disabled one.
 *  - anyone can like any comment, their own included.
 */
(function () {
  var ME = { name: 'William Jackson', role: 'Wholesaler', avatar: 'assets/avatar1.png' };

  // Seeded from the Comments frames in the Figma file.
  var seed = [
    {
      id: 1, name: 'William Jackson', role: 'Wholesaler', avatar: 'assets/avatar1.png',
      time: '2h', own: true, likes: 4, liked: false, edited: false,
      body: 'Great to see such a diverse and motivated team! Excited to be part of this community and connect with like-minded professional!',
      replies: [
        {
          id: 11, name: 'Emily Carter', role: 'Wholesaler', avatar: 'assets/me.png',
          time: '1h', own: false, likes: 1, liked: false, edited: false,
          body: 'Same here. The Friday drops have been worth the wait.'
        }
      ]
    },
    {
      id: 2, name: 'Emily Carter', role: 'Wholesaler', avatar: 'assets/me.png',
      time: '2h', own: false, likes: 7, liked: true, edited: false,
      body: 'Great to see such a diverse and motivated team! Excited to be part of this community and connect with like-minded professional!',
      replies: []
    },
    {
      id: 3, name: 'Zack Morrison', role: 'Retail partner', avatar: 'assets/story1.png',
      time: '4h', own: false, likes: 2, liked: false, edited: false,
      body: 'Which size are you stocking? Trying to work out what moves fastest before the winter drop.',
      replies: []
    }
  ];

  var state = { list: [], nextId: 100, replyTo: null, target: null, post: null, expanded: {} };

  var el = {
    panel: document.getElementById('comments'),
    back: document.getElementById('cBack'),
    count: document.getElementById('cCount'),
    scroll: document.getElementById('cScroll'),
    list: document.getElementById('cList'),
    ctxImg: document.getElementById('cCtxImg'),
    ctxName: document.getElementById('cCtxName'),
    ctxBody: document.getElementById('cCtxBody'),
    field: document.getElementById('cField'),
    send: document.getElementById('cSend'),
    replying: document.getElementById('cReplying'),
    replyTo: document.getElementById('cReplyTo'),
    replyCancel: document.getElementById('cReplyCancel'),
    menu: document.getElementById('cMenu'),
    menuBackdrop: document.getElementById('cMenuBackdrop'),
    editBtn: document.getElementById('cEditBtn'),
    deleteBtn: document.getElementById('cDeleteBtn'),
    editSheet: document.getElementById('cEditSheet'),
    editBackdrop: document.getElementById('cEditBackdrop'),
    editField: document.getElementById('cEditField'),
    editCancel: document.getElementById('cEditCancel'),
    editSave: document.getElementById('cEditSave'),
    delDialog: document.getElementById('cDelDialog'),
    delBackdrop: document.getElementById('cDelBackdrop'),
    delCancel: document.getElementById('cDelCancel'),
    delConfirm: document.getElementById('cDelConfirm')
  };
  if (!el.panel) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Render a leading "@Name" as an accent without letting markup through.
  function bodyHtml(text) {
    var safe = esc(text);
    return safe.replace(/^@([^\s][^\s]*(?:\s[A-Z][^\s]*)?)/, function (m) {
      return '<span class="c-at">' + m + '</span>';
    });
  }

  function total() {
    return state.list.reduce(function (n, c) { return n + 1 + c.replies.length; }, 0);
  }

  function icon(name, size) {
    var s = size || 16;
    if (name === 'like') {
      return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.8" stroke-linejoin="round"><use href="#i-like"/></svg>';
    }
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor"><use href="#i-more"/></svg>';
  }

  function commentNode(c, isReply, parentId) {
    var wrap = document.createElement('div');
    wrap.className = 'comment' + (isReply ? ' reply' : '');
    wrap.dataset.id = c.id;
    wrap.dataset.profile = c.own ? 'profile.html' : 'user.html';
    if (parentId) wrap.dataset.parent = parentId;

    var chips =
      (c.author ? '<span class="c-chip">Author</span>' : '') +
      (c.own ? '<span class="c-chip you">You</span>' : '');

    wrap.innerHTML =
      '<span class="c-av"><img src="' + esc(c.avatar) + '" alt=""></span>' +
      '<div class="c-main">' +
        '<div class="c-head">' +
          '<span class="c-name">' + esc(c.name) + '</span>' + chips +
          '<span class="c-dot">&middot;</span><span class="c-time">' + esc(c.time) + '</span>' +
          (c.edited ? '<span class="c-edited">(edited)</span>' : '') +
          (c.own ? '<button class="c-more" data-act="menu" aria-label="Comment options">' + icon('more', 19) + '</button>' : '') +
        '</div>' +
        '<div class="c-role">' + esc(c.role) + '</div>' +
        '<div class="c-body">' + bodyHtml(c.body) + '</div>' +
        '<div class="c-tools">' +
          '<button class="c-tool like' + (c.liked ? ' on' : '') + '" data-act="like">' +
            icon('like') + '<span class="n">' + c.likes + '</span></button>' +
          '<button class="c-tool" data-act="reply">Reply</button>' +
        '</div>' +
      '</div>';

    return wrap;
  }

  var VISIBLE_REPLIES = 3;   // beyond this a thread collapses, so long threads stay scannable

  function render() {
    el.list.innerHTML = '';

    if (!state.list.length) {
      el.list.innerHTML =
        '<div class="c-empty">' +
          '<div class="ring"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
          'stroke-width="1.6" stroke-linejoin="round"><use href="#i-comment"/></svg></div>' +
          '<h3>Be the first to comment</h3>' +
          '<p>Say what you think about this post.</p>' +
        '</div>';
      el.count.textContent = '0';
      return;
    }

    state.list.forEach(function (c) {
      // Each thread is its own container so the connecting line has something
      // to hang off, and so a reply can never escape its parent.
      var thread = document.createElement('div');
      thread.className = 'c-thread' + (c.replies.length ? ' threaded' : '');
      thread.appendChild(commentNode(c, false));

      if (c.replies.length) {
        var showAll = state.expanded[c.id];
        var shown = showAll ? c.replies : c.replies.slice(0, VISIBLE_REPLIES);
        shown.forEach(function (r) { thread.appendChild(commentNode(r, true, c.id)); });

        var hidden = c.replies.length - shown.length;
        if (hidden > 0) {
          var more = document.createElement('button');
          more.className = 'c-thread-toggle';
          more.textContent = 'View ' + hidden + (hidden === 1 ? ' more reply' : ' more replies');
          more.addEventListener('click', function () { state.expanded[c.id] = true; render(); });
          thread.appendChild(more);
        } else if (showAll && c.replies.length > VISIBLE_REPLIES) {
          var fewer = document.createElement('button');
          fewer.className = 'c-thread-toggle';
          fewer.textContent = 'Show fewer replies';
          fewer.addEventListener('click', function () { state.expanded[c.id] = false; render(); });
          thread.appendChild(fewer);
        }
      }

      el.list.appendChild(thread);
    });

    el.count.textContent = total();
    layoutThreads();
  }

  // The connector runs from under the parent avatar to the centre of the last
  // reply's avatar. Reply heights vary with their copy, so this is measured
  // rather than guessed with a fixed offset.
  function layoutThreads() {
    el.list.querySelectorAll('.c-thread.threaded').forEach(function (thread) {
      var line = thread.querySelector('.c-line');
      if (!line) {
        line = document.createElement('span');
        line.className = 'c-line';
        thread.insertBefore(line, thread.firstChild);
      }
      var replies = thread.querySelectorAll('.comment.reply');
      if (!replies.length) { line.style.display = 'none'; return; }

      var parentAv = thread.querySelector('.comment:not(.reply) .c-av');
      var lastAv = replies[replies.length - 1].querySelector('.c-av');
      var base = thread.getBoundingClientRect().top;
      var top = parentAv.getBoundingClientRect().bottom - base + 6;
      var end = lastAv.getBoundingClientRect().top + lastAv.offsetHeight / 2 - base;

      line.style.display = '';
      line.style.top = top + 'px';
      line.style.height = Math.max(0, end - top) + 'px';
    });
  }

  window.addEventListener('resize', layoutThreads);

  function find(id, parentId) {
    if (parentId) {
      var p = state.list.filter(function (c) { return c.id === parentId; })[0];
      if (!p) return null;
      return p.replies.filter(function (r) { return r.id === id; })[0] || null;
    }
    return state.list.filter(function (c) { return c.id === id; })[0] || null;
  }

  // ---- open / close ----
  var sourceAction = null;

  function open(postEl, action) {
    sourceAction = action;
    state.post = postEl;
    state.list = JSON.parse(JSON.stringify(seed));
    var postAuthor = (postEl.querySelector('.credit .name') || {}).textContent;
    state.list.forEach(function (c) {
      c.author = c.name === postAuthor;
      c.replies.forEach(function (r) { r.author = r.name === postAuthor; });
    });
    state.expanded = {};
    state.replyTo = null;
    setReplying(null);

    var img = postEl.querySelector('.media img');
    var name = postEl.querySelector('.credit .name');
    var body = postEl.querySelector('.post-body');
    el.ctxImg.style.display = img ? '' : 'none';
    if (img) el.ctxImg.src = img.getAttribute('src');
    el.ctxName.textContent = name ? name.textContent : '';
    el.ctxBody.textContent = body ? body.textContent : '';

    render();
    var shell = el.panel.closest('.phone');
    if (shell) shell.scrollTop = 0;
    el.panel.classList.add('open');
    el.panel.setAttribute('aria-hidden', 'false');
  }

  function close() {
    el.panel.classList.remove('open');
    el.panel.setAttribute('aria-hidden', 'true');
    closeMenu(); closeEdit(); closeDelete();
    el.field.value = '';
    syncSend();
  }

  el.back.addEventListener('click', close);

  // Wire every post's comment button. It is the third action in the row and
  // carries the comment glyph, so match on the icon rather than position.
  document.querySelectorAll('.post .actions').forEach(function (row) {
    row.querySelectorAll('.action').forEach(function (btn) {
      var use = btn.querySelector('use');
      if (!use || (use.getAttribute('href') || '') !== '#i-comment') return;
      btn.addEventListener('click', function () { open(btn.closest('.post'), btn); });
    });
  });

  function syncPostCount() {
    if (!sourceAction) return;
    var n = sourceAction.querySelector('.count');
    if (n) n.textContent = total();
  }

  // ---- composer ----
  function autoGrow() {
    el.field.style.height = 'auto';
    el.field.style.height = Math.min(el.field.scrollHeight, 108) + 'px';
  }
  function syncSend() { el.send.disabled = el.field.value.trim().length === 0; }

  el.field.addEventListener('input', function () { autoGrow(); syncSend(); });

  function setReplying(target) {
    state.replyTo = target;
    if (!target) {
      el.replying.classList.remove('on');
      el.field.placeholder = 'Share your thoughts...';
      return;
    }
    el.replying.classList.add('on');
    el.replyTo.textContent = target.name;
    el.field.placeholder = 'Reply to ' + target.name.split(' ')[0] + '...';
  }

  el.replyCancel.addEventListener('click', function () { setReplying(null); el.field.focus(); });

  el.send.addEventListener('click', function () {
    var text = el.field.value.trim();
    if (!text) return;

    var entry = {
      id: state.nextId++, name: ME.name, role: ME.role, avatar: ME.avatar,
      time: 'now', own: true, likes: 0, liked: false, edited: false, body: text, replies: [],
      author: ME.name === (el.ctxName.textContent || '')
    };

    if (state.replyTo) {
      // One level only: a reply always lands on the top-level thread.
      var parent = state.replyTo.parent;
      if (state.replyTo.mention) entry.body = '@' + state.replyTo.name + ' ' + entry.body;
      delete entry.replies;
      parent.replies.push(entry);
      state.expanded[parent.id] = true;   // keep a freshly posted reply in view
    } else {
      state.list.push(entry);
    }

    el.field.value = '';
    autoGrow(); syncSend(); setReplying(null);
    render(); syncPostCount();

    // Scroll the comment list itself. scrollIntoView walks up and will also
    // scroll .phone, which is overflow:hidden -- the shell then sits offscreen
    // with no way for a user to bring it back.
    var last = el.list.querySelector('[data-id="' + entry.id + '"]');
    if (last) {
      var offset = last.getBoundingClientRect().top - el.scroll.getBoundingClientRect().top;
      el.scroll.scrollTop += offset - (el.scroll.clientHeight - last.offsetHeight) / 2;
    }
  });

  // ---- delegated actions on the list ----
  el.list.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var node = btn.closest('.comment');
    var id = parseInt(node.dataset.id, 10);
    var parentId = node.dataset.parent ? parseInt(node.dataset.parent, 10) : null;
    var c = find(id, parentId);
    if (!c) return;

    var act = btn.dataset.act;

    if (act === 'like') {
      c.liked = !c.liked;
      c.likes += c.liked ? 1 : -1;
      btn.classList.toggle('on', c.liked);
      btn.querySelector('.n').textContent = c.likes;
      return;
    }

    if (act === 'reply') {
      // Replying to a reply targets its parent thread and mentions the author,
      // so the tree never goes deeper than one level.
      var parent = parentId ? find(parentId) : c;
      setReplying({ name: c.name, parent: parent, mention: !!parentId });
      el.field.focus();
      return;
    }

    if (act === 'menu') {
      if (!c.own) return;               // guard: menu is only rendered for owned comments
      state.target = { c: c, id: id, parentId: parentId };
      openMenu();
    }
  });

  // ---- owner menu ----
  function openMenu() {
    el.menu.classList.add('open');
    el.menuBackdrop.classList.add('open');
    el.menu.setAttribute('aria-hidden', 'false');
  }
  function closeMenu() {
    el.menu.classList.remove('open');
    el.menuBackdrop.classList.remove('open');
    el.menu.setAttribute('aria-hidden', 'true');
  }
  el.menuBackdrop.addEventListener('click', closeMenu);

  // ---- edit ----
  function openEdit() {
    el.editField.value = state.target.c.body;
    el.editSheet.classList.add('open');
    el.editBackdrop.classList.add('open');
    el.editSheet.setAttribute('aria-hidden', 'false');
    setTimeout(function () { el.editField.focus(); }, 240);
  }
  function closeEdit() {
    el.editSheet.classList.remove('open');
    el.editBackdrop.classList.remove('open');
    el.editSheet.setAttribute('aria-hidden', 'true');
  }
  el.editBtn.addEventListener('click', function () { closeMenu(); setTimeout(openEdit, 180); });
  el.editCancel.addEventListener('click', closeEdit);
  el.editBackdrop.addEventListener('click', closeEdit);
  el.editField.addEventListener('input', function () {
    el.editSave.disabled = el.editField.value.trim().length === 0;
  });
  el.editSave.addEventListener('click', function () {
    var text = el.editField.value.trim();
    if (!text) return;
    state.target.c.body = text;
    state.target.c.edited = true;
    closeEdit();
    render();
  });

  // ---- delete ----
  function openDelete() {
    el.delDialog.classList.add('open');
    el.delBackdrop.classList.add('open');
  }
  function closeDelete() {
    el.delDialog.classList.remove('open');
    el.delBackdrop.classList.remove('open');
  }
  el.deleteBtn.addEventListener('click', function () { closeMenu(); setTimeout(openDelete, 180); });
  el.delCancel.addEventListener('click', closeDelete);
  el.delBackdrop.addEventListener('click', closeDelete);
  el.delConfirm.addEventListener('click', function () {
    var t = state.target;
    if (t.parentId) {
      var parent = find(t.parentId);
      parent.replies = parent.replies.filter(function (r) { return r.id !== t.id; });
    } else {
      // Deleting a thread takes its replies with it; the count reflects that.
      state.list = state.list.filter(function (c) { return c.id !== t.id; });
    }
    closeDelete();
    render();
    syncPostCount();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !el.panel.classList.contains('open')) return;
    if (el.delDialog.classList.contains('open')) return closeDelete();
    if (el.editSheet.classList.contains('open')) return closeEdit();
    if (el.menu.classList.contains('open')) return closeMenu();
    close();
  });
})();

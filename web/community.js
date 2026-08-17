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

  // ---- Comments ----
  var seedComments = [
    // Post 1 — the busy thread
    [
      { name: 'Zack Morrison', when: '1h', text: 'Been waiting on this restock all month. Ordering tonight.', likes: 12, img: 'assets/story1.png',
        replies: [
          { name: 'William Jackson', when: '55m', text: 'Go early, the minis move fast.', likes: 3, img: 'assets/avatar1.png' },
          { name: 'Zack Morrison', when: '48m', text: 'Noted. Setting an alarm for 9.', likes: 1, img: 'assets/story1.png' }
        ] },
      { name: 'Allis Bennett', when: '2h', text: 'The delivery really is quick, mine came next day and everything was sealed properly.', likes: 8, img: 'assets/story2.png',
        replies: [
          { name: 'Dani Okafor', when: '1h', text: 'Same experience here. Packaging has definitely improved.', likes: 2, img: 'assets/story2.png' }
        ] },
      { name: 'Amara Osei', when: '3h', text: 'Which size are people going for? Torn between the minis and the full size.', likes: 5, img: 'assets/me.png',
        replies: [
          { name: 'Marcus Reed', when: '2h', text: 'Minis if you are testing, full size if you already know you like it.', likes: 4, img: 'assets/avatar1.png' },
          { name: 'Amara Osei', when: '2h', text: 'Makes sense, thanks. Going minis first.', likes: 0, img: 'assets/me.png' }
        ] },
      { name: 'Tobi Adeyemi', when: '4h', text: 'Any chance of a trade price list for shops?', likes: 2, img: 'assets/avatar1.png',
        replies: [
          { name: 'William Jackson', when: '3h', text: 'Drop me a message and I will send it over.', likes: 1, img: 'assets/avatar1.png' }
        ] },
      { name: 'Nia Campbell', when: '5h', text: 'Third order this month. The consistency is what keeps me coming back.', likes: 9, img: 'assets/story1.png', replies: [] },
      { name: 'Marcus Reed', when: '6h', text: 'Shelves cleared by lunch at my shop. Restock cannot come soon enough.', likes: 6, img: 'assets/avatar1.png',
        replies: [
          { name: 'Dani Okafor', when: '5h', text: 'Same in Peckham. Friday is going to be busy.', likes: 2, img: 'assets/story2.png' }
        ] }
    ],
    // Post 2 — video
    [
      { name: 'Dani Okafor', when: '30m', text: 'That fit is clean. Which size did you go for?', likes: 7, img: 'assets/story2.png',
        replies: [ { name: 'Amara Osei', when: '20m', text: 'Medium, and it runs true to size.', likes: 2, img: 'assets/me.png' } ] },
      { name: 'Zack Morrison', when: '1h', text: 'Fabric looks heavier than the last drop.', likes: 3, img: 'assets/story1.png', replies: [] },
      { name: 'Nia Campbell', when: '2h', text: 'Been after this colourway for weeks.', likes: 4, img: 'assets/story1.png',
        replies: [ { name: 'Marcus Reed', when: '1h', text: 'Still a few left last I checked.', likes: 1, img: 'assets/avatar1.png' } ] },
      { name: 'Tobi Adeyemi', when: '3h', text: 'Does it come in anything darker?', likes: 1, img: 'assets/avatar1.png', replies: [] },
      { name: 'Allis Bennett', when: '4h', text: 'Ordered on the strength of this video alone.', likes: 5, img: 'assets/story2.png', replies: [] }
    ],
    // Post 3 — sponsored
    [
      { name: 'Amara Osei', when: '4h', text: 'Shelves were empty by lunch at my shop.', likes: 6, img: 'assets/me.png',
        replies: [ { name: 'Marcus Reed', when: '3h', text: 'Same here, restock cannot come soon enough.', likes: 2, img: 'assets/avatar1.png' } ] },
      { name: 'Dani Okafor', when: '5h', text: 'Free delivery over forty is a fair deal for a trade order.', likes: 4, img: 'assets/story2.png', replies: [] },
      { name: 'Zack Morrison', when: '6h', text: 'Same day shipping actually held up for me last week.', likes: 8, img: 'assets/story1.png', replies: [] },
      { name: 'Nia Campbell', when: '7h', text: 'Any plan to ship outside London?', likes: 2, img: 'assets/story1.png',
        replies: [ { name: 'Busshead Grabba', when: '6h', text: 'Nationwide from next month.', likes: 6, img: 'assets/logo.png' } ] },
      { name: 'Tobi Adeyemi', when: '8h', text: 'Bought the bundle. No regrets.', likes: 3, img: 'assets/avatar1.png', replies: [] }
    ],
    // Post 4 — the one that surfaced from a follow
    [
      { name: 'Zack Morrison', when: '3h', text: 'Grabbed two on the way to work. The packaging on this batch is a step up.', likes: 5, img: 'assets/story1.png',
        replies: [ { name: 'Dani Okafor', when: '2h', text: 'Glad you got there early, we sold out by eleven.', likes: 1, img: 'assets/story2.png' } ] },
      { name: 'Allis Bennett', when: '4h', text: 'Worth the trip across town for these.', likes: 2, img: 'assets/story2.png', replies: [] },
      { name: 'Marcus Reed', when: '5h', text: 'What time do you open Thursday?', likes: 0, img: 'assets/avatar1.png',
        replies: [ { name: 'Dani Okafor', when: '4h', text: 'Eight sharp. Stock lands the night before.', likes: 2, img: 'assets/story2.png' } ] },
      { name: 'Amara Osei', when: '6h', text: 'The display in your shop always looks tidy.', likes: 4, img: 'assets/me.png', replies: [] },
      { name: 'Nia Campbell', when: '7h', text: 'Adding this to my Friday run.', likes: 1, img: 'assets/story1.png', replies: [] }
    ],
    // Post 5 — text post
    [
      { name: 'Nia Campbell', when: '5h', text: 'Friday cannot come fast enough.', likes: 3, img: 'assets/story1.png',
        replies: [ { name: 'Tobi Adeyemi', when: '4h', text: 'Counting down with you.', likes: 1, img: 'assets/avatar1.png' } ] },
      { name: 'Zack Morrison', when: '6h', text: 'Is it the full range or just the minis this time?', likes: 4, img: 'assets/story1.png',
        replies: [ { name: 'Tobi Adeyemi', when: '5h', text: 'Both, from what I heard.', likes: 2, img: 'assets/avatar1.png' } ] },
      { name: 'Marcus Reed', when: '7h', text: 'Setting a reminder for nine.', likes: 2, img: 'assets/avatar1.png', replies: [] },
      { name: 'Allis Bennett', when: '8h', text: 'Missed the last one by twenty minutes. Not again.', likes: 6, img: 'assets/story2.png', replies: [] },
      { name: 'Dani Okafor', when: '9h', text: 'Shops get theirs Thursday night if that helps anyone.', likes: 11, img: 'assets/story2.png',
        replies: [ { name: 'Amara Osei', when: '8h', text: 'That is useful, thank you.', likes: 1, img: 'assets/me.png' } ] }
    ]
  ];

  var posts = Array.from(document.querySelectorAll('.post'));
  var commentsByPost = posts.map(function (_, i) { return (seedComments[i] || []).slice(); });

  var cSheet = document.getElementById('commentsSheet');
  var cBackdrop = document.getElementById('commentsBackdrop');
  var cList = document.getElementById('commentsList');
  var cCount = document.getElementById('commentsCount');
  var cForm = document.getElementById('commentForm');
  var cInput = document.getElementById('commentInput');
  var cSend = document.getElementById('commentSend');
  var replyBar = document.getElementById('replyBar');
  var replyWho = document.getElementById('replyWho');
  var activePost = 0;

  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function renderComments() {
    var list = commentsByPost[activePost];
    cCount.textContent = plural(threadTotal(list), 'comment');
    cList.innerHTML = '';

    if (!list.length) {
      var empty = document.createElement('p');
      empty.className = 'comment-empty';
      empty.textContent = 'No comments yet. Start the conversation.';
      cList.appendChild(empty);
      return;
    }

    list.forEach(function (c) {
      var row = document.createElement('div');
      row.className = 'comment-row';
      row.innerHTML =
        '<span class="viewer-avatar"><img src="' + (c.img || 'assets/story1.png') + '" alt=""></span>' +
        '<div class="comment-main">' +
          '<div class="comment-top">' + c.name + (isVerified(c.name) ? badgeHTML() : '') + ' <span>· ' + c.when + '</span></div>' +
          '<div class="comment-text"></div>' +
          '<div class="comment-actions"></div>' +
        '</div>';
      row.querySelector('.comment-text').textContent = c.text;

      var like = document.createElement('button');
      like.className = 'comment-like' + (c.liked ? ' on' : '');
      like.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><use href="#i-like"/></svg><span>' + c.likes + '</span>';
      like.addEventListener('click', function () {
        c.liked = !c.liked;
        c.likes += c.liked ? 1 : -1;
        like.classList.toggle('on', c.liked);
        like.querySelector('span').textContent = c.likes;
      });
      row.querySelector('.comment-actions').appendChild(like);

      var reply = document.createElement('button');
      reply.className = 'comment-reply-btn';
      reply.textContent = 'Reply';
      reply.addEventListener('click', function () { startReply(c); });
      row.querySelector('.comment-actions').appendChild(reply);

      // parent carries the spine only when something hangs off it
      var replies = c.replies || [];
      if (replies.length) row.classList.add('has-replies');
      cList.appendChild(row);

      // nested replies
      replies.forEach(function (r, ri) {
        var rr = document.createElement('div');
        // last reply terminates the spine
        rr.className = 'comment-row is-reply' + (ri === replies.length - 1 ? ' is-last' : '');
        rr.innerHTML =
          '<span class="viewer-avatar"><img src="' + (r.img || 'assets/me.png') + '" alt=""></span>' +
          '<div class="comment-main">' +
            '<div class="comment-top">' + r.name + (isVerified(r.name) ? badgeHTML() : '') + ' <span>· ' + r.when + '</span></div>' +
            '<div class="comment-text"></div>' +
            '<div class="comment-actions"></div>' +
          '</div>';
        rr.querySelector('.comment-text').textContent = r.text;

        var rLike = document.createElement('button');
        rLike.className = 'comment-like' + (r.liked ? ' on' : '');
        rLike.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><use href="#i-like"/></svg><span>' + r.likes + '</span>';
        rLike.addEventListener('click', function () {
          r.liked = !r.liked;
          r.likes += r.liked ? 1 : -1;
          rLike.classList.toggle('on', r.liked);
          rLike.querySelector('span').textContent = r.likes;
        });
        rr.querySelector('.comment-actions').appendChild(rLike);
        // replies are the leaf level — no Reply button on them
        cList.appendChild(rr);
      });
    });
  }

  // Replying targets a thread; the banner shows who you're answering
  var replyTarget = null;
  function startReply(comment) {
    replyTarget = comment;
    replyBar.hidden = false;
    replyWho.textContent = comment.name;
    cInput.placeholder = 'Reply to ' + comment.name + '…';
    cInput.focus();
  }
  function cancelReply() {
    replyTarget = null;
    replyBar.hidden = true;
    cInput.placeholder = 'Add a comment…';
  }

  function threadTotal(list) {
    return list.reduce(function (n, c) { return n + 1 + ((c.replies || []).length); }, 0);
  }
  function syncCommentCount(index) {
    var i = index === undefined ? activePost : index;
    var el = posts[i].querySelector('[data-toggle="comment"] .count');
    if (el) el.textContent = threadTotal(commentsByPost[i]);
  }
  // Badge counts must match the real threads, or opening one looks like it lost comments
  posts.forEach(function (_, i) { syncCommentCount(i); });

  function openComments(index) {
    activePost = index;
    renderComments();
    cSheet.classList.add('open');
    cBackdrop.classList.add('open');
    cSheet.setAttribute('aria-hidden', 'false');
  }
  function closeComments() {
    cSheet.classList.remove('open');
    cBackdrop.classList.remove('open');
    cSheet.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('commentsClose').addEventListener('click', closeComments);
  cBackdrop.addEventListener('click', closeComments);
  cInput.addEventListener('input', function () { cSend.disabled = !cInput.value.trim(); });
  document.getElementById('replyCancel').addEventListener('click', cancelReply);

  cForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = cInput.value.trim();
    if (!text) return;
    var entry = { name: 'William Jackson', when: 'now', text: text, likes: 0, img: 'assets/me.png' };

    if (replyTarget) {
      replyTarget.replies = replyTarget.replies || [];
      replyTarget.replies.push(entry);
      cancelReply();
      toast('Reply posted');
    } else {
      commentsByPost[activePost].push(entry);
      toast('Comment posted');
    }

    cInput.value = '';
    cSend.disabled = true;
    renderComments();
    syncCommentCount();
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
    if (save) save.addEventListener('click', function () {
      var on = save.classList.toggle('on');
      save.setAttribute('aria-label', on ? 'Remove from saved' : 'Save');
      toast(on ? 'Saved' : 'Removed from saved');
    });

    var comment = row.querySelector('[data-toggle="comment"]');
    if (comment) comment.addEventListener('click', function () {
      openComments(posts.indexOf(row.closest('.post')));
    });

    var share = row.querySelector('[data-toggle="share"]');
    if (share) share.addEventListener('click', openShare);
  });

  // ---- Share sheet ----
  var shareSheet = document.getElementById('shareSheet');
  var shareBackdrop = document.getElementById('shareBackdrop');
  function openShare() {
    // each share starts fresh — stale recipients would be a nasty misfire
    selected.clear();
    shareSearch.value = '';
    shareNote.value = '';
    renderPeople('');
    syncSend();
    shareSheet.classList.add('open');
    shareBackdrop.classList.add('open');
    shareSheet.setAttribute('aria-hidden', 'false');
  }
  function closeShare() {
    shareSheet.classList.remove('open');
    shareBackdrop.classList.remove('open');
    shareSheet.setAttribute('aria-hidden', 'true');
  }
  document.getElementById('shareClose').addEventListener('click', closeShare);
  shareBackdrop.addEventListener('click', closeShare);

  // ---- Recipients ----
  var SHARE_PEOPLE = [
    { name: 'Zack Morrison', img: 'assets/story1.png' },
    { name: 'Amara Osei', img: 'assets/me.png' },
    { name: 'Allis Bennett', img: 'assets/story2.png' },
    { name: 'William Jackson', img: 'assets/avatar1.png' },
    { name: 'Dani Okafor', img: 'assets/story2.png' },
    { name: 'Tobi Adeyemi', img: 'assets/avatar1.png' },
    { name: 'Marcus Reed', img: 'assets/me.png' },
    { name: 'Nia Campbell', img: 'assets/story1.png' }
  ];

  var peopleWrap = document.getElementById('sharePeople');
  var shareSearch = document.getElementById('shareSearch');
  var shareEmpty = document.getElementById('shareEmpty');
  var shareSelectedLabel = document.getElementById('shareSelected');
  var shareSendBtn = document.getElementById('shareSendBtn');
  var sendBadge = document.getElementById('sendBadge');
  var shareNote = document.getElementById('shareNote');
  var selected = new Set();

  function syncSend() {
    var n = selected.size;
    shareSendBtn.disabled = n === 0;
    sendBadge.hidden = n === 0;
    sendBadge.textContent = n;
    shareSelectedLabel.textContent = n ? n + ' selected' : '';
  }

  function renderPeople(term) {
    var q = (term || '').trim().toLowerCase();
    var list = q ? SHARE_PEOPLE.filter(function (p) { return p.name.toLowerCase().indexOf(q) !== -1; }) : SHARE_PEOPLE;
    shareEmpty.hidden = list.length > 0;
    peopleWrap.innerHTML = '';

    list.forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'share-person' + (selected.has(p.name) ? ' selected' : '');
      btn.innerHTML =
        '<span class="share-person-avatar">' +
          '<img src="' + p.img + '" alt="">' +
          '<span class="share-person-check">' +
            '<svg width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M1 5l3.2 3.2L11 1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</span>' +
        '</span>' +
        '<span class="share-person-name"></span>';
      btn.querySelector('.share-person-name').textContent = p.name;
      withBadge(btn.querySelector('.share-person-name'), p.name);

      btn.addEventListener('click', function () {
        if (selected.has(p.name)) selected.delete(p.name); else selected.add(p.name);
        btn.classList.toggle('selected', selected.has(p.name));
        syncSend();
      });

      peopleWrap.appendChild(btn);
    });
  }

  shareSearch.addEventListener('input', function () { renderPeople(shareSearch.value); });

  document.getElementById('shareForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!selected.size) return;
    var n = selected.size;
    var who = n === 1 ? Array.from(selected)[0] : n + ' people';
    closeShare();
    toast('Sent to ' + who);
  });

  // Quick actions sit alongside sending to people
  document.querySelectorAll('.share-act').forEach(function (item) {
    item.addEventListener('click', function () {
      var what = item.dataset.share;
      closeShare();
      toast(what === 'copy' ? 'Link copied'
          : what === 'story' ? 'Added to your story'
          : what === 'bussins' ? 'Opening Buzzins…'
          : 'Opening share options…');
    });
  });

  // ---- Follow links in the post credit line ----
  document.querySelectorAll('.credit .meta b').forEach(function (el) {
    el.style.cursor = 'pointer';
    el.addEventListener('click', function () {
      var following = el.textContent.trim() === 'Following';
      el.textContent = following ? 'Follow' : 'Following';
      toast(following ? 'Unfollowed ' + el.closest('.credit').querySelector('.name').textContent
                      : 'Following ' + el.closest('.credit').querySelector('.name').textContent);
    });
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
      if (tab.getAttribute('onclick')) return; // Profile navigates away
      tabs.forEach(function (t) { t.classList.remove('on'); });
      tab.classList.add('on');
      var label = (tab.querySelector('span:last-child') || {}).textContent;
      if (label === 'Saved') { location.href = 'saved.html'; return; }
      if (label && label !== 'Home') toast(label + ' is not built yet');
    });
  });

  // ---- Header, search and stories ----
  var bell = document.querySelector('.header .icon-btn');
  if (bell) bell.addEventListener('click', function () { location.href = 'activity.html'; });

  var searchBtn = document.querySelector('.search-circle');
  if (searchBtn) searchBtn.addEventListener('click', function () { location.href = 'search.html'; });

  document.querySelectorAll('.story').forEach(function (story) {
    story.addEventListener('click', function () {
      var name = (story.querySelector('.story-name') || {}).textContent || 'Story';
      if (/add story/i.test(name)) { toast('Story creation is not built yet'); return; }
      var ring = story.querySelector('.story-ring');
      if (ring.classList.contains('unwatched')) {
        ring.classList.remove('unwatched');
        ring.classList.add('watched');
      }
      toast(/live/i.test(ring.className) ? name + ' is live' : 'Viewing ' + name + "'s story");
    });
  });

  // ---- Tapping the copy or media opens the post detail ----
  posts.forEach(function (post) {
    if (post.classList.contains('sponsored')) return;
    [post.querySelector('.post-copy'), post.querySelector('.media'), post.querySelector('.quote')].forEach(function (el) {
      if (!el) return;
      el.style.cursor = 'pointer';
      el.addEventListener('click', function (e) {
        if (e.target.closest('button')) return; // let …more, mute etc. do their own thing
        location.href = 'post.html';
      });
    });
  });

  // ---- Tapping an author opens THAT person's profile, not yours ----
  function slugFor(name) { return name.trim().toLowerCase().replace(/[^a-z]+/g, ''); }
  document.querySelectorAll('.credit').forEach(function (credit) {
    var nameEl = credit.querySelector('.name');
    if (!nameEl) return;
    var slug = slugFor(nameEl.textContent);
    [credit.querySelector('.avatar'), nameEl].forEach(function (el) {
      if (!el) return;
      el.style.cursor = 'pointer';
      el.addEventListener('click', function () {
        location.href = 'profile.html' + '#user=' + slug;
      });
    });
  });

  // ---- Post overflow menu ----
  document.querySelectorAll('.credit .more').forEach(function (btn) {
    btn.addEventListener('click', function () { toast('Post options are not built yet'); });
  });

  // ---- Viewers sheet: who saw the ad ----
  var viewers = [
    { name: 'Zack Morrison', img: 'assets/story1.png', following: true },
    { name: 'Allis Bennett', img: 'assets/story2.png', following: false },
    { name: 'Amara Osei', img: 'assets/me.png', following: true },
    { name: 'William Jackson', img: 'assets/avatar1.png', following: false },
    { name: 'Dani Okafor', img: 'assets/story2.png', following: false },
    { name: 'Tobi Adeyemi', img: 'assets/story1.png', following: true },
    { name: 'Marcus Reed', img: 'assets/me.png', following: false },
    { name: 'Nia Campbell', img: 'assets/avatar1.png', following: false }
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
        '<span class="viewer-who"><span class="viewer-name">' + v.name + (isVerified(v.name) ? badgeHTML() : '') + '</span>' +
        '</span>';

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
    viewersList.querySelectorAll('.viewer-name').forEach(function (el) {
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
    else if (shareSheet.classList.contains('open')) closeShare();
    else if (cSheet.classList.contains('open')) closeComments();
    else if (viewersSheet.classList.contains('open')) closeViewers();
    else closeSheet();
  });
})();

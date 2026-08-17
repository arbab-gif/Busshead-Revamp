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

  // ---- Comments (same model as the feed sheet) ----
  var comments = [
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
  ];

  var list = document.getElementById('commentsList');
  var input = document.getElementById('commentInput');
  var send = document.getElementById('commentSend');
  var form = document.getElementById('commentForm');
  var replyBar = document.getElementById('replyBar');
  var replyWho = document.getElementById('replyWho');
  var detailCount = document.getElementById('detailCount');
  var replyTarget = null;

  function total() {
    return comments.reduce(function (n, c) { return n + 1 + (c.replies || []).length; }, 0);
  }

  function makeRow(c, isReply, parent) {
    var row = document.createElement('div');
    row.className = 'comment-row' + (isReply ? ' is-reply' : '');
    row.innerHTML =
      '<span class="viewer-avatar"><img src="' + (c.img || 'assets/me.png') + '" alt=""></span>' +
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

    // Reply only on top-level comments — replies are the leaf level
    if (!isReply) {
      var reply = document.createElement('button');
      reply.className = 'comment-reply-btn';
      reply.textContent = 'Reply';
      reply.addEventListener('click', function () { startReply(c); });
      row.querySelector('.comment-actions').appendChild(reply);
    }

    return row;
  }

  function render() {
    list.innerHTML = '';
    comments.forEach(function (c) {
      var replies = c.replies || [];
      var parent = makeRow(c, false, null);
      // parent carries the spine only when something hangs off it
      if (replies.length) parent.classList.add('has-replies');
      list.appendChild(parent);

      replies.forEach(function (r, i) {
        var row = makeRow(r, true, c);
        // last reply terminates the spine
        if (i === replies.length - 1) row.classList.add('is-last');
        list.appendChild(row);
      });
    });
    detailCount.textContent = total();
  }

  function startReply(c) {
    replyTarget = c;
    replyBar.hidden = false;
    replyWho.textContent = c.name;
    input.placeholder = 'Reply to ' + c.name + '…';
    input.focus();
  }
  function cancelReply() {
    replyTarget = null;
    replyBar.hidden = true;
    input.placeholder = 'Add a comment…';
  }
  document.getElementById('replyCancel').addEventListener('click', cancelReply);

  input.addEventListener('input', function () { send.disabled = !input.value.trim(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    var entry = { name: 'William Jackson', when: 'now', text: text, likes: 0, img: 'assets/me.png', replies: [] };
    if (replyTarget) {
      replyTarget.replies = replyTarget.replies || [];
      replyTarget.replies.push(entry);
      cancelReply();
      toast('Reply posted');
    } else {
      comments.push(entry);
      toast('Comment posted');
    }
    input.value = '';
    send.disabled = true;
    render();
  });

  // ---- Post actions ----
  var row = document.querySelector('.post .actions');
  var like = row.querySelector('[data-toggle="like"]');
  like.addEventListener('click', function () {
    var on = like.classList.toggle('on');
    var el = like.querySelector('.count');
    el.textContent = Math.max(0, parseInt(el.textContent, 10) + (on ? 1 : -1));
  });
  var save = row.querySelector('[data-toggle="save"]');
  save.addEventListener('click', function () {
    var on = save.classList.toggle('on');
    toast(on ? 'Saved' : 'Removed from saved');
  });
  row.querySelector('[data-toggle="share"]').addEventListener('click', function () { toast('Link copied'); });
  document.getElementById('postMore').addEventListener('click', function () { toast('Post options are not built yet'); });

  // author -> their profile
  var credit = document.querySelector('.credit');
  [credit.querySelector('.avatar'), credit.querySelector('.name')].forEach(function (el) {
    el.style.cursor = 'pointer';
    el.addEventListener('click', function () { location.href = 'profile.html' + '#user=williamjackson'; });
  });

  var follow = document.querySelector('.credit .meta b');
  follow.style.cursor = 'pointer';
  follow.addEventListener('click', function () {
    var following = follow.textContent.trim() === 'Following';
    follow.textContent = following ? 'Follow' : 'Following';
    toast(following ? 'Unfollowed William Jackson' : 'Following William Jackson');
  });

  render();
})();

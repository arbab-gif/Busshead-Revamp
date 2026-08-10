/* Tapping a person opens their profile.
 *
 * Delegated from the document because comments and the post view render their
 * people after load, so per-element wiring would miss everything built later.
 *
 * Someone else opens user.html; you open your own profile.html. Ownership is
 * declared per element via data-profile, so real routing is a data change.
 *
 * Prototype limit: there is one page per case, not one per person.
 */
(function () {
  var PEOPLE = [
    '.credit .avatar', '.credit .name',            // feed post
    '.pv-credit .avatar', '.pv-credit .name',      // post view
    '.comment .c-av', '.comment .c-name',          // comments and replies
    '.c-context .n'                                // the post being commented on
  ].join(',');

  function target(el) {
    var owner = el.closest('[data-profile]');
    return (owner && owner.getAttribute('data-profile')) || 'user.html';
  }

  function go(el) { location.href = target(el); }

  document.addEventListener('click', function (e) {
    var hit = e.target.closest(PEOPLE);
    if (!hit) return;
    if (e.target.closest('button') && !hit.contains(e.target.closest('button'))) return;
    e.preventDefault();
    go(hit);
  });

  // Keyboard: these are spans, so they need the affordance made explicit.
  function markup() {
    document.querySelectorAll(PEOPLE).forEach(function (el) {
      if (el.dataset.linked) return;
      el.dataset.linked = '1';
      el.style.cursor = 'pointer';
      el.setAttribute('role', 'link');
      el.setAttribute('tabindex', '0');
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(el); }
      });
    });
  }

  markup();
  // comments and the post view rebuild their people, so re-mark on change
  var host = document.querySelector('.phone') || document.body;
  new MutationObserver(markup).observe(host, { childList: true, subtree: true });
})();

/* Someone else's profile.
 *
 * Everything structural is shared with your own profile; only the parts that
 * depend on ownership differ. Edit and Share become Follow and Message, and
 * an overflow carries the actions you can only take on another person.
 */
(function () {
  var follow = document.getElementById('followBtn');
  var more = document.getElementById('userMore');

  if (follow) {
    follow.addEventListener('click', function () {
      var on = follow.classList.toggle('following');
      follow.classList.toggle('primary', !on);
      follow.classList.toggle('secondary', on);
      follow.innerHTML = on
        ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg> Following'
        : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><use href="#i-plus"/></svg> Follow';

      var counts = document.querySelector('.p-counts b');
      if (counts) {
        var n = parseInt(counts.textContent.replace(/,/g, ''), 10);
        counts.textContent = (on ? n + 1 : n - 1).toLocaleString('en-US');
      }
    });
  }

  // Report and block are destructive-ish and belong to another person, so they
  // sit behind an overflow rather than on the surface.
  var sheet = document.getElementById('userSheet');
  var backdrop = document.getElementById('userSheetBackdrop');

  function openSheet() {
    sheet.classList.add('open');
    backdrop.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
  }
  function closeSheet() {
    sheet.classList.remove('open');
    backdrop.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
  }

  if (more && sheet) {
    more.addEventListener('click', openSheet);
    backdrop.addEventListener('click', closeSheet);
    sheet.querySelectorAll('.c-menu-item').forEach(function (item) {
      item.addEventListener('click', function () {
        closeSheet();
        if (item.dataset.act === 'block') {
          // blocking removes you from each other's view, so it leaves the page
          setTimeout(function () { location.href = 'community.html'; }, 180);
        }
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('open')) closeSheet();
    });
  }
})();

// Reveal the fixed top wordmark only once the hero has been scrolled past.
(function () {
  var topbar = document.getElementById('topbar');
  var hero = document.querySelector('.hero');
  if (!topbar || !hero) return;

  var toggle = function () {
    var threshold = hero.offsetHeight * 0.6;
    if (window.scrollY > threshold) {
      topbar.classList.add('is-visible');
    } else {
      topbar.classList.remove('is-visible');
    }
  };

  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
})();

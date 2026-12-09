(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Nav border + mobile menu offset
  var nav = document.querySelector('.nav');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 10);
    if (!reduce) parallax();
  }
  function setNavH() { doc.style.setProperty('--nav-h', nav.getBoundingClientRect().bottom + 'px'); }
  window.addEventListener('resize', setNavH);
  setNavH();

  // Close mobile menu after choosing a link
  var btn = document.querySelector('.menu-btn');
  function setMenu(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); setNavH(); }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  document.querySelector('.nav-links').addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });

  // Gentle parallax on large images
  var layers = document.querySelectorAll('[data-parallax] img');
  function parallax() {
    var vh = window.innerHeight;
    layers.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      p = Math.max(-1, Math.min(1, p));
      img.style.transform = 'translate3d(0,' + (-8 + p * -5) + '%,0)';
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Swipe gallery dots
  var track = document.querySelector('.swap-track');
  var dots = document.querySelectorAll('.dots i');
  if (track && dots.length) {
    track.addEventListener('scroll', function () {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach(function (d, n) { d.classList.toggle('on', n === i); });
    }, { passive: true });
  }
})();

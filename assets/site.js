(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Count-up for statistics
  function countUp(el) {
    var to = parseInt(el.getAttribute('data-to'), 10);
    if (reduce || !to) { el.textContent = to; return; }
    var start = null, dur = 1600;
    function step(t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  }

  // Scroll reveal (+ count-up when a stat appears)
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('.count').forEach(countUp);
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Nav + mobile menu
  var nav = document.querySelector('.nav');
  function setNavH() { doc.style.setProperty('--nav-h', nav.getBoundingClientRect().bottom + 'px'); }
  window.addEventListener('resize', setNavH);
  setNavH();
  var btn = document.querySelector('.menu-btn');
  function setMenu(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); setNavH(); }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  document.querySelector('.nav-links').addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });

  // Subtle parallax on the family photo; timeline progress line
  var layers = document.querySelectorAll('[data-parallax] img');
  var timeline = document.querySelector('.timeline');
  function onScroll() {
    var vh = window.innerHeight;
    if (!reduce) {
      layers.forEach(function (img) {
        var r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        img.style.transform = 'translate3d(0,' + (-8 + p * -6) + '%,0)';
      });
    }
    if (timeline) {
      var t = timeline.getBoundingClientRect();
      var pct = Math.max(0, Math.min(1, (vh * 0.6 - t.top) / t.height));
      timeline.style.setProperty('--tl', (pct * 100).toFixed(1) + '%');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Case study: product photo and action photo trade places on a slow loop
  var cp = document.querySelector('.case-photo');
  if (cp && !reduce) setInterval(function () { if (!cp.matches(':hover')) cp.classList.toggle('alt'); }, 4200);

  // Contact form (concept: validates, but is not connected to an email service yet)
  var form = document.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      form.querySelectorAll('input, textarea').forEach(function (f) {
        var ok = f.checkValidity() && f.value.trim() !== '';
        f.closest('.field').classList.toggle('invalid', !ok);
        f.setAttribute('aria-invalid', !ok);
        if (!ok && !bad) bad = f;
      });
      if (bad) {
        status.className = 'form-status err';
        status.textContent = 'Please add your ' + bad.previousElementSibling.textContent.toLowerCase() + '.';
        bad.focus();
        return;
      }
      status.className = 'form-status';
      status.textContent = 'Thank you. This is a concept page, so your message was not sent yet.';
      form.reset();
    });
  }

  // Reviews: equal-height cards; "Read full review" opens the whole quote
  var dlg = document.querySelector('.review-dialog');
  var marquee = document.querySelector('.quote-marquee');
  function checkClamp() {
    document.querySelectorAll('.quote').forEach(function (q) {
      var p = q.querySelector('blockquote p'), b = q.querySelector('.q-more');
      if (p && b) b.hidden = p.scrollHeight <= p.clientHeight + 2;
    });
  }
  window.addEventListener('load', checkClamp);
  window.addEventListener('resize', checkClamp);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(checkClamp);
  checkClamp();
  if (dlg && marquee) {
    var body = dlg.querySelector('.rd-body'), lastBtn = null;
    marquee.addEventListener('click', function (e) {
      var b = e.target.closest('.q-more');
      if (!b) return;
      lastBtn = b;
      var q = b.closest('.quote');
      body.innerHTML = '';
      ['.q-top', 'blockquote', 'figcaption'].forEach(function (sel) {
        var n = q.querySelector(sel);
        if (n) body.appendChild(n.cloneNode(true));
      });
      var name = body.querySelector('figcaption strong');
      if (name) name.id = 'rd-name';
      marquee.classList.add('paused');
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    });
    dlg.querySelector('.rd-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      marquee.classList.remove('paused');
      if (lastBtn && !lastBtn.closest('[aria-hidden]')) lastBtn.focus();
    });
  }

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

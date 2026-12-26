/* Umora — nav, footer, cursor and fade-in for sub pages */
(function () {
  var S = window.NUE || {};
  var page = document.body.getAttribute('data-page') || 'home';
  var wa = 'https://wa.me/' + (S.whatsapp || '918445490666') + '?text=' +
    encodeURIComponent('Hello Umora! I would like a free consultation.');

  function link(href, label, key) {
    return '<a href="' + href + '"' + (page === key ? ' class="active"' : '') + '>' + label + '</a>';
  }

  /* nav */
  var navHost = document.getElementById('siteNav');
  if (navHost) {
    navHost.outerHTML =
      '<nav id="navbar">' +
      '<a href="index.html" class="nav-logo"><img src="logo.png" alt=""/><span>Umora<small> Interior Architecture &amp; Design</small></span></a>' +
      '<div class="nav-links">' +
      link('index.html', 'Home', 'home') +
      link('index.html#about', 'About', 'about') +
      link('index.html#services', 'Services', 'services') +
      link('projects.html', 'Projects', 'projects') +
      link('youtube.html', 'Reels', 'videos') +
      link('index.html#contact', 'Contact', 'contact') +
      '<a class="nav-m-cta" href="' + wa + '" target="_blank" rel="noopener">Book Consultation</a>' +
      '</div>' +
      '<a href="' + wa + '" target="_blank" rel="noopener" class="nav-cta">Book Consultation</a>' +
      '<button class="mobile-menu-btn" type="button" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '</nav>';
    var nb = document.getElementById('navbar');
    document.querySelector('.mobile-menu-btn').addEventListener('click', function () {
      nb.classList.toggle('menu-open');
    });
    nb.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nb.classList.remove('menu-open'); });
    });
  }

  /* footer */
  var footHost = document.getElementById('siteFooter');
  if (footHost) {
    footHost.outerHTML =
      '<footer class="site-footer" id="contact">' +
      '<div class="ft-glow" aria-hidden="true"></div><div class="ft-wrap"><div class="ft-grid">' +
      '<div class="ft-col ft-brandcol"><div class="ft-brand"><img src="logo.png" alt="Umora"/><span>Umora</span></div>' +
      '<h2 class="ft-tag">Make your home <em>beautiful.</em></h2>' +
      '<p class="ft-about">Complete interior design solutions — 2D/3D design, modular and turnkey interiors, from concept to completion.</p>' +
      '<div class="ft-social">' +
      '<a href="' + (S.instagram || '#') + '" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>' +
      '<a href="' + (S.facebook || '#') + '" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>' +
      '<a href="' + wa + '" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
      '<a href="tel:+' + (S.phone || S.whatsapp || '918445490666') + '" aria-label="Call"><i class="fa-solid fa-phone"></i></a>' +
      '</div></div>' +
      '<div class="ft-col"><h4>What We Design</h4><ul>' +
      '<li><a href="index.html#portfolio">Premium Kitchens</a></li>' +
      '<li><a href="index.html#portfolio">Master Bedrooms</a></li>' +
      '<li><a href="index.html#portfolio">Kids Rooms</a></li>' +
      '<li><a href="index.html#portfolio">Pooja Units</a></li>' +
      '<li><a href="index.html#portfolio">Living Rooms</a></li></ul></div>' +
      '<div class="ft-col ft-contact"><h4>Contact</h4>' +
      '<a class="ft-card" href="tel:+' + (S.phone || S.whatsapp || '918445490666') + '"><i class="fa-solid fa-phone"></i><span>+91 84454 90666</span></a>' +
      '<a class="ft-card" href="tel:+917983670899"><i class="fa-solid fa-phone"></i><span>+91 79836 70899</span></a>' +
      '<a class="ft-card" href="mailto:' + (S.email || 'maliksigma906@gmail.com') + '"><i class="fa-solid fa-envelope"></i><span>' + (S.email || 'maliksigma906@gmail.com') + '</span></a>' +
      '<a class="ft-card" href="' + (S.instagram || '#') + '" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i><span>@umora.interiors</span></a>' +
      '<a class="ft-card" href="' + (S.facebook || '#') + '" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-f"></i><span>Dkwinteriorsolution</span></a>' +
      '</div></div><div class="ft-mark" aria-hidden="true">UMORA</div>' +
      '<div class="ft-bottom"><span>© 2026 Umora. All rights reserved.</span>' +
      '<a href="' + (page === 'home' ? '#hero' : 'index.html#hero') + '" class="ft-top" aria-label="Back to top">Back to top <i class="fa-solid fa-arrow-up"></i></a></div></div>' +
      '</footer>';
  }

  /* cursor */
  var c = document.querySelector('.cursor'), r = document.querySelector('.cursor-ring');
  if (!c || !r) {
    c = document.createElement('div'); r = document.createElement('div');
    c.className = 'cursor'; r.className = 'cursor-ring';
    document.body.appendChild(c); document.body.appendChild(r);
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
    (function loop() {
      c.style.left = mx + 'px'; c.style.top = my + 'px';
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      r.style.left = rx + 'px'; r.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var hot = e.target.closest && e.target.closest('a, button, .p-card, .yt-card');
      r.style.transform = hot ? 'translate(-50%,-50%) scale(2)' : 'translate(-50%,-50%) scale(1)';
      r.style.opacity = hot ? '.3' : '.5';
    });
  }

  /* fade-in on scroll (call window.observeFades() after adding new .fade-up nodes) */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  window.observeFades = function (root) {
    (root || document).querySelectorAll('.fade-up:not(.seen)').forEach(function (el) {
      el.classList.add('seen'); io.observe(el);
    });
  };
  window.observeFades();
})();
/* Umora — shared config, floating social wall, video cards.
   Edit the links and the VIDEOS list below. */
window.NUE = {
  whatsapp: '918445490666',
  phone: '918445490666',
  alternatePhone: '917983670899',
  email: 'maliksigma906@gmail.com',
  facebook: 'https://www.facebook.com/Dkwinteriorsolution',
  instagram: 'https://www.instagram.com/umora.interiors/',
  reels: 'https://www.instagram.com/umora.interiors/reels/',

  /* Cards open your Instagram reels. To play a YouTube video on the page instead,
     put its video ID in `id`. */
  videos: [
    { id: '', tag: 'Kitchen',     title: 'Premium Modular Kitchen Tour',   img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=75' },
    { id: '', tag: 'Bedroom',     title: 'Master Bedroom Makeover',        img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900&q=75' },
    { id: '', tag: 'Pooja Unit',  title: 'Elegant Pooja Unit Ideas',       img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=75' },
    { id: '', tag: 'Living Room', title: 'Luxury Living Room Walkthrough', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=75' },
    { id: '', tag: 'Kids Room',   title: 'Playful Kids Room Design',       img: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900&q=75' },
    { id: '', tag: 'Full Home',   title: 'Complete Home Interior Tour',    img: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=900&q=75' }
  ]
};

(function () {
  var S = window.NUE;
  var vm = null;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------- YouTube cards + player ---------- */
  function openVideo(id) {
    if (!vm) {
      vm = document.createElement('div');
      vm.className = 'yt-modal';
      vm.innerHTML = '<button class="yt-close" type="button" aria-label="Close">&times;</button><div class="yt-frame"></div>';
      document.body.appendChild(vm);
      vm.addEventListener('click', function (e) {
        if (e.target === vm || e.target.classList.contains('yt-close')) closeVideo();
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeVideo(); });
    }
    vm.querySelector('.yt-frame').innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    vm.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeVideo() {
    if (!vm) return;
    vm.classList.remove('open');
    vm.querySelector('.yt-frame').innerHTML = '';
    document.body.style.overflow = '';
  }

  window.renderVideos = function (el, limit) {
    var list = limit ? S.videos.slice(0, limit) : S.videos;
    el.innerHTML = list.map(function (v, i) {
      var thumb = v.id ? 'https://img.youtube.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg' : v.img;
      var link = v.id ? '#' : S.reels;
      var extra = v.id ? ' data-yt="' + esc(v.id) + '"' : ' target="_blank" rel="noopener"';
      return '<a class="yt-card" style="animation-delay:' + (i * 0.08) + 's" href="' + esc(link) + '"' + extra + '>' +
        '<div class="yt-thumb"><img src="' + esc(thumb) + '" alt="' + esc(v.title) + '" loading="lazy"/>' +
        '<span class="yt-play"><i class="fa-solid fa-play"></i></span></div>' +
        '<div class="yt-meta"><span>' + esc(v.tag) + '</span><h3>' + esc(v.title) + '</h3></div></a>';
    }).join('');
    el.addEventListener('click', function (e) {
      var a = e.target.closest('[data-yt]');
      if (a) { e.preventDefault(); openVideo(a.getAttribute('data-yt')); }
    });
  };

  /* ---------- Floating social wall ---------- */
  function buildSocial() {
    var wa = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent('Hello Umora! I would like a free consultation.');
    var w = document.createElement('aside');
    w.className = 'social-wall';
    w.setAttribute('aria-label', 'Follow Umora');
    w.innerHTML =
      '<button type="button" class="sw-follow" aria-label="Follow us">Follow Now</button>' +
      '<a class="sw-item sw-ig" href="' + S.instagram + '" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i><b>Instagram</b></a>' +
      '<a class="sw-item sw-fb" href="' + S.facebook + '" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i><b>Facebook</b></a>' +
      '<a class="sw-item sw-ph" href="tel:+' + S.phone + '" aria-label="Call"><i class="fa-solid fa-phone"></i><b>Call</b></a>' +
      '<a class="sw-item sw-wa" href="' + wa + '" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i><b>WhatsApp</b></a>';
    document.body.appendChild(w);

    w.querySelector('.sw-follow').addEventListener('click', function () {
      w.classList.toggle('open');
    });
    w.querySelector('.sw-wa').addEventListener('click', function (e) {
      if (typeof window.openWa === 'function') { e.preventDefault(); window.openWa(); }
    });
  }

  function init() {
    buildSocial();
    var g = document.getElementById('ytGrid');
    if (g) window.renderVideos(g, parseInt(g.getAttribute('data-limit'), 10) || 0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

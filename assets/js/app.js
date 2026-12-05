/* Robo Tools — rendering delle pagine a partire da data.js */
(function () {
  'use strict';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  /* Internal links always open in the same tab: some browsers (Comet) open them in a new one.
     Ctrl, Cmd, Shift, Alt and middle click keep their normal meaning; downloads and external links are left alone. */
  window.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) { return; }
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.hasAttribute('download')) { return; }
    var url;
    try { url = new URL(a.getAttribute('href'), window.location.href); } catch (err) { return; }
    if (url.origin !== window.location.origin) { return; }
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) { return; } /* anchor in this page */
    e.preventDefault();
    window.location.assign(url.href);
  });

  /* visit statistics (GoatCounter, no cookies): on only when SITE.statsCode holds a valid code (data.js).
     count.js counts the page views by itself and ignores localhost and local files. */
  function statsOn() { return /^[a-z0-9-]+$/.test(SITE.statsCode || ''); }
  if (statsOn()) {
    var counter = document.createElement('script');
    counter.async = true;
    counter.setAttribute('data-goatcounter', 'https://' + SITE.statsCode + '.goatcounter.com/count');
    counter.src = 'https://gc.zgo.at/count.js';
    document.head.appendChild(counter);
    /* every download (plain link or after the donate box) ends in a click on an <a download>: counted as an event per file */
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[download]') : null;
      if (!a || !window.goatcounter || !window.goatcounter.count) { return; }
      var file = String(a.getAttribute('href')).split('/').pop();
      window.goatcounter.count({ path: 'download/' + file, title: 'Download ' + file, event: true });
    }, true);
  }

  /* the programs (PROGRAMS in data.js): stand-alone programs, not plugins; their page is the same as a plugin's */
  function programs() { return typeof PROGRAMS !== 'undefined' ? PROGRAMS : []; }
  /* a plugin or a program by its id: { list, idx } (list: PLUGINS or PROGRAMS), or null */
  function findItem(id) {
    var lists = [PLUGINS, programs()];
    for (var l = 0; l < lists.length; l++) {
      for (var i = 0; i < lists[l].length; i++) { if (lists[l][i].id === id) { return { list: lists[l], idx: i }; } }
    }
    return null;
  }
  /* p.video (id YouTube) o p.videos (elenco di id) diventano le prime voci della galleria, come "yt:<id>" */
  function imgs(p) {
    var list = p.images || ['assets/img/placeholder/' + p.id + '-1.svg', 'assets/img/placeholder/' + p.id + '-2.svg'];
    var ids = p.videos || (p.video ? [p.video] : []), vids = [], i;
    for (i = 0; i < ids.length; i++) { vids.push('yt:' + ids[i]); }
    return vids.concat(list);
  }
  /* galleria 16:9: tutte le immagini (e l'eventuale video) nello stesso riquadro, frecce per scorrere */
  var ARR_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
  var ARR_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  var ICO_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var ICO_ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8M8 10.5h5M10.5 8v5"/></svg>';
  function gallery(list, start, alt, extra) {
    var s = '', d = '', many = list.length > 1;
    start = many ? (start % list.length) : 0;
    for (var i = 0; i < list.length; i++) {
      var item = list[i], isVideo = /^yt:/.test(item), on = i === start ? ' on' : '';
      var label = esc(alt) + (many ? ' (' + (i + 1) + '/' + list.length + ')' : '');
      var lazy = i === start ? '' : ' loading="lazy"';
      if (isVideo) {
        var vid = esc(item.slice(3));
        s += '<div class="gal-slide' + on + '" data-video="' + vid + '">' +
          '<img src="https://img.youtube.com/vi/' + vid + '/hqdefault.jpg" alt="' + label + '"' + lazy + '>' +
          '<button type="button" class="gal-play" data-video="' + vid + '" aria-label="Guarda il video">' + ICO_PLAY + '</button>' +
          '<button type="button" class="gal-zoom" data-video="' + vid + '" aria-label="Guarda il video ingrandito">' + ICO_ZOOM + '</button></div>';
      } else {
        s += '<div class="gal-slide' + on + '">' +
          '<img src="' + esc(item) + '" alt="' + label + '"' + lazy + '>' +
          '<button type="button" class="gal-zoom" data-src="' + esc(item) + '" aria-label="Ingrandisci immagine">' + ICO_ZOOM + '</button></div>';
      }
      d += '<i class="' + (i === start ? 'on' : '') + '"></i>';
    }
    return '<div class="gal' + (many ? ' multi' : '') + '" data-i="' + start + '">' + s + (extra || '') +
      (many ? '<button type="button" class="gal-btn prev" data-dir="-1" aria-label="Immagine precedente">' + ARR_L + '</button>' +
        '<button type="button" class="gal-btn next" data-dir="1" aria-label="Immagine successiva">' + ARR_R + '</button>' +
        '<span class="gal-dots">' + d + '</span>' : '') + '</div>';
  }

  /* immagini molto piu larghe o piu strette del riquadro 16:9 (es. una barra strumenti):
     intere e centrate, senza ritaglio e senza ingrandirle oltre la loro misura. */
  function fitGalleryImage(img) {
    var slide = img.parentNode, w = img.naturalWidth, h = img.naturalHeight;
    if (!slide || !slide.classList || !slide.classList.contains('gal-slide') || slide.hasAttribute('data-video') || !w || !h) { return; }
    var r = w / h;
    if (r > 2.2 || r < 1.4) { slide.classList.add('fit'); }
  }
  document.addEventListener('load', function (e) {
    if (e.target && e.target.tagName === 'IMG') { fitGalleryImage(e.target); }
  }, true);
  function fitLoadedGalleryImages() {
    var imgs = document.querySelectorAll('.gal-slide img');
    for (var i = 0; i < imgs.length; i++) { if (imgs[i].complete) { fitGalleryImage(imgs[i]); } }
  }
  window.addEventListener('load', fitLoadedGalleryImages);

  /* lightbox: apre foto o video (YouTube) ingranditi, sopra il resto della pagina.
     Se la galleria di origine ha più di un elemento, mostra anche le frecce
     prev/next e un contatore, così si può scorrere l'intera galleria del
     plugin restando nell'immagine ingrandita. */
  var lbItems = [], lbIndex = 0, lbSourceGal = null;

  function lightboxEl() {
    var box = $('#lightbox');
    if (box) { return box; }
    box = document.createElement('div');
    box.id = 'lightbox';
    box.className = 'lightbox';
    box.innerHTML = '<button type="button" class="lightbox-close" aria-label="Chiudi">&times;</button><div class="lightbox-inner"></div>' +
      '<button type="button" class="lightbox-btn lightbox-prev" data-dir="-1" aria-label="Immagine precedente">' + ARR_L + '</button>' +
      '<button type="button" class="lightbox-btn lightbox-next" data-dir="1" aria-label="Immagine successiva">' + ARR_R + '</button>' +
      '<span class="lightbox-count"></span>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      if (e.target === box || (e.target.closest && e.target.closest('.lightbox-close'))) { closeLightbox(); return; }
      var nav = e.target.closest ? e.target.closest('.lightbox-btn') : null;
      if (nav) { e.preventDefault(); e.stopPropagation(); showLightboxItem(lbIndex + parseInt(nav.getAttribute('data-dir'), 10)); }
    });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('on')) { return; }
      if (e.key === 'Escape') { closeLightbox(); }
      else if (e.key === 'ArrowLeft') { showLightboxItem(lbIndex - 1); }
      else if (e.key === 'ArrowRight') { showLightboxItem(lbIndex + 1); }
    });
    return box;
  }

  function lightboxItemHtml(item) {
    return item.video
      ? '<iframe src="https://www.youtube.com/embed/' + esc(item.video) + '?autoplay=1&rel=0" title="Video" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>'
      : '<img src="' + esc(item.src) + '" alt="">';
  }

  function showLightboxItem(i) {
    if (!lbItems.length) { return; }
    lbIndex = (i + lbItems.length) % lbItems.length;
    var box = lightboxEl();
    box.querySelector('.lightbox-inner').innerHTML = lightboxItemHtml(lbItems[lbIndex]);
    var many = lbItems.length > 1;
    box.classList.toggle('multi', many);
    box.querySelector('.lightbox-count').textContent = many ? (lbIndex + 1) + ' / ' + lbItems.length : '';
    // Tiene sincronizzata la galleria di origine, così quando si chiude il
    // lightbox la pagina mostra l'ultima immagine vista ingrandita.
    if (lbSourceGal) {
      var sl = lbSourceGal.querySelectorAll('.gal-slide'), dots = lbSourceGal.querySelectorAll('.gal-dots i');
      for (var k = 0; k < sl.length; k++) {
        sl[k].className = 'gal-slide' + (k === lbIndex ? ' on' : '');
        if (dots[k]) { dots[k].className = k === lbIndex ? 'on' : ''; }
      }
      lbSourceGal.setAttribute('data-i', lbIndex);
    }
  }

  function openLightboxGallery(items, start, sourceGal) {
    lbItems = items;
    lbSourceGal = sourceGal || null;
    var box = lightboxEl();
    box.classList.add('on');
    document.body.style.overflow = 'hidden';
    showLightboxItem(start || 0);
  }

  function closeLightbox() {
    var box = $('#lightbox');
    if (!box || !box.classList.contains('on')) { return; }
    box.classList.remove('on');
    box.querySelector('.lightbox-inner').innerHTML = ''; // ferma il video se era in riproduzione
    document.body.style.overflow = '';
    lbItems = []; lbSourceGal = null;
  }

  /* ---------------------------------------------------------- donate gate */
  // Shown before a .rbz download on plugins with donationPrompt: true (data.js).
  // "Fai un'offerta" opens the PayPal donation page in a new tab and still starts
  // the download right after; "Continua gratuitamente" just starts the download.
  var DONATE_URL = 'https://www.paypal.com/donate/?hosted_button_id=XB6JEM2GHLLT6';

  function triggerDownload(url) {
    var a = document.createElement('a');
    a.href = url;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function donateModalEl() {
    var box = $('#donate-modal');
    if (box) { return box; }
    box = document.createElement('div');
    box.id = 'donate-modal';
    box.className = 'donate-modal';
    box.innerHTML =
      '<div class="donate-box">' +
        '<button type="button" class="donate-close" aria-label="Chiudi">&times;</button>' +
        '<h3 id="donate-title"></h3>' +
        '<p id="donate-text"></p>' +
        '<div class="donate-actions">' +
          '<button type="button" class="btn btn-outline" id="donate-free"></button>' +
          '<button type="button" class="btn btn-red" id="donate-offer"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      if (e.target === box || (e.target.closest && e.target.closest('.donate-close'))) { closeDonateModal(); }
    });
    return box;
  }

  function openDonateModal(url, isProgram) {
    var box = donateModalEl();
    box.setAttribute('data-url', url);
    $('#donate-title').textContent = tUI(isProgram ? 'donate.title.program' : 'donate.title');
    $('#donate-text').textContent = tUI('donate.text');
    $('#donate-free').textContent = tUI('donate.free');
    $('#donate-offer').textContent = tUI('donate.offer');
    box.classList.add('on');
    document.body.style.overflow = 'hidden';
  }

  function closeDonateModal() {
    var box = $('#donate-modal');
    if (!box) { return; }
    box.classList.remove('on');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#donate-free')) {
      var url1 = $('#donate-modal').getAttribute('data-url');
      closeDonateModal();
      triggerDownload(url1);
      return;
    }
    if (e.target.closest && e.target.closest('#donate-offer')) {
      var url2 = $('#donate-modal').getAttribute('data-url');
      closeDonateModal();
      triggerDownload(url2);
      // the donation page opens in this same tab (a moment later, so the download starts first)
      setTimeout(function () { window.location.href = DONATE_URL; }, 700);
    }
  });

  document.addEventListener('click', function (e) {
    var zoom = e.target.closest ? e.target.closest('.gal-zoom, .gal-play') : null;
    if (zoom) {
      e.preventDefault(); e.stopPropagation();
      var gal = zoom.closest('.gal');
      var slides = gal ? gal.querySelectorAll('.gal-slide') : [zoom.closest('.gal-slide')];
      var items = [], startIndex = 0;
      for (var s = 0; s < slides.length; s++) {
        var slide = slides[s], sv = slide.getAttribute('data-video');
        items.push(sv ? { video: sv } : { src: slide.querySelector('img').getAttribute('src') });
        if (slide === zoom.closest('.gal-slide')) { startIndex = s; }
      }
      openLightboxGallery(items, startIndex, gal);
      return;
    }
    var b = e.target.closest ? e.target.closest('.gal-btn') : null;
    if (!b) { return; }
    e.preventDefault(); e.stopPropagation();
    var g = b.parentNode, sl = g.querySelectorAll('.gal-slide'), dots = g.querySelectorAll('.gal-dots i');
    var n = (parseInt(g.getAttribute('data-i'), 10) + parseInt(b.getAttribute('data-dir'), 10) + sl.length) % sl.length;
    for (var k = 0; k < sl.length; k++) {
      sl[k].className = 'gal-slide' + (k === n ? ' on' : '');
      if (dots[k]) { dots[k].className = k === n ? 'on' : ''; }
    }
    g.setAttribute('data-i', n);
  }, true);
  function icon(p, big) {
    return '<span class="plugin-icon"' + (big ? '' : '') + '><img src="' + esc(p.icon || ('assets/img/icons/' + p.id + '.png')) + '" alt="" width="32" height="32"></span>';
  }

  /* logo: cubo isometrico con faccia rossa */
  var LOGO = '<svg viewBox="0 0 200 200" aria-hidden="true">' +
    '<polygon points="100,10 177.9,55 177.9,145 100,190 22.1,145 22.1,55" fill="#16171a"/>' +
    '<g transform="translate(100 55) scale(.84) translate(-100 -55)"><polygon points="100,10 177.9,55 100,100 22.1,55" fill="#fff"/></g>' +
    '<g transform="translate(61 122.5) scale(.84) translate(-61 -122.5)"><polygon points="22.1,55 100,100 100,190 22.1,145" fill="#fff"/></g>' +
    '<g transform="translate(139 122.5) scale(.84) translate(-139 -122.5)"><polygon points="100,100 177.9,55 177.9,145 100,190" fill="#fff"/></g>' +
    '<g transform="translate(100 55) scale(.45) translate(-100 -55)"><polygon points="100,10 177.9,55 100,100 22.1,55" fill="#e02424"/></g>' +
    '<g transform="translate(61 122.5) scale(.45) translate(-61 -122.5)"><polygon points="22.1,55 100,100 100,190 22.1,145" fill="#9a9ca3"/></g>' +
    '<g transform="translate(139 122.5) scale(.45) translate(-139 -122.5)"><polygon points="100,100 177.9,55 177.9,145 100,190" fill="#9a9ca3"/></g></svg>';

  /* brand wordmark: "robo" logo image (same height as the nameplate text) + "Tools" */
  var BRAND_WORD = '<span class="brand-word notranslate" translate="no"><img src="assets/img/logo-robo-word.png" alt="robo"><span>Tools</span></span>';

  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  // Operating systems: a window of four panes (Windows) and an apple (macOS), simple drawings
  var OS_WIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.2l7.5-1v7.3H3zM11.5 4.1L21 3v8.5h-9.5zM3 12.5h7.5v7.3L3 18.8zM11.5 12.5H21V21l-9.5-1.1z"/></svg>';
  var OS_MAC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.6c-1.6-1.2-4.4-1.3-5.9.6-1.8 2.2-1.3 6.3.6 9.2 1 1.5 2.1 2.9 3.4 2.7.9-.1 1.2-.6 1.9-.6s1 .5 1.9.6c1.3.2 2.4-1.2 3.4-2.7 1.9-2.9 2.4-7 .6-9.2-1.5-1.9-4.3-1.8-5.9-.6zM12.4 6.4c.2-1.6 1.3-2.9 2.9-3.2-.1 1.6-1.2 3-2.9 3.2z"/></svg>';

  // The systems a plugin works on: Windows always, macOS when its data says os: 'both'
  function osMac(p) { return p.os === 'both'; }
  function osIcons(p) {
    var t = tUI(osMac(p) ? 'os.both' : 'os.win');
    return '<span class="os" title="' + esc(t) + '" aria-label="' + esc(t) + '">' +
      '<span class="os-i" title="Windows">' + OS_WIN + '</span>' + (osMac(p) ? '<span class="os-i" title="macOS">' + OS_MAC + '</span>' : '') + '</span>';
  }

  /* metà dei link plugin per ciascuna colonna del footer */
  function half(links, part) {
    var list = links.split('</a>').filter(function (x) { return x; });
    var cut = Math.ceil(list.length / 2);
    return (part ? list.slice(cut) : list.slice(0, cut)).join('</a>') + '</a>';
  }

  /* GLOBE (nera) — stesso disegno usato nelle finestre dei plugin (vedi robo fillet). */
  var GLOBE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20"></path></svg>';

  function buildLangMenu() {
    var menu = $('#langMenu');
    if (!menu) { return; }
    var cur = getLang(), html = '';
    for (var i = 0; i < LANGS.length; i++) {
      html += '<li><button type="button" class="lang-item' + (LANGS[i][0] === cur ? ' active' : '') + '" data-lang="' + LANGS[i][0] + '">' + esc(LANGS[i][1]) + '</button></li>';
    }
    menu.innerHTML = html;
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('#langBtn') : null;
    var menu = $('#langMenu');
    if (btn) {
      e.preventDefault(); e.stopPropagation();
      if (menu) { menu.hidden = !menu.hidden; }
      return;
    }
    var item = e.target.closest ? e.target.closest('.lang-item') : null;
    if (item) {
      setLang(item.getAttribute('data-lang'));
      location.reload();
      return;
    }
    if (menu && !menu.hidden && (!e.target.closest || !e.target.closest('.lang-wrap'))) { menu.hidden = true; }
  });

  /* ------------------------------------------------------ header + footer */
  /* Highlights the nav link for the current section/page (black background, bold white text). */
  function setActiveNav(which) {
    var all = document.querySelectorAll('.nav a.navlink');
    for (var i = 0; i < all.length; i++) {
      all[i].classList.toggle('nav-active', all[i].getAttribute('data-nav') === which);
    }
  }

  function chrome(isHome) {
    var base = isHome ? '' : 'index.html';
    $('#site-header').innerHTML =
      '<div class="wrap"><a class="brand" href="index.html">' + LOGO + BRAND_WORD + '</a>' +
      '<nav class="nav"><a class="navlink" data-nav="programs" href="' + base + '#programmi">' + tUI('nav.programs') + '</a><a class="navlink" data-nav="plugin" href="' + base + '#plugin">' + tUI('nav.plugin') + '</a><a class="navlink" data-nav="install" href="' + base + '#installazione">' + tUI('nav.install') + '</a><a class="navlink" data-nav="contact" href="contatti.html">' + tUI('nav.contact') + '</a>' +
      '<div class="lang-wrap"><button class="lang-btn" id="langBtn" type="button" title="' + esc(tUI('lang.title')) + '">' + GLOBE + '<span>' + esc(tUI('lang.label')) + '</span></button><ul class="lang-menu" id="langMenu" hidden></ul></div>' +
      '</nav></div>';
    buildLangMenu();

    var links = '';
    for (var i = 0; i < PLUGINS.length; i++) {
      links += '<a href="plugin.html?id=' + PLUGINS[i].id + '">' + esc(PLUGINS[i].name) + '</a>';
    }
    $('#site-footer').innerHTML =
      '<div class="wrap"><div><a class="brand" href="index.html">' + LOGO + BRAND_WORD + '</a>' +
      '<p>' + tUI('footer.tagline') + '<br>' + tUI('footer.compat') + ' ' + esc(SITE.compat) + '.</p>' +
      '<p style="margin-top:10px"><a href="contatti.html" style="display:inline;font-weight:600;color:#fff">' + tUI('footer.contact') + '</a></p></div>' +
      '<div><h4>' + tUI('nav.plugin') + '</h4>' + half(links, 0) + '</div>' +
      '<div><h4>&nbsp;</h4>' + half(links, 1) + '</div>' +
      '<p class="copy">© ' + new Date().getFullYear() + ' Robo Tools. ' + tUI('footer.copy') + (statsOn() ? ' ' + esc(tUI('footer.stats')) : '') + '</p></div>';
  }

  /* ------------------------------------------------------------------ home */
  function card(p) {
    return '<a class="card" href="plugin.html?id=' + p.id + '" data-cat="' + esc(p.category) + '">' +
      '<div class="thumb">' + gallery(imgs(p), 0, tUI('gal.previewof').replace('{n}', p.name), '<span class="badge">' + esc(catLabel(p.category)) + '</span>') + '</div>' +
      '<div class="body"><div class="head">' + icon(p) + '<div><h3>' + esc(p.name) + '</h3><span class="ver">v' + esc(p.version) + '</span>' + osIcons(p) + '</div></div>' +
      '<p>' + esc(pf(p, 'tagline')) + '</p><span class="more">' + tUI('card.more') + '</span></div></a>';
  }

  function home() {
    chrome(true);
    applyStaticI18n();
    $('#count').textContent = PLUGINS.length;
    var chips = '<button class="chip on" data-f="">' + tUI('chip.all') + '</button>';
    for (var i = 0; i < CATEGORIES.length; i++) {
      chips += '<button class="chip" data-f="' + esc(CATEGORIES[i]) + '">' + esc(catLabel(CATEGORIES[i])) + '</button>';
    }
    $('#chips').innerHTML = chips;
    // what the two symbols on the cards mean
    $('#os-legend').innerHTML = '<span class="os-l-title">' + tUI('os.legend') + '</span>' +
      '<span class="os-l"><span class="os">' + OS_WIN + '</span>Windows</span><span class="os-l"><span class="os">' + OS_MAC + '</span>macOS</span>';
    var html = '';
    for (var j = 0; j < PLUGINS.length; j++) { html += card(PLUGINS[j]); }
    $('#grid').innerHTML = html;
    var progGrid = $('#grid-programs');
    if (progGrid) {
      var progHtml = '', progs = programs();
      for (var pg = 0; pg < progs.length; pg++) { progHtml += card(progs[pg]); }
      progGrid.innerHTML = progHtml;
    }

    $('#chips').addEventListener('click', function (ev) {
      var b = ev.target.closest('.chip');
      if (!b) { return; }
      var f = b.getAttribute('data-f');
      var all = document.querySelectorAll('.chip');
      for (var k = 0; k < all.length; k++) { all[k].classList.toggle('on', all[k] === b); }
      var cards = document.querySelectorAll('#grid .card');
      for (var m = 0; m < cards.length; m++) {
        cards[m].style.display = (!f || cards[m].getAttribute('data-cat') === f) ? '' : 'none';
      }
    });

    /* Scroll-spy: highlights "Plugin" or "Installazione" in the nav as that section scrolls into view. */
    if (window.IntersectionObserver) {
      var sections = [['programs', $('#programmi')], ['plugin', $('#plugin')], ['install', $('#installazione')]].filter(function (pair) { return pair[1]; });
      var observer = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (en) { return en.isIntersecting; });
        if (!visible.length) { return; }
        visible.sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
        var tid = visible[0].target.id;
        var id = tid === 'installazione' ? 'install' : (tid === 'programmi' ? 'programs' : tid);
        setActiveNav(id);
      }, { rootMargin: '-45% 0px -45% 0px', threshold: [0, .25, .5, .75, 1] });
      sections.forEach(function (pair) { observer.observe(pair[1]); });
    }
  }

  /* ---------------------------------------------------------------- plugin */
  function plugin() {
    chrome(false);
    var m = /[?&]id=([a-z0-9_]+)/.exec(location.search);
    var found = m ? findItem(m[1]) : null;
    var root = $('#plugin-root');
    if (!found) {
      setActiveNav('plugin');
      root.innerHTML = '<div class="wrap" style="padding:120px 0"><h1>' + tUI('plugin.notfound.title') + '</h1><p class="muted" style="margin-top:12px"><a href="index.html#plugin" style="color:var(--red)">' + tUI('plugin.notfound.back') + '</a></p></div>';
      return;
    }
    var list = found.list, idx = found.idx, p = list[idx];
    var isProg = !!p.program; // a program (PROGRAMS): its own crumbs, download label and compatibility
    var listAnchor = isProg ? 'programmi' : 'plugin';
    setActiveNav(isProg ? 'programs' : 'plugin');
    var im = imgs(p);
    var tagline = pf(p, 'tagline'), simple = pf(p, 'simple'), pSteps = pf(p, 'steps'), pHow = pf(p, 'how'), pPros = pf(p, 'pros'), pSolves = pf(p, 'solves'), pSpecs = pf(p, 'specs');
    document.title = p.name + ' — Robo Tools';
    var meta = $('meta[name="description"]');
    if (meta) { meta.setAttribute('content', tagline + ' ' + simple); }

    var steps = '';
    for (var a = 0; a < pSteps.length; a++) { steps += '<li><span>' + esc(pSteps[a]) + '</span></li>'; }
    var how = '';
    for (var b = 0; b < pHow.length; b++) {
      how += '<div class="item"><h3><i>0' + (b + 1) + '</i>' + esc(pHow[b].t) + '</h3><p>' + esc(pHow[b].d) + '</p></div>';
    }
    var pros = '';
    for (var c = 0; c < pPros.length; c++) { pros += '<li>' + CHECK + '<span>' + esc(pPros[c]) + '</span></li>'; }
    var solve = '';
    for (var d = 0; d < pSolves.length; d++) {
      solve += '<div class="row"><div class="p"><small>' + tUI('plugin.solve.problem') + '</small>' + esc(pSolves[d].p) + '</div>' +
        '<div class="arrow">' + ARROW + '</div><div class="s"><small>' + tUI('plugin.solve.with') + esc(p.name) + '</small>' + esc(pSolves[d].s) + '</div></div>';
    }
    var specs = '<tr><th>' + tUI('specs.version') + '</th><td>' + esc(p.version) + '</td></tr><tr><th>' + tUI('specs.compat') + '</th><td>' + esc(pf(p, 'compat') || SITE.compat) + '</td></tr>';
    specs += '<tr><th>' + tUI('specs.os') + '</th><td>' + osIcons(p) + ' ' + tUI(osMac(p) ? 'os.both' : 'os.win') + '</td></tr>';
    for (var e = 0; e < pSpecs.length; e++) { specs += '<tr><th>' + esc(pSpecs[e][0]) + '</th><td>' + esc(pSpecs[e][1]) + '</td></tr>'; }

    var tb = TOOLBARS[p.id];
    var tbHtml = '';
    if (tb) {
      var groups = '', legend = '', total = 0;
      for (var g = 0; g < tb.groups.length; g++) {
        var btns = '';
        for (var q = 0; q < tb.groups[g].length; q++) {
          var it = tb.groups[g][q];
          total++;
          var label = tbf(p.id, it.i, it.l); // the name of the button in the language of the page (I18N_TOOLBARS)
          btns += '<span class="tb-btn" title="' + esc(label) + '"><img src="assets/img/toolbar/' + esc(p.id) + '/' + esc(it.i) + '" alt="' + esc(label) + '"></span>';
          legend += '<li><img src="assets/img/toolbar/' + esc(p.id) + '/' + esc(it.i) + '" alt=""><span>' + esc(label) + '</span></li>';
        }
        groups += (g ? '<span class="tb-sep"></span>' : '') + btns;
      }
      var shapesHtml = '';
      if (tb.shapes) {
        shapesHtml = '<h3 class="tb-shapes-title">' + esc(tbf(p.id, 'shapesTitle', tb.shapesTitle || '')) + '</h3><ul class="tb-shapes">';
        for (var w = 0; w < tb.shapes.length; w++) {
          var sh = tb.shapes[w];
          if (sh.h) { shapesHtml += '<li class="tb-shapes-h">' + esc(tbf(p.id, sh.h, sh.l)) + '</li>'; continue; } // a heading across the list
          shapesHtml += '<li><img src="assets/img/toolbar/' + esc(p.id) + '/' + esc(sh.i) + '" alt=""><div><b>' + esc(tbf(p.id, sh.i, sh.l)) + '</b><span>' + esc(tbf(p.id, sh.i + '.d', sh.d)) + '</span></div></li>';
        }
        shapesHtml += '</ul>';
      }
      tbHtml = '<section><div class="wrap"><div class="section-head"><span class="eyebrow">' + tUI('tb.eyebrow') + '</span>' +
        '<h2>' + tUI(total === 1 ? 'tb.h2.one' : 'tb.h2.many').replace('{n}', total) + '</h2>' +
        '<p>' + tUI('tb.lead').replace('{tb}', '<b>' + esc(tb.name) + '</b>') + '</p>' +
        (tb.note ? '<p>' + esc(tb.note) + '</p>' : '') + '</div>' +
        '<div class="tb-frame"><div class="tb-bar' + (total > 8 ? ' compact' : '') + '"><span class="tb-grip"></span>' + groups + '</div></div>' +
        '<ul class="tb-legend' + (total > 8 ? ' many' : '') + '">' + legend + '</ul>' + shapesHtml + '</div></section>';
    }

    var aboutIntro = pf(p, 'intro') || [], aboutMain = pf(p, 'main') || [], aboutHtml = '';
    if (aboutIntro.length || aboutMain.length) {
      var introP = '', mainItems = '';
      for (var ia = 0; ia < aboutIntro.length; ia++) { introP += '<p>' + esc(aboutIntro[ia]) + '</p>'; }
      for (var ib = 0; ib < aboutMain.length; ib++) {
        mainItems += '<div class="item"><h3><i>' + (ib < 9 ? '0' : '') + (ib + 1) + '</i>' + esc(aboutMain[ib].t) + '</h3><p>' + esc(aboutMain[ib].d) + '</p>' +
          (aboutMain[ib].list ? '<ul class="item-list">' + aboutMain[ib].list.map(function (x) {
            var at = x.indexOf(':'); // "Name: explanation", the name in bold
            return '<li><b>' + esc(x.slice(0, at)) + '</b>' + esc(x.slice(at)) + '</li>';
          }).join('') + '</ul>' : '') +
          (aboutMain[ib].img ? '<img class="item-img" src="' + esc(aboutMain[ib].img) + '" alt="' + esc(aboutMain[ib].t) + '" loading="lazy">' : '') + '</div>';
      }
      aboutHtml = '<section' + (tb ? ' class="alt"' : '') + ' id="cose"><div class="wrap"><div class="section-head"><span class="eyebrow">' + tUI('plugin.about.eyebrow') + '</span>' +
        '<h2>' + tUI('plugin.about.h2') + '</h2>' + introP + '</div>' +
        (mainItems ? '<h3 class="about-sub">' + tUI('plugin.about.main') + '</h3><div class="tech">' + mainItems + '</div>' : '') +
        '</div></section>';
    }

    // "spotlight": the news of the plugin, in evidence under the top of the page: { badge, h2, text: [], items: [{ t, d, c }] }
    // (c: the colour of the item; with "icon" true a button of that colour with a white cross is drawn next to its title)
    var spot = pf(p, 'spotlight'), spotHtml = '';
    if (spot && spot.items) {
      var spotP = '', spotItems = '';
      for (var sp = 0; sp < (spot.text || []).length; sp++) { spotP += '<p>' + esc(spot.text[sp]) + '</p>'; }
      for (var si = 0; si < spot.items.length; si++) {
        var it = spot.items[si], col = esc(it.c || '#e02424');
        var sym = it.icon ? '<svg width="26" height="26" viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="5" fill="' + col + '" stroke="#1c1c1c" stroke-width="2.6"/><path d="M10 16h12M16 10v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>' : '';
        spotItems += '<div class="item" style="--c:' + col + '"><h3>' + sym + esc(it.t) + '</h3><p>' + esc(it.d) + '</p></div>';
      }
      spotHtml = '<section class="spot" id="novita"><div class="wrap"><div class="spot-head"><span class="new">' + esc(spot.badge) + '</span>' +
        '<h2>' + esc(spot.h2) + '</h2>' + spotP + '</div><div class="spot-grid">' + spotItems + '</div></div></section>';
    }

    var prev = list[(idx + list.length - 1) % list.length];
    var next = list[(idx + 1) % list.length];

    root.innerHTML =
      '<div class="wrap crumbs"><a href="index.html">' + tUI('crumb.home') + '</a> / <a href="index.html#' + listAnchor + '">' + tUI(isProg ? 'nav.programs' : 'nav.plugin') + '</a> / ' + esc(p.name) + '</div>' +
      '<div class="p-hero"><div class="wrap"><div>' +
        '<span class="eyebrow">' + esc(catLabel(p.category)) + '</span>' +
        '<div class="p-title">' + icon(p) + '<h1>' + esc(p.name) + '</h1><span class="pill dark">v' + esc(p.version) + '</span>' + osIcons(p) + '</div>' +
        '<p class="tag">' + esc(tagline) + '</p>' +
        '<p class="simple">' + esc(simple) + '</p>' +
        '<div class="actions">' + (function () {
          var dlLabel = isProg ? tUI('program.download') : // a program: "Download (.exe)"
            (p.noDownload || p.downloadUrl || p.installer) ? tUI('plugin.download').replace(/\s*\(\.rbz\)/, '') : tUI('plugin.download'); // no file to download or an installer: just "Download", without the file type
          var rbzUrl = p.downloadUrl ? esc(p.downloadUrl) : 'https://github.com/roboorto2018/robo3d/releases/download/downloads/' + esc(p.rbzName || ('robo_' + p.id)) + '.rbz'; // downloadUrl: a plugin that is installed with its own installer (.exe)
          if (p.noDownload) { return '<button type="button" class="btn btn-red" id="dl-unavailable">' + dlLabel + '</button>'; }
          if (p.donationPrompt) { return '<button type="button" class="btn btn-red" id="dl-gate" data-url="' + rbzUrl + '">' + dlLabel + '</button>'; }
          return '<a class="btn btn-red" href="' + rbzUrl + '" download>' + dlLabel + '</a>';
        })() +
          '<a class="btn btn-dark" href="#tecnica">' + tUI('plugin.howbtn') + '</a><a class="btn btn-outline" href="index.html#' + listAnchor + '">' + tUI(isProg ? 'program.allbtn' : 'plugin.allbtn') + '</a></div>' +
        (pf(p, 'installNote') ? '<p class="inst-note">' + esc(pf(p, 'installNote')) + '</p>' : '') +
      '</div><div class="shot">' + gallery(im, 0, tUI('gal.imageof').replace('{n}', p.name)) + '</div></div></div>' +

      spotHtml +
      aboutHtml +
      tbHtml +
      '<section class="alt"><div class="wrap two"><div class="shot">' + gallery(im, 1, tUI('gal.inuse').replace('{n}', p.name)) + '</div>' +
        '<div><span class="eyebrow">' + tUI('plugin.simple.eyebrow') + '</span><h2 style="margin:10px 0 18px;font-size:clamp(1.6rem,3vw,2.2rem)">' + tUI('plugin.simple.h2') + '</h2>' +
        '<ol class="usage">' + steps + '</ol></div></div></section>' +

      '<section id="tecnica"><div class="wrap"><div class="section-head"><span class="eyebrow">' + tUI('plugin.tech.eyebrow') + '</span>' +
        '<h2>' + tUI('plugin.tech.h2') + '</h2><p>' + tUI('plugin.tech.lead') + esc(p.name) + '.</p></div><div class="tech">' + how + '</div></div></section>' +

      '<section class="alt"><div class="wrap"><div class="section-head"><span class="eyebrow">' + tUI('plugin.pros.eyebrow') + '</span><h2>' + tUI('plugin.pros.h2') + '</h2></div>' +
        '<ul class="pros">' + pros + '</ul></div></section>' +

      '<section><div class="wrap"><div class="section-head"><span class="eyebrow">' + tUI('plugin.solve.eyebrow') + '</span><h2>' + tUI('plugin.solve.h2') + '</h2></div>' +
        '<div class="solve">' + solve + '</div></div></section>' +

      '<section class="alt"><div class="wrap"><div class="section-head"><span class="eyebrow">' + tUI('plugin.specs.eyebrow') + '</span><h2>' + tUI('plugin.specs.h2') + '</h2></div>' +
        '<table class="specs"><tbody>' + specs + '</tbody></table></div></section>' +

      (list.length > 1 ? '<section><div class="wrap"><div class="pn">' +
        '<a href="plugin.html?id=' + prev.id + '"><small>' + tUI('nav.prev') + '</small><b>' + esc(prev.name) + '</b></a>' +
        '<a class="next" href="plugin.html?id=' + next.id + '"><small>' + tUI('nav.next') + '</small><b>' + esc(next.name) + '</b></a></div></div></section>' : '');

    var dlBtn = $('#dl-unavailable');
    if (dlBtn) { dlBtn.addEventListener('click', function () { alert(pf(p, 'unavailableNote') || tUI('plugin.unavailable')); }); }
    var gateBtn = $('#dl-gate');
    if (gateBtn) { gateBtn.addEventListener('click', function () { openDonateModal(gateBtn.getAttribute('data-url'), isProg); }); }
  }

  /* ------------------------------------------------------------- contatti */
  // The site is static, so the form is sent through Formspree, a free service that forwards the
  // message to the inbox tied to FORMSPREE_ENDPOINT. The first message ever sent asks the owner
  // of the address to confirm it (one time).
  var CONTACT_EMAIL = 'roberto.bolletta@gmail.com';
  var FORMSPREE_ENDPOINT = 'https://formspree.io/f/moevboal';

  function contact() {
    chrome(false);
    setActiveNav('contact');
    applyStaticI18n();
    var sel = $('#f-plugin');
    var generalLabel = tUI('form.topic.general');
    var opts = '<option value="' + esc(generalLabel) + '">' + esc(generalLabel) + '</option>';
    var topics = programs().concat(PLUGINS);
    for (var i = 0; i < topics.length; i++) {
      opts += '<option value="' + esc(topics[i].name) + '">' + esc(topics[i].name) + '</option>';
    }
    sel.innerHTML = opts;
    var pre = /[?&]plugin=([a-z0-9_]+)/.exec(location.search);
    var preItem = pre ? findItem(pre[1]) : null;
    if (preItem) { sel.value = preItem.list[preItem.idx].name; }

    var form = $('#contact-form'), status = $('#f-status'), btn = $('#f-send');
    function say(kind, html) {
      status.className = 'f-status ' + kind;
      status.innerHTML = html;
    }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if ($('#f-honey').value) { return; } // hidden field only robots fill in
      var name = $('#f-name').value.trim(), email = $('#f-email').value.trim(), msg = $('#f-msg').value.trim();
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || msg.length < 10) {
        say('err', tUI('form.err.fields'));
        return;
      }
      if (!$('#f-privacy').checked) {
        say('err', tUI('form.err.privacy'));
        return;
      }
      btn.disabled = true;
      say('info', tUI('form.sending'));
      var data = new FormData();
      data.append('Nome', name);
      data.append('Email', email);
      data.append('Argomento', sel.value);
      data.append('Messaggio', msg);
      data.append('_subject', tUI('form.subject.formsubmit') + sel.value);
      data.append('_replyto', email);
      var mailto = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(tUI('form.subject.mailto') + sel.value) +
        '&body=' + encodeURIComponent(msg + '\n\n' + name + ' (' + email + ')');
      fetch(FORMSPREE_ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json' }, body: data })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
        .then(function (res) {
          if (res.ok && res.body && res.body.ok === true) {
            form.reset();
            say('ok', tUI('form.ok'));
          } else {
            var msgTxt = (res.body && res.body.errors && res.body.errors[0] && res.body.errors[0].message) || 'errore';
            throw new Error(msgTxt);
          }
        })['catch'](function () {
          say('err', tUI('form.err.network') + '<a href="' + mailto + '">' + tUI('form.err.network.link') + '</a>.');
        })['then'](function () { btn.disabled = false; });
    });
  }

  /* Rule for ever (2026-11-30): the names of the plugins, of the programs and "Robo Tools" are always in English, in every
     language of the site and also when the browser translates the page. Every place that shows one, written now or later, is
     marked translate="no" (class "notranslate" for Google Translate). */
  function keepNames() {
    var names = ['Robo Tools'], list = PLUGINS.concat(typeof PROGRAMS === 'undefined' ? [] : PROGRAMS), i;
    for (i = 0; i < list.length; i++) { names.push(list[i].name); }
    names.sort(function (a, b) { return b.length - a.length; }); // "robo fillet 3d" before "robo fillet"
    var pattern = names.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|');
    var find = new RegExp(pattern, 'i'), split = new RegExp('(' + pattern + ')', 'i');

    function keep(el) { el.setAttribute('translate', 'no'); el.classList.add('notranslate'); }

    function protect(root) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = [], node;
      while ((node = walker.nextNode())) { if (find.test(node.nodeValue)) { found.push(node); } }
      found.forEach(function (text) {
        var parent = text.parentNode;
        if (!parent || /^(SCRIPT|STYLE|TEXTAREA)$/.test(parent.nodeName) || (parent.closest && parent.closest('[translate="no"]'))) { return; }
        if (parent.nodeName === 'OPTION') { keep(parent); return; } // an option holds text only
        var box = document.createDocumentFragment();
        text.nodeValue.split(split).forEach(function (part, k) {
          if (!part) { return; }
          if (k % 2) {
            var span = document.createElement('span');
            keep(span);
            span.textContent = part;
            box.appendChild(span);
          } else {
            box.appendChild(document.createTextNode(part));
          }
        });
        parent.replaceChild(box, text);
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('.brand-word'), keep);
    protect(document.body);
    new MutationObserver(function (changes) {
      changes.forEach(function (c) {
        Array.prototype.forEach.call(c.addedNodes, function (added) {
          if (added.nodeType === 1) {
            Array.prototype.forEach.call(added.querySelectorAll('.brand-word'), keep);
            protect(added);
          } else if (added.nodeType === 3 && added.parentNode) {
            protect(added.parentNode);
          }
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  // "back to top": a round button always at the bottom right of every page
  function addTopButton() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'to-top';
    b.title = tUI('nav.top');
    b.setAttribute('aria-label', tUI('nav.top'));
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6M5.5 12 12 5.5 18.5 12"/></svg>';
    b.addEventListener('click', function () { window.scrollTo(0, 0); });
    document.body.appendChild(b);
  }

  document.addEventListener('DOMContentLoaded', function () {
    addTopButton();
    if ($('#grid')) { home(); } else if ($('#plugin-root')) { plugin(); } else if ($('#contact-form')) { contact(); }
    keepNames();
  });
}());

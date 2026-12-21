/*
 * podcasts.js
 * Builds the podcast tile grid on the home page and each podcast's own page,
 * from data/podcasts.json. You edit that file in the Pages CMS dashboard
 * under "Podcasts", so you never need to touch this code.
 *
 * Each podcast's page lives at  /podcasts/PAGE-ADDRESS
 */
(function () {
  'use strict';

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function str(v) { return (v === null || v === undefined) ? '' : String(v).trim(); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false || v === '') return;
      if (k === 'text') node.textContent = v;
      else if (k === 'className') node.className = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function safeUrl(v) {
    var s = str(v);
    if (!s) return '';
    if (/^(https?:|mailto:|tel:)/i.test(s)) return s;
    if (/^\/[^\/]/.test(s)) return s;
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(s)) return 'https://' + s;
    return '';
  }

  function slugify(s) {
    return str(s).toLowerCase().replace(/&/g, 'and').replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function pageAddress(p) { return slugify(p.page_address) || slugify(p.name); }
  function pageUrl(p) { return '/podcasts/' + encodeURIComponent(pageAddress(p)); }

  function visible(list) {
    return (Array.isArray(list) ? list : []).filter(function (p) { return p && str(p.name) && p.show !== false; });
  }

  function load() {
    return fetch('/data/podcasts.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('podcasts.json returned ' + r.status);
      return r.json();
    });
  }

  // Words used on every podcast page (Site Settings > Podcast Page Wording).
  // If site.json can't be read, the defaults below are used.
  var WORDS = {
    tldr_label: 'TLDR:', bonus_label: 'BONUS STATS:', website_text: 'Podcast Website',
    back_link: '← All podcasts', not_found_title: 'Podcast not found',
    not_found_text: 'This page may have moved.', not_found_link: 'See all podcasts'
  };
  var OWNER = 'Ryan Thompson';
  function loadWords() {
    return fetch('/data/site.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (site) {
        var w = (site && site.podcast_page) || {};
        Object.keys(WORDS).forEach(function (k) { if (str(w[k])) WORDS[k] = str(w[k]); });
        if (site && site.hero && str(site.hero.name)) OWNER = str(site.hero.name);
      })
      .catch(function () {});
  }

  /* ---------- home page: tile grid ---------- */

  // The order in the dashboard is the order on the page. Shows marked
  // "Featured" get a larger row of their own above the rest.
  function tile(p, featured) {
    var name = str(p.name);
    var hover = str(p.hover_title) || name;
    var img = safeUrl(p.image);
    var a = el('a', { className: 'podcast-tile', href: pageUrl(p), 'aria-label': hover }, [
      img ? el('img', { src: img, alt: '', loading: 'lazy', decoding: 'async' }) : el('span', { className: 'podcast-tile-empty' }),
      el('span', { className: 'podcast-tile-hover', 'aria-hidden': 'true' }, [el('span', { text: hover })])
    ]);
    return el('li', featured ? { className: 'is-featured' } : null, [a]);
  }

  function renderGrid(grid, podcasts) {
    grid.innerHTML = '';
    var old = $('#podcastFeatured'); if (old) old.parentNode.removeChild(old);
    var list = visible(podcasts);
    if (!list.length) { var s = $('#podcasts'); if (s) s.hidden = true; return; }

    var featured = list.filter(function (p) { return p.featured === true; });
    var rest = list.filter(function (p) { return p.featured !== true; });
    if (featured.length) {
      var fg = el('ul', { className: 'podcast-grid podcast-grid--featured', id: 'podcastFeatured' });
      fg.setAttribute('data-count', String(Math.min(featured.length, 4)));
      featured.forEach(function (p) { fg.appendChild(tile(p, true)); });
      grid.parentNode.insertBefore(fg, grid);
    }
    rest.forEach(function (p) { grid.appendChild(tile(p, false)); });
    grid.hidden = !rest.length;
  }

  // One line like "👉 TLDR: ...". Skipped when the text is empty.
  function statLine(root, emoji, label, text) {
    if (!str(text)) return;
    root.appendChild(el('p', { className: 'podcast-stat' }, [
      el('span', { className: 'podcast-stat-emoji', 'aria-hidden': 'true', text: emoji + ' ' }),
      el('strong', { text: label + ' ' }),
      document.createTextNode(str(text))
    ]));
  }

  // Turns a normal Spotify share link into its player address.
  //   https://open.spotify.com/episode/ID?si=...   (also show, track, album, playlist)
  //   https://open.spotify.com/intl-fr/episode/ID
  //   spotify:episode:ID
  function spotifyEmbed(url) {
    var s = str(url);
    if (!s) return null;
    var m = s.match(/^https?:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(episode|show|track|album|playlist|artist)\/([A-Za-z0-9]{10,40})/i) ||
            s.match(/^spotify:(episode|show|track|album|playlist|artist):([A-Za-z0-9]{10,40})$/i);
    if (!m) return null;
    var type = m[1].toLowerCase();
    return {
      src: 'https://open.spotify.com/embed/' + type + '/' + m[2] + '?utm_source=generator',
      height: (type === 'episode' || type === 'track') ? 152 : 352
    };
  }

  /* ---------- podcast page ---------- */

  function renderPage(root, podcasts) {
    // Clean address: /podcasts/PAGE-ADDRESS. Old ?show= links are moved to it.
    var oldKey = new URLSearchParams(window.location.search).get('show');
    if (oldKey) { window.location.replace('/podcasts/' + encodeURIComponent(slugify(oldKey))); return; }
    var m = window.location.pathname.match(/^\/podcasts\/([^\/]+)\/?$/);
    var key = '';
    try { key = m ? slugify(decodeURIComponent(m[1])) : ''; } catch (e) { key = ''; }
    if (!key) { window.location.replace('/#podcasts'); return; }
    var list = visible(podcasts);
    var p = null;
    for (var i = 0; i < list.length; i++) { if (pageAddress(list[i]) === key) { p = list[i]; break; } }

    root.innerHTML = '';
    var label = $('#headerLabel');

    if (!p) {
      document.title = WORDS.not_found_title + ' | ' + OWNER;
      root.appendChild(el('h1', { className: 'display', text: WORDS.not_found_title }));
      root.appendChild(el('p', { className: 'lead' }, [
        document.createTextNode(WORDS.not_found_text + ' '),
        el('a', { className: 'text-link', href: '/#podcasts', text: WORDS.not_found_link })
      ]));
      return;
    }

    var name = str(p.name);
    document.title = name + ' | ' + OWNER;
    if (label) label.textContent = name;
    root.setAttribute('data-label', name);
    var meta = $('meta[name="description"]');
    if (meta && str(p.tldr || p.headline)) meta.setAttribute('content', str(p.tldr || p.headline));
    var canon = document.createElement('link');
    canon.rel = 'canonical'; canon.href = window.location.origin + pageUrl(p);
    document.head.appendChild(canon);

    root.appendChild(el('h1', { className: 'display podcast-headline', text: str(p.headline) || name }));
    statLine(root, '👉', WORDS.tldr_label, p.tldr);
    statLine(root, '☄️', WORDS.bonus_label, p.bonus_stats);
    // Optional image under the TLDR, for example a results graphic.
    var tImg = safeUrl(p.top_image);
    if (tImg) {
      var timg = el('img', { src: tImg, alt: str(p.top_image_alt) || name, decoding: 'async' });
      var tLink = safeUrl(p.top_image_link);
      root.appendChild(el('div', { className: 'podcast-top-image' }, [
        tLink ? el('a', { href: tLink, target: '_blank', rel: 'noopener noreferrer' }, [timg]) : timg
      ]));
    }

    // YouTube (or Vimeo) player. Hidden while the link is empty.
    function addVideo(url) {
      var embed = window.VideoEmbed ? window.VideoEmbed.getEmbed(str(url)) : null;
      if (!embed) return;
      // Shorts are always tall; "Video Shape" makes any other video tall (9:16) too.
      var tall = embed.isShort || /vertical|9:16|tall/i.test(str(p.video_shape));
      root.appendChild(el('div', { className: 'podcast-media' }, [
        el('div', { className: 'media ' + (tall ? 'media--vertical' : 'media--wide') }, [
          el('iframe', {
            src: embed.embedUrl, title: 'Video: ' + name, loading: 'lazy',
            allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen',
            referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true
          })
        ])
      ]));
    }

    // Spotify player. Hidden while the link is empty.
    function addSpotify(url) {
      var sp = spotifyEmbed(url === undefined ? p.spotify_url : url);
      if (!sp) return;
      root.appendChild(el('div', { className: 'podcast-spotify' }, [
        el('iframe', {
          src: sp.src, title: 'Spotify: ' + name, height: String(sp.height), loading: 'lazy',
          allow: 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
        })
      ]));
    }
    var spotifyTop = /tldr|top/i.test(str(p.spotify_position));
    // Extra images (for example thumbnail designs), three across.
    function addGallery() {
      var gallery = (p.gallery || []).map(safeUrl).filter(Boolean);
      if (!gallery.length) return;
      var glinks = p.gallery_links || [];
      root.appendChild(el('div', { className: 'podcast-gallery' }, gallery.map(function (src, i) {
        var img = el('img', { src: src, alt: '', loading: 'lazy', decoding: 'async' });
        var href = safeUrl(glinks[i]);
        return href ? el('a', { href: href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Open on ' + (/instagram/i.test(href) ? 'Instagram' : 'a new tab') }, [img]) : img;
      })));
      if (str(p.gallery_caption)) root.appendChild(el('p', { className: 'podcast-gallery-caption', text: str(p.gallery_caption) }));
    }
    var galleryTop = /title|top/i.test(str(p.gallery_position));
    var galleryCredits = /credit/i.test(str(p.gallery_position));
    var spotifyBottom = /bottom/i.test(str(p.spotify_position));



    if (galleryTop) addGallery();

    addVideo(p.youtube_url || p.video_url);
    if (spotifyTop) addSpotify();

    var credits = (p.credits || []).filter(function (c) { return c && str(c.role) && str(c.name); });
    if (credits.length) {
      root.appendChild(el('div', { className: 'podcast-credits' }, credits.map(function (c) {
        var isClient = /^client$/i.test(str(c.role));
        var href = safeUrl(c.link);
        var nameNode = href
          ? el('a', { className: 'credit-link' + (isClient ? ' credit-client' : ''), href: href, target: '_blank', rel: 'noopener noreferrer', text: str(c.name) })
          : (isClient ? el('span', { className: 'credit-client', text: str(c.name) }) : document.createTextNode(str(c.name)));
        return el('p', null, [el('strong', { text: str(c.role) + ': ' }), nameNode]);
      })));
    }

    if (galleryCredits) addGallery();
    if (!spotifyTop && !spotifyBottom) addSpotify();

    if (str(p.description)) {
      var body = el('div', { className: 'podcast-body' });
      str(p.description).split(/\n\s*\n/).forEach(function (para) {
        if (!str(para)) return;
        // *words* in asterisks show in italics.
        var parts = str(para).split(/\*([^*\n]+)\*/);
        body.appendChild(el('p', null, parts.map(function (t, i) {
          return i % 2 ? el('em', { text: t }) : document.createTextNode(t);
        })));
      });
      root.appendChild(body);
    }

    if (!galleryTop && !galleryCredits) addGallery();

    // Optional second video near the bottom of the page.
    addVideo(p.bottom_youtube_url);
    if (spotifyBottom) addSpotify();
    addSpotify(p.bottom_spotify_url || '');

    // Optional image near the bottom, for example a book cover, with an optional link.
    var bImg = safeUrl(p.bottom_image);
    if (bImg) {
      var img = el('img', { src: bImg, alt: str(p.bottom_image_alt) || name, loading: 'lazy', decoding: 'async' });
      var bLink = safeUrl(p.bottom_image_link);
      root.appendChild(el('div', { className: 'podcast-bottom-image' }, [
        bLink ? el('a', { href: bLink, target: '_blank', rel: 'noopener noreferrer' }, [img]) : img
      ]));
    }

    var link = safeUrl(p.link_url);
    if (link) {
      root.appendChild(el('p', { className: 'podcast-link' }, [
        el('a', { className: 'text-link', href: link, target: '_blank', rel: 'noopener noreferrer', text: str(p.link_label) || WORDS.website_text })
      ]));
    }

    root.appendChild(el('p', { className: 'podcast-back' }, [el('a', { href: '/#podcasts', text: WORDS.back_link })]));
  }

  /* ---------- start ---------- */

  var grid = $('#podcastGrid');
  var page = $('#podcastPage');
  if (!grid && !page) return;

  Promise.all([load(), page ? loadWords() : null]).then(function (res) {
    var data = res[0];
    if (grid) renderGrid(grid, data);
    if (page) renderPage(page, data);
  }).catch(function (err) {
    console.error('Could not load podcasts:', err);
    if (page) page.innerHTML = '<p class="lead">This page could not be loaded right now.</p>';
  });
})();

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

  /* ---------- home page: tile grid ---------- */

  function renderGrid(grid, podcasts) {
    grid.innerHTML = '';
    var list = visible(podcasts);
    if (!list.length) { var s = $('#podcasts'); if (s) s.hidden = true; return; }

    list.forEach(function (p) {
      var name = str(p.name);
      var img = safeUrl(p.image);
      var tile = el('a', { className: 'podcast-tile', href: pageUrl(p), 'aria-label': name }, [
        img ? el('img', { src: img, alt: '', loading: 'lazy', decoding: 'async' }) : el('span', { className: 'podcast-tile-empty' }),
        el('span', { className: 'podcast-tile-hover', 'aria-hidden': 'true' }, [el('span', { text: name })])
      ]);
      grid.appendChild(el('li', null, [tile, el('p', { className: 'podcast-tile-caption', text: name, 'aria-hidden': 'true' })]));
    });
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
      document.title = 'Podcast not found | Ryan Thompson';
      root.appendChild(el('h1', { className: 'display', text: 'Podcast not found' }));
      root.appendChild(el('p', { className: 'lead' }, [
        document.createTextNode('This page may have moved. '),
        el('a', { className: 'text-link', href: '/#podcasts', text: 'See all podcasts' })
      ]));
      return;
    }

    var name = str(p.name);
    document.title = name + ' | Ryan Thompson';
    if (label) label.textContent = name;
    root.setAttribute('data-label', name);
    var meta = $('meta[name="description"]');
    if (meta && str(p.tldr || p.headline)) meta.setAttribute('content', str(p.tldr || p.headline));
    var canon = document.createElement('link');
    canon.rel = 'canonical'; canon.href = window.location.origin + pageUrl(p);
    document.head.appendChild(canon);

    root.appendChild(el('h1', { className: 'display', text: str(p.headline) || name }));
    if (str(p.tldr)) {
      var tl = el('p', { className: 'tldr' });
      tl.appendChild(el('span', { 'aria-hidden': 'true', text: '👉 ' }));
      tl.appendChild(el('strong', { text: 'TLDR: ' }));
      tl.appendChild(document.createTextNode(str(p.tldr)));
      root.appendChild(tl);
    }

    var embed = window.VideoEmbed ? window.VideoEmbed.getEmbed(str(p.video_url)) : null;
    var cover = safeUrl(p.image);
    if (embed) {
      var vertical = embed.isShort;
      root.appendChild(el('div', { className: 'podcast-media' }, [
        el('div', { className: 'media ' + (vertical ? 'media--vertical' : 'media--wide') }, [
          el('iframe', {
            src: embed.embedUrl, title: 'Video: ' + name, loading: 'lazy',
            allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen',
            referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true
          })
        ])
      ]));
    } else if (cover) {
      root.appendChild(el('div', { className: 'podcast-media podcast-cover' }, [el('img', { src: cover, alt: name + ' cover art' })]));
    }

    var credits = (p.credits || []).filter(function (c) { return c && str(c.role) && str(c.name); });
    if (credits.length) {
      root.appendChild(el('div', { className: 'podcast-credits' }, credits.map(function (c) {
        return el('p', null, [el('strong', { text: str(c.role) + ': ' }), document.createTextNode(str(c.name))]);
      })));
    }

    if (str(p.description)) {
      var body = el('div', { className: 'podcast-body' });
      str(p.description).split(/\n\s*\n/).forEach(function (para) {
        if (str(para)) body.appendChild(el('p', { text: str(para) }));
      });
      root.appendChild(body);
    }

    var gallery = (p.gallery || []).map(safeUrl).filter(Boolean);
    if (gallery.length) {
      root.appendChild(el('div', { className: 'podcast-gallery' }, gallery.map(function (src) {
        return el('img', { src: src, alt: '', loading: 'lazy', decoding: 'async' });
      })));
      if (str(p.gallery_caption)) root.appendChild(el('p', { className: 'podcast-gallery-caption', text: str(p.gallery_caption) }));
    }

    var link = safeUrl(p.link_url);
    if (link) {
      root.appendChild(el('p', { className: 'podcast-link' }, [
        el('a', { className: 'text-link', href: link, target: '_blank', rel: 'noopener noreferrer', text: str(p.link_label) || 'Podcast Website' })
      ]));
    }

    root.appendChild(el('p', { className: 'podcast-back' }, [el('a', { href: '/#podcasts', text: '← All podcasts' })]));
  }

  /* ---------- start ---------- */

  var grid = $('#podcastGrid');
  var page = $('#podcastPage');
  if (!grid && !page) return;

  load().then(function (data) {
    if (grid) renderGrid(grid, data);
    if (page) renderPage(page, data);
  }).catch(function (err) {
    console.error('Could not load podcasts:', err);
    if (page) page.innerHTML = '<p class="lead">This page could not be loaded right now.</p>';
  });
})();

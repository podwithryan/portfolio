/*
 * main.js
 * Reads your content from data/site.json and data/projects.json and builds
 * the page. You edit those two files from the Pages CMS dashboard, so you
 * never need to touch this code.
 */
(function () {
  'use strict';

  var FORMAT = { WIDE: 'widescreen', VERTICAL: 'vertical', IMAGE: 'image' };

  /* ---------- small helpers ---------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'text') node.textContent = v;
        else if (k === 'className') node.className = v;
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function str(v) { return (v === null || v === undefined) ? '' : String(v).trim(); }

  // Only allow normal web links, email links and phone links (blocks unsafe ones).
  function safeUrl(v) {
    var s = str(v);
    if (!s) return '';
    if (/^(https?:|mailto:|tel:)/i.test(s)) return s;
    if (/^\/[^\/]/.test(s) || s === '/') return s;          // a page on this site
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(s)) return 'https://' + s; // "example.com/page"
    return '';
  }

  function getPath(obj, path) {
    return path.split('.').reduce(function (o, k) { return (o && o[k] !== undefined) ? o[k] : undefined; }, obj);
  }

  function slug(s) {
    return str(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'other';
  }

  function loadJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' returned ' + r.status);
      return r.json();
    });
  }

  /* ---------- format / aspect ratio ---------- */

  function normaliseFormat(value) {
    var v = str(value).toLowerCase();
    if (!v) return '';
    if (v.indexOf('9:16') > -1 || v.indexOf('vertical') > -1 || v.indexOf('reel') > -1 || v.indexOf('short') > -1) return FORMAT.VERTICAL;
    if (v.indexOf('image') > -1 || v.indexOf('graphic') > -1 || v.indexOf('thumb') > -1) return FORMAT.IMAGE;
    if (v.indexOf('16:9') > -1 || v.indexOf('wide') > -1 || v.indexOf('episode') > -1) return FORMAT.WIDE;
    return '';
  }

  function resolveFormat(project, embed) {
    var f = normaliseFormat(project.format);
    // A YouTube Shorts link is always shown in the vertical phone player.
    if (embed && embed.isShort && f !== FORMAT.IMAGE) return FORMAT.VERTICAL;
    if (f) return f;
    if (embed) return FORMAT.WIDE;
    return FORMAT.IMAGE;
  }

  /* ---------- building one project card ---------- */

  function buildPlayer(embed, format, title) {
    var frame = el('iframe', {
      src: embed.embedUrl,
      title: title ? ('Video: ' + title) : 'Video player',
      loading: 'lazy',
      allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen',
      referrerpolicy: 'strict-origin-when-cross-origin',
      allowfullscreen: true
    });
    return el('div', { className: 'media ' + (format === FORMAT.VERTICAL ? 'media--vertical' : 'media--wide') }, [frame]);
  }

  function buildImage(src, alt, link) {
    var img = el('img', { src: src, alt: alt || '', loading: 'lazy', decoding: 'async' });
    var inner = link
      ? el('a', { href: link, target: '_blank', rel: 'noopener noreferrer', className: 'media-link', 'aria-label': (alt || 'Project') + ' (opens in a new tab)' }, [img])
      : img;
    return el('div', { className: 'media media--image' + (link ? ' is-clickable' : '') }, [inner]);
  }

  function buildPlaceholder(format, message) {
    return el('div', { className: 'media media--placeholder ' + (format === FORMAT.VERTICAL ? 'media--vertical' : 'media--wide') }, [
      el('span', { text: message })
    ]);
  }

  function buildCard(project) {
    var title = str(project.title);
    var link = safeUrl(project.external_link);
    var image = safeUrl(project.image);
    var embed = window.VideoEmbed ? window.VideoEmbed.getEmbed(str(project.video_url)) : null;
    var format = resolveFormat(project, embed);
    var category = str(project.category) || 'Other';

    var media;
    if (format === FORMAT.IMAGE) {
      var imgSrc = image || (embed && embed.thumbnail) || '';
      if (imgSrc) media = buildImage(imgSrc, title, link || (embed ? str(project.video_url) : ''));
      else media = buildPlaceholder(FORMAT.WIDE, 'Add an image in the dashboard');
    } else if (embed) {
      media = buildPlayer(embed, format, title);
    } else if (image) {
      media = buildImage(image, title, link);
    } else {
      media = buildPlaceholder(format, 'Paste a YouTube or Vimeo link in the dashboard');
    }

    var body = el('div', { className: 'card-body' });
    body.appendChild(el('p', { className: 'card-cat', text: category }));
    if (title) body.appendChild(el('h3', { className: 'card-title', text: title }));
    if (str(project.description)) body.appendChild(el('p', { className: 'card-desc', text: str(project.description) }));

    var credits = [];
    if (str(project.client)) credits.push(['Client', str(project.client)]);
    if (str(project.role)) credits.push(['Role', str(project.role)]);
    if (credits.length) {
      var list = el('p', { className: 'card-credits' });
      credits.forEach(function (c, i) {
        if (i) list.appendChild(el('br'));
        list.appendChild(el('strong', { text: c[0] + ': ' }));
        list.appendChild(document.createTextNode(c[1]));
      });
      body.appendChild(list);
    }

    if (link) {
      body.appendChild(el('a', {
        className: 'card-link',
        href: link,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: (str(project.link_label) || 'View project') + ' ↗'
      }));
    }

    var cls = 'card card--' + format;
    return el('article', { className: cls, 'data-category': slug(category) }, [media, body]);
  }

  /* ---------- portfolio + filter ---------- */

  var ALL_LABEL = 'All';

  function renderPortfolio(projects) {
    var grid = $('#projectGrid');
    var bar = $('#filterBar');
    grid.innerHTML = '';
    bar.innerHTML = '';

    var visible = (Array.isArray(projects) ? projects : []).filter(function (p) {
      return p && p.show !== false;
    });

    if (!visible.length) {
      grid.appendChild(el('p', { className: 'grid-message', text: 'No projects yet. Add your first one in the dashboard.' }));
      return;
    }

    // Categories typed with different capitals ("Social clips" / "Social Clips")
    // share one button; the first spelling is the one shown.
    var categories = [], seen = {};
    visible.forEach(function (p) {
      grid.appendChild(buildCard(p));
      var c = str(p.category) || 'Other';
      if (!seen[slug(c)]) { seen[slug(c)] = true; categories.push(c); }
    });

    // The filter bar is built from the categories your projects actually use.
    if (categories.length < 2) { bar.hidden = true; return; }
    bar.hidden = false;

    function setFilter(key) {
      $all('.filter-btn', bar).forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === key));
      });
      $all('.card', grid).forEach(function (card) {
        card.hidden = !(key === 'all' || card.getAttribute('data-category') === key);
      });
    }

    [{ key: 'all', label: ALL_LABEL }].concat(categories.map(function (c) { return { key: slug(c), label: c }; }))
      .forEach(function (f) {
        var b = el('button', { type: 'button', className: 'filter-btn', 'data-filter': f.key, 'aria-pressed': 'false', text: f.label });
        b.addEventListener('click', function () { setFilter(f.key); });
        bar.appendChild(b);
      });
    setFilter('all');
  }

  /* ---------- site settings ---------- */

  var ICONS = {
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    youtube: '<path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.9 0-8.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 11.8a29 29 0 0 0 .5 5.3A2.8 2.8 0 0 0 3.4 19c1.7.5 8.6.5 8.6.5s6.9 0 8.6-.5a2.8 2.8 0 0 0 1.9-2 29 29 0 0 0 .5-5.2 29 29 0 0 0-.5-5.4z"/><polygon points="9.8 15 15.5 11.8 9.8 8.5 9.8 15"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.4 4.6 5 5"/>',
    x: '<path d="M4 4l16 16"/><path d="M20 4L4 20"/>',
    spotify: '<circle cx="12" cy="12" r="10"/><path d="M7 9.5c3.4-1 7-.7 10 1"/><path d="M7.6 12.8c2.9-.8 5.8-.5 8.4.9"/><path d="M8.2 15.9c2.3-.6 4.5-.4 6.5.7"/>',
    vimeo: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
    upwork: '<g stroke-width="2.7"><path d="M2 4v6.5a4 4 0 0 0 8 0V4"/><path d="M10 7.5c1.2 4 3 7.5 7 7.5a4.75 4.75 0 0 0 0-9.5c-3 0-4.4 2.4-5.3 6L9.8 22"/></g>',
    email: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    website: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>'
  };
  var PLATFORM_NAMES = { linkedin: 'LinkedIn', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', x: 'X (Twitter)', spotify: 'Spotify', vimeo: 'Vimeo', upwork: 'Upwork', email: 'Email', website: 'Website' };

  function icon(name) {
    var span = el('span', { className: 'icon', 'aria-hidden': 'true' });
    span.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.website) + '</svg>';
    return span;
  }

  function applySite(site) {
    site = site || {};

    // Simple text fields: any element with data-site="path.to.field"
    $all('[data-site]').forEach(function (node) {
      var v = str(getPath(site, node.getAttribute('data-site')));
      if (v) node.textContent = v;
    });

    renderMenu(site);
    applySectionLabels(site);
    var pfAll = str(site.portfolio && site.portfolio.all_filter_label);
    if (pfAll && pfAll !== ALL_LABEL) {
      ALL_LABEL = pfAll;
      var allBtn = $('.filter-btn[data-filter="all"]'); if (allBtn) allBtn.textContent = pfAll;
    }

    // Portfolio section on/off (Pages CMS: Portfolio > Show this section).
    // When off, the section and its menu link are hidden and links to it go to Podcasts.
    if (site.portfolio && site.portfolio.show === false) {
      var pf = $('#portfolio'); if (pf) pf.hidden = true;
      $all('a[href="#portfolio"], a[href="/#portfolio"]').forEach(function (a) {
        if (a.closest('.site-menu')) { var li = a.closest('li'); if (li) li.hidden = true; }
        else a.setAttribute('href', a.getAttribute('href').replace('#portfolio', '#podcasts'));
      });
    }

    // Page title + description (what shows in Google and browser tabs)
    var seo = site.seo || {};
    var isHome = !!$('#hero');
    function setMeta(sel, v) { var m = $(sel); if (m) m.setAttribute('content', v); }
    if (isHome && str(seo.title)) {
      document.title = str(seo.title);
      setMeta('meta[property="og:title"]', str(seo.title));
    }
    if (isHome && str(seo.description)) {
      setMeta('meta[name="description"]', str(seo.description));
      setMeta('meta[property="og:description"]', str(seo.description));
    }

    // Hero photo
    var hero = site.hero || {};
    var heroImg = safeUrl(hero.image);
    var heroBg = $('#heroBg');
    if (heroBg && heroImg) heroBg.style.backgroundImage = 'url("' + heroImg.replace(/"/g, '%22') + '")';
    if (heroBg && str(hero.image_description)) heroBg.setAttribute('aria-label', str(hero.image_description));

    // Upwork rating badge in the contact section, under the links
    var ub = site.upwork_badge || {};
    var proof = $('#upworkBadge');
    if (proof && ub.show !== false && (str(ub.rating) || str(ub.highlight))) {
      proof.innerHTML = '';
      var bits = [];
      if (str(ub.rating)) {
        bits.push(el('span', { className: 'proof-badge-stars', 'aria-hidden': 'true', text: '\u2605\u2605\u2605\u2605\u2605' }));
        bits.push(el('strong', { text: str(ub.rating) }));
        if (str(ub.reviews)) bits.push(el('span', { className: 'proof-badge-muted', text: '(' + str(ub.reviews) + ')' }));
      }
      if (str(ub.highlight)) {
        if (bits.length) bits.push(el('span', { className: 'proof-badge-dot', 'aria-hidden': 'true', text: '\u00b7' }));
        bits.push(el('span', { text: str(ub.highlight) }));
      }
      if (str(ub.platform)) bits.push(el('span', { className: 'proof-badge-muted', text: 'on ' + str(ub.platform) }));
      bits.forEach(function (b) { proof.appendChild(b); });
      var uhref = safeUrl(ub.url);
      if (uhref) proof.href = uhref; else { proof.removeAttribute('href'); proof.removeAttribute('target'); }
      proof.setAttribute('aria-label', [str(ub.rating) && (str(ub.rating) + ' stars' + (str(ub.reviews) ? ' from ' + str(ub.reviews) : '')), str(ub.highlight), str(ub.platform) && ('on ' + str(ub.platform))].filter(Boolean).join(', '));
      proof.hidden = false;
    }

    // On wide screens, line the badge's bottom up with the bottom of the message box
    alignUpworkBadge();

    // Wordmark (logo text, top left)
    if (str(site.wordmark)) $all('.wordmark').forEach(function (w) { w.textContent = str(site.wordmark); });

    // The rest only exists on the home page
    if (!$('#bio')) { renderSocial(site); return; }

    // About: bio paragraphs (leave a blank line between paragraphs)
    var about = site.about || {};
    var bio = $('#bio');
    bio.innerHTML = '';
    str(about.bio).split(/\n\s*\n/).forEach(function (para) {
      if (str(para)) bio.appendChild(el('p', { text: str(para) }));
    });
    if (!str(about.tldr)) { var t = $('.tldr'); if (t) t.hidden = true; }
    var stmt = $('#aboutStatement');
    if (stmt) {
      stmt.innerHTML = '';
      str(about.statement).split(/\n\s*\n/).forEach(function (para) {
        if (!str(para)) return;
        var sp = el('p'); sp.appendChild(richLine(str(para))); stmt.appendChild(sp);
      });
      stmt.hidden = !stmt.children.length;
    }

    // Services
    var sg = $('#servicesGrid');
    sg.innerHTML = '';
    (site.services || []).forEach(function (s, i) {
      if (!s || !str(s.title)) return;
      sg.appendChild(el('div', { className: 'service' }, [
        el('span', { className: 'service-num', text: (i < 9 ? '0' : '') + (i + 1) }),
        el('h3', { className: 'service-title', text: str(s.title) }),
        str(s.description) ? el('p', { className: 'service-desc', text: str(s.description) }) : null
      ]));
    });
    if (!sg.children.length) sg.hidden = true;

    // Contact
    var contact = site.contact || {};
    var email = str(contact.email);
    var emailLink = $('#contactEmail');
    if (email) {
      emailLink.textContent = email;
      emailLink.href = 'mailto:' + email;
    } else emailLink.parentNode.hidden = true;

    var cl = $('#contactLinks');
    cl.innerHTML = '';
    (contact.links || []).forEach(function (l) {
      var href = safeUrl(l && l.url);
      if (!href || !str(l.label)) return;
      cl.appendChild(el('li', null, [el('a', { href: href, target: '_blank', rel: 'noopener noreferrer', text: str(l.label) })]));
    });

    // Form wording (Contact Section > Form wording)
    function setPh(id, v) { var f = $(id); if (f && str(v)) { f.setAttribute('placeholder', str(v)); var lb = $('label[for="' + id.slice(1) + '"]'); if (lb) lb.textContent = str(v); } }
    setPh('#cfName', contact.name_placeholder);
    setPh('#cfEmail', contact.email_placeholder);
    setPh('#cfMessage', contact.message_placeholder);

    renderResults(site);
    renderGuests(site);
    renderTestimonials(site);
    renderCtas(site);
    renderIntro(site);
    renderComparison(site);
    renderSocial(site);
  }

  // "18x reach" shows the number big with the word under it.
  function resultStat(stat) {
    var m = stat.match(/^(\S+)\s+(.+)$/);
    return el('span', { className: 'result-stat' }, [
      el('span', { className: 'result-num', text: m ? m[1] + ' ' : stat }),
      m ? el('span', { className: 'result-unit', text: m[2] }) : null
    ]);
  }

  // Big intro statement. In the dashboard, [square brackets] mark an orange
  // highlight and *stars* mark italic words. A blank line starts a new paragraph.
  function richLine(text) {
    var frag = document.createDocumentFragment();
    var parts = text.split(/(\[[^\]]+\])/);
    parts.forEach(function (part) {
      if (!part) return;
      var isMark = /^\[[^\]]+\]$/.test(part);
      var holder = isMark ? el('mark', { className: 'hl' }) : frag;
      var inner = isMark ? part.slice(1, -1) : part;
      inner.split(/(\*[^*]+\*)/).forEach(function (bit) {
        if (!bit) return;
        if (/^\*[^*]+\*$/.test(bit)) holder.appendChild(el('em', { text: bit.slice(1, -1) }));
        else holder.appendChild(document.createTextNode(bit));
      });
      if (isMark) frag.appendChild(holder);
    });
    return frag;
  }

  function renderIntro(site) {
    var box = $('#introStatement');
    if (!box) return;
    var text = str(site.intro_statement && site.intro_statement.text);
    box.innerHTML = '';
    if (!text) { var sec = $('#intro'); if (sec) sec.hidden = true; return; }
    text.split(/\n\s*\n/).forEach(function (para) {
      if (!str(para)) return;
      var p = el('p');
      p.appendChild(richLine(str(para)));
      box.appendChild(p);
    });
  }

  // Two cards side by side: typical options (✕) and working with me (✓).
  function renderComparison(site) {
    var box = $('#compare');
    if (!box) return;
    var c = site.comparison || {};
    var rows = (c.rows || []).filter(function (r) { return r && (str(r.left) || str(r.right)); });
    box.innerHTML = '';
    if (!rows.length) { box.hidden = true; return; }
    // Both cards share the same rows, so each pair of lines stays level.
    var wide = !window.matchMedia || !window.matchMedia('(max-width: 720px)').matches;
    box.style.gridTemplateRows = wide ? 'repeat(' + (rows.length + 1) + ', auto)' : '';
    function card(side, heading, mark, label) {
      var list = el('ul', { className: 'compare-list' });
      rows.forEach(function (r) {
        list.appendChild(el('li', null, [
          el('span', { className: 'compare-mark', 'aria-hidden': 'true', text: mark }),
          el('span', { className: 'visually-hidden', text: label }),
          el('span', { text: str(r[side]) })
        ]));
      });
      // The right card can show a logo picture in place of its heading text;
      // the heading text is then read out to screen readers as the logo's name.
      var logo = side === 'right' ? safeUrl(c.right_logo) : '';
      var head = logo
        ? el('h3', { className: 'compare-heading compare-heading--logo' }, [
            el('img', { src: logo, alt: heading, width: '1188', height: '109', decoding: 'async' })
          ])
        : el('h3', { className: 'compare-heading', text: heading });
      var cardEl = el('div', { className: 'compare-card compare-card--' + side }, [head, list]);
      if (wide) cardEl.style.gridRow = '1 / span ' + (rows.length + 1);
      return cardEl;
    }
    box.appendChild(card('left', str(c.left_heading) || 'Typical options', '✕', 'Not this: '));
    box.appendChild(card('right', str(c.right_heading) || 'PODWITHRYAN', '✓', 'Yes: '));
    if (!box.dataset.watch && window.matchMedia) {
      box.dataset.watch = '1';
      var mq = window.matchMedia('(max-width: 720px)');
      var redo = function () { renderComparison(site); };
      if (mq.addEventListener) mq.addEventListener('change', redo); else if (mq.addListener) mq.addListener(redo);
    }
  }

  // Notable guests strip below Client Wins. Edited in the dashboard under
  // Site Settings > Notable Guests. A card with a link opens it in a new tab.
  function renderGuests(site) {
    var grid = $('#guestsGrid');
    if (!grid) return;
    var g = site.guests || {};
    var items = (g.items || []).filter(function (x) { return x && str(x.name); });
    var featuredOn = g.featured_text === undefined ? 'Featured on' : str(g.featured_text);
    grid.innerHTML = '';
    if (!items.length) { var sec = $('#guests'); if (sec) sec.hidden = true; return; }
    // smaller screens lay the cards out in two rows: first half on top, the rest below
    grid.style.setProperty('--guest-cols', String(Math.ceil(items.length / 2)));
    items.forEach(function (x) {
      var href = safeUrl(x.link);
      var img = safeUrl(x.image);
      var inner = [
        el('span', { className: 'guest-photo' }, [
          img ? el('img', { src: img, alt: '', loading: 'lazy', decoding: 'async', width: '400', height: '400' }) : null
        ]),
        el('span', { className: 'guest-name', text: str(x.name) }),
        str(x.followers) ? el('span', { className: 'guest-followers', text: str(x.followers) }) : null,
        str(x.show) ? el('span', { className: 'guest-show' }, [document.createTextNode(featuredOn ? featuredOn + ' ' : ''), el('strong', { text: str(x.show) })]) : null
      ];
      var card = href
        ? el('a', { className: 'guest-card', href: href, target: '_blank', rel: 'noopener noreferrer' }, inner)
        : el('div', { className: 'guest-card' }, inner);
      grid.appendChild(el('li', null, [card]));
    });
    // two rows: with six or more guests the top row holds the smaller half (9 = 4 on top, 5 below)
    if (items.length > 5) {
      var brk = el('li', { className: 'guests-break' });
      brk.setAttribute('aria-hidden', 'true');
      grid.insertBefore(brk, grid.children[Math.floor(items.length / 2)]);
    }
  }

  // Testimonials: three quote cards. Site Settings > Testimonials.
  function renderTestimonials(site) {
    var grid = $('#testimonialsGrid');
    if (!grid) return;
    var t = site.testimonials || {};
    var sec = $('#testimonials');
    var items = (t.items || []).filter(function (x) { return x && (str(x.quote) || str(x.name)); });
    grid.innerHTML = '';
    if (t.show === false || !items.length) { if (sec) sec.hidden = true; return; }
    grid.setAttribute('data-count', String(Math.min(items.length, 3)));
    if (sec) sec.hidden = false;
    items.forEach(function (x) {
      var img = safeUrl(x.image);
      var href = safeUrl(x.link);
      var initial = (str(x.name).charAt(0) || '?').toUpperCase();
      var who = el('div', { className: 'testimonial-who' }, [
        el('span', { className: 'testimonial-photo' + (img ? '' : ' is-empty') }, [
          img ? el('img', { src: img, alt: '', loading: 'lazy', decoding: 'async', width: '120', height: '120' })
              : el('span', { 'aria-hidden': 'true', text: initial })
        ]),
        el('span', { className: 'testimonial-meta' }, [
          href ? el('a', { className: 'testimonial-name', href: href, target: '_blank', rel: 'noopener noreferrer', text: str(x.name) })
               : el('span', { className: 'testimonial-name', text: str(x.name) }),
          str(x.role) ? el('span', { className: 'testimonial-role' }, [richLine(str(x.role))]) : null
        ])
      ]);
      grid.appendChild(el('li', null, [
        el('figure', { className: 'testimonial-card' }, [
          el('blockquote', { className: 'testimonial-quote' }, [el('p', { text: str(x.quote) })]),
          el('figcaption', null, [who])
        ])
      ]));
    });
  }

  // Small "reach out" buttons along the homepage. Site Settings > Reach Out Buttons.
  // Buttons listed in booking_buttons open the booking link (Calendly) when one is set;
  // the rest go to Contact.
  function renderCtas(site) {
    var c = site.ctas || {};
    var booking = safeUrl(c.booking_url);
    var bookingKeys = c.booking_buttons;
    if (typeof bookingKeys === 'string') bookingKeys = [bookingKeys];
    if (!Array.isArray(bookingKeys)) bookingKeys = [str(c.booking_button || 'after_results')];
    bookingKeys = bookingKeys.map(function (k) { return str(k && k.value !== undefined ? k.value : k); });
    $all('[data-cta]').forEach(function (a) {
      var key = a.getAttribute('data-cta');
      var label = str(c[key]);
      var row = a.parentNode;
      if (!label || (key === 'after_testimonials' && $('#testimonials') && $('#testimonials').hidden)) {
        a.hidden = true; if (row) row.hidden = true; return;
      }
      a.textContent = label;
      if (booking && bookingKeys.indexOf(key) !== -1) {
        a.href = booking; a.target = '_blank'; a.rel = 'noopener noreferrer';
      } else {
        a.href = '#contact'; a.removeAttribute('target'); a.removeAttribute('rel');
      }
      a.hidden = false; if (row) row.hidden = false;
    });
  }

  // Result cards right below the banner. Edited in the dashboard under
  // Site Settings > Results.
  function renderResults(site) {
    var grid = $('#resultsGrid');
    if (!grid) return;
    var items = ((site.results && site.results.items) || []).filter(function (r) { return r && str(r.stat); });
    var moreText = str(site.results && site.results.link_text) || 'See the work →';
    grid.innerHTML = '';
    if (!items.length) { var sec = $('#results'); if (sec) sec.hidden = true; return; }
    items.forEach(function (r) {
      var href = safeUrl(r.link);
      var inner = [
        str(r.show) ? el('span', { className: 'result-show', text: str(r.show) }) : null,
        resultStat(str(r.stat)),
        str(r.line) ? el('span', { className: 'result-line', text: str(r.line) }) : null,
        str(r.detail) ? el('span', { className: 'result-detail', text: str(r.detail) }) : null,
        href ? el('span', { className: 'result-more', 'aria-hidden': 'true', text: moreText }) : null
      ];
      grid.appendChild(el('li', null, [
        href ? el('a', { className: 'result-card', href: href }, inner) : el('div', { className: 'result-card' }, inner)
      ]));
    });
  }

  // Menu (Site Settings > Menu). Each item names the section it scrolls to.
  // Links to a hidden section are left out.
  function renderMenu(site) {
    var items = (site.menu || []).filter(function (m) { return m && str(m.label) && str(m.section); });
    var ul = $('#siteMenu ul');
    if (!ul || !items.length) return;
    var home = !!$('#hero');
    ul.innerHTML = '';
    items.forEach(function (m) {
      var id = str(m.section && m.section.value !== undefined ? m.section.value : m.section).replace(/^#/, '');
      var hiddenSection = (id === 'portfolio' && site.portfolio && site.portfolio.show === false) ||
        (id === 'testimonials' && site.testimonials && site.testimonials.show === false);
      var a = el('a', { href: (home ? '' : '/') + '#' + id, text: str(m.label) });
      a.addEventListener('click', function () {
        var menu = $('#siteMenu'), t = $('#menuToggle');
        if (menu) menu.hidden = true;
        if (t) { t.setAttribute('aria-expanded', 'false'); t.setAttribute('aria-label', 'Open menu'); }
        document.body.classList.remove('menu-open');
      });
      ul.appendChild(el('li', hiddenSection ? { hidden: true } : null, [a]));
    });
  }

  // The small section name shown next to your name at the top while scrolling.
  function applySectionLabels(site) {
    var labels = site.section_labels || {};
    Object.keys(labels).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec && sec.hasAttribute('data-label')) sec.setAttribute('data-label', str(labels[id]));
    });
  }

  function renderSocial(site) {
    // Social icons in the footer
    var si = $('#socialIcons');
    if (!si) return;
    si.innerHTML = '';
    (site.social_links || []).forEach(function (s) {
      var href = safeUrl(s && s.url);
      if (!href) return;
      var p = str(s.platform).toLowerCase() || 'website';
      var name = PLATFORM_NAMES[p] || 'Website';
      var a = el('a', { href: href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': name, title: name });
      a.appendChild(icon(p));
      si.appendChild(el('li', null, [a]));
    });
    // Share button (copies the site link, or opens the phone's share sheet)
    var shareBtn = el('button', { type: 'button', className: 'share-btn', 'aria-label': 'Share this site', title: 'Share' });
    shareBtn.appendChild(icon('share'));
    shareBtn.addEventListener('click', function () {
      var url = window.location.origin + '/';
      if (navigator.share) { navigator.share({ title: document.title, url: url }).catch(function () {}); return; }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          shareBtn.classList.add('copied');
          shareBtn.setAttribute('title', 'Link copied');
          setTimeout(function () { shareBtn.classList.remove('copied'); shareBtn.setAttribute('title', 'Share'); }, 2000);
        });
      }
    });
    si.appendChild(el('li', null, [shareBtn]));
  }

  /* ---------- header, menu, section label ---------- */

  function setupChrome() {
    var header = $('#siteHeader');
    var hero = $('#hero');
    var toggle = $('#menuToggle');
    var menu = $('#siteMenu');
    var label = $('#headerLabel');

    function onScroll() {
      if (!hero) { header.classList.add('is-solid'); return; }
      var limit = hero ? hero.offsetHeight - header.offsetHeight : 0;
      header.classList.toggle('is-solid', window.scrollY > limit);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    function closeMenu() {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('menu-open');
    }
    toggle.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
    });
    $all('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); } });

    // Shows the name of the section you're reading next to the wordmark.
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) label.textContent = entry.target.getAttribute('data-label') || '';
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $all('[data-label]').forEach(function (s) { io.observe(s); });
    }

    var y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- start ---------- */

  // The HTML POST remains functional without scripts or CMS data.
  function setupContact() {
    var form = $('#contactForm');
    if (!form || !window.fetch || !window.URLSearchParams || !window.AbortController) return;
    var button = $('button[type="submit"]', form);
    var status = $('#contactStatus');
    var pending = false;
    function show(state, text) {
      status.dataset.state = state;
      status.textContent = text;
    }
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (pending) return;
      var data = new URLSearchParams(new FormData(form));
      if (!data.get('name').trim() || !data.get('message').trim()) {
        show('error', 'Please enter your name and message.');
        return;
      }
      pending = true;
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      var fields = $all('input,textarea', form);
      fields.forEach(function (field) { field.readOnly = true; });
      show('pending', 'Sending your message…');
      var controller = new AbortController();
      var timeout = setTimeout(function () { controller.abort(); }, 20000);
      try {
        var response = await fetch('/api/contact', {
          method: 'POST', body: data, headers: { Accept: 'application/json' },
          mode: 'same-origin', redirect: 'error', cache: 'no-store',
          referrerPolicy: 'strict-origin', signal: controller.signal
        });
        var result = await response.json();
        if (!response.ok || result.ok !== true) {
          show('error', result.message || 'Please try again or email ryan@podwithryan.ca.');
          return;
        }
        form.reset();
        show('success', 'Thanks! Your message was sent.');
        document.dispatchEvent(new Event('contact-sent'));
      } catch {
        show('error', 'We couldn’t confirm delivery. Your message is still here. Please try again later or email ryan@podwithryan.ca.');
      } finally {
        clearTimeout(timeout);
        pending = false;
        fields.forEach(function (field) { field.readOnly = false; });
        button.disabled = false;
        button.removeAttribute('aria-busy');
      }
    });
  }
  setupContact();

  setupChrome();

  loadJSON('/data/site.json')
    .then(applySite)
    .catch(function (err) { console.error('Could not load site settings:', err); });

  if ($('#projectGrid')) loadJSON('/data/projects.json')
    .then(renderPortfolio)
    .catch(function (err) {
      console.error('Could not load projects:', err);
      var grid = $('#projectGrid');
      grid.innerHTML = '';
      grid.appendChild(el('p', { className: 'grid-message', text: 'Projects could not be loaded right now.' }));
    });

  // Keeps the Upwork badge level with the bottom of the contact form's message box
  // when the contact details and the form sit side by side. On phones it stays
  // right under the links.
  function alignUpworkBadge() {
    var badge = document.getElementById('upworkBadge');
    var box = document.getElementById('cfMessage');
    var info = badge && badge.parentElement;
    var form = document.getElementById('contactForm');
    if (!badge || badge.hidden || !box || !info || !form) return;
    badge.style.marginTop = '';
    var sideBySide = form.getBoundingClientRect().left > info.getBoundingClientRect().right - 1;
    if (!sideBySide) return;
    var base = parseFloat(getComputedStyle(badge).marginTop) || 0;
    var gap = box.getBoundingClientRect().bottom - badge.getBoundingClientRect().bottom;
    if (gap > 0) badge.style.marginTop = (base + gap) + 'px';
  }
  window.addEventListener('resize', alignUpworkBadge);
  window.addEventListener('load', alignUpworkBadge);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(alignUpworkBadge);
  if (window.ResizeObserver) {
    var cfBox = document.getElementById('cfMessage');
    if (cfBox) new ResizeObserver(alignUpworkBadge).observe(cfBox);
  }
})();

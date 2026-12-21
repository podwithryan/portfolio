/*
 * video-embed.js
 * Turns an ordinary YouTube, YouTube Shorts or Vimeo link into an embeddable
 * player address. You never need to copy <iframe> codes: just paste the normal
 * link from your browser's address bar into the "Video URL" field.
 *
 * Links it understands:
 *   https://www.youtube.com/watch?v=VIDEOID
 *   https://youtu.be/VIDEOID
 *   https://www.youtube.com/shorts/VIDEOID        (treated as vertical 9:16)
 *   https://www.youtube.com/embed/VIDEOID
 *   https://www.youtube.com/live/VIDEOID
 *   https://m.youtube.com/watch?v=VIDEOID
 *   https://music.youtube.com/watch?v=VIDEOID
 *   https://vimeo.com/123456789
 *   https://vimeo.com/123456789/abcdef1234         (private / unlisted link)
 *   https://vimeo.com/channels/name/123456789
 *   https://vimeo.com/showcase/1234567/video/123456789
 *   https://vimeo.com/manage/videos/123456789
 *   https://player.vimeo.com/video/123456789
 * A whole embed code copied from YouTube or Vimeo (<iframe src="...">) also works.
 */
(function (root) {
  'use strict';

  var YT_ID = /^[A-Za-z0-9_-]{11}$/;

  function toSeconds(t) {
    // Accepts "90", "90s", "1m30s", "1h2m3s"
    if (!t) return 0;
    if (/^\d+$/.test(t)) return parseInt(t, 10);
    var m = String(t).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
    if (!m) return 0;
    return (parseInt(m[1] || 0, 10) * 3600) + (parseInt(m[2] || 0, 10) * 60) + parseInt(m[3] || 0, 10);
  }

  function parseUrl(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var s = raw.trim();
    if (!s) return null;
    // A pasted embed code: use the address inside src="..."
    var src = s.match(/src=["']([^"']+)["']/i);
    if (src) s = src[1].replace(/&amp;/g, '&');
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s.replace(/^\/+/, '');
    try { return new URL(s); } catch (e) { return null; }
  }

  function parseYouTube(u) {
    var host = u.hostname.replace(/^www\./, '').replace(/^m\./, '').toLowerCase();
    var parts = u.pathname.split('/').filter(Boolean);
    var id = null;
    var isShort = false;

    if (host === 'youtu.be') {
      id = parts[0];
    } else if (/(^|\.)youtube\.com$/.test(host) || /(^|\.)youtube-nocookie\.com$/.test(host)) {
      if (parts[0] === 'watch') {
        id = u.searchParams.get('v');
      } else if (parts[0] === 'shorts') {
        id = parts[1];
        isShort = true;
      } else if (parts[0] === 'embed' || parts[0] === 'live' || parts[0] === 'v' || parts[0] === 'e') {
        id = parts[1];
      } else if (u.searchParams.get('v')) {
        id = u.searchParams.get('v');
      }
    } else {
      return null;
    }

    if (!id || !YT_ID.test(id)) return null;

    var hashT = (u.hash.match(/[#&]t=([0-9hms]+)/) || [])[1];
    var start = toSeconds(u.searchParams.get('t') || u.searchParams.get('start') || hashT);
    var params = 'rel=0&modestbranding=1&playsinline=1';
    if (start) params += '&start=' + start;

    return {
      provider: 'youtube',
      id: id,
      isShort: isShort,
      embedUrl: 'https://www.youtube-nocookie.com/embed/' + id + '?' + params,
      thumbnail: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'
    };
  }

  function parseVimeo(u) {
    var host = u.hostname.replace(/^www\./, '').toLowerCase();
    if (!/(^|\.)vimeo\.com$/.test(host)) return null;
    var parts = u.pathname.split('/').filter(Boolean);
    var id = null;
    var hash = u.searchParams.get('h') || null;

    // In showcase and album links (vimeo.com/showcase/111/video/222) the video's
    // number is the one after "video"; otherwise it's the first long number.
    var vi = Math.max(parts.indexOf('video'), parts.indexOf('videos'));
    var startAt = (vi > -1 && parts[vi + 1] && /^\d{5,}$/.test(parts[vi + 1])) ? vi + 1 : 0;
    for (var i = startAt; i < parts.length; i++) {
      if (/^\d{5,}$/.test(parts[i])) {
        id = parts[i];
        // Private/unlisted links look like vimeo.com/123456789/abcdef1234
        if (!hash && parts[i + 1] && /^[a-f0-9]{6,}$/i.test(parts[i + 1])) hash = parts[i + 1];
        break;
      }
    }
    if (!id) return null;

    var params = 'title=0&byline=0&portrait=0&dnt=1';
    if (hash) params = 'h=' + encodeURIComponent(hash) + '&' + params;

    return {
      provider: 'vimeo',
      id: id,
      isShort: false,
      embedUrl: 'https://player.vimeo.com/video/' + id + '?' + params,
      thumbnail: null
    };
  }

  /**
   * getEmbed(link) -> { provider, id, isShort, embedUrl, thumbnail } or null
   */
  function getEmbed(link) {
    var u = parseUrl(link);
    if (!u) return null;
    return parseYouTube(u) || parseVimeo(u);
  }

  var api = { getEmbed: getEmbed };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.VideoEmbed = api;
})(typeof window !== 'undefined' ? window : this);

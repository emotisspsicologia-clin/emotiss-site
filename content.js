(function (global) {
  'use strict';

  var KEY = 'emotiss-editor-v1';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDate(ts) {
    if (!ts) return '';
    try {
      return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
        .format(new Date(ts))
        .replace('.', '');
    } catch (e) { return ''; }
  }

  function published(data) {
    return (data && Array.isArray(data.posts) ? data.posts : [])
      .filter(function (p) { return p.status !== 'draft'; })
      .sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
  }

  var ALLOWED = {
    P: [], BR: [], STRONG: [], B: [], EM: [], I: [], U: [],
    H2: [], H3: [], H4: [], UL: [], OL: [], LI: [],
    BLOCKQUOTE: [], FIGURE: [], FIGCAPTION: [],
    IMG: ['src', 'alt', 'title', 'width', 'height'],
    A: ['href', 'title'], HR: [], CODE: [], PRE: []
  };

  function sanitize(html) {
    if (typeof DOMParser !== 'function') return '';
    var doc = new DOMParser().parseFromString('<div id="sanitize-root">' + String(html == null ? '' : html) + '</div>', 'text/html');
    var root = doc.getElementById('sanitize-root');
    if (!root) return '';
    Array.prototype.slice.call(root.querySelectorAll('*')).forEach(function (el) {
      if (!root.contains(el)) return;
      var allowedAttrs = ALLOWED[el.tagName];
      if (!allowedAttrs) { el.remove(); return; }
      Array.prototype.slice.call(el.attributes).forEach(function (attr) {
        if (allowedAttrs.indexOf(attr.name) === -1) el.removeAttribute(attr.name);
      });
      if (el.tagName === 'A') {
        var href = (el.getAttribute('href') || '').trim();
        if (!href || /^(javascript|data|vbscript):/i.test(href)) el.removeAttribute('href');
        else {
          el.setAttribute('rel', 'noopener noreferrer');
          if (/^https?:/i.test(href)) el.setAttribute('target', '_blank');
        }
      }
      if (el.tagName === 'IMG') {
        var src = (el.getAttribute('src') || '').trim();
        var badData = /^data:/i.test(src) && !/^data:image\/(png|jpe?g|gif|webp|avif);/i.test(src);
        if (!src || /^javascript:/i.test(src) || badData) el.remove();
      }
    });
    return root.innerHTML;
  }

  var fetched = null;

  function load() {
    var local = null;
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.posts)) local = parsed;
      }
    } catch (e) {}
    if (local) return Promise.resolve(local);
    if (fetched) return fetched;
    if (typeof fetch !== 'function') return Promise.resolve(null);
    fetched = fetch('site-content.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
    return fetched;
  }

  function onChange(fn) {
    window.addEventListener('storage', function (e) {
      if (e.key !== KEY && e.key !== null) return;
      var data = null;
      try { data = e.newValue ? JSON.parse(e.newValue) : null; } catch (err) {}
      if (data && !Array.isArray(data.posts)) data = null;
      fn(data);
    });
  }

  global.EmotissContent = { load: load, esc: esc, formatDate: formatDate, published: published, sanitize: sanitize, onChange: onChange };
})(window);

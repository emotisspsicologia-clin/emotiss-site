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

  global.EmotissContent = { load: load, esc: esc, formatDate: formatDate, published: published };
})(window);

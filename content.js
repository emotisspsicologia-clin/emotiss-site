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

  function formatDateTime(ts) {
    if (!ts) return '';
    try {
      return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        .format(new Date(ts))
        .replace('.', '')
        .replace(',', ' ·');
    } catch (e) { return ''; }
  }

  function published(data) {
    return (data && Array.isArray(data.posts) ? data.posts : [])
      .filter(function (p) { return p.status !== 'draft'; })
      .sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
  }

  var ALLOWED = {
    P: ['align', 'class'], BR: [], STRONG: [], B: [], EM: [], I: [], U: [], S: [], STRIKE: [],
    H2: ['align'], H3: ['align'], H4: ['align'], UL: [], OL: [], LI: [],
    BLOCKQUOTE: ['align'], FIGURE: [], FIGCAPTION: [], SPAN: [], DIV: ['align', 'class'], MARK: [], SUP: [],
    IMG: ['src', 'alt', 'title', 'width', 'height'],
    A: ['href', 'title'], HR: [], CODE: [], PRE: []
  };
  var PERIGOSOS = { SCRIPT: 1, STYLE: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, FORM: 1, INPUT: 1, BUTTON: 1, SELECT: 1, TEXTAREA: 1, META: 1, LINK: 1, BASE: 1, SVG: 1, MATH: 1 };
  var COR_OK = /^(#[0-9a-f]{3,8}|rgba?\([\d.,\s/%-]+\)|[a-z]{3,20})$/i;
  var STYLE_OK = {
    'text-align': /^(left|center|right|justify)$/,
    'font-size': /^(xx-small|x-small|small|medium|large|x-large|xx-large|xxx-large|0\.92rem)$/,
    'font-weight': /^(normal|bold|[1-9]00)$/,
    'font-style': /^(normal|italic)$/,
    'color': COR_OK,
    'background-color': COR_OK
  };
  var CLASSES_OK = { lead: 1, 'duas-colunas': 1, 'tres-colunas': 1, destaque: 1, chapeu: 1, nota: 1 };

  function sanitize(html) {
    if (typeof DOMParser !== 'function') return '';
    var doc = new DOMParser().parseFromString('<div id="sanitize-root">' + String(html == null ? '' : html) + '</div>', 'text/html');
    var root = doc.getElementById('sanitize-root');
    if (!root) return '';
    Array.prototype.slice.call(root.querySelectorAll('*')).forEach(function (el) {
      if (!root.contains(el)) return;
      var allowedAttrs = ALLOWED[el.tagName];
      if (!allowedAttrs) {
        if (PERIGOSOS[el.tagName]) { el.remove(); return; }
        if (el.tagName === 'FONT') {
          var sizeMap = { '1':'x-small','2':'small','3':'medium','4':'large','5':'x-large','6':'xx-large','7':'xxx-large' };
          var size = sizeMap[el.getAttribute('size')] || '';
          var span = doc.createElement('span');
          if (size) span.style.fontSize = size;
          while (el.firstChild) span.appendChild(el.firstChild);
          el.parentNode.replaceChild(span, el);
          return;
        }
        var pai = el.parentNode;
        while (el.firstChild) pai.insertBefore(el.firstChild, el);
        el.remove();
        return;
      }
      Array.prototype.slice.call(el.attributes).forEach(function (attr) {
        if (attr.name === 'style') {
          var manter = [];
          attr.value.split(';').forEach(function (dec) {
            var idx = dec.indexOf(':');
            if (idx < 1) return;
            var prop = dec.slice(0, idx).trim().toLowerCase();
            var val = dec.slice(idx + 1).trim().toLowerCase();
            if (STYLE_OK[prop] && STYLE_OK[prop].test(val)) manter.push(prop + ': ' + val);
          });
          if (manter.length) el.setAttribute('style', manter.join('; '));
          else el.removeAttribute('style');
          return;
        }
        if (allowedAttrs.indexOf(attr.name) === -1) { el.removeAttribute(attr.name); return; }
        if (attr.name === 'align' && !/^(left|center|right|justify)$/i.test(attr.value)) el.removeAttribute('align');
        if (attr.name === 'class') {
          var cls = attr.value.split(/\s+/).filter(function (c) { return CLASSES_OK[c]; });
          if (cls.length) el.setAttribute('class', cls.join(' '));
          else el.removeAttribute('class');
        }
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

  global.EmotissContent = { load: load, esc: esc, formatDate: formatDate, formatDateTime: formatDateTime, published: published, sanitize: sanitize, onChange: onChange };
})(window);

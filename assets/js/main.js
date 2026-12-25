/* 旅と防災ノート — common interactions */
(function () {
  'use strict';

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---------- Reading progress bar (article pages) ---------- */
  var readBar = document.querySelector('.read-progress');
  if (readBar) {
    var updateReadBar = function () {
      var doc = document.documentElement;
      var total = doc.scrollHeight - window.innerHeight;
      var pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      readBar.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateReadBar, { passive: true });
    window.addEventListener('resize', updateReadBar);
    updateReadBar();
  }

  /* ---------- Article filter + search (index) ---------- */
  var grid = document.getElementById('article-grid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.filter-tabs .tab'));
    var search = document.getElementById('article-search');
    var status = document.getElementById('filter-status');
    var noResults = document.getElementById('no-results');
    var activeCat = 'all';

    var applyFilter = function () {
      var q = search ? search.value.trim().toLowerCase() : '';
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat') || '';
        var hay = ((card.getAttribute('data-search') || '') + ' ' + card.textContent).toLowerCase();
        var catOk = activeCat === 'all' || cat === activeCat;
        var qOk = !q || hay.indexOf(q) !== -1;
        var show = catOk && qOk;
        card.hidden = !show;
        if (show) shown += 1;
      });
      if (status) {
        if (q) {
          status.innerHTML = '「' + escapeHtml(search.value.trim()) + '」の検索結果：<strong>' + shown + '件</strong>';
        } else {
          status.innerHTML = '全<strong>' + shown + '件</strong>の記事を表示中';
        }
      }
      if (noResults) noResults.hidden = shown !== 0;
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-pressed', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-pressed', 'true');
        activeCat = tab.getAttribute('data-filter') || 'all';
        applyFilter();
      });
    });
    if (search) search.addEventListener('input', applyFilter);
    applyFilter();
  }

  /* ---------- Persistent checklists (hotel / kit) ---------- */
  var boxes = document.querySelectorAll('[data-checklist]');
  Array.prototype.forEach.call(boxes, function (box) {
    var key = box.getAttribute('data-checklist');
    var items = Array.prototype.slice.call(box.querySelectorAll('input[type="checkbox"][data-item]'));
    var countEl = box.querySelector('[data-count]');
    var totalEl = box.querySelector('[data-total]');
    var barEl = box.querySelector('[data-progress-bar]');
    var resetEl = box.querySelector('[data-reset]');
    var state = {};
    try { state = JSON.parse(window.localStorage.getItem(key) || '{}') || {}; } catch (e) { state = {}; }

    if (totalEl) totalEl.textContent = String(items.length);

    var render = function () {
      var done = items.filter(function (i) { return i.checked; }).length;
      if (countEl) countEl.textContent = String(done);
      if (barEl) barEl.style.width = items.length ? (done / items.length * 100) + '%' : '0%';
    };

    items.forEach(function (inp) {
      inp.checked = !!state[inp.getAttribute('data-item')];
      inp.addEventListener('change', function () {
        state[inp.getAttribute('data-item')] = inp.checked;
        try { window.localStorage.setItem(key, JSON.stringify(state)); } catch (e) { /* ignore */ }
        render();
      });
    });

    if (resetEl) {
      resetEl.addEventListener('click', function () {
        state = {};
        items.forEach(function (i) { i.checked = false; });
        try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
        render();
      });
    }
    render();
  });

  /* ---------- Print buttons ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-print]'), function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });
})();

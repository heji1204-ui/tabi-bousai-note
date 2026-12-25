/* 旅と防災ノート — learning course progress (localStorage) */
(function () {
  'use strict';

  var STORAGE_KEY = 'tabibousai_study_v1';

  var STEP_UNITS = {
    step1: ['s1-1', 's1-2', 's1-3'],
    step2: ['s2-1', 's2-2', 's2-3'],
    step3: ['s3-1', 's3-2', 's3-3'],
    step4: ['s4-1', 's4-2', 's4-3']
  };
  var ALL_UNITS = [];
  Object.keys(STEP_UNITS).forEach(function (k) { ALL_UNITS = ALL_UNITS.concat(STEP_UNITS[k]); });

  function load() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      return (raw && typeof raw === 'object') ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function save(state) {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function countDone(state) {
    return ALL_UNITS.filter(function (id) { return !!state[id]; }).length;
  }

  /* ---- Index teaser: progress panel + step cards ---- */
  function renderTeaser(state) {
    var done = countDone(state);
    var total = ALL_UNITS.length;
    var pct = total ? Math.round(done / total * 100) : 0;

    var teaser = document.querySelector('[data-study-teaser]');
    if (teaser) {
      var c = teaser.querySelector('[data-study-count]');
      var t = teaser.querySelector('[data-study-total]');
      var p = teaser.querySelector('[data-study-pct]');
      var b = teaser.querySelector('[data-study-bar]');
      if (c) c.textContent = String(done);
      if (t) t.textContent = String(total);
      if (p) p.textContent = pct + '% 完了';
      if (b) b.style.width = pct + '%';
    }

    Array.prototype.forEach.call(document.querySelectorAll('.step-card[data-step-card]'), function (card) {
      var stepKey = card.getAttribute('data-step-card');
      var units = STEP_UNITS[stepKey] || [];
      var stepDone = units.filter(function (id) { return !!state[id]; }).length;
      var statusEl = card.querySelector('[data-step-status]');
      if (statusEl) {
        if (stepDone === 0) {
          statusEl.textContent = '未着手';
          statusEl.classList.remove('is-done');
        } else if (stepDone === units.length) {
          statusEl.textContent = '完了 ✓';
          statusEl.classList.add('is-done');
        } else {
          statusEl.textContent = stepDone + ' / ' + units.length + ' 完了';
          statusEl.classList.remove('is-done');
        }
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-step-progress]'), function (card) {
      var stepKey = card.getAttribute('data-step-progress');
      var units = STEP_UNITS[stepKey] || [];
      var stepDone = units.filter(function (id) { return !!state[id]; }).length;
      var label = card.querySelector('[data-step-progress-text]');
      var bar = card.querySelector('[data-step-progress-bar]');
      if (label) label.textContent = stepDone + ' / ' + units.length;
      if (bar) bar.style.width = units.length ? (stepDone / units.length * 100) + '%' : '0%';
    });
  }

  /* ---- Study page: interactive unit checkboxes ---- */
  var studyInputs = Array.prototype.slice.call(document.querySelectorAll('input[data-unit]'));
  if (studyInputs.length) {
    var state = load();

    var renderStudy = function () {
      var done = countDone(state);
      var total = ALL_UNITS.length;
      var pct = total ? Math.round(done / total * 100) : 0;

      var panel = document.querySelector('[data-study-progress]');
      if (panel) {
        var c = panel.querySelector('[data-study-count]');
        var t = panel.querySelector('[data-study-total]');
        var p = panel.querySelector('[data-study-pct]');
        var b = panel.querySelector('[data-study-bar]');
        if (c) c.textContent = String(done);
        if (t) t.textContent = String(total);
        if (p) p.textContent = pct + '% 完了';
        if (b) b.style.width = pct + '%';
      }
      renderTeaser(state);

      var completeMsg = document.querySelector('[data-study-complete]');
      if (completeMsg) completeMsg.hidden = done !== total;
    };

    studyInputs.forEach(function (inp) {
      var id = inp.getAttribute('data-unit');
      inp.checked = !!state[id];
      inp.addEventListener('change', function () {
        state[id] = inp.checked;
        if (!inp.checked) { delete state[id]; }
        save(state);
        renderStudy();
      });
    });

    var resetBtn = document.querySelector('[data-study-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.confirm('読んだ章の進捗をすべてリセットしますか？（この端末のブラウザ内の記録が消えます）')) {
          state = {};
          studyInputs.forEach(function (inp) { inp.checked = false; });
          save(state);
          renderStudy();
        }
      });
    }

    renderStudy();
  } else {
    /* Index teaser only */
    renderTeaser(load());
  }
})();

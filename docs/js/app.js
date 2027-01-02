/* ============================================================================
   app.js — v2 SPA Router & Topic-Cohesive Multi-Mode Quiz System
   Modes: ab (A→B 連線), ba (B→A 反向), abc (A→B→C 串連),
          sort (分類歸隊), memory (記憶翻牌), flash (短詞快選)
   Every quiz round stays focused on ONE cohesive theme (same topic!).
   ============================================================================ */
(function () {
  var appEl = document.getElementById('app');
  var mistakeBadge = document.getElementById('mistake-badge');
  var topbarEl = document.querySelector('.topbar');
  var settingsToggle = document.getElementById('settings-toggle');
  var settingsMenu = document.getElementById('settings-menu');
  var deviceToggle = document.getElementById('device-mode-toggle');
  var activeInstance = null;
  var lastScrollY = 0;

  var chapters = window.COMMERCIAL_CHAPTERS || [];

  var MODE_META = [
    { id: 'ab', label: 'A → B 連線', short: 'A→B', desc: '拖曳畫線或點擊，連起同主題概念與特徵' },
    { id: 'ba', label: 'B → A 反向連線', short: 'B→A', desc: '反過來由特徵找概念，檢驗雙向熟記' },
    { id: 'm2o', label: '多對一連線', short: '多對一', desc: '多個實例同時連進同一個正確目標分類' },
    { id: 'abc', label: 'A → B → C 串連', short: 'A→B→C', desc: '同主題一次串起三個關聯概念' },
    { id: 'sort', label: '分類歸隊', short: '分類', desc: '把卡片丟進正確分類桶（外部/內部、業種/業態…）' },
    { id: 'memory', label: '記憶翻牌', short: '翻牌', desc: '同主題蓋牌配對，洗牌訓練短期視覺記憶' },
    { id: 'flash', label: '短詞快選', short: '快選', desc: '無長題幹，單概念配 4 個同主題短詞快刷' }
  ];

  function findChapter(id) {
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].id === id) return chapters[i];
    }
    return null;
  }

  function findTopic(ch, topicId) {
    if (!ch || !ch.topics) return null;
    for (var i = 0; i < ch.topics.length; i++) {
      if (ch.topics[i].id === topicId) return ch.topics[i];
    }
    return null;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function cleanup() {
    if (activeInstance && typeof activeInstance.destroy === 'function') {
      activeInstance.destroy();
    }
    activeInstance = null;
  }

  function updateMistakeBadge() {
    var n = window.Store.getMistakeCount();
    mistakeBadge.textContent = String(n);
    mistakeBadge.hidden = n === 0;
  }

  function setNavActive(name) {
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === name);
    });
  }

  /* ---------- Build Pure Atomic Quiz Unit Catalog ---------- */
  function getTopicCatalog(filterChapterId) {
    var map = {};
    var order = [];

    function ensureUnit(ch, item) {
      var uKey = item.unit || (ch.id + ':' + item.topicId);
      if (!map[uKey]) {
        var t = findTopic(ch, item.topicId);
        map[uKey] = {
          key: uKey,
          chapterId: ch.id,
          chapterShort: ch.shortTitle,
          chapterColor: ch.color,
          chapterSoft: ch.softColor,
          topicId: item.topicId,
          title: item.unitName || (t ? (t.shortTitle || t.title) : uKey),
          fullTitle: item.unitName || (t ? t.title : uKey),
          pairs: [],
          chains: [],
          sorts: []
        };
        order.push(uKey);
      }
      return map[uKey];
    }

    chapters.forEach(function (ch) {
      if (filterChapterId && filterChapterId !== 'all' && ch.id !== filterChapterId) return;
      (ch.pairs || []).forEach(function (p) {
        ensureUnit(ch, p).pairs.push(Object.assign({ chapterId: ch.id }, p));
      });
      (ch.chains || []).forEach(function (c) {
        ensureUnit(ch, c).chains.push(Object.assign({ chapterId: ch.id }, c));
      });
      (ch.sorts || []).forEach(function (s) {
        ensureUnit(ch, s).sorts.push(Object.assign({ chapterId: ch.id }, s));
      });
    });

    return order.map(function (k) { return map[k]; });
  }

  function updateDeviceButton() {
    if (!deviceToggle) return;
    var isDesktop = window.Store.getDeviceMode() === 'desktop';
    deviceToggle.classList.toggle('is-desktop', isDesktop);
    var lbl = deviceToggle.querySelector('.js-device-label');
    if (lbl) lbl.textContent = isDesktop ? '💻 電腦模式' : '📱 手機模式';
    deviceToggle.title = isDesktop
      ? '目前：電腦模式（一局一次載入該小主題全部觀念，點此切換手機模式）'
      : '目前：手機模式（每局 6 組精簡版，點此切換電腦完整模式）';
  }

  function getRecommendedRounds(unit) {
    var n = (unit.pairs || []).length;
    var perRound = window.Store.getRoundLimit(n);
    var minCover = Math.max(1, Math.ceil(n / perRound));
    if (window.Store.getDeviceMode() === 'desktop') {
      // In desktop mode, 1 full board covers ALL pairs; suggest 1 round (or 2 for very large pools > 10)
      return n > 10 ? 2 : 1;
    }
    var reviewBonus = n >= 12 ? 2 : (n >= 7 ? 1 : 0);
    return Math.min(5, Math.max(minCover, minCover + reviewBonus));
  }

  function getThemesForMode(mode, chapterFilter) {
    return getTopicCatalog(chapterFilter).filter(function (th) {
      if (mode === 'ab' || mode === 'ba' || mode === 'memory' || mode === 'flash') {
        return th.pairs.length >= 3;
      }
      if (mode === 'abc') return th.chains.length >= 2;
      if (mode === 'sort' || mode === 'm2o') return th.sorts.length >= 1;
      return true;
    });
  }

  // Current quiz selection state
  var quizState = {
    mode: 'ab',
    chapterFilter: 'all',
    themeKey: null // null = pick random cohesive theme
  };

  var MISSION_TYPE_META = {
    judge: { label: '審判判決', tone: 'blue' },
    spotError: { label: '挑錯抓包', tone: 'amber' },
    triage: { label: '雙軸診斷', tone: 'purple' },
    story: { label: '生存闖關', tone: 'red' }
  };

  function buildMissionCardsHtml(list) {
    return list.map(function (m) {
      var st = window.MissionStore ? window.MissionStore.get(m.id) : null;
      var meta = MISSION_TYPE_META[m.type] || { label: '任務', tone: 'blue' };
      var stars = st && st.passed ? ('★'.repeat(st.stars) + '☆'.repeat(3 - st.stars)) : '';
      return '<a href="#/mission/' + esc(m.id) + '" class="ms-card ' + (st && st.passed ? 'is-cleared' : '') + '">' +
        '<div class="ms-card-top">' +
        '<span class="hl-pill hl-' + meta.tone + '">' + esc(m.chShort) + '・' + esc(meta.label) + '</span>' +
        (stars ? '<span class="ms-card-stars">' + stars + '</span>' : '<span class="ms-card-role">' + esc(m.role) + '</span>') +
        '</div>' +
        '<h3>' + esc(m.title) + '</h3>' +
        '<p>' + esc(m.goalText) + '</p>' +
        '</a>';
    }).join('');
  }

  /* ---------- View 0: Missions Hub & Arena ---------- */
  function renderMissionsHub() {
    setNavActive('missions');
    var all = window.MISSIONS_CATALOG || [];
    var cleared = window.MissionStore ? window.MissionStore.getClearedCount() : 0;
    var ch2List = all.filter(function (m) { return m.ch === 'ch02'; });
    var otherList = all.filter(function (m) { return m.ch !== 'ch02'; });

    appEl.innerHTML =
      '<div class="page-header">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>實戰任務</span></div>' +
      '<h1>實戰任務（已破 ' + cleared + ' / ' + all.length + ' 關）</h1>' +
      '</div>' +
      '<a href="#/quiz" class="btn btn-sm">速刷配對</a>' +
      '</div>' +
      '<div class="section-head"><h2>CH2 全套判斷任務（6 關）</h2></div>' +
      '<section class="ms-grid">' + buildMissionCardsHtml(ch2List) + '</section>' +
      '<div class="section-head" style="margin-top:22px;"><h2>CH1・CH3～CH6 代表案件（5 關）</h2></div>' +
      '<section class="ms-grid">' + buildMissionCardsHtml(otherList) + '</section>';
  }

  function renderMissionArena(missionId) {
    setNavActive('missions');
    var m = window.MissionStore ? window.MissionStore.getById(missionId) : null;
    if (!m) { renderMissionsHub(); return; }
    var meta = MISSION_TYPE_META[m.type] || { label: '任務', tone: 'blue' };
    var ch = findChapter(m.ch);
    appEl.innerHTML =
      '<div style="--ch-color:' + (ch ? ch.color : 'var(--accent)') + ';--ch-soft:' + (ch ? ch.softColor : 'var(--accent-soft)') + ';">' +
      '<div class="page-header">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/missions">實戰任務</a><span>/</span><span>' + esc(m.chShort) + '・' + esc(meta.label) + '</span></div>' +
      '<h1>' + esc(m.title) + '</h1>' +
      '<p style="margin:4px 0 0;color:var(--text-secondary);font-size:13.5px;">' + esc(m.brief) + '</p>' +
      '</div>' +
      (m.topicId ? '<a href="#/chapter/' + esc(m.ch) + '/' + esc(m.topicId) + '" class="btn btn-sm">查看速查圖解</a>' : '') +
      '</div>' +
      '<div class="ms-goal-strip"><span class="hl-pill hl-' + meta.tone + '">目標</span><span>' + esc(m.goalText) + '</span></div>' +
      '<div id="mission-mount"></div>' +
      '</div>';
    window.renderMission(document.getElementById('mission-mount'), m, {
      onComplete: function () { location.hash = '#/missions'; }
    });
  }

  /* ---------- View 1: Home / Chapter Map ---------- */
  function renderHome() {
    setNavActive('home');

    var rows = chapters.map(function (ch) {
      var rCount = window.Store.getChapterReadCount(ch);
      var tCount = (ch.topics || []).length;
      return '<a href="#/chapter/' + ch.id + '" class="lf-ch-row">' +
        '<span class="lf-ch-num">' + esc(ch.shortTitle) + '</span>' +
        '<span class="lf-ch-title">' + esc(ch.title) + '</span>' +
        '<span class="lf-ch-meta">' + rCount + '/' + tCount + '</span>' +
        '<span class="lf-ch-arrow" aria-hidden="true">›</span>' +
        '</a>';
    }).join('');

    appEl.innerHTML =
      '<div class="lf-home">' +
      '<div class="lf-ch-list">' + rows + '</div>' +
      '<button type="button" class="lf-link lf-reset-link" id="reset-progress-btn">重設進度</button>' +
      '</div>';

    document.getElementById('reset-progress-btn').addEventListener('click', function () {
      if (window.confirm('確定要清除所有紀錄、任務進度與錯題本嗎？')) {
        window.Store.resetAll();
        if (window.MissionStore) window.MissionStore.reset();
        renderHome();
      }
    });
  }

  /* ---------- View 2: Chapter Graphical Learn ---------- */
  function renderChapter(chapterId, topicId, sectionTab) {
    setNavActive('home');
    var ch = findChapter(chapterId) || chapters[0];
    if (!ch) return renderHome();

    var topics = ch.topics || [];
    var idx = 0;
    if (topicId) {
      for (var i = 0; i < topics.length; i++) {
        if (topics[i].id === topicId) { idx = i; break; }
      }
    }
    var topic = topics[idx];
    window.Store.markTopicRead(ch.id, topic.id);

    var tabsHtml = topics.map(function (t, i) {
      var done = window.Store.isTopicRead(ch.id, t.id);
      return '<a href="#/chapter/' + ch.id + '/' + t.id + '" class="topic-tab ' + (i === idx ? 'active' : '') + '">' +
        (done ? '<span class="dot-done" aria-hidden="true"></span>' : '') +
        esc(t.shortTitle || t.title) +
        '</a>';
    }).join('');

    var chUnits = getTopicCatalog(ch.id).filter(function (u) { return u.topicId === topic.id; });
    var prevTopic = idx > 0 ? topics[idx - 1] : null;
    var nextTopic = idx < topics.length - 1 ? topics[idx + 1] : null;

    /* ----- CH1–CH6: Clean 2-Zone Layout (知識區 ｜ 測驗區: 多對一 + 挖空 + 翻卡) ----- */
    if (ch.id === 'ch01' || ch.id === 'ch02' || ch.id === 'ch03' || ch.id === 'ch04' || ch.id === 'ch05' || ch.id === 'ch06') {
      var activeZone = sectionTab === 'quiz' ? 'quiz' : 'knowledge';
      var topicSorts = (ch.sorts || []).filter(function (s) { return s.topicId === topic.id; })
        .map(function (s) { return Object.assign({ chapterId: ch.id }, s); });
      var linkedMs = window.MissionStore ? window.MissionStore.getByTopic(ch.id, topic.id) : null;

      var zoneTabsHtml =
        '<div class="kz-tabs" role="tablist" aria-label="知識區與測驗區">' +
        '<a href="#/chapter/' + ch.id + '/' + topic.id + '" role="tab" aria-selected="' + (activeZone === 'knowledge' ? 'true' : 'false') + '" class="kz-tab ' + (activeZone === 'knowledge' ? 'active' : '') + '">知識區</a>' +
        '<a href="#/chapter/' + ch.id + '/' + topic.id + '/quiz" role="tab" aria-selected="' + (activeZone === 'quiz' ? 'true' : 'false') + '" class="kz-tab ' + (activeZone === 'quiz' ? 'active' : '') + '">測驗區</a>' +
        '</div>';

      var zoneBodyHtml = '';
      if (activeZone === 'knowledge') {
        var ch1Mnemonic = topic.mnemonic
          ? '<div class="mnemonic-strip"><span class="mnemonic-label">重點</span><span class="mnemonic-text">' + esc(topic.mnemonic) + '</span></div>'
          : '';
        var ch1Myths = (topic.misconceptions || []).length
          ? '<details class="kz-fold"><summary>常見誤區（' + topic.misconceptions.length + '）</summary>' +
            '<div class="kz-fold-body"><div class="lesson-myth-grid">' + topic.misconceptions.map(function (m) {
              return '<div class="lesson-myth-card">' +
                '<div class="lesson-myth-wrong">✕ ' + esc(m.wrong) + '</div>' +
                '<div class="lesson-myth-right">✓ ' + esc(m.right) + '</div>' +
                '</div>';
            }).join('') + '</div></div></details>'
          : '';
        zoneBodyHtml = ch1Mnemonic + '<div id="visual-mount"></div>' + ch1Myths;
      } else {
        var sortSelectHtml = topicSorts.length > 1
          ? '<div class="kz-sort-pills">' + topicSorts.map(function (s, si) {
              return '<button type="button" class="dt-toggle-btn ' + (si === 0 ? 'active' : '') + '" data-sort-idx="' + si + '">' + esc(s.title) + '</button>';
            }).join('') + '</div>'
          : '';

        var m2oBlock = topicSorts.length
          ? '<section class="kz-section"><div class="kz-sec-head"><h3>多對一連線</h3></div>' +
            sortSelectHtml + '<div id="m2o-mount"></div></section>'
          : '';

        var clozeBlock = '<section class="kz-section"><div class="kz-sec-head"><h3>知識挖空（隨機排序）</h3></div><div id="cloze-mount"></div></section>';

        var recapBlock = (topic.recap || []).length
          ? '<section class="kz-section"><div class="kz-sec-head"><h3>翻卡複習</h3></div><div id="recap-mount"></div></section>'
          : '';

        var missionLinkBlock = linkedMs
          ? '<section class="kz-section"><div class="kz-sec-head"><h3>進階實戰任務</h3>' +
            '<a href="#/mission/' + esc(linkedMs.id) + '" class="btn btn-sm">' + esc(linkedMs.title) + ' →</a></div></section>'
          : '';

        zoneBodyHtml = m2oBlock + clozeBlock + recapBlock + missionLinkBlock;
      }

      appEl.innerHTML =
        '<div style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
        '<div class="page-header kz-page-head">' +
        '<div>' +
        '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>' + esc(ch.shortTitle) + '・' + esc(ch.title) + '</span></div>' +
        '<h1 class="kz-topic-h1">' + esc(topic.title) + '</h1>' +
        (topic.subtitle ? '<p class="kz-topic-sub">' + esc(topic.subtitle) + '</p>' : '') +
        '</div>' +
        '</div>' +
        '<nav class="topic-tabs kz-topic-tabs" aria-label="章節小主題分頁">' + tabsHtml + '</nav>' +
        '<section class="visual-stage kz-stage">' +
        zoneTabsHtml +
        zoneBodyHtml +
        '<div class="visual-footer">' +
        '<div class="visual-nav-group">' +
        (prevTopic ? '<a href="#/chapter/' + ch.id + '/' + prevTopic.id + (activeZone === 'quiz' ? '/quiz' : '') + '" class="btn btn-sm">← 上一節</a>' : '') +
        (nextTopic ? '<a href="#/chapter/' + ch.id + '/' + nextTopic.id + (activeZone === 'quiz' ? '/quiz' : '') + '" class="btn btn-sm">下一節 →</a>' : '') +
        '</div>' +
        (activeZone === 'knowledge'
          ? '<a href="#/chapter/' + ch.id + '/' + topic.id + '/quiz" class="btn btn-primary btn-sm">去測驗區 →</a>'
          : '<a href="#/chapter/' + ch.id + '/' + topic.id + '" class="btn btn-sm">回知識區</a>') +
        '</div>' +
        '</section>' +
        '</div>';

      var ch1TabsEl = appEl.querySelector('.kz-topic-tabs');
      var ch1ActiveTab = ch1TabsEl && ch1TabsEl.querySelector('.topic-tab.active');
      if (ch1TabsEl && ch1ActiveTab) {
        ch1TabsEl.scrollLeft = Math.max(0, ch1ActiveTab.offsetLeft - (ch1TabsEl.clientWidth - ch1ActiveTab.clientWidth) / 2);
      }

      if (activeZone === 'knowledge') {
        window.renderVisualDiagram(document.getElementById('visual-mount'), topic.diagram);
      } else {
        if (topicSorts.length) {
          var m2oMount = document.getElementById('m2o-mount');
          var curSortIdx = 0;
          var mountM2O = function (si) {
            if (activeInstance && typeof activeInstance.destroy === 'function') {
              activeInstance.destroy();
            }
            curSortIdx = si;
            var chg = topicSorts[si];
            var uKey = chg.unit || (ch.id + ':' + topic.id);
            activeInstance = window.createManyToOneLinker(m2oMount, {
              challenge: chg,
              onRoundComplete: function () { window.Store.recordUnitRound(uKey, [chg.id], 'sort'); },
              onNewRound: function () { mountM2O(curSortIdx); },
              onNextTopic: nextTopic ? function () { location.hash = '#/chapter/' + ch.id + '/' + nextTopic.id + '/quiz'; } : null,
              onJumpTopic: function (cId, tId) { location.hash = '#/chapter/' + cId + '/' + tId; }
            });
          };
          mountM2O(0);
          appEl.querySelectorAll('[data-sort-idx]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              appEl.querySelectorAll('[data-sort-idx]').forEach(function (b) { b.classList.remove('active'); });
              btn.classList.add('active');
              mountM2O(Number(btn.getAttribute('data-sort-idx')));
            });
          });
        }
        if (window.createClozeQuiz) {
          window.createClozeQuiz(document.getElementById('cloze-mount'), {
            diagram: topic.diagram
          });
        }
        if ((topic.recap || []).length && window.renderRecapDeck) {
          window.renderRecapDeck(document.getElementById('recap-mount'), topic.recap);
        }
      }
      return;
    }

    var unitQuizRows = chUnits.map(function (u) {
      var btns = [];
      if (u.pairs.length >= 2) {
        btns.push('<a href="#/quiz/play/' + esc(u.key) + '/ab" class="unit-mode-btn primary">A→B 連線</a>');
        btns.push('<a href="#/quiz/play/' + esc(u.key) + '/ba" class="unit-mode-btn">B→A 反向</a>');
      }
      if (u.chains.length >= 2) {
        btns.push('<a href="#/quiz/play/' + esc(u.key) + '/abc" class="unit-mode-btn">三欄串連</a>');
      }
      if (u.sorts.length >= 1) {
        btns.push('<a href="#/quiz/play/' + esc(u.key) + '/m2o" class="unit-mode-btn">多對一連線</a>');
        btns.push('<a href="#/quiz/play/' + esc(u.key) + '/sort" class="unit-mode-btn">分類歸隊</a>');
      }
      if (u.pairs.length >= 2) {
        btns.push('<a href="#/quiz/play/' + esc(u.key) + '/memory" class="unit-mode-btn">記憶翻牌</a>');
        btns.push('<a href="#/quiz/play/' + esc(u.key) + '/flash" class="unit-mode-btn">短詞快選</a>');
      }
      return '<div class="visual-quiz-row">' +
        '<span class="visual-quiz-label">只考小主題：' + esc(u.title) + '</span>' +
        '<div class="unit-mode-btns">' + btns.join('') + '</div>' +
        '</div>';
    }).join('');

    var quizBarHtml = unitQuizRows ? '<div class="visual-quiz-bar">' + unitQuizRows + '</div>' : '';

    var mnemonicHtml = topic.mnemonic
      ? '<div class="mnemonic-strip"><span class="mnemonic-label">重點</span><span class="mnemonic-text">' + esc(topic.mnemonic) + '</span></div>'
      : '';

    var hookHtml = topic.hook
      ? '<p class="lesson-hook">' + esc(topic.hook) + '</p>'
      : '';

    var goalsHtml = (topic.goals || []).length
      ? '<ul class="lesson-goals">' + topic.goals.map(function (g) {
          return '<li>' + esc(g) + '</li>';
        }).join('') + '</ul>'
      : '';

    var labHtml = topic.lab
      ? '<section class="lesson-block">' +
        '<div class="lesson-sec-head"><h3>互動模擬</h3></div>' +
        '<div id="lab-mount"></div>' +
        '</section>'
      : '';

    var examplesHtml = (topic.examples || []).length
      ? '<section class="lesson-block">' +
        '<div class="lesson-sec-head"><h3>生活舉例</h3></div>' +
        '<div class="lesson-ex-grid">' + topic.examples.map(function (ex) {
          return '<div class="lesson-ex-card"><strong>' + esc(ex.title) + '</strong><p>' + esc(ex.desc) + '</p></div>';
        }).join('') + '</div></section>'
      : '';

    var mythsHtml = (topic.misconceptions || []).length
      ? '<section class="lesson-block">' +
        '<div class="lesson-sec-head"><h3>常見誤區</h3></div>' +
        '<div class="lesson-myth-grid">' + topic.misconceptions.map(function (m) {
          return '<div class="lesson-myth-card">' +
            '<div class="lesson-myth-wrong">✕ ' + esc(m.wrong) + '</div>' +
            '<div class="lesson-myth-right">✓ ' + esc(m.right) + '</div>' +
            '</div>';
        }).join('') + '</div></section>'
      : '';

    var recapHtml = (topic.recap || []).length
      ? '<section class="lesson-block">' +
        '<div class="lesson-sec-head"><h3>翻卡複習</h3></div>' +
        '<div id="recap-mount"></div>' +
        '</section>'
      : '';

    var linkedMission = window.MissionStore ? window.MissionStore.getByTopic(ch.id, topic.id) : null;
    var hasActiveFirst = Boolean(linkedMission || topic.lab);

    var missionCtaHtml = linkedMission
      ? (function () {
          var meta = MISSION_TYPE_META[linkedMission.type] || { label: '任務', tone: 'blue' };
          var st = window.MissionStore.get(linkedMission.id);
          var badge = st && st.passed ? ('已破關 ' + '★'.repeat(st.stars)) : ('目標：' + linkedMission.goalText);
          return '<section class="lesson-mission-banner">' +
            '<div class="lesson-mission-info">' +
            '<span class="hl-pill hl-' + meta.tone + '">' + esc(meta.label) + '</span>' +
            '<strong>' + esc(linkedMission.title) + '</strong>' +
            '<small>' + esc(badge) + '</small>' +
            '</div>' +
            '<a href="#/mission/' + esc(linkedMission.id) + '" class="btn btn-primary btn-sm">' + (st && st.passed ? '再挑戰' : '直接開始') + '</a>' +
            '</section>';
        })()
      : '';

    var diagramBlockHtml = hasActiveFirst
      ? '<details class="ref-drawer lesson-block">' +
        '<summary class="ref-drawer-sum"><span>速查圖解與整理表</span><small>做完再對照，或點此展開</small></summary>' +
        '<div class="ref-drawer-body">' +
        mnemonicHtml +
        '<div id="visual-mount"></div>' +
        '</div></details>'
      : (mnemonicHtml + '<div id="visual-mount"></div>');

    appEl.innerHTML =
      '<div style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
      '<div class="page-header">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>' + esc(ch.shortTitle) + '</span></div>' +
      '<div class="page-title-row">' +
      '<span class="chapter-icon-badge">' + window.uiIcon(ch.icon || 'spark', 18) + '</span>' +
      '<h1>' + esc(ch.title) + '</h1>' +
      '</div></div>' +
      '<a href="#/missions" class="btn btn-sm">實戰任務</a>' +
      '</div>' +
      '<nav class="topic-tabs" aria-label="章節圖解分頁">' + tabsHtml + '</nav>' +
      '<section class="visual-stage">' +
      '<div class="visual-stage-head">' +
      '<div><h2>' + esc(topic.title) + '</h2>' + (topic.subtitle ? '<p>' + esc(topic.subtitle) + '</p>' : '') + '</div>' +
      '</div>' +
      hookHtml +
      missionCtaHtml +
      labHtml +
      diagramBlockHtml +
      examplesHtml +
      mythsHtml +
      recapHtml +
      quizBarHtml +
      '<div class="visual-footer">' +
      '<div class="visual-nav-group">' +
      (prevTopic ? '<a href="#/chapter/' + ch.id + '/' + prevTopic.id + '" class="btn btn-sm">← 上一節</a>' : '') +
      (nextTopic ? '<a href="#/chapter/' + ch.id + '/' + nextTopic.id + '" class="btn btn-sm">下一節 →</a>' : '') +
      '</div>' +
      '<a href="#/quiz" class="btn btn-sm">速刷配對總覽</a>' +
      '</div>' +
      '</section>' +
      '</div>';

    window.renderVisualDiagram(document.getElementById('visual-mount'), topic.diagram);
    if (topic.lab && window.renderInteractiveLab) {
      window.renderInteractiveLab(document.getElementById('lab-mount'), topic.lab);
    }
    if ((topic.recap || []).length && window.renderRecapDeck) {
      window.renderRecapDeck(document.getElementById('recap-mount'), topic.recap);
    }
  }

  /* ---------- View 3: Sub-Topic First Quiz Hub ---------- */
  function renderQuizLobby(initialCh) {
    setNavActive('quiz');
    if (initialCh) {
      quizState.chapterFilter = findChapter(initialCh) ? initialCh : 'all';
    }
    var activeCh = quizState.chapterFilter || 'all';
    var totalUnits = getTopicCatalog('all').length;

    var chTabs = ['<a href="#/quiz" class="seg-btn ' + (activeCh === 'all' ? 'active' : '') + '">全部（' + totalUnits + ' 個小主題）</a>']
      .concat(chapters.map(function (ch) {
        var on = activeCh === ch.id;
        var cnt = getTopicCatalog(ch.id).length;
        return '<a href="#/quiz/' + ch.id + '" class="seg-btn ch-pill ' + (on ? 'active' : '') + '" style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
          esc(ch.shortTitle) + '（' + cnt + '）</a>';
      })).join('');

    var shownChapters = activeCh === 'all' ? chapters : chapters.filter(function (c) { return c.id === activeCh; });

    var groupsHtml = shownChapters.map(function (ch) {
      var units = getTopicCatalog(ch.id);
      var cards = units.map(function (u) {
        var stats = [u.pairs.length + ' 組配對'];
        if (u.chains.length >= 2) stats.push(u.chains.length + ' 組三欄');
        if (u.sorts.length >= 1) stats.push(u.sorts.length + ' 關分類');

        var rec = getRecommendedRounds(u);
        var done = window.Store.getUnitRounds(u.key);
        var cov = window.Store.getUnitCoverage(u.key, u.pairs.length);
        var pct = cov.pct;
        var isDone = cov.covered >= cov.total && cov.total > 0;

        var modeBtns = [];
        if (ch.id === 'ch01' || ch.id === 'ch02' || ch.id === 'ch03' || ch.id === 'ch04' || ch.id === 'ch05' || ch.id === 'ch06') {
          if (u.sorts.length >= 1) {
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/m2o" class="unit-mode-btn primary">多對一</a>');
          }
          modeBtns.push('<a href="#/chapter/' + ch.id + '/' + u.topicId + '/quiz" class="unit-mode-btn">挖空／翻卡</a>');
        } else {
          if (u.pairs.length >= 2) {
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/ab" class="unit-mode-btn primary">A→B</a>');
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/ba" class="unit-mode-btn">B→A</a>');
          }
          if (u.chains.length >= 2) {
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/abc" class="unit-mode-btn">三欄</a>');
          }
          if (u.sorts.length >= 1) {
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/m2o" class="unit-mode-btn">多對一</a>');
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/sort" class="unit-mode-btn">分類</a>');
          }
          if (u.pairs.length >= 2) {
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/memory" class="unit-mode-btn">翻牌</a>');
            modeBtns.push('<a href="#/quiz/play/' + esc(u.key) + '/flash" class="unit-mode-btn">快選</a>');
          }
        }

        return '<article class="unit-card" style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
          '<div class="unit-card-top">' +
          '<div>' +
          '<h3 class="unit-card-title">' + esc(u.title) + '</h3>' +
          '<div class="unit-card-meta">' + esc(stats.join(' ・ ')) + '</div>' +
          '</div>' +
          '<a href="#/chapter/' + ch.id + '/' + u.topicId + '" class="unit-learn-link">圖解</a>' +
          '</div>' +
          '<div class="unit-rec-row">' +
          '<span class="unit-rec-badge ' + (isDone ? 'done' : '') + '">' + (isDone ? '觀念 100% 覆蓋' : '建議考 ' + rec + ' 次') + '</span>' +
          '<span>已考觀念 <strong>' + cov.covered + '/' + cov.total + '</strong>・共 ' + done + ' 輪</span>' +
          '</div>' +
          '<div class="unit-rec-track"><div class="unit-rec-fill ' + (isDone ? 'done' : '') + '" style="width:' + pct + '%;"></div></div>' +
          '<div class="unit-mode-btns">' + modeBtns.join('') + '</div>' +
          '</article>';
      }).join('');

      return '<section class="quiz-ch-group" style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
        '<div class="quiz-ch-head">' +
        '<span class="chapter-icon-badge">' + window.uiIcon(ch.icon || 'spark', 16) + '</span>' +
        '<span class="chapter-num">' + esc(ch.shortTitle) + '</span>' +
        '<h2>' + esc(ch.title) + '</h2>' +
        '<span class="chapter-weight" style="margin-left:auto;">共 ' + units.length + ' 個小主題</span>' +
        '</div>' +
        '<div class="unit-grid">' + cards + '</div>' +
        '</section>';
    }).join('');

    appEl.innerHTML =
      '<div class="page-header">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>小主題測驗</span></div>' +
      '<h1>小主題測驗</h1>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-sm" id="hub-random-unit">隨機一題組</button>' +
      '</div>' +
      '<div class="quiz-filter-bar"><div class="seg-row">' + chTabs + '</div></div>' +
      groupsHtml;

    document.getElementById('hub-random-unit').addEventListener('click', function () {
      var pool = getTopicCatalog(activeCh).filter(function (u) { return u.pairs.length >= 2; });
      var chosen = shuffle(pool)[0];
      if (chosen) location.hash = '#/quiz/play/' + chosen.key + '/ab';
    });
  }

  /* ---------- View 4: Quiz Play (Strict Single Sub-Topic) ---------- */
  function renderQuizPlay(customItems, customMode, customLabel, urlUnitKey, urlMode) {
    setNavActive('quiz');
    if (urlUnitKey) quizState.themeKey = urlUnitKey;
    if (urlMode) quizState.mode = urlMode;
    var mode = customMode || urlMode || quizState.mode || 'ab';

    // Handle mistake / retry custom rounds directly
    if (customItems && customItems.length) {
      appEl.innerHTML =
        '<div class="quiz-toolbar">' +
        '<div><div class="breadcrumb"><a href="#/quiz">小主題測驗</a><span>/</span><span>錯題重練</span></div>' +
        '<h1 style="margin:0;font-size:22px;">' + esc(customLabel || '錯題重連') + '</h1></div>' +
        '<a href="#/quiz" class="btn btn-sm">回小主題大廳</a></div>' +
        '<div id="quiz-mount"></div>';

      activeInstance = window.createLinkerQuiz(document.getElementById('quiz-mount'), {
        items: customItems,
        mode: mode,
        chapterLookup: findChapter,
        onRetryWrong: function (wrongItems) { cleanup(); renderQuizPlay(wrongItems, mode, '重連剛剛錯的題組'); },
        onNewRound: function () { cleanup(); renderQuizPlay(customItems, mode, customLabel); },
        onJumpTopic: function (chId, tId) { location.hash = '#/chapter/' + chId + '/' + tId; }
      });
      return;
    }

    var allUnits = getTopicCatalog('all');
    var theme = quizState.themeKey ? allUnits.find(function (u) { return u.key === quizState.themeKey; }) : null;
    if (!theme) {
      var scoped = getThemesForMode(mode, quizState.chapterFilter);
      theme = shuffle(scoped.length ? scoped : getThemesForMode(mode, 'all'))[0];
      if (!theme) {
        appEl.innerHTML = '<div class="empty-state"><h3>找不到可用小主題</h3><a href="#/quiz" class="btn btn-primary">回小主題大廳</a></div>';
        return;
      }
      quizState.themeKey = theme.key;
    }

    // If requested mode isn't available for this specific sub-topic, safely fallback to 'ab'
    if (mode === 'abc' && theme.chains.length < 2) mode = 'ab';
    if ((mode === 'sort' || mode === 'm2o') && theme.sorts.length < 1) mode = 'ab';

    function goNextTheme() {
      var list = getThemesForMode(mode, theme.chapterId);
      if (list.length <= 1) list = getThemesForMode(mode, 'all');
      var curIdx = list.findIndex(function (t) { return t.key === theme.key; });
      var next = list[(curIdx + 1) % list.length];
      location.hash = '#/quiz/play/' + next.key + '/' + mode;
    }

    // Available modes strictly for THIS sub-topic
    var availModes = [];
    if (theme.pairs.length >= 2) { availModes.push('ab', 'ba', 'flash', 'memory'); }
    if (theme.chains.length >= 2) { availModes.push('abc'); }
    if (theme.sorts.length >= 1) { availModes.push('m2o', 'sort'); }

    var modeSwitchHtml = availModes.map(function (m) {
      var meta = MODE_META.find(function (x) { return x.id === m; });
      return '<a href="#/quiz/play/' + esc(theme.key) + '/' + m + '" class="btn btn-sm ' + (mode === m ? 'btn-primary' : '') + '">' + esc(meta.short) + '</a>';
    }).join('');

    var isDesktop = window.Store.getDeviceMode() === 'desktop';
    var roundLimit = window.Store.getRoundLimit(theme.pairs.length);
    var recRounds = getRecommendedRounds(theme);
    var doneRounds = window.Store.getUnitRounds(theme.key);
    var covInfo = window.Store.getUnitCoverage(theme.key, theme.pairs.length);
    var recDone = covInfo.covered >= covInfo.total && covInfo.total > 0;

    appEl.innerHTML =
      '<div style="--ch-color:' + theme.chapterColor + ';--ch-soft:' + theme.chapterSoft + ';">' +
      '<div class="quiz-toolbar">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/quiz/' + theme.chapterId + '">' + esc(theme.chapterShort) + ' 小主題</a><span>/</span><a href="#/chapter/' + theme.chapterId + '/' + theme.topicId + '">查看圖解</a></div>' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<h1 style="margin:0;font-size:22px;">' + esc(theme.fullTitle) + '</h1>' +
      '<span class="unit-rec-badge ' + (recDone ? 'done' : '') + ' js-round-badge">' +
      (recDone ? '已涵蓋 ' : '建議 ' + recRounds + ' 次・') + covInfo.covered + '/' + covInfo.total + '（' + doneRounds + ' 輪）</span>' +
      '</div></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
      modeSwitchHtml +
      '<button type="button" class="btn btn-sm" id="next-theme-btn">下一個小主題 →</button>' +
      '</div></div>' +
      '<div id="quiz-mount"></div>' +
      '</div>';

    document.getElementById('next-theme-btn').addEventListener('click', goNextTheme);

    var mount = document.getElementById('quiz-mount');
    var jumpFn = function (chId, tId) { location.hash = '#/chapter/' + chId + '/' + tId; };
    var replayFn = function () { cleanup(); renderQuizPlay(null, null, null, theme.key, mode); };
    var completeFn = function (ids, kind) {
      window.Store.recordUnitRound(theme.key, ids, kind);
      var newDone = window.Store.getUnitRounds(theme.key);
      var newCov = window.Store.getUnitCoverage(theme.key, theme.pairs.length);
      var badge = appEl.querySelector('.js-round-badge');
      if (badge) {
        var ok = newCov.covered >= newCov.total && newCov.total > 0;
        badge.classList.toggle('done', ok);
        badge.textContent = (ok ? '已涵蓋 ' : '建議 ' + recRounds + ' 次・') + newCov.covered + '/' + newCov.total + '（' + newDone + ' 輪）';
      }
    };

    if (mode === 'm2o') {
      var m2oChallenge = window.Store.pickCycleSubset(theme.key, theme.sorts, 1, 'sort')[0];
      activeInstance = window.createManyToOneLinker(mount, {
        challenge: m2oChallenge,
        onRoundComplete: function () { completeFn([m2oChallenge.id], 'sort'); },
        onNewRound: replayFn,
        onNextTopic: goNextTheme,
        onJumpTopic: jumpFn
      });
    } else if (mode === 'sort') {
      var challenge = window.Store.pickCycleSubset(theme.key, theme.sorts, 1, 'sort')[0];
      activeInstance = window.createSortQuiz(mount, {
        challenge: challenge,
        onRoundComplete: function () { completeFn([challenge.id], 'sort'); },
        onNewRound: replayFn,
        onNextTopic: goNextTheme,
        onJumpTopic: jumpFn
      });
    } else if (mode === 'memory') {
      var memCap = isDesktop ? 8 : 6;
      activeInstance = window.createMemoryQuiz(mount, {
        maxPairs: memCap,
        items: window.Store.pickSmartItems(theme.key, theme.pairs, memCap),
        onRoundComplete: function (ids) { completeFn(ids, 'pair'); },
        onNewRound: replayFn,
        onNextTopic: goNextTheme
      });
    } else if (mode === 'flash') {
      activeInstance = window.createFlashQuiz(mount, {
        items: window.Store.pickSmartItems(theme.key, theme.pairs, roundLimit),
        candidatePool: theme.pairs,
        onRoundComplete: function (ids) { completeFn(ids, 'pair'); },
        onRetryWrong: function (wrongItems) { cleanup(); renderQuizPlay(wrongItems, 'ab', '重連剛剛錯的題組'); },
        onNewRound: replayFn,
        onNextTopic: goNextTheme,
        onJumpTopic: jumpFn
      });
    } else if (mode === 'abc') {
      var chainLimit = window.Store.getRoundLimit(theme.chains.length);
      var pickedChains = window.Store.pickCycleSubset(theme.key, theme.chains, chainLimit, 'chain');
      activeInstance = window.createLinkerQuiz(mount, {
        items: pickedChains,
        mode: 'abc',
        chapterLookup: findChapter,
        onRoundComplete: function (ids) { completeFn(ids, 'chain'); },
        onRetryWrong: function (wrongItems) { cleanup(); renderQuizPlay(wrongItems, 'abc', '重連剛剛錯的三欄題'); },
        onNewRound: replayFn,
        onJumpTopic: jumpFn
      });
    } else {
      activeInstance = window.createLinkerQuiz(mount, {
        items: window.Store.pickSmartItems(theme.key, theme.pairs, roundLimit),
        mode: mode,
        chapterLookup: findChapter,
        onRoundComplete: function (ids) { completeFn(ids, 'pair'); },
        onRetryWrong: function (wrongItems) { cleanup(); renderQuizPlay(wrongItems, mode, '重連剛剛錯的配對'); },
        onNewRound: replayFn,
        onJumpTopic: jumpFn
      });
    }
  }

  /* ---------- View 5: Mistakes Review ---------- */
  function renderMistakes() {
    setNavActive('mistakes');
    var list = window.Store.getMistakesList();

    if (!list.length) {
      appEl.innerHTML =
        '<div class="page-header"><div><h1>錯題重連本</h1></div></div>' +
        '<div class="empty-state">' +
        '<h3>目前沒有待複習的錯題</h3>' +
        '<p>答錯的配對組會自動收錄在這裡，連續答對 2 次後自動畢業。</p>' +
        '<a href="#/quiz" class="btn btn-primary" style="margin-top:12px;">去主題測驗練習</a>' +
        '</div>';
      return;
    }

    var pairMistakes = list.filter(function (m) { return !m.isChain; });
    var chainMistakes = list.filter(function (m) { return m.isChain; });

    var rows = list.map(function (m) {
      var ch = findChapter(m.chapterId);
      var t = ch ? findTopic(ch, m.topicId) : null;
      var it = m.item;
      var chainHtml = m.isChain
        ? '<span>' + esc(it.a) + '</span><span class="result-arrow">→</span><span>' + esc(it.b) + '</span><span class="result-arrow">→</span><span>' + esc(it.c) + '</span>'
        : '<span>' + esc(it.a) + '</span><span class="result-arrow">→</span><span>' + esc(it.b) + '</span>';

      return '<div class="mistake-item">' +
        '<div>' +
        '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap;">' +
        (ch ? '<span class="pill" style="background:' + ch.softColor + ';color:' + ch.color + ';">' + esc(ch.shortTitle) + (t ? '・' + esc(t.shortTitle) : '') + '</span>' : '') +
        '<span class="pill pill-danger">錯 ' + m.wrongCount + ' 次</span>' +
        '<span class="pill">' + (m.isChain ? '三欄串連' : 'A↔B') + '</span>' +
        '</div>' +
        '<div class="mistake-chain">' + chainHtml + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        (it.topicId ? '<a href="#/chapter/' + m.chapterId + '/' + it.topicId + '" class="btn btn-sm btn-soft" style="' + (ch ? '--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';' : '') + '">看圖解</a>' : '') +
        '<button type="button" class="btn btn-sm js-remove-mistake" data-id="' + esc(m.id) + '">已學會移除</button>' +
        '</div></div>';
    }).join('');

    appEl.innerHTML =
      '<div class="page-header">' +
      '<div><h1>錯題重連本</h1><p style="margin:4px 0 0;color:var(--text-secondary);font-size:13.5px;">連續答對 2 次即自動從清單移除。</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      (pairMistakes.length ? '<button type="button" class="btn btn-primary btn-sm" id="retry-pair-mistakes">重連 A↔B 錯題（' + pairMistakes.length + '）</button>' : '') +
      (chainMistakes.length ? '<button type="button" class="btn btn-soft btn-sm" id="retry-chain-mistakes">重連三欄錯題（' + chainMistakes.length + '）</button>' : '') +
      '<button type="button" class="btn btn-sm" id="clear-mistakes">清空</button>' +
      '</div></div>' +
      '<div class="mistake-list">' + rows + '</div>';

    var rp = document.getElementById('retry-pair-mistakes');
    if (rp) rp.addEventListener('click', function () { cleanup(); renderQuizPlay(pairMistakes.map(function (m) { return m.item; }), 'ab', '錯題重連（A → B）'); });
    var rc = document.getElementById('retry-chain-mistakes');
    if (rc) rc.addEventListener('click', function () { cleanup(); renderQuizPlay(chainMistakes.map(function (m) { return m.item; }), 'abc', '錯題重連（A → B → C）'); });
    document.getElementById('clear-mistakes').addEventListener('click', function () {
      if (window.confirm('確定要清空錯題重連本嗎？')) { window.Store.clearAllMistakes(); renderMistakes(); }
    });
    appEl.querySelectorAll('.js-remove-mistake').forEach(function (b) {
      b.addEventListener('click', function () { window.Store.removeMistake(b.getAttribute('data-id')); renderMistakes(); });
    });
  }

  /* ---------- Router ---------- */
  function syncThemeButtons() {
    var cur = window.Store.getTheme();
    document.querySelectorAll('[data-theme-set]').forEach(function (btn) {
      var on = btn.getAttribute('data-theme-set') === cur;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function closeSettings() {
    if (!settingsMenu || !settingsToggle) return;
    settingsMenu.hidden = true;
    settingsToggle.setAttribute('aria-expanded', 'false');
  }

  function route() {
    cleanup();
    closeSettings();
    if (topbarEl) topbarEl.classList.remove('is-hidden');
    lastScrollY = 0;
    var hash = (location.hash || '#/').replace(/^#/, '');
    var parts = hash.split('/').filter(Boolean);
    if (parts.length === 0) renderHome();
    else if (parts[0] === 'missions') renderMissionsHub();
    else if (parts[0] === 'mission' && parts[1]) renderMissionArena(parts[1]);
    else if (parts[0] === 'chapter' && parts[1]) renderChapter(parts[1], parts[2] || null, parts[3] || null);
    else if (parts[0] === 'quiz' && parts[1] === 'play') renderQuizPlay(null, null, null, parts[2] || null, parts[3] || null);
    else if (parts[0] === 'quiz' && parts[1]) renderQuizLobby(parts[1]);
    else if (parts[0] === 'quiz') renderQuizLobby('all');
    else if (parts[0] === 'mistakes') renderMistakes();
    else renderHome();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  if (settingsToggle && settingsMenu) {
    settingsToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = settingsMenu.hidden;
      settingsMenu.hidden = !willOpen;
      settingsToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) syncThemeButtons();
    });
    settingsMenu.querySelectorAll('[data-theme-set]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.Store.setTheme(btn.getAttribute('data-theme-set'));
        syncThemeButtons();
      });
    });
    document.addEventListener('click', function (e) {
      if (!settingsMenu.hidden && !e.target.closest('.settings-wrap')) closeSettings();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !settingsMenu.hidden) closeSettings();
    });
  }
  if (deviceToggle) {
    deviceToggle.addEventListener('click', function () {
      window.Store.toggleDeviceMode();
      updateDeviceButton();
      route();
    });
  }
  if (topbarEl) {
    var scrollTick = false;
    window.addEventListener('scroll', function () {
      if (scrollTick) return;
      scrollTick = true;
      window.requestAnimationFrame(function () {
        scrollTick = false;
        var y = Math.max(0, window.scrollY || window.pageYOffset || 0);
        var menuOpen = settingsMenu && !settingsMenu.hidden;
        if (window.innerWidth > 680 || menuOpen || y <= 40) {
          topbarEl.classList.remove('is-hidden');
        } else {
          var delta = y - lastScrollY;
          if (delta > 8 && y > 80) topbarEl.classList.add('is-hidden');
          else if (delta < -6) topbarEl.classList.remove('is-hidden');
        }
        lastScrollY = y;
      });
    }, { passive: true });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 680) topbarEl.classList.remove('is-hidden');
    });
  }
  window.Store.subscribe(updateMistakeBadge);
  window.addEventListener('hashchange', route);
  syncThemeButtons();
  updateDeviceButton();
  updateMistakeBadge();
  route();
})();

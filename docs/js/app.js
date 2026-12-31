/* ============================================================================
   app.js — v2 SPA Router & Topic-Cohesive Multi-Mode Quiz System
   Modes: ab (A→B 連線), ba (B→A 反向), abc (A→B→C 串連),
          sort (分類歸隊), memory (記憶翻牌), flash (短詞快選)
   Every quiz round stays focused on ONE cohesive theme (same topic!).
   ============================================================================ */
(function () {
  var appEl = document.getElementById('app');
  var mistakeBadge = document.getElementById('mistake-badge');
  var themeToggle = document.getElementById('theme-toggle');
  var deviceToggle = document.getElementById('device-mode-toggle');
  var activeInstance = null;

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

  /* ---------- Mini Exam Weight Donut SVG ---------- */
  function buildWeightDonut() {
    var slices = [
      { label: 'CH1 商業基本', pct: 8, color: 'var(--ch1)' },
      { label: 'CH2 企業家創業', pct: 11.5, color: 'var(--ch2)' },
      { label: 'CH3 商業現代化', pct: 11, color: 'var(--ch3)' },
      { label: 'CH4 經營型態', pct: 9.5, color: 'var(--ch4)' },
      { label: 'CH5 連鎖與微型', pct: 9, color: 'var(--ch5)' },
      { label: 'CH6 行銷管理', pct: 15, color: 'var(--ch6)' },
      { label: 'CH7-10 預留', pct: 36, color: 'var(--border)' }
    ];
    var r = 46, c = 2 * Math.PI * r, offset = 0;
    var segs = slices.map(function (s) {
      var len = (s.pct / 100) * c;
      var el = '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + s.color +
        '" stroke-width="14" stroke-dasharray="' + len.toFixed(2) + ' ' + c.toFixed(2) +
        '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 60 60)" />';
      offset += len;
      return el;
    }).join('');

    var legend = slices.slice(0, 6).map(function (s) {
      return '<div class="donut-legend-row"><span class="donut-legend-dot" style="background:' + s.color + ';"></span>' +
        '<span>' + s.label + '</span><strong style="margin-left:auto;">' + s.pct + '%</strong></div>';
    }).join('');

    return '<div class="hero-donut-box">' +
      '<svg viewBox="0 0 120 120" width="112" height="112" aria-label="統測命題佔比">' +
      segs +
      '<text x="60" y="57" text-anchor="middle" font-size="20" font-weight="800" fill="var(--text)">64%</text>' +
      '<text x="60" y="73" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--text-muted)">已收錄佔比</text>' +
      '</svg>' +
      '<div class="donut-legend">' + legend + '</div>' +
      '</div>';
  }

  /* ---------- View 1: Home / Chapter Map ---------- */
  function renderHome() {
    setNavActive('home');
    var totalTopics = 0, readTopics = 0, totalPairs = 0, masteredPairs = 0, totalSorts = 0;
    chapters.forEach(function (ch) {
      totalTopics += (ch.topics || []).length;
      readTopics += window.Store.getChapterReadCount(ch);
      totalSorts += (ch.sorts || []).length;
      var m = window.Store.getChapterMastery(ch);
      totalPairs += m.total;
      masteredPairs += m.mastered;
    });
    var mistakeCount = window.Store.getMistakeCount();

    var cards = chapters.map(function (ch) {
      var rCount = window.Store.getChapterReadCount(ch);
      var tCount = (ch.topics || []).length;
      var pct = tCount ? Math.round((rCount / tCount) * 100) : 0;
      var m = window.Store.getChapterMastery(ch);
      var unitChips = getTopicCatalog(ch.id).slice(0, 6).map(function (u) {
        return '<a href="#/quiz/play/' + esc(u.key) + '/ab" class="chapter-topic-link" title="直接考「' + esc(u.title) + '」">' + esc(u.title) + '</a>';
      }).join('');

      return '<article class="chapter-card" style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
        '<div class="chapter-card-top">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
        '<span class="chapter-icon-badge">' + window.uiIcon(ch.icon || 'spark', 18) + '</span>' +
        '<span class="chapter-num">' + esc(ch.shortTitle) + '</span>' +
        '</div>' +
        '<span class="chapter-weight">統測 ' + esc(ch.weight) + '</span>' +
        '</div>' +
        '<div>' +
        '<h3 class="chapter-title">' + esc(ch.title) + '</h3>' +
        '<p class="chapter-sub">' + esc(ch.summary) + '</p>' +
        '</div>' +
        '<div class="chapter-tags">' + unitChips + '</div>' +
        '<div class="chapter-progress">' +
        '<div class="progress-row"><span>圖解 ' + rCount + '/' + tCount + '</span><span>熟記 ' + m.mastered + '/' + m.total + '</span></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        '</div>' +
        '<div class="chapter-card-actions">' +
        '<a href="#/chapter/' + ch.id + '" class="btn btn-soft btn-sm">圖解學習</a>' +
        '<a href="#/quiz/' + ch.id + '" class="btn btn-primary btn-sm">挑小主題測驗</a>' +
        '</div>' +
        '</article>';
    }).join('');

    appEl.innerHTML =
      '<section class="hero-v2">' +
      '<div class="hero-v2-main">' +
      '<h1>商業概論圖解與配對</h1>' +
      '<p>專為視覺記憶設計：每節用不同圖解呈現（心智圖、雙環圖、光譜尺規、同心圓、雙曲線、PK 對決），測驗<strong>鎖定同一主題</strong>出題，支援連線、串連、分類歸隊、翻牌與短詞快選。</p>' +
      '<div class="hero-actions">' +
      '<button type="button" class="btn btn-primary" id="hero-random-quiz">隨機挑戰一個主題</button>' +
      '<a href="#/quiz" class="btn">挑選主題與題型</a>' +
      '<a href="#/mistakes" class="btn">錯題重連（' + mistakeCount + '）</a>' +
      '</div>' +
      '</div>' +
      buildWeightDonut() +
      '</section>' +
      '<section class="stats-strip">' +
      '<div class="stat-card"><div class="stat-label">圖解進度</div><div class="stat-value">' + readTopics + '<small>/ ' + totalTopics + ' 節</small></div></div>' +
      '<div class="stat-card"><div class="stat-label">配對熟記數</div><div class="stat-value">' + masteredPairs + '<small>/ ' + totalPairs + ' 組</small></div></div>' +
      '<div class="stat-card"><div class="stat-label">分類歸隊題組</div><div class="stat-value">' + totalSorts + '<small>關</small></div></div>' +
      '<div class="stat-card"><div class="stat-label">待重連錯題</div><div class="stat-value">' + mistakeCount + '<small>組</small></div></div>' +
      '</section>' +
      '<div class="section-head"><h2>章節地圖（CH1～CH6）</h2><button type="button" class="btn btn-sm" id="reset-progress-btn">重設進度</button></div>' +
      '<section class="chapter-grid">' + cards + '</section>' +
      '<div class="future-strip">' +
      '<span>預留擴充：<strong>CH7～CH10</strong>（剩餘 36% 命題範圍）匯入後即可無痛加入。</span>' +
      '<span class="pill">6 種測驗模式 × 15+ 圖解格式</span>' +
      '</div>';

    document.getElementById('hero-random-quiz').addEventListener('click', function () {
      var pickable = getTopicCatalog('all').filter(function (th) { return th.pairs.length >= 3; });
      var chosen = shuffle(pickable)[0];
      if (chosen) {
        location.hash = '#/quiz/play/' + chosen.key + '/ab';
      } else {
        location.hash = '#/quiz';
      }
    });

    document.getElementById('reset-progress-btn').addEventListener('click', function () {
      if (window.confirm('確定要清除所有圖解已讀紀錄與錯題本嗎？')) {
        window.Store.resetAll();
        renderHome();
      }
    });
  }

  /* ---------- View 2: Chapter Graphical Learn ---------- */
  function renderChapter(chapterId, topicId) {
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
      ? '<div class="mnemonic-strip"><span class="mnemonic-label">口訣速記</span><span class="mnemonic-text">' + esc(topic.mnemonic) + '</span></div>'
      : '';

    appEl.innerHTML =
      '<div style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
      '<div class="page-header">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>' + esc(ch.shortTitle) + '</span></div>' +
      '<div class="page-title-row">' +
      '<span class="chapter-icon-badge">' + window.uiIcon(ch.icon || 'spark', 18) + '</span>' +
      '<h1>' + esc(ch.title) + '</h1>' +
      '<span class="pill pill-accent">統測佔比 ' + esc(ch.weight) + '</span>' +
      '</div></div>' +
      '<a href="#/quiz/' + ch.id + '" class="btn btn-sm">本章所有小主題測驗</a>' +
      '</div>' +
      '<nav class="topic-tabs" aria-label="章節圖解分頁">' + tabsHtml + '</nav>' +
      '<section class="visual-stage">' +
      '<div class="visual-stage-head">' +
      '<div><h2>' + esc(topic.title) + '</h2><p>' + esc(topic.subtitle || '') + '</p></div>' +
      (topic.hot ? '<span class="pill pill-warning">高頻重點</span>' : '') +
      '</div>' +
      mnemonicHtml +
      '<div id="visual-mount"></div>' +
      quizBarHtml +
      '<div class="visual-footer">' +
      '<div class="visual-nav-group">' +
      (prevTopic ? '<a href="#/chapter/' + ch.id + '/' + prevTopic.id + '" class="btn btn-sm">← 上一節</a>' : '') +
      (nextTopic ? '<a href="#/chapter/' + ch.id + '/' + nextTopic.id + '" class="btn btn-sm">下一節 →</a>' : '') +
      '</div>' +
      '<a href="#/quiz" class="btn btn-sm">瀏覽全部小主題</a>' +
      '</div>' +
      '</section>' +
      '</div>';

    window.renderVisualDiagram(document.getElementById('visual-mount'), topic.diagram);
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
      '<h1>選擇一個「小主題」直接開考</h1>' +
      '<p style="margin:4px 0 0;color:var(--text-secondary);font-size:13.5px;">例如選 <strong>CH2 ▸ 創業風險（外/內）</strong>，整場測驗就<strong>只會考創業風險</strong>，絕不跳出其他小主題。每張卡直接點題型即可開始！</p>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-sm" id="hub-random-unit">隨機挑一小主題</button>' +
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
      '<span class="pill pill-accent">' + (isDesktop ? '💻 電腦全題版（一次考完 ' + theme.pairs.length + ' 組）' : '📱 手機精簡版（每局最多 6 組）') + '</span>' +
      '<span class="unit-rec-badge ' + (recDone ? 'done' : '') + ' js-round-badge">' +
      (recDone ? '已考完所有觀念 ' : '建議 ' + recRounds + ' 次・已涵蓋 ') + covInfo.covered + '/' + covInfo.total + ' 觀念（' + doneRounds + ' 輪）</span>' +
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
        badge.textContent = (ok ? '已考完所有觀念 ' : '建議 ' + recRounds + ' 次・已涵蓋 ') + newCov.covered + '/' + newCov.total + ' 觀念（' + newDone + ' 輪）';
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
  function route() {
    cleanup();
    var hash = (location.hash || '#/').replace(/^#/, '');
    var parts = hash.split('/').filter(Boolean);
    if (parts.length === 0) renderHome();
    else if (parts[0] === 'chapter' && parts[1]) renderChapter(parts[1], parts[2] || null);
    else if (parts[0] === 'quiz' && parts[1] === 'play') renderQuizPlay(null, null, null, parts[2] || null, parts[3] || null);
    else if (parts[0] === 'quiz' && parts[1]) renderQuizLobby(parts[1]);
    else if (parts[0] === 'quiz') renderQuizLobby('all');
    else if (parts[0] === 'mistakes') renderMistakes();
    else renderHome();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  themeToggle.addEventListener('click', function () { window.Store.toggleTheme(); });
  if (deviceToggle) {
    deviceToggle.addEventListener('click', function () {
      window.Store.toggleDeviceMode();
      updateDeviceButton();
      route();
    });
  }
  window.Store.subscribe(updateMistakeBadge);
  window.addEventListener('hashchange', route);
  updateDeviceButton();
  updateMistakeBadge();
  route();
})();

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
  var activeInstance = null;

  var chapters = window.COMMERCIAL_CHAPTERS || [];

  var MODE_META = [
    { id: 'ab', label: 'A → B 連線', short: 'A→B', desc: '拖曳畫線或點擊，連起同主題概念與特徵' },
    { id: 'ba', label: 'B → A 反向連線', short: 'B→A', desc: '反過來由特徵找概念，檢驗雙向熟記' },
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

  function getThemesForMode(mode, chapterFilter) {
    return getTopicCatalog(chapterFilter).filter(function (th) {
      if (mode === 'ab' || mode === 'ba' || mode === 'memory' || mode === 'flash') {
        return th.pairs.length >= 3;
      }
      if (mode === 'abc') return th.chains.length >= 2;
      if (mode === 'sort') return th.sorts.length >= 1;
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
      var tags = (ch.highlights || []).slice(0, 3).map(function (h) {
        return '<span class="pill">' + esc(h) + '</span>';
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
        '<div class="chapter-tags">' + tags + '</div>' +
        '<div class="chapter-progress">' +
        '<div class="progress-row"><span>圖解 ' + rCount + '/' + tCount + '</span><span>熟記 ' + m.mastered + '/' + m.total + '</span></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        '</div>' +
        '<div class="chapter-card-actions">' +
        '<a href="#/chapter/' + ch.id + '" class="btn btn-soft btn-sm">圖解學習</a>' +
        '<button type="button" class="btn btn-primary btn-sm js-quick-ch-quiz" data-ch="' + ch.id + '">主題測驗</button>' +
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
      quizState.chapterFilter = 'all';
      quizState.mode = 'ab';
      quizState.themeKey = chosen ? chosen.key : null;
      location.hash = '#/quiz/play';
    });

    appEl.querySelectorAll('.js-quick-ch-quiz').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizState.chapterFilter = btn.getAttribute('data-ch');
        quizState.mode = 'ab';
        quizState.themeKey = null;
        location.hash = '#/quiz';
      });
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

    var quickBtns = [];
    chUnits.forEach(function (u) {
      var prefix = chUnits.length > 1 ? (u.title + '：') : '只考本節：';
      if (u.pairs.length >= 2) {
        quickBtns.push('<button type="button" class="btn btn-primary btn-sm js-lq" data-u="' + esc(u.key) + '" data-m="ab">' + esc(prefix) + 'A→B（' + u.pairs.length + '）</button>');
      }
      if (u.chains.length >= 2) {
        quickBtns.push('<button type="button" class="btn btn-sm js-lq" data-u="' + esc(u.key) + '" data-m="abc">' + esc(prefix) + '三欄</button>');
      }
      if (u.sorts.length >= 1) {
        quickBtns.push('<button type="button" class="btn btn-soft btn-sm js-lq" data-u="' + esc(u.key) + '" data-m="sort">' + esc(prefix) + '分類歸隊</button>');
      }
    });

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
      '<a href="#/quiz" class="btn btn-sm" id="ch-go-lobby">前往測驗大廳</a>' +
      '</div>' +
      '<nav class="topic-tabs" aria-label="章節圖解分頁">' + tabsHtml + '</nav>' +
      '<section class="visual-stage">' +
      '<div class="visual-stage-head">' +
      '<div><h2>' + esc(topic.title) + '</h2><p>' + esc(topic.subtitle || '') + '</p></div>' +
      (topic.hot ? '<span class="pill pill-warning">高頻重點</span>' : '') +
      '</div>' +
      mnemonicHtml +
      '<div id="visual-mount"></div>' +
      '<div class="visual-footer">' +
      '<div class="visual-nav-group">' +
      (prevTopic ? '<a href="#/chapter/' + ch.id + '/' + prevTopic.id + '" class="btn btn-sm">← 上一節</a>' : '') +
      (nextTopic ? '<a href="#/chapter/' + ch.id + '/' + nextTopic.id + '" class="btn btn-sm">下一節 →</a>' : '') +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;">' + quickBtns.join('') + '</div>' +
      '</div>' +
      '</section>' +
      '</div>';

    window.renderVisualDiagram(document.getElementById('visual-mount'), topic.diagram);

    document.getElementById('ch-go-lobby').addEventListener('click', function () {
      quizState.chapterFilter = ch.id;
      quizState.themeKey = null;
    });

    appEl.querySelectorAll('.js-lq').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizState.chapterFilter = ch.id;
        quizState.mode = btn.getAttribute('data-m');
        quizState.themeKey = btn.getAttribute('data-u');
        location.hash = '#/quiz/play';
      });
    });
  }

  /* ---------- View 3: Quiz Lobby (Topic-Cohesive + 6 Modes) ---------- */
  function renderQuizLobby() {
    setNavActive('quiz');
    function draw() {
      var themes = getThemesForMode(quizState.mode, quizState.chapterFilter);
      if (quizState.themeKey && !themes.some(function (t) { return t.key === quizState.themeKey; })) {
        quizState.themeKey = null;
      }

      var modeCards = MODE_META.map(function (m) {
        return '<button type="button" class="mode-card ' + (quizState.mode === m.id ? 'active' : '') + '" data-mode="' + m.id + '">' +
          '<strong>' + esc(m.label) + '</strong><span>' + esc(m.desc) + '</span></button>';
      }).join('');

      var chRow = ['<button type="button" class="seg-btn ' + (quizState.chapterFilter === 'all' ? 'active' : '') + '" data-ch="all">全部章節</button>']
        .concat(chapters.map(function (ch) {
          var on = quizState.chapterFilter === ch.id;
          return '<button type="button" class="seg-btn ch-pill ' + (on ? 'active' : '') + '" data-ch="' + ch.id + '" style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' + esc(ch.shortTitle) + '</button>';
        })).join('');

      var topicCards = themes.map(function (th) {
        var on = quizState.themeKey === th.key;
        var countLabel = quizState.mode === 'abc'
          ? (th.chains.length + ' 組三欄')
          : quizState.mode === 'sort'
            ? (th.sorts.length + ' 關分類')
            : (th.pairs.length + ' 組配對');
        return '<button type="button" class="topic-pick-btn ' + (on ? 'active' : '') + '" data-key="' + th.key + '" style="--ch-color:' + th.chapterColor + ';--ch-soft:' + th.chapterSoft + ';">' +
          '<div class="topic-pick-meta"><span>' + esc(th.chapterShort) + '</span><span>' + esc(countLabel) + '</span></div>' +
          '<div class="topic-pick-title">' + esc(th.title) + '</div>' +
          '</button>';
      }).join('');

      appEl.innerHTML =
        '<div class="page-header"><div>' +
        '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>主題測驗</span></div>' +
        '<h1>最小主題測驗大廳</h1>' +
        '<p style="margin:4px 0 0;color:var(--text-secondary);font-size:13.5px;">每一局<strong>100% 鎖定單一最小主題</strong>（例如只考「生產與效用」、絕不會跳出 ESG 或其他觀念），干擾選項亦僅取自同主題。</p>' +
        '</div></div>' +
        '<section class="lobby-card">' +
        '<div class="option-group">' +
        '<span class="option-label">1. 選擇題目類型（共 6 種）</span>' +
        '<div class="mode-grid">' + modeCards + '</div>' +
        '</div>' +
        '<div class="option-group">' +
        '<span class="option-label">2. 篩選章節</span>' +
        '<div class="seg-row">' + chRow + '</div>' +
        '</div>' +
        '<div class="option-group">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:8px;">' +
        '<span class="option-label" style="margin:0;">3. 指定同主題（未指定則隨機抽一個主題）</span>' +
        (quizState.themeKey ? '<button type="button" class="btn btn-sm" id="clear-theme-pick">改為隨機主題</button>' : '') +
        '</div>' +
        (themes.length ? '<div class="topic-picker-grid">' + topicCards + '</div>' : '<div class="empty-state" style="padding:22px;"><p>此篩選條件目前沒有此題型的主題，請切換章節或題型。</p></div>') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;border-top:1px solid var(--border);">' +
        '<span style="font-size:13.5px;color:var(--text-secondary);">可用主題數：<strong>' + themes.length + '</strong> 個</span>' +
        '<button type="button" class="btn btn-primary" id="start-quiz-btn" ' + (themes.length === 0 ? 'disabled' : '') + '>' +
        (quizState.themeKey ? '開始此主題 →' : '隨機抽一個主題開始 →') + '</button>' +
        '</div>' +
        '</section>';

      appEl.querySelectorAll('[data-mode]').forEach(function (b) {
        b.addEventListener('click', function () { quizState.mode = b.getAttribute('data-mode'); draw(); });
      });
      appEl.querySelectorAll('[data-ch]').forEach(function (b) {
        b.addEventListener('click', function () { quizState.chapterFilter = b.getAttribute('data-ch'); quizState.themeKey = null; draw(); });
      });
      appEl.querySelectorAll('[data-key]').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-key');
          quizState.themeKey = quizState.themeKey === k ? null : k;
          draw();
        });
      });
      var clr = document.getElementById('clear-theme-pick');
      if (clr) clr.addEventListener('click', function () { quizState.themeKey = null; draw(); });
      var start = document.getElementById('start-quiz-btn');
      if (start) start.addEventListener('click', function () { location.hash = '#/quiz/play'; });
    }
    draw();
  }

  /* ---------- View 4: Quiz Play (Single Cohesive Theme) ---------- */
  function renderQuizPlay(customItems, customMode, customLabel) {
    setNavActive('quiz');
    var mode = customMode || quizState.mode || 'ab';

    // Handle mistake / retry custom rounds directly
    if (customItems && customItems.length) {
      appEl.innerHTML =
        '<div class="quiz-toolbar">' +
        '<div><div class="breadcrumb"><a href="#/quiz">主題測驗</a><span>/</span><span>錯題重練</span></div>' +
        '<h1 style="margin:0;font-size:22px;">' + esc(customLabel || '錯題重連') + '</h1></div>' +
        '<a href="#/quiz" class="btn btn-sm">回測驗大廳</a></div>' +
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

    var themes = getThemesForMode(mode, quizState.chapterFilter);
    if (!themes.length) {
      // Fallback across all chapters if selected chapter lacks this mode
      themes = getThemesForMode(mode, 'all');
    }
    if (!themes.length) {
      appEl.innerHTML = '<div class="empty-state"><h3>找不到可用主題</h3><a href="#/quiz" class="btn btn-primary">回測驗大廳</a></div>';
      return;
    }

    var theme = null;
    if (quizState.themeKey) {
      theme = themes.find(function (t) { return t.key === quizState.themeKey; });
    }
    if (!theme) {
      theme = shuffle(themes)[0];
      quizState.themeKey = theme.key;
    }

    function goNextTheme() {
      var list = getThemesForMode(mode, quizState.chapterFilter);
      if (list.length <= 1) list = getThemesForMode(mode, 'all');
      var curIdx = list.findIndex(function (t) { return t.key === theme.key; });
      var next = list[(curIdx + 1) % list.length];
      quizState.themeKey = next.key;
      cleanup();
      renderQuizPlay();
    }

    // Available modes strictly for THIS theme
    var availModes = [];
    if (theme.pairs.length >= 2) { availModes.push('ab', 'ba', 'flash', 'memory'); }
    if (theme.chains.length >= 2) { availModes.push('abc'); }
    if (theme.sorts.length >= 1) { availModes.push('sort'); }

    var modeSwitchHtml = availModes.map(function (m) {
      var meta = MODE_META.find(function (x) { return x.id === m; });
      return '<button type="button" class="btn btn-sm ' + (mode === m ? 'btn-primary' : '') + ' js-sw-mode" data-m="' + m + '">' + esc(meta.short) + '</button>';
    }).join('');

    appEl.innerHTML =
      '<div style="--ch-color:' + theme.chapterColor + ';--ch-soft:' + theme.chapterSoft + ';">' +
      '<div class="quiz-toolbar">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/quiz">主題測驗</a><span>/</span><span>' + esc(theme.chapterShort) + '</span><span>/</span><a href="#/chapter/' + theme.chapterId + '/' + theme.topicId + '">查看圖解</a></div>' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<h1 style="margin:0;font-size:22px;">' + esc(theme.fullTitle) + '</h1>' +
      '<span class="pill pill-accent">最小主題純練・不混雜他題</span>' +
      '</div></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
      modeSwitchHtml +
      '<button type="button" class="btn btn-sm" id="next-theme-btn">換下一個主題 →</button>' +
      '</div></div>' +
      '<div id="quiz-mount"></div>' +
      '</div>';

    appEl.querySelectorAll('.js-sw-mode').forEach(function (b) {
      b.addEventListener('click', function () {
        quizState.mode = b.getAttribute('data-m');
        cleanup();
        renderQuizPlay();
      });
    });

    document.getElementById('next-theme-btn').addEventListener('click', goNextTheme);

    var mount = document.getElementById('quiz-mount');
    var jumpFn = function (chId, tId) { location.hash = '#/chapter/' + chId + '/' + tId; };

    if (mode === 'sort') {
      var challenge = shuffle(theme.sorts)[0];
      activeInstance = window.createSortQuiz(mount, {
        challenge: challenge,
        onNewRound: function () { cleanup(); renderQuizPlay(); },
        onNextTopic: goNextTheme,
        onJumpTopic: jumpFn
      });
    } else if (mode === 'memory') {
      activeInstance = window.createMemoryQuiz(mount, {
        items: shuffle(theme.pairs).slice(0, 6),
        onNewRound: function () { cleanup(); renderQuizPlay(); },
        onNextTopic: goNextTheme
      });
    } else if (mode === 'flash') {
      // Strictly same atomic unit — NEVER fall back to whole chapter!
      activeInstance = window.createFlashQuiz(mount, {
        items: shuffle(theme.pairs).slice(0, 6),
        candidatePool: theme.pairs,
        onRetryWrong: function (wrongItems) { cleanup(); renderQuizPlay(wrongItems, 'ab', '重連剛剛錯的題組'); },
        onNewRound: function () { cleanup(); renderQuizPlay(); },
        onNextTopic: goNextTheme,
        onJumpTopic: jumpFn
      });
    } else if (mode === 'abc') {
      activeInstance = window.createLinkerQuiz(mount, {
        items: shuffle(theme.chains).slice(0, 6),
        mode: 'abc',
        chapterLookup: findChapter,
        onRetryWrong: function (wrongItems) { cleanup(); renderQuizPlay(wrongItems, 'abc', '重連剛剛錯的三欄題'); },
        onNewRound: function () { cleanup(); renderQuizPlay(); },
        onJumpTopic: jumpFn
      });
    } else {
      activeInstance = window.createLinkerQuiz(mount, {
        items: shuffle(theme.pairs).slice(0, 6),
        mode: mode,
        chapterLookup: findChapter,
        onRetryWrong: function (wrongItems) { cleanup(); renderQuizPlay(wrongItems, mode, '重連剛剛錯的配對'); },
        onNewRound: function () { cleanup(); renderQuizPlay(); },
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
    else if (parts[0] === 'quiz' && parts[1] === 'play') renderQuizPlay();
    else if (parts[0] === 'quiz') renderQuizLobby();
    else if (parts[0] === 'mistakes') renderMistakes();
    else renderHome();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  themeToggle.addEventListener('click', function () { window.Store.toggleTheme(); });
  window.Store.subscribe(updateMistakeBadge);
  window.addEventListener('hashchange', route);
  updateMistakeBadge();
  route();
})();

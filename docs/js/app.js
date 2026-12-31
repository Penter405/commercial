/* ============================================================================
   app.js — SPA Router & Views (Home, Chapter Learn, Quiz Lobby/Play, Mistakes)
   ============================================================================ */
(function () {
  var appEl = document.getElementById('app');
  var mistakeBadge = document.getElementById('mistake-badge');
  var themeToggle = document.getElementById('theme-toggle');
  var activeLinker = null;

  var chapters = window.COMMERCIAL_CHAPTERS || [];

  function findChapter(id) {
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].id === id) return chapters[i];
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
    if (activeLinker && typeof activeLinker.destroy === 'function') {
      activeLinker.destroy();
    }
    activeLinker = null;
  }

  function updateMistakeBadge() {
    var n = window.Store.getMistakeCount();
    if (n > 0) {
      mistakeBadge.textContent = String(n);
      mistakeBadge.hidden = false;
    } else {
      mistakeBadge.hidden = true;
    }
  }

  function setNavActive(name) {
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === name);
    });
  }

  // Persistent quiz lobby preferences (in memory for clean UX)
  var quizPrefs = {
    chapterIds: chapters.map(function (c) { return c.id; }),
    mode: 'ab',       // 'ab' | 'ba' | 'abc'
    roundSize: 5,     // 4 | 5 | 6
    topicFilter: null // optional { chapterId, topicId, topicTitle }
  };

  /* ---------- View 1: Home / Chapter Map ---------- */
  function renderHome() {
    setNavActive('home');
    var totalTopics = 0, readTopics = 0, totalPairs = 0, masteredPairs = 0;
    chapters.forEach(function (ch) {
      totalTopics += (ch.topics || []).length;
      readTopics += window.Store.getChapterReadCount(ch);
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
        '<span class="chapter-num">' + esc(ch.shortTitle) + '</span>' +
        '<span class="chapter-weight">統測佔比 ' + esc(ch.weight) + '</span>' +
        '</div>' +
        '<div>' +
        '<h3 class="chapter-title">' + esc(ch.title) + '</h3>' +
        '<p class="chapter-sub">' + esc(ch.summary) + '</p>' +
        '</div>' +
        '<div class="chapter-tags">' + tags + '</div>' +
        '<div class="chapter-progress">' +
        '<div class="progress-row"><span>圖解 ' + rCount + '/' + tCount + '</span><span>已熟記配對 ' + m.mastered + '/' + m.total + '</span></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        '</div>' +
        '<div class="chapter-card-actions">' +
        '<a href="#/chapter/' + ch.id + '" class="btn btn-soft btn-sm">圖解學習</a>' +
        '<button type="button" class="btn btn-primary btn-sm js-quick-ch-quiz" data-ch="' + ch.id + '">連線測驗</button>' +
        '</div>' +
        '</article>';
    }).join('');

    appEl.innerHTML =
      '<section class="hero">' +
      '<div>' +
      '<h1>商業概論圖解與配對</h1>' +
      '<p>看懂互動圖表，再用「A 連 B」與「A → B → C」把觀念連熟。無長篇閱讀題，選項每局隨機打亂。</p>' +
      '</div>' +
      '<div class="hero-actions">' +
      '<button type="button" class="btn btn-primary" id="hero-random-quiz">隨機開一局 A 連 B</button>' +
      '<a href="#/mistakes" class="btn">錯題重連（' + mistakeCount + '）</a>' +
      '</div>' +
      '</section>' +
      '<section class="stats-strip">' +
      '<div class="stat-card"><div class="stat-label">圖解進度</div><div class="stat-value">' + readTopics + '<small>/ ' + totalTopics + ' 節</small></div></div>' +
      '<div class="stat-card"><div class="stat-label">配對熟記數</div><div class="stat-value">' + masteredPairs + '<small>/ ' + totalPairs + ' 組</small></div></div>' +
      '<div class="stat-card"><div class="stat-label">待重連錯題</div><div class="stat-value">' + mistakeCount + '<small>組</small></div></div>' +
      '<div class="stat-card"><div class="stat-label">已涵蓋統測權重</div><div class="stat-value">64<small>%</small></div></div>' +
      '</section>' +
      '<div class="section-head"><h2>章節地圖（CH1～CH6）</h2><button type="button" class="btn btn-sm" id="reset-progress-btn">重設進度</button></div>' +
      '<section class="chapter-grid">' + cards + '</section>' +
      '<div class="future-strip">' +
      '<span>預留擴充：<strong>CH7～CH10</strong>（剩餘 36% 命題範圍）可於後續匯入 PDF 後直接加入。</span>' +
      '<span class="pill">CH1～CH6 原創題庫就緒</span>' +
      '</div>';

    document.getElementById('hero-random-quiz').addEventListener('click', function () {
      quizPrefs.chapterIds = chapters.map(function (c) { return c.id; });
      quizPrefs.mode = 'ab';
      quizPrefs.topicFilter = null;
      location.hash = '#/quiz/play';
    });

    appEl.querySelectorAll('.js-quick-ch-quiz').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizPrefs.chapterIds = [btn.getAttribute('data-ch')];
        quizPrefs.topicFilter = null;
        location.hash = '#/quiz/play';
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

    var topicPairsCount = (ch.pairs || []).filter(function (p) { return p.topicId === topic.id; }).length;
    var prevTopic = idx > 0 ? topics[idx - 1] : null;
    var nextTopic = idx < topics.length - 1 ? topics[idx + 1] : null;

    appEl.innerHTML =
      '<div style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
      '<div class="page-header">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>' + esc(ch.shortTitle) + '</span></div>' +
      '<div class="page-title-row">' +
      '<h1>' + esc(ch.title) + '</h1>' +
      '<span class="pill pill-accent">統測佔比 ' + esc(ch.weight) + '</span>' +
      '</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-primary btn-sm" id="ch-start-quiz">本章連線測驗</button>' +
      '</div>' +
      '</div>' +
      '<nav class="topic-tabs" aria-label="章節圖解分頁">' + tabsHtml + '</nav>' +
      '<section class="visual-stage">' +
      '<div class="visual-stage-head">' +
      '<div><h2>' + esc(topic.title) + '</h2><p>' + esc(topic.subtitle || '') + '</p></div>' +
      (topic.hot ? '<span class="pill pill-warning">高頻重點</span>' : '') +
      '</div>' +
      '<div id="visual-mount"></div>' +
      '<div class="visual-footer">' +
      '<div class="visual-nav-group">' +
      (prevTopic ? '<a href="#/chapter/' + ch.id + '/' + prevTopic.id + '" class="btn btn-sm">← 上一節</a>' : '') +
      (nextTopic ? '<a href="#/chapter/' + ch.id + '/' + nextTopic.id + '" class="btn btn-sm">下一節 →</a>' : '') +
      '</div>' +
      '<button type="button" class="btn btn-soft btn-sm" id="topic-quick-quiz">' +
      (topicPairsCount >= 2 ? '本節小連連看（' + topicPairsCount + ' 題可抽）' : '用本章題庫連連看') +
      '</button>' +
      '</div>' +
      '</section>' +
      '</div>';

    window.renderVisualDiagram(document.getElementById('visual-mount'), topic.diagram);

    document.getElementById('ch-start-quiz').addEventListener('click', function () {
      quizPrefs.chapterIds = [ch.id];
      quizPrefs.topicFilter = null;
      location.hash = '#/quiz/play';
    });

    document.getElementById('topic-quick-quiz').addEventListener('click', function () {
      quizPrefs.chapterIds = [ch.id];
      quizPrefs.mode = 'ab';
      quizPrefs.topicFilter = topicPairsCount >= 2 ? { chapterId: ch.id, topicId: topic.id, topicTitle: topic.title } : null;
      location.hash = '#/quiz/play';
    });
  }

  /* ---------- View 3: Quiz Lobby ---------- */
  function renderQuizLobby() {
    setNavActive('quiz');
    function draw() {
      var chButtons = chapters.map(function (ch) {
        var on = quizPrefs.chapterIds.indexOf(ch.id) >= 0;
        return '<button type="button" class="seg-btn ch-pill ' + (on ? 'active' : '') + '" data-ch="' + ch.id + '" style="--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';">' +
          esc(ch.shortTitle) + ' ' + esc(ch.title) +
          '</button>';
      }).join('');

      var poolCount = getPoolItems(quizPrefs.chapterIds, quizPrefs.mode, null).length;

      appEl.innerHTML =
        '<div class="page-header"><div>' +
        '<div class="breadcrumb"><a href="#/">章節地圖</a><span>/</span><span>連線測驗</span></div>' +
        '<h1>連線配對測驗</h1>' +
        '</div></div>' +
        '<section class="lobby-card">' +
        '<div class="option-group">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
        '<span class="option-label" style="margin:0;">1. 選擇章節範圍</span>' +
        '<div style="display:flex;gap:6px;">' +
        '<button type="button" class="btn btn-sm" id="select-all-ch">全選</button>' +
        '<button type="button" class="btn btn-sm" id="select-hot-ch">高頻（CH2/3/6）</button>' +
        '</div>' +
        '</div>' +
        '<div class="seg-row">' + chButtons + '</div>' +
        '</div>' +
        '<div class="option-group">' +
        '<span class="option-label">2. 選擇連線模式</span>' +
        '<div class="mode-grid">' +
        '<button type="button" class="mode-card ' + (quizPrefs.mode === 'ab' ? 'active' : '') + '" data-mode="ab"><strong>A → B 配對</strong><span>左欄概念連到右欄特徵或短例</span></button>' +
        '<button type="button" class="mode-card ' + (quizPrefs.mode === 'ba' ? 'active' : '') + '" data-mode="ba"><strong>B → A 反向配對</strong><span>反過來用特徵找概念，檢驗雙向熟記</span></button>' +
        '<button type="button" class="mode-card ' + (quizPrefs.mode === 'abc' ? 'active' : '') + '" data-mode="abc"><strong>A → B → C 三欄串連</strong><span>一次串起三個關聯概念，各欄獨立洗牌</span></button>' +
        '</div>' +
        '</div>' +
        '<div class="option-group">' +
        '<span class="option-label">3. 每局組數</span>' +
        '<div class="seg-row">' +
        [4, 5, 6].map(function (n) {
          return '<button type="button" class="seg-btn ' + (quizPrefs.roundSize === n ? 'active' : '') + '" data-size="' + n + '">' + n + ' 組／局</button>';
        }).join('') +
        '</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;border-top:1px solid var(--border);">' +
        '<span style="font-size:13.5px;color:var(--text-secondary);">目前題池可用：<strong>' + poolCount + '</strong> 組（每局隨機抽取並打亂各欄位置）</span>' +
        '<button type="button" class="btn btn-primary" id="start-quiz-btn" ' + (poolCount === 0 ? 'disabled' : '') + '>開始連線測驗 →</button>' +
        '</div>' +
        '</section>';

      appEl.querySelectorAll('[data-ch]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-ch');
          var i = quizPrefs.chapterIds.indexOf(id);
          if (i >= 0) {
            if (quizPrefs.chapterIds.length > 1) quizPrefs.chapterIds.splice(i, 1);
          } else {
            quizPrefs.chapterIds.push(id);
          }
          draw();
        });
      });

      document.getElementById('select-all-ch').addEventListener('click', function () {
        quizPrefs.chapterIds = chapters.map(function (c) { return c.id; });
        draw();
      });

      document.getElementById('select-hot-ch').addEventListener('click', function () {
        quizPrefs.chapterIds = ['ch02', 'ch03', 'ch06'];
        draw();
      });

      appEl.querySelectorAll('[data-mode]').forEach(function (b) {
        b.addEventListener('click', function () {
          quizPrefs.mode = b.getAttribute('data-mode');
          draw();
        });
      });

      appEl.querySelectorAll('[data-size]').forEach(function (b) {
        b.addEventListener('click', function () {
          quizPrefs.roundSize = Number(b.getAttribute('data-size'));
          draw();
        });
      });

      var startBtn = document.getElementById('start-quiz-btn');
      if (startBtn) {
        startBtn.addEventListener('click', function () {
          quizPrefs.topicFilter = null;
          location.hash = '#/quiz/play';
        });
      }
    }
    draw();
  }

  function getPoolItems(chapterIds, mode, topicFilter) {
    var list = [];
    chapters.forEach(function (ch) {
      if (chapterIds.indexOf(ch.id) < 0) return;
      var src = mode === 'abc' ? (ch.chains || []) : (ch.pairs || []);
      src.forEach(function (it) {
        if (topicFilter && (ch.id !== topicFilter.chapterId || it.topicId !== topicFilter.topicId)) {
          return;
        }
        list.push(Object.assign({ chapterId: ch.id }, it));
      });
    });
    return list;
  }

  /* ---------- View 4: Quiz Play ---------- */
  function renderQuizPlay(customItems, customMode, customLabel) {
    setNavActive('quiz');
    var mode = customMode || quizPrefs.mode || 'ab';
    var pool = customItems ? customItems.slice() : getPoolItems(quizPrefs.chapterIds, mode, quizPrefs.topicFilter);

    if (!pool.length) {
      appEl.innerHTML = '<div class="empty-state"><h3>此範圍暫無可用題組</h3><p>請返回連線測驗大廳調整章節或模式。</p><a href="#/quiz" class="btn btn-primary" style="margin-top:12px;">回測驗大廳</a></div>';
      return;
    }

    var pickCount = customItems ? Math.min(pool.length, 6) : Math.min(quizPrefs.roundSize, pool.length);
    var roundItems = shuffle(pool).slice(0, pickCount);

    var modeText = mode === 'ab' ? 'A → B 配對' : mode === 'ba' ? 'B → A 反向配對' : 'A → B → C 三欄串連';
    var scopeLabel = customLabel || (quizPrefs.topicFilter
      ? (findChapter(quizPrefs.topicFilter.chapterId).shortTitle + '・' + quizPrefs.topicFilter.topicTitle)
      : quizPrefs.chapterIds.length === chapters.length
        ? 'CH1～CH6 全範圍'
        : quizPrefs.chapterIds.map(function (id) { return findChapter(id).shortTitle; }).join('、'));

    appEl.innerHTML =
      '<div class="quiz-toolbar">' +
      '<div>' +
      '<div class="breadcrumb"><a href="#/quiz">連線測驗</a><span>/</span><span>' + esc(modeText) + '</span></div>' +
      '<h1 style="margin:0;font-size:22px;">' + esc(scopeLabel) + '</h1>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
      (!customItems ? ['ab', 'ba', 'abc'].map(function (m) {
        return '<button type="button" class="btn btn-sm ' + (mode === m ? 'btn-primary' : '') + ' js-switch-mode" data-m="' + m + '">' +
          (m === 'ab' ? 'A→B' : m === 'ba' ? 'B→A' : 'A→B→C') + '</button>';
      }).join('') : '') +
      '<a href="#/quiz" class="btn btn-sm">設定範圍</a>' +
      '</div>' +
      '</div>' +
      '<div id="linker-mount"></div>';

    appEl.querySelectorAll('.js-switch-mode').forEach(function (b) {
      b.addEventListener('click', function () {
        quizPrefs.mode = b.getAttribute('data-m');
        quizPrefs.topicFilter = null;
        renderQuizPlay();
      });
    });

    activeLinker = window.createLinkerQuiz(document.getElementById('linker-mount'), {
      items: roundItems,
      mode: mode,
      chapterLookup: findChapter,
      onRetryWrong: function (wrongItems) {
        cleanup();
        renderQuizPlay(wrongItems, mode, '重連剛剛錯的題組');
      },
      onNewRound: function () {
        cleanup();
        renderQuizPlay(customItems, mode, customLabel);
      },
      onJumpTopic: function (chId, tId) {
        location.hash = '#/chapter/' + chId + '/' + tId;
      }
    });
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
        '<a href="#/quiz" class="btn btn-primary" style="margin-top:12px;">去連線測驗練習</a>' +
        '</div>';
      return;
    }

    var pairMistakes = list.filter(function (m) { return !m.isChain; });
    var chainMistakes = list.filter(function (m) { return m.isChain; });

    var rows = list.map(function (m) {
      var ch = findChapter(m.chapterId);
      var it = m.item;
      var chainHtml = m.isChain
        ? '<span>' + esc(it.a) + '</span><span class="result-arrow">→</span><span>' + esc(it.b) + '</span><span class="result-arrow">→</span><span>' + esc(it.c) + '</span>'
        : '<span>' + esc(it.a) + '</span><span class="result-arrow">→</span><span>' + esc(it.b) + '</span>';

      return '<div class="mistake-item">' +
        '<div>' +
        '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;">' +
        (ch ? '<span class="pill" style="background:' + ch.softColor + ';color:' + ch.color + ';">' + esc(ch.shortTitle) + '</span>' : '') +
        '<span class="pill pill-danger">錯 ' + m.wrongCount + ' 次</span>' +
        '<span class="pill">' + (m.isChain ? '三欄串連' : 'A↔B') + '</span>' +
        '</div>' +
        '<div class="mistake-chain">' + chainHtml + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        (it.topicId ? '<a href="#/chapter/' + m.chapterId + '/' + it.topicId + '" class="btn btn-sm btn-soft" style="' + (ch ? '--ch-color:' + ch.color + ';--ch-soft:' + ch.softColor + ';' : '') + '">看圖解</a>' : '') +
        '<button type="button" class="btn btn-sm js-remove-mistake" data-id="' + esc(m.id) + '">已學會移除</button>' +
        '</div>' +
        '</div>';
    }).join('');

    appEl.innerHTML =
      '<div class="page-header">' +
      '<div><h1>錯題重連本</h1><p style="margin:4px 0 0;color:var(--text-secondary);font-size:13.5px;">連續答對 2 次即自動從清單移除。</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      (pairMistakes.length ? '<button type="button" class="btn btn-primary btn-sm" id="retry-pair-mistakes">重連 A↔B 錯題（' + pairMistakes.length + '）</button>' : '') +
      (chainMistakes.length ? '<button type="button" class="btn btn-soft btn-sm" id="retry-chain-mistakes">重連三欄錯題（' + chainMistakes.length + '）</button>' : '') +
      '<button type="button" class="btn btn-sm" id="clear-mistakes">清空</button>' +
      '</div>' +
      '</div>' +
      '<div class="mistake-list">' + rows + '</div>';

    var rp = document.getElementById('retry-pair-mistakes');
    if (rp) {
      rp.addEventListener('click', function () {
        cleanup();
        renderQuizPlay(pairMistakes.map(function (m) { return m.item; }), 'ab', '錯題重連（A → B）');
      });
    }
    var rc = document.getElementById('retry-chain-mistakes');
    if (rc) {
      rc.addEventListener('click', function () {
        cleanup();
        renderQuizPlay(chainMistakes.map(function (m) { return m.item; }), 'abc', '錯題重連（A → B → C）');
      });
    }
    document.getElementById('clear-mistakes').addEventListener('click', function () {
      if (window.confirm('確定要清空錯題重連本嗎？')) {
        window.Store.clearAllMistakes();
        renderMistakes();
      }
    });
    appEl.querySelectorAll('.js-remove-mistake').forEach(function (b) {
      b.addEventListener('click', function () {
        window.Store.removeMistake(b.getAttribute('data-id'));
        renderMistakes();
      });
    });
  }

  /* ---------- Router ---------- */
  function route() {
    cleanup();
    var hash = (location.hash || '#/').replace(/^#/, '');
    var parts = hash.split('/').filter(Boolean);

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === 'chapter' && parts[1]) {
      renderChapter(parts[1], parts[2] || null);
    } else if (parts[0] === 'quiz' && parts[1] === 'play') {
      renderQuizPlay();
    } else if (parts[0] === 'quiz') {
      renderQuizLobby();
    } else if (parts[0] === 'mistakes') {
      renderMistakes();
    } else {
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  themeToggle.addEventListener('click', function () {
    window.Store.toggleTheme();
  });

  window.Store.subscribe(updateMistakeBadge);
  window.addEventListener('hashchange', route);

  updateMistakeBadge();
  route();
})();

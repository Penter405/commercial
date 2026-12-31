/* ============================================================================
   quizModes.js — Additional Topic-Cohesive Quiz Formats (Zero Reading Problems)
   1. createSortQuiz   : 分類歸隊（Click/Assign cards into category buckets）
   2. createMemoryQuiz : 記憶翻牌配對（Same-topic A↔B flip card matching）
   3. createFlashQuiz  : 短詞快選（Large term card + 4 same-topic short choices）
   ============================================================================ */
(function () {
  var BUCKET_COLORS = ['var(--link-0)', 'var(--link-1)', 'var(--link-2)', 'var(--link-3)', 'var(--link-4)'];

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = out[i];
      out[i] = out[j];
      out[j] = t;
    }
    return out;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==========================================================================
     1. Bucket Sort Quiz (分類歸隊)
     ========================================================================== */
  window.createSortQuiz = function (container, config) {
    var challenge = config.challenge; // { id, chapterId, topicId, title, buckets: [..], items: [{text, bucket}] }
    var tokens = shuffle(challenge.items.map(function (it, idx) {
      return { id: 'tok-' + idx, text: it.text, answer: it.bucket, placed: null };
    }));
    var buckets = challenge.buckets.slice();
    var selectedId = null;
    var checked = false;

    function draw() {
      var unplaced = tokens.filter(function (t) { return !t.placed; });
      var allPlaced = unplaced.length === 0;

      var poolHtml = unplaced.length
        ? unplaced.map(function (t) {
            return '<button type="button" class="sort-token ' + (selectedId === t.id ? 'selected' : '') +
              '" data-tok="' + t.id + '">' + esc(t.text) + '</button>';
          }).join('')
        : '<span style="font-size:13px;color:var(--text-muted);">所有項目已歸類完成，請按「對答案」！</span>';

      var bucketsHtml = buckets.map(function (b, bIdx) {
        var bColor = BUCKET_COLORS[bIdx % BUCKET_COLORS.length];
        var inside = tokens.filter(function (t) { return t.placed === b; });
        var insideHtml = inside.map(function (t) {
          var cls = '';
          var extra = '';
          if (checked) {
            var ok = t.placed === t.answer;
            cls = ok ? 'is-correct' : 'is-wrong';
            if (!ok) extra = ' <small>(→' + esc(t.answer) + ')</small>';
          }
          return '<button type="button" class="sort-token ' + cls + '" data-return="' + t.id + '">' +
            esc(t.text) + extra + '</button>';
        }).join('');

        return '<div class="sort-bucket ' + (!checked && selectedId ? 'ready' : '') + '" data-bucket="' + esc(b) + '" style="--b-color:' + bColor + ';">' +
          '<div class="sort-bucket-head"><span>' + esc(b) + '</span><span class="pill">' + inside.length + '</span></div>' +
          '<div class="sort-bucket-items">' + insideHtml + '</div>' +
          '</div>';
      }).join('');

      var rightCount = checked ? tokens.filter(function (t) { return t.placed === t.answer; }).length : 0;

      var resultHtml = checked
        ? '<div class="result-banner">' +
          '<div class="result-head">' +
          '<div><div class="result-score ' + (rightCount === tokens.length ? 'perfect' : '') + '">' +
          rightCount + ' / ' + tokens.length + ' 項歸隊正確</div>' +
          '<div style="font-size:13px;color:var(--text-secondary);">' +
          (rightCount === tokens.length ? '分類觀念完全掌握！' : '紅色卡片已標示正確分類，點擊可再重新練習。') +
          '</div></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          (challenge.topicId ? '<button type="button" class="btn btn-soft js-jump">看圖解</button>' : '') +
          '<button type="button" class="btn btn-primary js-replay">重新洗牌再玩</button>' +
          (config.onNextTopic ? '<button type="button" class="btn js-next-topic">換下一個主題</button>' : '') +
          '</div></div></div>'
        : '';

      container.innerHTML =
        '<div class="quiz-hint-bar">' +
        '<span>分類任務：<strong>' + esc(challenge.title) + '</strong>（先點選上方卡片，再點下方對應分類框；點已放入的卡片可退回）</span>' +
        '<span class="pill">剩餘 ' + unplaced.length + ' 張</span>' +
        '</div>' +
        '<div class="sort-wrap">' +
        '<div class="sort-pool">' + poolHtml + '</div>' +
        '<div class="sort-buckets">' + bucketsHtml + '</div>' +
        '<div class="quiz-actions">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<button type="button" class="btn js-clear">全部退回</button>' +
        '<button type="button" class="btn js-shuffle">重新洗牌</button>' +
        '</div>' +
        '<button type="button" class="btn btn-primary js-check" ' + (checked || !allPlaced ? 'disabled' : '') + '>對答案</button>' +
        '</div>' +
        '</div>' +
        resultHtml;

      container.querySelectorAll('[data-tok]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (checked) return;
          var id = btn.getAttribute('data-tok');
          selectedId = selectedId === id ? null : id;
          draw();
        });
      });

      container.querySelectorAll('[data-return]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          if (checked) return;
          var id = btn.getAttribute('data-return');
          var tok = tokens.find(function (t) { return t.id === id; });
          if (tok) { tok.placed = null; selectedId = id; draw(); }
        });
      });

      container.querySelectorAll('[data-bucket]').forEach(function (box) {
        box.addEventListener('click', function () {
          if (checked || !selectedId) return;
          var b = box.getAttribute('data-bucket');
          var tok = tokens.find(function (t) { return t.id === selectedId; });
          if (tok) { tok.placed = b; selectedId = null; draw(); }
        });
      });

      container.querySelector('.js-clear').addEventListener('click', function () {
        if (checked) return;
        tokens.forEach(function (t) { t.placed = null; });
        selectedId = null;
        draw();
      });

      container.querySelector('.js-shuffle').addEventListener('click', function () {
        tokens = shuffle(tokens);
        tokens.forEach(function (t) { t.placed = null; });
        selectedId = null;
        checked = false;
        draw();
      });

      container.querySelector('.js-check').addEventListener('click', function () {
        if (checked || !allPlaced) return;
        checked = true;
        selectedId = null;
        if (typeof config.onRoundComplete === 'function') {
          config.onRoundComplete();
        }
        draw();
      });

      var replay = container.querySelector('.js-replay');
      if (replay) {
        replay.addEventListener('click', function () {
          if (config.onNewRound) config.onNewRound();
          else {
            tokens = shuffle(tokens);
            tokens.forEach(function (t) { t.placed = null; });
            checked = false;
            draw();
          }
        });
      }
      var jump = container.querySelector('.js-jump');
      if (jump && config.onJumpTopic) {
        jump.addEventListener('click', function () { config.onJumpTopic(challenge.chapterId, challenge.topicId); });
      }
      var nextBtn = container.querySelector('.js-next-topic');
      if (nextBtn && config.onNextTopic) {
        nextBtn.addEventListener('click', config.onNextTopic);
      }
    }

    draw();
    return { destroy: function () {} };
  };

  /* ==========================================================================
     2. Memory Flip Card Matching (記憶翻牌配對)
     ========================================================================== */
  window.createMemoryQuiz = function (container, config) {
    var maxPairs = config.maxPairs || 6;
    var pairs = (config.items || []).slice(0, maxPairs);
    var cards = [];
    pairs.forEach(function (p) {
      cards.push({ uid: p.id + '-a', pairId: p.id, side: 'A 概念', text: p.a, flipped: false, matched: false, mismatch: false });
      cards.push({ uid: p.id + '-b', pairId: p.id, side: 'B 特徵', text: p.b, flipped: false, matched: false, mismatch: false });
    });
    cards = shuffle(cards);

    var open = [];
    var lock = false;
    var matchedCount = 0;
    var attempts = 0;

    function draw() {
      var done = matchedCount === pairs.length;
      var gridHtml = cards.map(function (c) {
        var cls = 'mem-card' +
          (c.flipped ? ' flipped' : '') +
          (c.matched ? ' matched' : '') +
          (c.mismatch ? ' mismatch' : '');
        return '<button type="button" class="' + cls + '" data-uid="' + esc(c.uid) + '">' +
          '<div class="mem-inner">' +
          '<div class="mem-face mem-front">?</div>' +
          '<div class="mem-face mem-back"><small>' + esc(c.side) + '</small><span>' + esc(c.text) + '</span></div>' +
          '</div></button>';
      }).join('');

      var doneHtml = done
        ? '<div class="result-banner"><div class="result-head">' +
          '<div><div class="result-score perfect">完成 ' + pairs.length + ' 組翻牌配對！</div>' +
          '<div style="font-size:13px;color:var(--text-secondary);">共嘗試 ' + attempts + ' 次翻牌，所有卡牌每局隨機打亂。</div></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-primary js-new">再玩一局（重新洗牌）</button>' +
          (config.onNextTopic ? '<button type="button" class="btn js-next-topic">換下一個主題</button>' : '') +
          '</div></div></div>'
        : '';

      container.innerHTML =
        '<div class="quiz-hint-bar">' +
        '<span>翻開兩張卡片，將同一主題的 <strong>A 概念</strong> 與 <strong>B 特徵</strong> 配成對。</span>' +
        '<span class="pill">已配對 ' + matchedCount + ' / ' + pairs.length + '</span>' +
        '</div>' +
        '<div class="memory-grid">' + gridHtml + '</div>' +
        '<div class="quiz-actions">' +
        '<button type="button" class="btn js-restart">重新洗牌</button>' +
        '<span style="font-size:13px;color:var(--text-muted);">已翻牌次數：' + attempts + '</span>' +
        '</div>' + doneHtml;

      container.querySelectorAll('.mem-card').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (lock) return;
          var uid = btn.getAttribute('data-uid');
          var card = cards.find(function (c) { return c.uid === uid; });
          if (!card || card.flipped || card.matched) return;
          card.flipped = true;
          open.push(card);
          draw();

          if (open.length === 2) {
            attempts++;
            lock = true;
            var c1 = open[0], c2 = open[1];
            if (c1.pairId === c2.pairId) {
              c1.matched = c2.matched = true;
              matchedCount++;
              open = [];
              lock = false;
              if (matchedCount === pairs.length && typeof config.onRoundComplete === 'function') {
                config.onRoundComplete(pairs.map(function (p) { return p.id; }));
              }
              draw();
            } else {
              c1.mismatch = c2.mismatch = true;
              draw();
              setTimeout(function () {
                c1.flipped = c2.flipped = false;
                c1.mismatch = c2.mismatch = false;
                open = [];
                lock = false;
                draw();
              }, 780);
            }
          }
        });
      });

      var restart = container.querySelector('.js-restart');
      if (restart) restart.addEventListener('click', function () { if (config.onNewRound) config.onNewRound(); });
      var nb = container.querySelector('.js-new');
      if (nb) nb.addEventListener('click', function () { if (config.onNewRound) config.onNewRound(); });
      var nxt = container.querySelector('.js-next-topic');
      if (nxt && config.onNextTopic) nxt.addEventListener('click', config.onNextTopic);
    }

    draw();
    return { destroy: function () {} };
  };

  /* ==========================================================================
     3. Quick Match Card Quiz (短詞快選 — 零閱讀長題幹，選項全來自同主題)
     ========================================================================== */
  window.createFlashQuiz = function (container, config) {
    var pool = shuffle(config.items || []);
    var allCandidates = (config.candidatePool || pool).slice();
    var idx = 0;
    var history = []; // 'ok' | 'err'
    var wrongItems = [];
    var picked = null;
    var reverse = !!config.reverse;

    function buildOptions(target) {
      var others = shuffle(allCandidates.filter(function (c) { return c.id !== target.id; })).slice(0, 3);
      return shuffle([target].concat(others));
    }

    var currentOpts = pool.length ? buildOptions(pool[0]) : [];

    function draw() {
      if (idx >= pool.length) {
        var right = history.filter(function (h) { return h === 'ok'; }).length;
        container.innerHTML =
          '<div class="flash-stage">' +
          '<div class="result-score ' + (right === pool.length ? 'perfect' : '') + '" style="text-align:center;">' +
          right + ' / ' + pool.length + ' 題答對</div>' +
          '<p style="text-align:center;color:var(--text-secondary);font-size:13.5px;margin:8px 0 20px;">' +
          (right === pool.length ? '這個主題已經熟透了！' : '答錯的觀念已收進「錯題重連」，可以馬上重練。') +
          '</p>' +
          '<div style="display:flex;justify-content:center;flex-wrap:wrap;gap:10px;">' +
          (wrongItems.length ? '<button type="button" class="btn btn-primary js-retry">重練錯題（' + wrongItems.length + '）</button>' : '') +
          '<button type="button" class="btn js-new">再刷一輪（隨機洗牌）</button>' +
          (config.onNextTopic ? '<button type="button" class="btn btn-soft js-next-topic">換下一個主題</button>' : '') +
          '</div></div>';
        var rb = container.querySelector('.js-retry');
        if (rb && config.onRetryWrong) rb.addEventListener('click', function () { config.onRetryWrong(wrongItems); });
        var nb = container.querySelector('.js-new');
        if (nb && config.onNewRound) nb.addEventListener('click', config.onNewRound);
        var nxt = container.querySelector('.js-next-topic');
        if (nxt && config.onNextTopic) nxt.addEventListener('click', config.onNextTopic);
        return;
      }

      var cur = pool[idx];
      var promptText = reverse ? cur.b : cur.a;
      var promptLabel = reverse ? '這個特徵對應哪個概念？' : '選出最對應的關鍵配對';

      var dots = pool.map(function (_, i) {
        var cls = 'flash-dot';
        if (i < history.length) cls += ' ' + history[i];
        else if (i === idx) cls += ' cur';
        return '<span class="' + cls + '"></span>';
      }).join('');

      var optsHtml = currentOpts.map(function (opt) {
        var text = reverse ? opt.a : opt.b;
        var cls = 'flash-opt';
        if (picked !== null) {
          if (opt.id === cur.id) cls += ' is-correct';
          else if (opt.id === picked) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-opt="' + esc(opt.id) + '" ' + (picked !== null ? 'disabled' : '') + '>' + esc(text) + '</button>';
      }).join('');

      var feedbackHtml = '';
      if (picked !== null) {
        var isOk = picked === cur.id;
        feedbackHtml = '<div class="detail-panel" style="margin-top:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-left:4px solid ' + (isOk ? 'var(--success)' : 'var(--danger)') + ';">' +
          '<div><strong>' + (isOk ? '答對！' : '正確配對：') + '</strong>' + esc(cur.a) + ' → ' + esc(cur.b) + '</div>' +
          '<div style="display:flex;gap:8px;">' +
          (!isOk && cur.chapterId && cur.topicId ? '<button type="button" class="btn btn-sm btn-soft js-jump">看圖解</button>' : '') +
          '<button type="button" class="btn btn-primary btn-sm js-next">' + (idx === pool.length - 1 ? '查看結果' : '下一題 →') + '</button>' +
          '</div></div>';
      }

      container.innerHTML =
        '<div class="flash-stage">' +
        '<div class="flash-progress-dots">' + dots + '</div>' +
        '<div class="flash-prompt-card">' +
        '<div class="flash-prompt-label">' + esc(promptLabel) + '（' + (idx + 1) + ' / ' + pool.length + '）</div>' +
        '<div class="flash-prompt-term">' + esc(promptText) + '</div>' +
        '</div>' +
        '<div class="flash-options">' + optsHtml + '</div>' +
        feedbackHtml +
        '</div>';

      container.querySelectorAll('[data-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (picked !== null) return;
          picked = btn.getAttribute('data-opt');
          var ok = picked === cur.id;
          history.push(ok ? 'ok' : 'err');
          if (!ok) wrongItems.push(cur);
          if (window.Store) {
            window.Store.recordPairResult({
              id: cur.id,
              chapterId: cur.chapterId,
              topicId: cur.topicId,
              isChain: false,
              item: cur,
              correct: ok
            });
          }
          draw();
        });
      });

      var nextBtn = container.querySelector('.js-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          idx++;
          picked = null;
          if (idx < pool.length) {
            currentOpts = buildOptions(pool[idx]);
          } else if (typeof config.onRoundComplete === 'function') {
            config.onRoundComplete(pool.map(function (p) { return p.id; }));
          }
          draw();
        });
      }
      var jump = container.querySelector('.js-jump');
      if (jump && config.onJumpTopic) {
        jump.addEventListener('click', function () { config.onJumpTopic(cur.chapterId, cur.topicId); });
      }
    }

    draw();
    return { destroy: function () {} };
  };
})();

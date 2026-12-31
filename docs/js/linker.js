/* ============================================================================
   linker.js — Interactive A↔B / B↔A / A→B→C Linking Engine
   Supports BOTH pointer drag-to-draw SVG Bézier curves AND tap-to-match.
   Every column's option order is independently Fisher-Yates shuffled.
   ============================================================================ */
(function () {
  var LINK_COLORS = [
    'var(--link-0)',
    'var(--link-1)',
    'var(--link-2)',
    'var(--link-3)',
    'var(--link-4)',
    'var(--link-5)'
  ];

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

  // Avoid trivial all-straight-line alignment across adjacent columns
  function shuffleAvoidingAlignment(items, refOrder) {
    if (items.length <= 1) return items.slice();
    var out = shuffle(items);
    var attempts = 0;
    while (attempts < 10) {
      var sameCount = 0;
      for (var i = 0; i < out.length; i++) {
        if (out[i].id === refOrder[i].id) sameCount++;
      }
      if (sameCount < Math.ceil(out.length / 2)) break;
      out = shuffle(items);
      attempts++;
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

  function buildCurve(x1, y1, x2, y2) {
    var dx = Math.abs(x2 - x1);
    var bend = Math.max(26, dx * 0.48);
    var dir = x2 >= x1 ? 1 : -1;
    return 'M ' + x1 + ' ' + y1 +
      ' C ' + (x1 + bend * dir) + ' ' + y1 +
      ', ' + (x2 - bend * dir) + ' ' + y2 +
      ', ' + x2 + ' ' + y2;
  }

  /**
   * createLinkerQuiz(container, config)
   * config = {
   *   items: [...],               // array of pair/chain objects
   *   mode: 'ab' | 'ba' | 'abc',  // linking direction
   *   columnHeaders: [..],        // optional header labels
   *   chapterLookup: fn(id)->ch,  // optional lookup for badge & jump link
   *   onChecked: fn(summary),
   *   onRetryWrong: fn(wrongItems),
   *   onNewRound: fn(),
   *   onJumpTopic: fn(chapterId, topicId)
   * }
   */
  window.createLinkerQuiz = function (container, config) {
    var mode = config.mode || 'ab';
    var numCols = mode === 'abc' ? 3 : 2;
    var items = (config.items || []).slice();

    // Prepare independently shuffled option lists for each column
    var columns = [];
    if (mode === 'ab') {
      var col0 = shuffle(items.map(function (it) { return { id: it.id, text: it.a }; }));
      var col1 = shuffleAvoidingAlignment(
        items.map(function (it) { return { id: it.id, text: it.b }; }),
        col0
      );
      columns = [col0, col1];
    } else if (mode === 'ba') {
      var col0r = shuffle(items.map(function (it) { return { id: it.id, text: it.b }; }));
      var col1r = shuffleAvoidingAlignment(
        items.map(function (it) { return { id: it.id, text: it.a }; }),
        col0r
      );
      columns = [col0r, col1r];
    } else {
      var c0 = shuffle(items.map(function (it) { return { id: it.id, text: it.a }; }));
      var c1 = shuffleAvoidingAlignment(
        items.map(function (it) { return { id: it.id, text: it.b }; }),
        c0
      );
      var c2 = shuffleAvoidingAlignment(
        items.map(function (it) { return { id: it.id, text: it.c }; }),
        c1
      );
      columns = [c0, c1, c2];
    }

    var defaultHeaders = mode === 'ab'
      ? ['A 概念／項目', 'B 配對特徵／例子']
      : mode === 'ba'
        ? ['B 特徵／例子（反向）', 'A 對應概念']
        : ['A 起始概念', 'B 中介關聯', 'C 結果／實例'];
    var headers = config.columnHeaders || defaultHeaders;

    // connections[gapIdx] maps sourceId (col gapIdx) -> targetId (col gapIdx+1)
    var connections = [{}, {}];
    var checked = false;
    var selected = null;     // { col: number, id: string }
    var dragState = null;    // { col, id, side: 'right'|'left', startX, startY, curX, curY }
    var colorMap = {};
    var colorIdx = 0;

    // Assign stable per-source color for visual clarity when lines cross
    function getGapColor(gapIdx, srcId) {
      var key = gapIdx + ':' + srcId;
      if (!colorMap[key]) {
        // Prefer the source item's row index in col 0 for easy visual grouping
        var rowIdx = -1;
        for (var i = 0; i < columns[gapIdx].length; i++) {
          if (columns[gapIdx][i].id === srcId) { rowIdx = i; break; }
        }
        var pick = rowIdx >= 0 ? rowIdx : colorIdx++;
        colorMap[key] = LINK_COLORS[pick % LINK_COLORS.length];
      }
      return colorMap[key];
    }

    // Cleanup hook for resize observer / listeners
    var resizeObserver = null;
    var onWinResize = function () { drawWires(); };

    function setConnection(gapIdx, srcId, tgtId) {
      if (checked) return;
      // Remove any existing link into tgtId in this gap
      var map = connections[gapIdx];
      Object.keys(map).forEach(function (k) {
        if (map[k] === tgtId) delete map[k];
      });
      map[srcId] = tgtId;
      selected = null;
      renderState();
    }

    function removeConnectionByNode(col, id) {
      if (checked) return false;
      var removed = false;
      if (col < numCols - 1 && connections[col][id]) {
        delete connections[col][id];
        removed = true;
      } else if (col > 0) {
        var map = connections[col - 1];
        Object.keys(map).forEach(function (k) {
          if (map[k] === id) {
            delete map[k];
            removed = true;
          }
        });
      }
      if (removed) renderState();
      return removed;
    }

    function totalRequiredLinks() {
      return items.length * (numCols - 1);
    }

    function countCurrentLinks() {
      var n = 0;
      for (var g = 0; g < numCols - 1; g++) {
        n += Object.keys(connections[g]).length;
      }
      return n;
    }

    function handleNodeClick(col, id) {
      if (checked) return;

      if (!selected) {
        selected = { col: col, id: id };
        renderState();
        return;
      }

      // Clicking the same node unselects (or clears its link if it was already linked)
      if (selected.col === col && selected.id === id) {
        selected = null;
        renderState();
        return;
      }

      // Clicking another node in the same column switches selection
      if (selected.col === col) {
        selected = { col: col, id: id };
        renderState();
        return;
      }

      // Only allow adjacent columns to link
      if (Math.abs(selected.col - col) === 1) {
        var gapIdx = Math.min(selected.col, col);
        var srcId = selected.col < col ? selected.id : id;
        var tgtId = selected.col < col ? id : selected.id;
        setConnection(gapIdx, srcId, tgtId);
      } else {
        // Non-adjacent jump (e.g. col 0 -> col 2): move selection to the new node
        selected = { col: col, id: id };
        renderState();
      }
    }

    function getPortCenter(col, id, side) {
      var board = container.querySelector('.linker-board');
      if (!board) return null;
      var port = board.querySelector(
        '.link-port[data-col="' + col + '"][data-id="' + id + '"][data-side="' + side + '"]'
      );
      if (!port) return null;
      var bRect = board.getBoundingClientRect();
      var pRect = port.getBoundingClientRect();
      return {
        x: pRect.left - bRect.left + pRect.width / 2,
        y: pRect.top - bRect.top + pRect.height / 2
      };
    }

    function drawWires() {
      var svg = container.querySelector('.linker-svg');
      var board = container.querySelector('.linker-board');
      if (!svg || !board) return;
      var bRect = board.getBoundingClientRect();
      svg.setAttribute('viewBox', '0 0 ' + Math.max(1, bRect.width) + ' ' + Math.max(1, bRect.height));

      var paths = [];

      for (var g = 0; g < numCols - 1; g++) {
        var map = connections[g];
        Object.keys(map).forEach(function (srcId) {
          var tgtId = map[srcId];
          var p1 = getPortCenter(g, srcId, 'right');
          var p2 = getPortCenter(g + 1, tgtId, 'left');
          if (!p1 || !p2) return;
          var d = buildCurve(p1.x, p1.y, p2.x, p2.y);

          if (!checked) {
            var color = getGapColor(g, srcId);
            paths.push(
              '<path d="' + d + '" fill="none" stroke="' + color +
              '" stroke-width="3" stroke-linecap="round" opacity="0.92" />'
            );
          } else {
            var ok = srcId === tgtId;
            paths.push(
              '<path d="' + d + '" fill="none" stroke="' + (ok ? 'var(--success)' : 'var(--danger)') +
              '" stroke-width="3" stroke-linecap="round" opacity="0.95" />'
            );
          }
        });

        // After checking, draw dashed green curves for missed/wrong true pairs
        if (checked) {
          items.forEach(function (it) {
            if (connections[g][it.id] !== it.id) {
              var c1 = getPortCenter(g, it.id, 'right');
              var c2 = getPortCenter(g + 1, it.id, 'left');
              if (!c1 || !c2) return;
              paths.push(
                '<path d="' + buildCurve(c1.x, c1.y, c2.x, c2.y) +
                '" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round" opacity="0.88" />'
              );
            }
          });
        }
      }

      // Live dragging preview wire
      if (dragState && !checked) {
        var dc = getGapColor(
          dragState.side === 'right' ? dragState.col : dragState.col - 1,
          dragState.id
        );
        paths.push(
          '<path d="' + buildCurve(dragState.startX, dragState.startY, dragState.curX, dragState.curY) +
          '" fill="none" stroke="' + dc + '" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" opacity="0.9" />'
        );
      }

      svg.innerHTML = paths.join('');
    }

    function renderState() {
      var board = container.querySelector('.linker-board');
      if (!board) return;

      // Update item classes and port fills
      var nodeEls = board.querySelectorAll('.link-item');
      nodeEls.forEach(function (el) {
        var col = Number(el.getAttribute('data-col'));
        var id = el.getAttribute('data-id');
        el.classList.remove('selected', 'linked', 'is-correct', 'is-wrong');
        el.style.removeProperty('--item-color');
        el.style.removeProperty('--sel-color');

        if (!checked) {
          if (selected && selected.col === col && selected.id === id) {
            el.classList.add('selected');
            var sc = col < numCols - 1 ? getGapColor(col, id) : 'var(--accent)';
            el.style.setProperty('--sel-color', sc);
          }

          // Check if linked on left or right
          var color = null;
          if (col < numCols - 1 && connections[col][id]) {
            color = getGapColor(col, id);
          } else if (col > 0) {
            var revMap = connections[col - 1];
            Object.keys(revMap).forEach(function (k) {
              if (revMap[k] === id) color = getGapColor(col - 1, k);
            });
          }
          if (color) {
            el.classList.add('linked');
            el.style.setProperty('--item-color', color);
          }
        } else {
          // Checked feedback per node
          var nodeOk = true;
          if (col < numCols - 1 && connections[col][id] !== id) nodeOk = false;
          if (col > 0) {
            var foundSrc = null;
            Object.keys(connections[col - 1]).forEach(function (k) {
              if (connections[col - 1][k] === id) foundSrc = k;
            });
            if (foundSrc !== id) nodeOk = false;
          }
          el.classList.add(nodeOk ? 'is-correct' : 'is-wrong');
        }
      });

      // Update ports
      board.querySelectorAll('.link-port').forEach(function (port) {
        var col = Number(port.getAttribute('data-col'));
        var id = port.getAttribute('data-id');
        var side = port.getAttribute('data-side');
        port.classList.remove('filled', 'active');
        port.style.removeProperty('--port-color');

        if (side === 'right') {
          if (connections[col][id]) {
            port.classList.add('filled');
            port.style.setProperty(
              '--port-color',
              checked ? (connections[col][id] === id ? 'var(--success)' : 'var(--danger)') : getGapColor(col, id)
            );
          }
        } else {
          var gap = col - 1;
          var src = null;
          Object.keys(connections[gap]).forEach(function (k) {
            if (connections[gap][k] === id) src = k;
          });
          if (src) {
            port.classList.add('filled');
            port.style.setProperty(
              '--port-color',
              checked ? (src === id ? 'var(--success)' : 'var(--danger)') : getGapColor(gap, src)
            );
          }
        }
        if (selected && selected.col === col && selected.id === id) {
          port.classList.add('active');
        }
      });

      // Update progress counter & check button
      var countEl = container.querySelector('.js-link-count');
      var checkBtn = container.querySelector('.js-check-btn');
      var cur = countCurrentLinks();
      var req = totalRequiredLinks();
      if (countEl) countEl.textContent = cur + ' / ' + req;
      if (checkBtn) {
        checkBtn.disabled = checked || cur < req;
      }

      drawWires();
    }

    function attachPointerDrag(board) {
      board.addEventListener('pointerdown', function (e) {
        if (checked) return;
        var port = e.target.closest('.link-port');
        if (!port) return;
        e.preventDefault();
        e.stopPropagation();

        var col = Number(port.getAttribute('data-col'));
        var id = port.getAttribute('data-id');
        var side = port.getAttribute('data-side');
        var bRect = board.getBoundingClientRect();
        var center = getPortCenter(col, id, side);
        if (!center) return;

        dragState = {
          col: col,
          id: id,
          side: side,
          startX: center.x,
          startY: center.y,
          curX: e.clientX - bRect.left,
          curY: e.clientY - bRect.top,
          moved: false
        };
        selected = { col: col, id: id };
        try { port.setPointerCapture(e.pointerId); } catch (err) {}
        renderState();
      });

      board.addEventListener('pointermove', function (e) {
        if (!dragState) return;
        e.preventDefault();
        var bRect = board.getBoundingClientRect();
        dragState.curX = e.clientX - bRect.left;
        dragState.curY = e.clientY - bRect.top;
        if (Math.hypot(dragState.curX - dragState.startX, dragState.curY - dragState.startY) > 6) {
          dragState.moved = true;
        }
        drawWires();
      });

      function finishDrag(e) {
        if (!dragState) return;
        var ds = dragState;
        dragState = null;

        if (!ds.moved) {
          // Treat short tap on a port as unlink if already connected, else select
          var hadLink = false;
          if (ds.side === 'right' && connections[ds.col][ds.id]) {
            delete connections[ds.col][ds.id];
            hadLink = true;
          } else if (ds.side === 'left') {
            Object.keys(connections[ds.col - 1]).forEach(function (k) {
              if (connections[ds.col - 1][k] === ds.id) {
                delete connections[ds.col - 1][k];
                hadLink = true;
              }
            });
          }
          if (hadLink) selected = null;
          renderState();
          return;
        }

        // Hit-test target card or port underneath pointer
        var targetCol = ds.side === 'right' ? ds.col + 1 : ds.col - 1;
        var hit = document.elementFromPoint(e.clientX, e.clientY);
        var hitItem = hit ? hit.closest('.link-item, .link-port') : null;
        if (hitItem) {
          var hCol = Number(hitItem.getAttribute('data-col'));
          var hId = hitItem.getAttribute('data-id');
          if (hCol === targetCol && hId) {
            var gapIdx = Math.min(ds.col, hCol);
            var srcId = ds.col < hCol ? ds.id : hId;
            var tgtId = ds.col < hCol ? hId : ds.id;
            setConnection(gapIdx, srcId, tgtId);
            return;
          }
        }
        selected = null;
        renderState();
      }

      board.addEventListener('pointerup', finishDrag);
      board.addEventListener('pointercancel', finishDrag);
    }

    function checkAnswers() {
      if (checked) return;
      checked = true;
      selected = null;

      var results = items.map(function (it) {
        var ok = true;
        for (var g = 0; g < numCols - 1; g++) {
          if (connections[g][it.id] !== it.id) ok = false;
        }
        if (window.Store) {
          window.Store.recordPairResult({
            id: it.id,
            chapterId: it.chapterId,
            topicId: it.topicId,
            isChain: mode === 'abc',
            item: it,
            correct: ok
          });
        }
        return { item: it, correct: ok };
      });

      var rightCount = results.filter(function (r) { return r.correct; }).length;
      var wrongItems = results.filter(function (r) { return !r.correct; }).map(function (r) { return r.item; });

      renderState();
      renderResultBanner(rightCount, results, wrongItems);

      if (typeof config.onChecked === 'function') {
        config.onChecked({ rightCount: rightCount, total: items.length, wrongItems: wrongItems });
      }
      if (typeof config.onRoundComplete === 'function') {
        config.onRoundComplete(items.map(function (it) { return it.id; }));
      }
    }

    function renderResultBanner(rightCount, results, wrongItems) {
      var slot = container.querySelector('.js-result-slot');
      if (!slot) return;
      var perfect = rightCount === items.length;

      var rowsHtml = results.map(function (r) {
        var it = r.item;
        var ch = config.chapterLookup ? config.chapterLookup(it.chapterId) : null;
        var chainHtml = '';
        if (mode === 'ab') {
          chainHtml = '<span>' + esc(it.a) + '</span><span class="result-arrow">→</span><span>' + esc(it.b) + '</span>';
        } else if (mode === 'ba') {
          chainHtml = '<span>' + esc(it.b) + '</span><span class="result-arrow">→</span><span>' + esc(it.a) + '</span>';
        } else {
          chainHtml = '<span>' + esc(it.a) + '</span><span class="result-arrow">→</span><span>' + esc(it.b) + '</span><span class="result-arrow">→</span><span>' + esc(it.c) + '</span>';
        }
        var jumpBtn = (!r.correct && it.chapterId && it.topicId)
          ? '<button type="button" class="btn btn-sm btn-soft js-jump-topic" data-ch="' + esc(it.chapterId) + '" data-topic="' + esc(it.topicId) + '">看圖解</button>'
          : '';
        return '<div class="result-row ' + (r.correct ? 'ok' : 'err') + '">' +
          '<div class="result-chain">' +
          '<span class="pill ' + (r.correct ? 'pill-success' : 'pill-danger') + '">' + (r.correct ? '正確' : '錯誤') + '</span>' +
          chainHtml +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
          (ch ? '<span class="pill">' + esc(ch.shortTitle) + '</span>' : '') +
          jumpBtn +
          '</div>' +
          '</div>';
      }).join('');

      slot.innerHTML =
        '<div class="result-banner">' +
        '<div class="result-head">' +
        '<div>' +
        '<div class="result-score ' + (perfect ? 'perfect' : '') + '">' + rightCount + ' / ' + items.length + ' 組正確</div>' +
        '<div style="font-size:13px;color:var(--text-secondary);">' +
        (perfect ? '全部配對完成！可換一組新洗牌題目繼續練習。' : '綠色虛線已標出正確配對，錯題已自動收進「錯題重連」。') +
        '</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
        (wrongItems.length > 0 ? '<button type="button" class="btn btn-primary js-retry-wrong">只重連錯題（' + wrongItems.length + '）</button>' : '') +
        '<button type="button" class="btn js-new-round">再來一局（重新洗牌）</button>' +
        '</div>' +
        '</div>' +
        '<div class="result-list">' + rowsHtml + '</div>' +
        '</div>';

      var retryBtn = slot.querySelector('.js-retry-wrong');
      if (retryBtn && config.onRetryWrong) {
        retryBtn.addEventListener('click', function () { config.onRetryWrong(wrongItems); });
      }
      var newBtn = slot.querySelector('.js-new-round');
      if (newBtn && config.onNewRound) {
        newBtn.addEventListener('click', function () { config.onNewRound(); });
      }
      slot.querySelectorAll('.js-jump-topic').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (config.onJumpTopic) {
            config.onJumpTopic(btn.getAttribute('data-ch'), btn.getAttribute('data-topic'));
          }
        });
      });
    }

    function buildBoardHtml() {
      var gridParts = [];
      for (var c = 0; c < numCols; c++) {
        var colItems = columns[c].map(function (it) {
          var leftPort = c > 0
            ? '<span class="link-port link-port-left" data-col="' + c + '" data-id="' + esc(it.id) + '" data-side="left" aria-hidden="true"><span class="link-port-hit"></span></span>'
            : '';
          var rightPort = c < numCols - 1
            ? '<span class="link-port link-port-right" data-col="' + c + '" data-id="' + esc(it.id) + '" data-side="right" aria-hidden="true"><span class="link-port-hit"></span></span>'
            : '';
          return '<div class="link-item" role="button" tabindex="0" data-col="' + c + '" data-id="' + esc(it.id) + '">' +
            leftPort +
            '<span>' + esc(it.text) + '</span>' +
            rightPort +
            '</div>';
        }).join('');

        gridParts.push(
          '<div class="linker-col">' +
          '<div class="linker-col-head">' + esc(headers[c]) + '</div>' +
          colItems +
          '</div>'
        );
        if (c < numCols - 1) {
          gridParts.push('<div class="linker-gutter" aria-hidden="true"></div>');
        }
      }

      return '<div class="quiz-hint-bar">' +
        '<span>操作：<strong>點擊配對</strong>（先點左欄再點右欄）或直接<strong>拖曳圓點畫線</strong>；選項順序每局隨機打亂。</span>' +
        '<span class="pill">已連 <strong class="js-link-count">0 / ' + totalRequiredLinks() + '</strong></span>' +
        '</div>' +
        '<div class="linker-board-wrap">' +
        '<div class="linker-board cols-' + numCols + (items.length >= 8 ? ' is-dense' : '') + '">' +
        '<svg class="linker-svg" aria-hidden="true"></svg>' +
        gridParts.join('') +
        '</div>' +
        '</div>' +
        '<div class="quiz-actions">' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
        '<button type="button" class="btn js-clear-btn">清除連線</button>' +
        '<button type="button" class="btn js-shuffle-btn">重新洗牌</button>' +
        '</div>' +
        '<button type="button" class="btn btn-primary js-check-btn" disabled>對答案</button>' +
        '</div>' +
        '<div class="js-result-slot"></div>';
    }

    container.innerHTML = buildBoardHtml();

    var board = container.querySelector('.linker-board');
    board.querySelectorAll('.link-item').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('.link-port')) return;
        handleNodeClick(Number(el.getAttribute('data-col')), el.getAttribute('data-id'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNodeClick(Number(el.getAttribute('data-col')), el.getAttribute('data-id'));
        }
      });
      el.addEventListener('dblclick', function () {
        removeConnectionByNode(Number(el.getAttribute('data-col')), el.getAttribute('data-id'));
      });
    });

    attachPointerDrag(board);

    container.querySelector('.js-clear-btn').addEventListener('click', function () {
      if (checked) return;
      connections = [{}, {}];
      selected = null;
      renderState();
    });

    container.querySelector('.js-shuffle-btn').addEventListener('click', function () {
      if (typeof config.onNewRound === 'function') {
        config.onNewRound();
      } else {
        window.createLinkerQuiz(container, config);
      }
    });

    container.querySelector('.js-check-btn').addEventListener('click', checkAnswers);

    window.addEventListener('resize', onWinResize);
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(function () { drawWires(); });
      resizeObserver.observe(board);
    }

    // Double rAF so layout settles before measuring port positions
    requestAnimationFrame(function () {
      requestAnimationFrame(renderState);
    });

    return {
      destroy: function () {
        window.removeEventListener('resize', onWinResize);
        if (resizeObserver) resizeObserver.disconnect();
      }
    };
  };

  /* ==========================================================================
     createManyToOneLinker(container, config) — All-to-1 / Many-to-One Linking
     Left column: N shuffled concrete items (each gets 1 outgoing link)
     Right column: K shuffled category targets (each accepts MULTIPLE links!)
     Supports BOTH tap-to-match AND pointer drag-to-draw SVG Bézier curves.
     ========================================================================== */
  window.createManyToOneLinker = function (container, config) {
    var challenge = config.challenge || { buckets: [], items: [] };
    var leftItems = shuffle((challenge.items || []).map(function (it, idx) {
      return { id: 'l-' + idx, text: it.text, answer: it.bucket };
    }));
    var rightTargets = shuffle((challenge.buckets || []).map(function (b, idx) {
      return { id: 't-' + idx, text: b, color: LINK_COLORS[idx % LINK_COLORS.length] };
    }));

    var targetByText = {};
    var targetById = {};
    rightTargets.forEach(function (t) {
      targetByText[t.text] = t;
      targetById[t.id] = t;
    });

    // connections maps leftId -> targetId (multiple leftIds may share one targetId!)
    var connections = {};
    var checked = false;
    var selected = null; // { col: 0|1, id: string }
    var dragState = null;
    var resizeObserver = null;
    var onWinResize = function () { drawWires(); };

    function setConnection(leftId, targetId) {
      if (checked) return;
      connections[leftId] = targetId;
      selected = null;
      renderState();
    }

    function getPortCenter(col, id, side) {
      var board = container.querySelector('.linker-board');
      if (!board) return null;
      var port = board.querySelector(
        '.link-port[data-col="' + col + '"][data-id="' + id + '"][data-side="' + side + '"]'
      );
      if (!port) return null;
      var bRect = board.getBoundingClientRect();
      var pRect = port.getBoundingClientRect();
      return {
        x: pRect.left - bRect.left + pRect.width / 2,
        y: pRect.top - bRect.top + pRect.height / 2
      };
    }

    function countIncoming(targetId) {
      var n = 0;
      Object.keys(connections).forEach(function (lid) {
        if (connections[lid] === targetId) n++;
      });
      return n;
    }

    function drawWires() {
      var svg = container.querySelector('.linker-svg');
      var board = container.querySelector('.linker-board');
      if (!svg || !board) return;
      var bRect = board.getBoundingClientRect();
      svg.setAttribute('viewBox', '0 0 ' + Math.max(1, bRect.width) + ' ' + Math.max(1, bRect.height));

      var paths = [];
      leftItems.forEach(function (li) {
        var tid = connections[li.id];
        if (!tid) return;
        var tgt = targetById[tid];
        var p1 = getPortCenter(0, li.id, 'right');
        var p2 = getPortCenter(1, tid, 'left');
        if (!p1 || !p2 || !tgt) return;

        if (!checked) {
          paths.push(
            '<path d="' + buildCurve(p1.x, p1.y, p2.x, p2.y) +
            '" fill="none" stroke="' + tgt.color + '" stroke-width="3" stroke-linecap="round" opacity="0.88" />'
          );
        } else {
          var ok = tgt.text === li.answer;
          paths.push(
            '<path d="' + buildCurve(p1.x, p1.y, p2.x, p2.y) +
            '" fill="none" stroke="' + (ok ? 'var(--success)' : 'var(--danger)') +
            '" stroke-width="3" stroke-linecap="round" opacity="0.95" />'
          );
          if (!ok && targetByText[li.answer]) {
            var trueTgt = targetByText[li.answer];
            var c2 = getPortCenter(1, trueTgt.id, 'left');
            if (c2) {
              paths.push(
                '<path d="' + buildCurve(p1.x, p1.y, c2.x, c2.y) +
                '" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round" opacity="0.9" />'
              );
            }
          }
        }
      });

      if (dragState && !checked) {
        var dc = dragState.col === 1 && targetById[dragState.id]
          ? targetById[dragState.id].color
          : 'var(--accent)';
        paths.push(
          '<path d="' + buildCurve(dragState.startX, dragState.startY, dragState.curX, dragState.curY) +
          '" fill="none" stroke="' + dc + '" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" opacity="0.9" />'
        );
      }

      svg.innerHTML = paths.join('');
    }

    function renderState() {
      var board = container.querySelector('.linker-board');
      if (!board) return;

      board.querySelectorAll('.link-item[data-col="0"]').forEach(function (el) {
        var id = el.getAttribute('data-id');
        var li = leftItems.find(function (x) { return x.id === id; });
        el.classList.remove('selected', 'linked', 'is-correct', 'is-wrong');
        el.style.removeProperty('--item-color');
        el.style.removeProperty('--sel-color');

        var port = el.querySelector('.link-port');
        if (port) {
          port.classList.remove('filled', 'active');
          port.style.removeProperty('--port-color');
        }

        if (!checked) {
          if (selected && selected.col === 0 && selected.id === id) {
            el.classList.add('selected');
            el.style.setProperty('--sel-color', 'var(--accent)');
            if (port) port.classList.add('active');
          }
          if (connections[id] && targetById[connections[id]]) {
            var tc = targetById[connections[id]].color;
            el.classList.add('linked');
            el.style.setProperty('--item-color', tc);
            if (port) {
              port.classList.add('filled');
              port.style.setProperty('--port-color', tc);
            }
          }
        } else if (li) {
          var chosenT = targetById[connections[id]];
          var ok = chosenT && chosenT.text === li.answer;
          el.classList.add(ok ? 'is-correct' : 'is-wrong');
          if (port) {
            port.classList.add('filled');
            port.style.setProperty('--port-color', ok ? 'var(--success)' : 'var(--danger)');
          }
        }
      });

      board.querySelectorAll('.link-item[data-col="1"]').forEach(function (el) {
        var id = el.getAttribute('data-id');
        var tgt = targetById[id];
        var cnt = countIncoming(id);
        el.classList.remove('selected', 'has-links');
        el.style.setProperty('--item-color', tgt ? tgt.color : 'var(--accent)');
        if (!checked && selected && selected.col === 1 && selected.id === id) {
          el.classList.add('selected');
          el.style.setProperty('--sel-color', tgt ? tgt.color : 'var(--accent)');
        }
        if (cnt > 0) el.classList.add('has-links');
        var badge = el.querySelector('.target-count-badge');
        if (badge) badge.textContent = cnt > 0 ? ('已連 ' + cnt) : '可多連';

        var port = el.querySelector('.link-port');
        if (port) {
          port.classList.toggle('filled', cnt > 0);
          port.classList.toggle('active', !checked && selected && selected.col === 1 && selected.id === id);
          port.style.setProperty('--port-color', tgt ? tgt.color : 'var(--accent)');
        }
      });

      var linkedCount = Object.keys(connections).length;
      var countEl = container.querySelector('.js-link-count');
      var checkBtn = container.querySelector('.js-check-btn');
      if (countEl) countEl.textContent = linkedCount + ' / ' + leftItems.length;
      if (checkBtn) checkBtn.disabled = checked || linkedCount < leftItems.length;

      drawWires();
    }

    function handleNodeClick(col, id) {
      if (checked) return;
      if (!selected) {
        selected = { col: col, id: id };
        renderState();
        return;
      }
      if (selected.col === col && selected.id === id) {
        selected = null;
        renderState();
        return;
      }
      if (selected.col === col) {
        selected = { col: col, id: id };
        renderState();
        return;
      }
      // Different columns: connect left -> right (many-to-one allowed!)
      var leftId = col === 0 ? id : selected.id;
      var targetId = col === 1 ? id : selected.id;
      setConnection(leftId, targetId);
    }

    function attachPointerDrag(board) {
      board.addEventListener('pointerdown', function (e) {
        if (checked) return;
        var port = e.target.closest('.link-port');
        if (!port) return;
        e.preventDefault();
        e.stopPropagation();

        var col = Number(port.getAttribute('data-col'));
        var id = port.getAttribute('data-id');
        var side = port.getAttribute('data-side');
        var bRect = board.getBoundingClientRect();
        var center = getPortCenter(col, id, side);
        if (!center) return;

        dragState = {
          col: col, id: id, side: side,
          startX: center.x, startY: center.y,
          curX: e.clientX - bRect.left, curY: e.clientY - bRect.top,
          moved: false
        };
        selected = { col: col, id: id };
        try { port.setPointerCapture(e.pointerId); } catch (err) {}
        renderState();
      });

      board.addEventListener('pointermove', function (e) {
        if (!dragState) return;
        e.preventDefault();
        var bRect = board.getBoundingClientRect();
        dragState.curX = e.clientX - bRect.left;
        dragState.curY = e.clientY - bRect.top;
        if (Math.hypot(dragState.curX - dragState.startX, dragState.curY - dragState.startY) > 6) {
          dragState.moved = true;
        }
        drawWires();
      });

      function finishDrag(e) {
        if (!dragState) return;
        var ds = dragState;
        dragState = null;

        if (!ds.moved) {
          // Short tap on left port unlinks it
          if (ds.col === 0 && connections[ds.id]) {
            delete connections[ds.id];
            selected = null;
          }
          renderState();
          return;
        }

        var targetCol = ds.col === 0 ? 1 : 0;
        var hit = document.elementFromPoint(e.clientX, e.clientY);
        var hitEl = hit ? hit.closest('.link-item, .link-port') : null;
        if (hitEl && Number(hitEl.getAttribute('data-col')) === targetCol) {
          var hitId = hitEl.getAttribute('data-id');
          if (hitId) {
            setConnection(ds.col === 0 ? ds.id : hitId, ds.col === 1 ? ds.id : hitId);
            return;
          }
        }
        selected = null;
        renderState();
      }

      board.addEventListener('pointerup', finishDrag);
      board.addEventListener('pointercancel', finishDrag);
    }

    function checkAnswers() {
      if (checked) return;
      checked = true;
      selected = null;
      renderState();

      var results = leftItems.map(function (li) {
        var chosen = targetById[connections[li.id]];
        return { text: li.text, chosen: chosen ? chosen.text : '', answer: li.answer, ok: !!(chosen && chosen.text === li.answer) };
      });
      var rightCount = results.filter(function (r) { return r.ok; }).length;
      var perfect = rightCount === leftItems.length;

      if (typeof config.onRoundComplete === 'function') {
        config.onRoundComplete();
      }

      var rowsHtml = results.map(function (r) {
        return '<div class="result-row ' + (r.ok ? 'ok' : 'err') + '">' +
          '<div class="result-chain">' +
          '<span class="pill ' + (r.ok ? 'pill-success' : 'pill-danger') + '">' + (r.ok ? '正確' : '錯誤') + '</span>' +
          '<span>' + esc(r.text) + '</span><span class="result-arrow">→</span><span>' + esc(r.answer) + '</span>' +
          (!r.ok ? '<small style="color:var(--danger);font-weight:500;">（你連到：' + esc(r.chosen) + '）</small>' : '') +
          '</div></div>';
      }).join('');

      var slot = container.querySelector('.js-result-slot');
      slot.innerHTML =
        '<div class="result-banner">' +
        '<div class="result-head">' +
        '<div><div class="result-score ' + (perfect ? 'perfect' : '') + '">' + rightCount + ' / ' + leftItems.length + ' 條連線正確</div>' +
        '<div style="font-size:13px;color:var(--text-secondary);">' +
        (perfect ? '全部歸納正確！右側每個分類都接對了。' : '綠色虛線已標出正確歸屬目標。') +
        '</div></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
        (challenge.topicId ? '<button type="button" class="btn btn-soft js-jump">看圖解</button>' : '') +
        '<button type="button" class="btn btn-primary js-replay">重新洗牌再玩</button>' +
        (config.onNextTopic ? '<button type="button" class="btn js-next-topic">下一個小主題 →</button>' : '') +
        '</div></div>' +
        '<div class="result-list">' + rowsHtml + '</div>' +
        '</div>';

      var rep = slot.querySelector('.js-replay');
      if (rep) rep.addEventListener('click', function () {
        if (config.onNewRound) config.onNewRound();
      });
      var jmp = slot.querySelector('.js-jump');
      if (jmp && config.onJumpTopic) jmp.addEventListener('click', function () {
        config.onJumpTopic(challenge.chapterId, challenge.topicId);
      });
      var nxt = slot.querySelector('.js-next-topic');
      if (nxt && config.onNextTopic) nxt.addEventListener('click', config.onNextTopic);
    }

    var leftHtml = leftItems.map(function (li) {
      return '<div class="link-item" role="button" tabindex="0" data-col="0" data-id="' + li.id + '">' +
        '<span>' + esc(li.text) + '</span>' +
        '<span class="link-port link-port-right" data-col="0" data-id="' + li.id + '" data-side="right" aria-hidden="true"><span class="link-port-hit"></span></span>' +
        '</div>';
    }).join('');

    var rightHtml = rightTargets.map(function (t) {
      return '<div class="link-item is-target" role="button" tabindex="0" data-col="1" data-id="' + t.id + '" style="--item-color:' + t.color + ';border-color:' + t.color + '88;">' +
        '<span class="link-port link-port-left" data-col="1" data-id="' + t.id + '" data-side="left" aria-hidden="true"><span class="link-port-hit"></span></span>' +
        '<span>' + esc(t.text) + '</span>' +
        '<span class="target-count-badge">可多連</span>' +
        '</div>';
    }).join('');

    container.innerHTML =
      '<div class="quiz-hint-bar">' +
      '<span>多對一連線：<strong>' + esc(challenge.title || '歸納連線') + '</strong>（左側每項皆連到右側<strong>同一個正確分類</strong>，右欄可接收多條線！）</span>' +
      '<span class="pill">已連 <strong class="js-link-count">0 / ' + leftItems.length + '</strong></span>' +
      '</div>' +
      '<div class="linker-board-wrap">' +
      '<div class="linker-board cols-m2o' + (leftItems.length >= 8 ? ' is-dense' : '') + '">' +
      '<svg class="linker-svg" aria-hidden="true"></svg>' +
      '<div class="linker-col"><div class="linker-col-head">項目／實例（' + leftItems.length + '）</div>' + leftHtml + '</div>' +
      '<div class="linker-gutter" aria-hidden="true"></div>' +
      '<div class="linker-col center-targets"><div class="linker-col-head">歸屬目標（可多連）</div>' + rightHtml + '</div>' +
      '</div></div>' +
      '<div class="quiz-actions">' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn js-clear-btn">清除連線</button>' +
      '<button type="button" class="btn js-shuffle-btn">重新洗牌</button>' +
      '</div>' +
      '<button type="button" class="btn btn-primary js-check-btn" disabled>對答案</button>' +
      '</div>' +
      '<div class="js-result-slot"></div>';

    var board = container.querySelector('.linker-board');
    board.querySelectorAll('.link-item').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('.link-port')) return;
        handleNodeClick(Number(el.getAttribute('data-col')), el.getAttribute('data-id'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNodeClick(Number(el.getAttribute('data-col')), el.getAttribute('data-id'));
        }
      });
      el.addEventListener('dblclick', function () {
        if (checked) return;
        if (el.getAttribute('data-col') === '0') {
          delete connections[el.getAttribute('data-id')];
          renderState();
        }
      });
    });

    attachPointerDrag(board);
    container.querySelector('.js-clear-btn').addEventListener('click', function () {
      if (checked) return;
      connections = {};
      selected = null;
      renderState();
    });
    container.querySelector('.js-shuffle-btn').addEventListener('click', function () {
      if (config.onNewRound) config.onNewRound();
    });
    container.querySelector('.js-check-btn').addEventListener('click', checkAnswers);

    window.addEventListener('resize', onWinResize);
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(function () { drawWires(); });
      resizeObserver.observe(board);
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(renderState);
    });

    return {
      destroy: function () {
        window.removeEventListener('resize', onWinResize);
        if (resizeObserver) resizeObserver.disconnect();
      }
    };
  };
})();

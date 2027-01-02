/* ============================================================================
   clozeQuiz.js — Knowledge Cloze Generator (Direct from Knowledge Zone!)
   Takes the topic's actual tables / timelines / cards / layers from `diagram`,
   randomly shuffles row order, blanks out key cells, and builds a tap-to-fill
   word bank with instant grading and zero duplicated quiz data.
   ============================================================================ */
(function () {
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

  function cellText(v) {
    if (v == null) return '';
    return String(typeof v === 'string' ? v : (v.text || '')).trim();
  }

  function cellTone(v) {
    return (v && typeof v === 'object' && v.tone) ? v.tone : '';
  }

  function cleanColLabel(label) {
    return String(label || '').replace(/\s*[✓✕]\s*/g, '').trim();
  }

  /* Collect all playable table / structured sources from a topic's diagram */
  function extractSources(diagram) {
    var sources = [];
    if (!diagram) return sources;

    function pushTable(tbl, fallbackTitle) {
      if (!tbl || !(tbl.rows || []).length || !(tbl.cols || []).length) return;
      sources.push({
        kind: 'table',
        title: tbl.title || fallbackTitle || '對照表挖空',
        rowHead: tbl.rowHead || '項目',
        cols: tbl.cols,
        rows: tbl.rows
      });
    }

    function pushCardList(items, title, labelHead, valHead) {
      if (!items || items.length < 2) return;
      sources.push({
        kind: 'list',
        title: title || '重點挖空',
        rowHead: labelHead || '概念',
        cols: [{ id: 'desc', label: valHead || '核心說明' }],
        rows: items.map(function (it) {
          return {
            label: it.title || it.short || it.label || '',
            values: { desc: it.desc || it.value || '' }
          };
        })
      });
    }

    if (diagram.type === 'diffTable') {
      (diagram.tables || [diagram]).forEach(function (t, i) {
        pushTable(t, '對照表 ' + (i + 1));
      });
    } else if (diagram.type === 'routeCompare') {
      if (diagram.extraTable) pushTable(diagram.extraTable, diagram.extraTable.title);
      if ((diagram.routes || []).length >= 2) {
        pushCardList(
          diagram.routes.map(function (r) {
            return { title: r.title, desc: r.badge || r.note || '' };
          }),
          '路線比較',
          '模式',
          '關鍵特徵'
        );
      }
    } else if (diagram.type === 'versus') {
      var vItems = [].concat((diagram.left && diagram.left.items) || [], (diagram.right && diagram.right.items) || []);
      pushCardList(vItems, '重點對照', '項目', '說明');
    } else if (diagram.type === 'layerStack') {
      pushCardList(diagram.layers || [], '層次重點', '層級', '核心說明');
    } else if (diagram.type === 'splitPills') {
      var spItems = [];
      (diagram.groups || []).forEach(function (g) {
        (g.items || []).forEach(function (it) {
          spItems.push({ title: it.title, group: g.title, desc: it.desc || '' });
        });
      });
      if (spItems.length >= 2) {
        sources.push({
          kind: 'list',
          title: diagram.title || '分類對照',
          rowHead: '項目',
          cols: [{ id: 'grp', label: '所屬分類' }, { id: 'desc', label: '說明' }],
          rows: spItems.map(function (it) {
            return { label: it.title, values: { grp: { text: it.group, tone: 'blue' }, desc: it.desc } };
          })
        });
      }
    } else if (diagram.type === 'stepTimeline') {
      var stStages = diagram.stages || [];
      if (stStages.length >= 2) {
        pushCardList(
          stStages.map(function (st) {
            return { title: st.title, desc: st.goal || (st.points && st.points[0]) || '' };
          }),
          diagram.title || '階段流程',
          '階段',
          '核心目標'
        );
      }
    } else if (diagram.type === 'mindTree') {
      var mtItems = [];
      (diagram.branches || []).forEach(function (br) {
        (br.children || []).forEach(function (ch) {
          mtItems.push({ title: ch.title, group: br.title, desc: ch.desc || '' });
        });
      });
      if (mtItems.length >= 2) {
        sources.push({
          kind: 'list',
          title: diagram.title || '分類樹重點',
          rowHead: '項目',
          cols: [{ id: 'grp', label: '所屬分支' }, { id: 'desc', label: '核心說明' }],
          rows: mtItems.map(function (it) {
            return { label: it.title, values: { grp: { text: it.group, tone: 'blue' }, desc: it.desc } };
          })
        });
      }
    } else if (diagram.type === 'quadGrid') {
      pushCardList(diagram.cells || [], diagram.title || '四象限重點', '象限', '重點說明');
    } else if (diagram.type === 'sheet') {
      (diagram.blocks || []).forEach(function (b) {
        if (b.kind === 'table' && b.table) {
          pushTable(b.table, b.title);
        } else if (b.kind === 'cards' && (b.items || []).length >= 2) {
          pushCardList(b.items, b.title, '名稱', '說明');
        } else if (b.kind === 'stepTimeline' && b.data && (b.data.stages || []).length >= 2) {
          pushCardList(
            b.data.stages.map(function (st) {
              return { title: st.title, desc: st.goal || (st.points && st.points[0]) || '' };
            }),
            b.title,
            '時期',
            '關鍵特徵'
          );
        } else if (b.kind === 'layerStack' && b.data && (b.data.layers || []).length >= 2) {
          pushCardList(b.data.layers, b.title, '層級', '核心說明');
        } else if (b.kind === 'versus') {
          var vs = [].concat((b.left && b.left.items) || [], (b.right && b.right.items) || []);
          pushCardList(vs, b.title, '項目', '說明');
        } else if (b.kind === 'splitPills' && b.data) {
          var bsp = [];
          (b.data.groups || []).forEach(function (g) {
            (g.items || []).forEach(function (it) {
              bsp.push({ title: it.title, group: g.title, desc: it.desc || '' });
            });
          });
          if (bsp.length >= 2) {
            sources.push({
              kind: 'list',
              title: b.title || '分類對照',
              rowHead: '項目',
              cols: [{ id: 'grp', label: '所屬分類' }, { id: 'desc', label: '說明' }],
              rows: bsp.map(function (it) {
                return { label: it.title, values: { grp: { text: it.group, tone: 'blue' }, desc: it.desc } };
              })
            });
          }
        } else if (b.kind === 'mindTree' && b.data) {
          var bmt = [];
          (b.data.branches || []).forEach(function (br) {
            (br.children || []).forEach(function (ch) {
              bmt.push({ title: ch.title, group: br.title, desc: ch.desc || '' });
            });
          });
          if (bmt.length >= 2) {
            sources.push({
              kind: 'list',
              title: b.title || '分類樹重點',
              rowHead: '項目',
              cols: [{ id: 'grp', label: '所屬分支' }, { id: 'desc', label: '核心說明' }],
              rows: bmt.map(function (it) {
                return { label: it.title, values: { grp: { text: it.group, tone: 'blue' }, desc: it.desc } };
              })
            });
          }
        } else if (b.kind === 'quadGrid' && b.data && (b.data.cells || []).length >= 2) {
          pushCardList(
            b.data.cells.map(function (c) {
              return { title: c.code || c.title, desc: c.desc || (c.items && c.items.join('・')) || '' };
            }),
            b.title,
            '代碼',
            '關鍵內容'
          );
        } else if (b.kind === 'flowBand' && b.data && (b.data.lanes || []).length) {
          var fbNodes = [];
          (b.data.lanes || []).forEach(function (ln) {
            (ln.nodes || []).forEach(function (nd) {
              fbNodes.push({ title: nd.title, desc: nd.sub || '' });
            });
          });
          pushCardList(fbNodes, b.title, '角色／節點', '說明');
        }
      });
    }

    return sources;
  }

  window.createClozeQuiz = function (container, config) {
    config = config || {};
    var sources = extractSources(config.diagram);
    if (!sources.length) {
      container.innerHTML = '<div class="cz-empty">此小節暫無可挖空的知識表或清單。</div>';
      return { destroy: function () {} };
    }

    // Prefer tables first (they make the sharpest cloze drills!)
    var srcIdx = 0;
    for (var si = 0; si < sources.length; si++) {
      if (sources[si].kind === 'table') { srcIdx = si; break; }
    }

    var cardView = false;
    var rows = [];
    var blanks = [];        // [{ id, rIdx, cId, answer }]
    var answers = {};       // blankId -> picked text
    var activeBlank = null; // blankId
    var checked = false;
    var wordCounts = {};    // text -> total count removed
    var bankOrder = [];     // shuffled unique texts

    function buildRound() {
      var src = sources[srcIdx];
      var cols = src.cols;
      var maxRows = window.Store && window.Store.getDeviceMode() === 'mobile' ? 8 : src.rows.length;
      var pool = shuffle(src.rows).slice(0, Math.max(4, Math.min(src.rows.length, maxRows)));
      rows = pool;
      blanks = [];
      answers = {};
      checked = false;
      wordCounts = {};

      var bid = 0;
      var maxBlanksPerRow = cols.length >= 4 ? 2 : 1;

      pool.forEach(function (row, rIdx) {
        var candidates = [];
        cols.forEach(function (c) {
          var txt = cellText(row.values && row.values[c.id]);
          if (txt && txt !== '—') {
            candidates.push({ cId: c.id, txt: txt, toned: !!cellTone(row.values && row.values[c.id]) });
          }
        });
        if (!candidates.length) return;
        // Prefer colored/key cells with slight randomness so blanks stay meaningful & varied
        var pickPool = shuffle(candidates).sort(function (a, b) {
          return (b.toned ? 1 : 0) - (a.toned ? 1 : 0);
        });
        var take = Math.min(maxBlanksPerRow, pickPool.length);
        // For narrow 2-column tables (e.g. SDG), always blank 1 cell keeping the other or row label visible
        var chosen = pickPool.slice(0, take);
        chosen.forEach(function (ch) {
          var id = 'b-' + (bid++);
          blanks.push({ id: id, rIdx: rIdx, cId: ch.cId, answer: ch.txt });
          wordCounts[ch.txt] = (wordCounts[ch.txt] || 0) + 1;
        });
      });

      // Fallback guarantee: at least 1 blank
      if (!blanks.length && pool.length && cols.length) {
        var firstTxt = cellText(pool[0].values && pool[0].values[cols[0].id]);
        if (firstTxt) {
          blanks.push({ id: 'b-0', rIdx: 0, cId: cols[0].id, answer: firstTxt });
          wordCounts[firstTxt] = 1;
        }
      }

      bankOrder = shuffle(Object.keys(wordCounts));
      activeBlank = blanks.length ? blanks[0].id : null;
    }

    function findBlank(rIdx, cId) {
      for (var i = 0; i < blanks.length; i++) {
        if (blanks[i].rIdx === rIdx && blanks[i].cId === cId) return blanks[i];
      }
      return null;
    }

    function usedCountOf(text) {
      var n = 0;
      Object.keys(answers).forEach(function (k) {
        if (answers[k] === text) n++;
      });
      return n;
    }

    function pickNextEmptyBlank() {
      for (var i = 0; i < blanks.length; i++) {
        if (!answers[blanks[i].id]) return blanks[i].id;
      }
      return null;
    }

    function draw() {
      var prevScrollEl = container.querySelector('.dt-scroll');
      var prevScrollLeft = prevScrollEl ? prevScrollEl.scrollLeft : 0;
      var src = sources[srcIdx];
      var filledCount = Object.keys(answers).length;
      var totalBlanks = blanks.length;

      var srcTabs = sources.length > 1
        ? '<div class="cz-src-tabs">' + sources.map(function (s, i) {
            return '<button type="button" class="cz-src-btn ' + (i === srcIdx ? 'active' : '') + '" data-src="' + i + '">' +
              esc(s.title) + '</button>';
          }).join('') + '</div>'
        : '<div class="cz-src-title">' + esc(src.title) + '</div>';

      var head = '<thead><tr><th>' + esc(src.rowHead) + '</th>' +
        src.cols.map(function (c) { return '<th>' + esc(c.label) + '</th>'; }).join('') +
        '</tr></thead>';

      var body = '<tbody>' + rows.map(function (row, rIdx) {
        var cells = src.cols.map(function (c) {
          var blank = findBlank(rIdx, c.id);
          var raw = row.values && row.values[c.id];
          var txt = cellText(raw);
          var lbl = cellTone(raw) ? cleanColLabel(c.label) : c.label;

          if (!blank) {
            var tone = cellTone(raw);
            var cls = tone === 'green' ? ' dt-tone-green' : (tone === 'red' ? ' dt-tone-red' : '');
            return '<td class="' + cls.trim() + '" data-label="' + esc(lbl) + '"><span>' + esc(txt || '—') + '</span></td>';
          }

          var picked = answers[blank.id] || '';
          var isAct = !checked && activeBlank === blank.id;
          var slotCls = 'cz-blank' + (isAct ? ' is-active' : '') + (picked ? ' is-filled' : '');
          var extra = '';
          if (checked) {
            var ok = picked === blank.answer;
            slotCls += ok ? ' is-ok' : ' is-no';
            if (!ok) {
              extra = '<div class="cz-ans-fix">✓ ' + esc(blank.answer) + '</div>';
            }
          }
          return '<td class="cz-td-blank" data-label="' + esc(lbl) + '">' +
            '<button type="button" class="' + slotCls + '" data-blank="' + blank.id + '"' + (checked ? ' disabled' : '') + '>' +
            esc(picked || '＿＿＿') + '</button>' + extra + '</td>';
        }).join('');
        return '<tr><th>' + esc(row.label) + '</th>' + cells + '</tr>';
      }).join('') + '</tbody>';

      var bankHtml = checked ? '' :
        '<div class="cz-bank">' +
        '<div class="cz-bank-head">詞庫（已填 ' + filledCount + ' / ' + totalBlanks + '）</div>' +
        '<div class="cz-bank-list">' + bankOrder.map(function (txt) {
          var rem = (wordCounts[txt] || 0) - usedCountOf(txt);
          return '<button type="button" class="cz-chip' + (rem <= 0 ? ' is-used' : '') + '" data-word="' + esc(txt) + '"' + (rem <= 0 ? ' disabled' : '') + '>' +
            esc(txt) + (wordCounts[txt] > 1 ? '<span class="cz-cnt">×' + rem + '</span>' : '') +
            '</button>';
        }).join('') + '</div></div>';

      var rightCount = checked
        ? blanks.filter(function (b) { return answers[b.id] === b.answer; }).length
        : 0;

      var resultHtml = checked
        ? '<div class="cz-result ' + (rightCount === totalBlanks ? 'is-perfect' : '') + '">' +
          '<strong>' + rightCount + ' / ' + totalBlanks + ' 格正確</strong>' +
          '<span>' + (rightCount === totalBlanks ? '整張表完全記住了！' : '紅格下方已標出正確答案。') + '</span>' +
          '</div>'
        : '';

      container.innerHTML =
        '<div class="cz-wrap">' +
        '<div class="cz-top">' + srcTabs +
        '<div class="cz-tools">' +
        '<button type="button" class="dt-toggle-btn ' + (cardView ? 'active' : '') + ' js-cz-view">' + (cardView ? '表格' : '卡片') + '</button>' +
        '<button type="button" class="dt-toggle-btn js-cz-reshuffle">重新挖空</button>' +
        '</div></div>' +
        '<div class="dt-scroll ' + (cardView ? 'is-cards' : '') + '">' +
        '<table class="dt-table cz-table' + (cardView ? ' as-cards' : '') + '">' + head + body + '</table>' +
        '</div>' +
        bankHtml +
        resultHtml +
        '<div class="cz-actions">' +
        '<button type="button" class="btn btn-sm js-cz-clear"' + (checked || !filledCount ? ' disabled' : '') + '>清空重填</button>' +
        '<button type="button" class="btn btn-primary btn-sm js-cz-check"' + (checked || filledCount < totalBlanks ? ' disabled' : '') + '>對答案</button>' +
        '</div>' +
        '</div>';

      var nextScrollEl = container.querySelector('.dt-scroll');
      if (nextScrollEl && !cardView && prevScrollLeft > 0) {
        nextScrollEl.scrollLeft = prevScrollLeft;
      }

      container.querySelectorAll('[data-src]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          srcIdx = Number(btn.getAttribute('data-src'));
          buildRound();
          draw();
        });
      });

      container.querySelector('.js-cz-view').addEventListener('click', function () {
        cardView = !cardView;
        draw();
      });

      container.querySelector('.js-cz-reshuffle').addEventListener('click', function () {
        buildRound();
        draw();
      });

      container.querySelectorAll('[data-blank]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (checked) return;
          var bid = btn.getAttribute('data-blank');
          if (answers[bid]) {
            delete answers[bid];
            activeBlank = bid;
          } else {
            activeBlank = bid;
          }
          draw();
        });
      });

      container.querySelectorAll('[data-word]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (checked) return;
          var word = btn.getAttribute('data-word');
          var targetId = activeBlank || pickNextEmptyBlank();
          if (!targetId) return;
          answers[targetId] = word;
          activeBlank = pickNextEmptyBlank();
          draw();
        });
      });

      var clearBtn = container.querySelector('.js-cz-clear');
      if (clearBtn) clearBtn.addEventListener('click', function () {
        if (checked) return;
        answers = {};
        activeBlank = blanks.length ? blanks[0].id : null;
        draw();
      });

      var checkBtn = container.querySelector('.js-cz-check');
      if (checkBtn) checkBtn.addEventListener('click', function () {
        if (checked || Object.keys(answers).length < blanks.length) return;
        checked = true;
        activeBlank = null;
        draw();
      });
    }

    buildRound();
    draw();
    return { destroy: function () {} };
  };
})();

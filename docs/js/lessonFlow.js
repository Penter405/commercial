/* ============================================================================
   lessonFlow.js — Lean Mobile-First "Guess → Understand → Remember" Flow
   & 3-Layer Reading Mode (Pilot: ch01:conditions)
   Reads factual content straight from docs/data/*.js without altering it.
   ============================================================================ */
(function () {
  var PILOT = { 'ch01:conditions': true };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  function valText(v) { return v == null ? '' : (typeof v === 'string' ? v : (v.text || '')); }
  function valTone(v) { return v && typeof v === 'object' ? (v.tone || '') : ''; }
  function stripLead(s) { return String(s || '').replace(/^[✓✕]\s*/, '').trim(); }
  function stripMarks(s) { return String(s || '').replace(/\s*[✓✕]\s*/g, '').trim(); }

  function buildConcepts(topic) {
    var list = [];
    var blocks = (topic.diagram && topic.diagram.blocks) || [];
    blocks.forEach(function (b) {
      if (b.kind === 'cards' && (b.items || []).length === 2 && /狹義|廣義/.test(b.title || '')) {
        list.push({
          title: b.title,
          plain: '狹義只算直接買賣賺價差；廣義加上輔助商業。',
          yes: '狹義：' + b.items[0].desc,
          no: '不算狹義（廣義才算）：' + b.items[1].desc
        });
      } else if (b.kind === 'table' && b.table && b.table.rows) {
        var c = b.table.cols || [];
        var cDesc = (c[0] && c[0].id) || 'desc';
        var cOk = (c[1] && c[1].id) || 'ok';
        var cNo = (c[2] && c[2].id) || 'no';
        b.table.rows.forEach(function (r) {
          list.push({
            title: String(r.label || '').replace(/^\d+\.\s*/, ''),
            plain: valText(r.values && r.values[cDesc]),
            yes: stripLead(valText(r.values && r.values[cOk])),
            no: stripLead(valText(r.values && r.values[cNo]))
          });
        });
      } else if (b.kind === 'cards' && (b.items || []).length) {
        list.push({
          title: b.title || '重點',
          plain: '',
          items: b.items.map(function (it) { return { title: it.title, desc: it.desc }; })
        });
      }
    });
    return list;
  }

  function renderTable(table, blur, asCards) {
    var cols = table.cols || [];
    var head = '<thead><tr><th>' + esc(table.rowHead || '條件') + '</th>' +
      cols.map(function (c) { return '<th>' + esc(c.label) + '</th>'; }).join('') +
      '</tr></thead>';
    var body = '<tbody>' + (table.rows || []).map(function (r) {
      var tds = cols.map(function (c) {
        var raw = r.values && r.values[c.id];
        var tone = valTone(raw);
        var cls = 'lf-td' + (tone === 'green' ? ' is-yes' : (tone === 'red' ? ' is-no' : '')) + (blur ? ' is-blur' : '');
        var lbl = (tone === 'green' || tone === 'red') ? stripMarks(c.label) : c.label;
        return '<td class="' + cls + '" data-label="' + esc(lbl) + '"><span>' + esc(valText(raw)) + '</span></td>';
      }).join('');
      return '<tr><th>' + esc(r.label) + '</th>' + tds + '</tr>';
    }).join('') + '</tbody>';
    return '<div class="lf-table-scroll"><table class="lf-table' + (asCards ? ' as-cards' : '') + '">' + head + body + '</table></div>';
  }

  function renderLayer2(topic, blur, asCards) {
    var blocks = ((topic.diagram && topic.diagram.blocks) || []).slice().sort(function (a, b) {
      return (b.kind === 'table' ? 1 : 0) - (a.kind === 'table' ? 1 : 0);
    });
    return blocks.map(function (b) {
      if (b.kind === 'table' && b.table) {
        return '<div class="lf-block">' +
          '<div class="lf-row-head"><h4>' + esc(b.title || '') + '</h4>' +
          '<div class="lf-row-tools">' +
          '<button type="button" class="lf-link js-view">' + (asCards ? '表格' : '卡片') + '</button>' +
          '<button type="button" class="lf-link js-blur">' + (blur ? '顯示' : '遮字') + '</button>' +
          '</div></div>' +
          renderTable(b.table, blur, asCards) + '</div>';
      }
      if (b.kind === 'cards' && (b.items || []).length) {
        return '<div class="lf-block"><h4>' + esc(b.title || '') + '</h4>' +
          '<div class="lf-list">' + b.items.map(function (it) {
            return '<div class="lf-item"><strong>' + esc(it.title) + '</strong><span>' + esc(it.desc || '') + '</span></div>';
          }).join('') + '</div></div>';
      }
      return '';
    }).join('');
  }

  function renderLayer3(topic) {
    var out = [];
    var cases = (topic.lab && topic.lab.cases) || [];
    if (cases.length) {
      out.push('<div class="lf-block"><h4>生活舉例</h4><div class="lf-list">' + cases.map(function (c) {
        var ok = /^成立/.test(c.ans || '');
        return '<div class="lf-item"><strong class="' + (ok ? 'is-yes' : 'is-no') + '">' + (ok ? '✓ 算　' : '✕ 不算　') + esc(c.q) + '</strong>' +
          '<span>' + esc(c.why) + '</span></div>';
      }).join('') + '</div></div>');
    }
    var myths = topic.misconceptions || [];
    if (myths.length) {
      out.push('<div class="lf-block"><h4>常見誤區</h4><div class="lf-list">' + myths.map(function (m) {
        return '<div class="lf-item"><span class="is-no">✕ ' + esc(m.wrong) + '</span>' +
          '<span class="is-yes">✓ ' + esc(m.right) + '</span></div>';
      }).join('') + '</div></div>');
    }
    var recap = topic.recap || [];
    if (recap.length) {
      out.push('<div class="lf-block"><h4>自我抽考</h4><div class="lf-list">' + recap.map(function (r) {
        return '<details class="lf-qa"><summary>' + esc(r.q) + '</summary><p>' + esc(r.a) + '</p></details>';
      }).join('') + '</div></div>');
    }
    return out.join('');
  }

  function renderExtraQuiz(units) {
    var links = [];
    (units || []).forEach(function (u) {
      if (u.pairs.length >= 2) {
        links.push('<a href="#/quiz/play/' + esc(u.key) + '/ab">A→B 連線</a>');
        links.push('<a href="#/quiz/play/' + esc(u.key) + '/ba">B→A 反向</a>');
      }
      if (u.sorts.length >= 1) {
        links.push('<a href="#/quiz/play/' + esc(u.key) + '/sort">分類歸隊</a>');
        links.push('<a href="#/quiz/play/' + esc(u.key) + '/m2o">多對一連線</a>');
      }
      if (u.pairs.length >= 2) {
        links.push('<a href="#/quiz/play/' + esc(u.key) + '/memory">記憶翻牌</a>');
        links.push('<a href="#/quiz/play/' + esc(u.key) + '/flash">短詞快選</a>');
      }
    });
    if (!links.length) return '';
    return '<details class="lf-extra"><summary>其他練習</summary><div class="lf-extra-grid">' + links.join('') + '</div></details>';
  }

  window.LessonFlow = {
    isPilot: function (chId, tId) { return !!PILOT[chId + ':' + tId]; },

    render: function (container, ctx) {
      var ch = ctx.chapter, topic = ctx.topic, units = ctx.units || [];
      var allPairs = [];
      units.forEach(function (u) {
        (u.pairs || []).forEach(function (p) { allPairs.push(Object.assign({ chapterId: ch.id, topicId: topic.id }, p)); });
      });
      var unitKey = (units[0] && units[0].key) || (ch.id + ':' + topic.id);
      var concepts = buildConcepts(topic);
      var cases = (topic.lab && topic.lab.cases) || [];
      var guessOpts = (topic.lab && topic.lab.options) || ['成立商業行為', '不成立（欠缺條件）'];

      var mode = 'learn'; // 'learn' | 'read'
      var step = 'guess'; // 'guess' | 'understand' | 'remember'
      var gIdx = cases.length > 1 ? 1 : 0, gPick = null;
      var cIdx = 0;
      var qInit = [], qQueue = [], qIdx = 0, qPick = null, qOpts = [], qDone = {}, qFirst = {}, qGap = 0, qSaved = false;
      var readBlur = false;
      var readCards = false;

      function optsFor(t) {
        return shuffle([t].concat(shuffle(allPairs.filter(function (p) { return p.id !== t.id; })).slice(0, 3)));
      }
      function startQuiz() {
        var lim = window.Store ? window.Store.getRoundLimit(allPairs.length) : 6;
        var picked = (window.Store && window.Store.pickSmartItems)
          ? window.Store.pickSmartItems(unitKey, allPairs, Math.min(lim, allPairs.length))
          : shuffle(allPairs).slice(0, Math.min(lim, allPairs.length));
        qInit = picked.slice();
        qQueue = picked.map(function (it) { return { item: it, retry: false }; });
        qIdx = 0; qPick = null; qDone = {}; qFirst = {}; qGap = 0; qSaved = false;
        qOpts = qQueue.length ? optsFor(qQueue[0].item) : [];
      }
      startQuiz();

      function renderBody() {
        if (mode === 'read') {
          var oneLine = String(topic.mnemonic || '').replace(/^關鍵檢查：/, '').trim() || topic.subtitle || '';
          return '<div class="lf-summary">' + esc(oneLine) + '</div>' +
            '<details class="lf-layer" data-l="2"><summary>對照表</summary><div class="lf-layer-body">' + renderLayer2(topic, readBlur, readCards) + '</div></details>' +
            '<details class="lf-layer" data-l="3"><summary>舉例、常見誤區</summary><div class="lf-layer-body">' + renderLayer3(topic) + '</div></details>';
        }

        var stepBar = '<nav class="lf-steps" aria-label="學習步驟">' +
          [['guess', '先猜'], ['understand', '看懂'], ['remember', '再記']].map(function (d) {
            return '<button type="button" class="' + (step === d[0] ? 'active' : '') + '" data-step="' + d[0] + '">' + d[1] + '</button>';
          }).join('') + '</nav>';

        if (step === 'guess') {
          if (!cases.length) return stepBar + '<div class="lf-panel"><button type="button" class="lf-btn lf-btn-main js-go-u">看懂 →</button></div>';
          var c = cases[gIdx], ans = gPick !== null, ok = ans && gPick === c.ans;
          return stepBar + '<div class="lf-panel">' +
            '<p class="lf-q">' + esc(c.q) + '</p>' +
            '<div class="lf-opts">' + guessOpts.map(function (o) {
              var cls = 'lf-opt' + (ans ? (o === c.ans ? ' is-ok' : (o === gPick ? ' is-no' : '')) : '');
              return '<button type="button" class="' + cls + '" data-g="' + esc(o) + '"' + (ans ? ' disabled' : '') + '>' + esc(o) + '</button>';
            }).join('') + '</div>' +
            (ans
              ? '<p class="lf-fb ' + (ok ? 'is-yes' : 'is-no') + '"><strong>' + (ok ? '✓ 猜對了' : '✕ ' + esc(c.ans)) + '</strong>　' + esc(c.why) + '</p>' +
                '<div class="lf-actions"><button type="button" class="lf-btn lf-btn-main js-go-u">看懂 →</button>' +
                (cases.length > 1 ? '<button type="button" class="lf-link js-next-g">換一題</button>' : '') + '</div>'
              : '') +
            '</div>';
        }

        if (step === 'understand') {
          var con = concepts[cIdx];
          if (!con) return stepBar + '<div class="lf-panel"><button type="button" class="lf-btn lf-btn-main js-go-r">再記 →</button></div>';
          var last = cIdx === concepts.length - 1;
          var pct = Math.round(((cIdx + 1) / concepts.length) * 100);
          var inner = con.items
            ? '<div class="lf-list">' + con.items.map(function (it) {
                return '<div class="lf-item"><strong>' + esc(it.title) + '</strong><span>' + esc(it.desc) + '</span></div>';
              }).join('') + '</div>'
            : '<p class="lf-plain">' + esc(con.plain) + '</p>' +
              '<div class="lf-yn">' +
              '<div><b class="is-yes">✓ 算</b><span>' + esc(con.yes) + '</span></div>' +
              '<div><b class="is-no">✕ 不算</b><span>' + esc(con.no) + '</span></div>' +
              '</div>';
          return stepBar + '<div class="lf-panel">' +
            '<div class="lf-meta"><span>' + (cIdx + 1) + ' / ' + concepts.length + '</span></div>' +
            '<div class="lf-bar"><i style="width:' + pct + '%;"></i></div>' +
            '<h2 class="lf-concept">' + esc(con.title) + '</h2>' + inner +
            '<div class="lf-nav">' +
            '<button type="button" class="lf-btn js-prev-c"' + (cIdx === 0 ? ' disabled' : '') + '>上一張</button>' +
            (last
              ? '<button type="button" class="lf-btn lf-btn-main js-go-r">去再記 →</button>'
              : '<button type="button" class="lf-btn lf-btn-main js-next-c">下一張</button>') +
            '</div></div>';
        }

        // step === 'remember'
        var total = qInit.length, done = Object.keys(qDone).length;
        var qPct = total ? Math.round((done / total) * 100) : 0;
        if (qIdx >= qQueue.length) {
          if (!qSaved && window.Store && window.Store.recordUnitRound) {
            qSaved = true;
            window.Store.recordUnitRound(unitKey, qInit.map(function (p) { return p.id; }), 'pair');
          }
          var first = Object.keys(qFirst).length;
          return stepBar + '<div class="lf-panel lf-center">' +
            '<h2 class="lf-concept is-yes">' + done + ' / ' + total + ' 完成</h2>' +
            '<p class="lf-plain">一次答對 ' + first + ' 題</p>' +
            '<div class="lf-actions">' +
            '<button type="button" class="lf-btn lf-btn-main js-rq">再練一輪</button>' +
            '<button type="button" class="lf-btn js-to-read">閱讀模式</button>' +
            '</div></div>';
        }
        var cur = qQueue[qIdx], it = cur.item, qa = qPick !== null, qOk = qa && qPick === it.id;
        var gapTxt = (!qOk && qa) ? (qGap > 1 ? '（' + (qGap - 1) + ' 題後再出）' : '（下一題再出）') : '';
        return stepBar + '<div class="lf-panel">' +
          '<div class="lf-meta"><span>' + (cur.retry ? '錯題重出' : '') + '</span><span>' + done + ' / ' + total + '</span></div>' +
          '<div class="lf-bar is-ok"><i style="width:' + qPct + '%;"></i></div>' +
          '<p class="lf-q">' + esc(it.a) + '</p>' +
          '<div class="lf-opts">' + qOpts.map(function (o) {
            var cls = 'lf-opt' + (qa ? (o.id === it.id ? ' is-ok' : (o.id === qPick ? ' is-no' : '')) : '');
            return '<button type="button" class="' + cls + '" data-q="' + esc(o.id) + '"' + (qa ? ' disabled' : '') + '>' + esc(o.b) + '</button>';
          }).join('') + '</div>' +
          (qa
            ? '<p class="lf-fb ' + (qOk ? 'is-yes' : 'is-no') + '"><strong>' + (qOk ? '✓ 答對' : '✕ ' + esc(it.b)) + '</strong>' + esc(gapTxt) + '</p>' +
              '<button type="button" class="lf-btn lf-btn-main js-next-q">' + (qIdx >= qQueue.length - 1 ? '看結果' : '下一題 →') + '</button>'
            : '') +
          '</div>';
      }

      function draw(openMap) {
        var footLinks = (ctx.prevTopic ? '<a class="lf-btn" href="#/chapter/' + esc(ch.id) + '/' + esc(ctx.prevTopic.id) + '">← 上一節</a>' : '') +
          (ctx.nextTopic ? '<a class="lf-btn" href="#/chapter/' + esc(ch.id) + '/' + esc(ctx.nextTopic.id) + '">下一節 →</a>' : '');

        container.innerHTML =
          '<div class="lf-head">' +
          '<h1>' + esc(topic.shortTitle || topic.title) + '</h1>' +
          '<button type="button" class="lf-link js-mode">' + (mode === 'learn' ? '閱讀模式' : '先猜再學') + '</button>' +
          '</div>' +
          renderBody() +
          '<div class="lf-foot">' + (footLinks ? '<div class="lf-nav">' + footLinks + '</div>' : '') + renderExtraQuiz(units) + '</div>';

        if (openMap) {
          container.querySelectorAll('details.lf-layer[data-l]').forEach(function (d) {
            if (openMap[d.getAttribute('data-l')]) d.open = true;
          });
        }

        container.querySelector('.js-mode').addEventListener('click', function () {
          mode = mode === 'learn' ? 'read' : 'learn'; draw();
        });
        container.querySelectorAll('[data-step]').forEach(function (b) {
          b.addEventListener('click', function () { step = b.getAttribute('data-step'); draw(); });
        });
        container.querySelectorAll('[data-g]').forEach(function (b) {
          b.addEventListener('click', function () { if (gPick === null) { gPick = b.getAttribute('data-g'); draw(); } });
        });
        var ng = container.querySelector('.js-next-g');
        if (ng) ng.addEventListener('click', function () { gIdx = (gIdx + 1) % cases.length; gPick = null; draw(); });
        var gu = container.querySelector('.js-go-u');
        if (gu) gu.addEventListener('click', function () { step = 'understand'; draw(); });
        var gr = container.querySelector('.js-go-r');
        if (gr) gr.addEventListener('click', function () { step = 'remember'; draw(); });
        var pc = container.querySelector('.js-prev-c');
        if (pc) pc.addEventListener('click', function () { cIdx = Math.max(0, cIdx - 1); draw(); });
        var nc = container.querySelector('.js-next-c');
        if (nc) nc.addEventListener('click', function () { cIdx = Math.min(concepts.length - 1, cIdx + 1); draw(); });

        container.querySelectorAll('[data-q]').forEach(function (b) {
          b.addEventListener('click', function () {
            if (qPick !== null) return;
            var entry = qQueue[qIdx], item = entry.item;
            qPick = b.getAttribute('data-q');
            var ok = qPick === item.id;
            if (window.Store && window.Store.recordPairResult) {
              window.Store.recordPairResult({ id: item.id, chapterId: ch.id, topicId: topic.id, isChain: false, item: item, correct: ok });
            }
            if (ok) {
              qDone[item.id] = true;
              if (!entry.retry && !(item.id in qFirst)) qFirst[item.id] = true;
              qGap = 0;
            } else {
              qFirst[item.id] = false;
              var at = Math.min(qQueue.length, qIdx + 3);
              qGap = at - qIdx;
              qQueue.splice(at, 0, { item: item, retry: true });
            }
            draw();
          });
        });
        var nq = container.querySelector('.js-next-q');
        if (nq) nq.addEventListener('click', function () {
          qIdx++; qPick = null;
          if (qIdx < qQueue.length) qOpts = optsFor(qQueue[qIdx].item);
          draw();
        });
        var rq = container.querySelector('.js-rq');
        if (rq) rq.addEventListener('click', function () { startQuiz(); draw(); });
        var tr = container.querySelector('.js-to-read');
        if (tr) tr.addEventListener('click', function () { mode = 'read'; draw(); });
        var bb = container.querySelector('.js-blur');
        if (bb) bb.addEventListener('click', function () {
          var om = {};
          container.querySelectorAll('details.lf-layer[data-l]').forEach(function (d) { if (d.open) om[d.getAttribute('data-l')] = true; });
          readBlur = !readBlur;
          draw(om);
        });
        var vb = container.querySelector('.js-view');
        if (vb) vb.addEventListener('click', function () {
          var om = {};
          container.querySelectorAll('details.lf-layer[data-l]').forEach(function (d) { if (d.open) om[d.getAttribute('data-l')] = true; });
          readCards = !readCards;
          draw(om);
        });
        container.querySelectorAll('.lf-td.is-blur').forEach(function (td) {
          td.addEventListener('click', function () { td.classList.toggle('on'); });
        });
      }
      draw();
    }
  };
})();

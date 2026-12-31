/* ============================================================================
   visuals.js — Interactive Graphical Learning Diagram Renderers
   Supports: flow, timeline, grid, pyramid, matrix2x2, balance, tree,
             concentric (SVG), venn (SVG), triangle (SVG), compare,
             sliders, pipeline5, plc (SVG dual-curve), stp (SVG node-link),
             channel (SVG length x density)
   ============================================================================ */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderDetailPanel(item) {
    if (!item) return '';
    var chips = (item.tags || []).map(function (t) {
      return '<span class="chip">' + esc(t) + '</span>';
    }).join('');
    var badge = item.badge ? '<span class="pill pill-accent">' + esc(item.badge) + '</span>' : '';
    var example = item.example
      ? '<p style="margin-top:8px;"><strong>短例：</strong>' + esc(item.example) + '</p>'
      : '';
    return '<div class="detail-panel">' +
      '<div class="detail-panel-head">' +
      badge +
      '<h4>' + esc(item.title || item.label || '') + '</h4>' +
      '</div>' +
      (item.desc ? '<p>' + esc(item.desc) + '</p>' : '') +
      example +
      (chips ? '<div class="chip-list">' + chips + '</div>' : '') +
      '</div>';
  }

  function renderFormulas(formulas) {
    if (!formulas || !formulas.length) return '';
    return '<div class="formula-grid">' +
      formulas.map(function (f) {
        return '<div class="formula-card">' +
          '<div class="f-name">' + esc(f.name) + '</div>' +
          '<div class="f-eq">' + esc(f.eq) + '</div>' +
          (f.note ? '<div style="font-size:12px;color:var(--text-muted);margin-top:6px;">' + esc(f.note) + '</div>' : '') +
          '</div>';
      }).join('') +
      '</div>';
  }

  function meterHtml(level, max) {
    max = max || 5;
    var bars = [];
    for (var i = 1; i <= max; i++) {
      bars.push('<span class="meter-bar ' + (i <= level ? 'on' : '') + '"></span>');
    }
    return '<div class="meter"><span class="meter-bars">' + bars.join('') + '</span></div>';
  }

  /* ---------- Renderers ---------- */
  var RENDERERS = {
    flow: function (el, data) {
      var active = 0;
      function draw() {
        var nodes = data.items || [];
        var html = '<div class="flow-track">' + nodes.map(function (n, idx) {
          var arrow = idx < nodes.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : '';
          return '<div class="flow-step">' +
            '<button type="button" class="flow-node ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
            '<span class="flow-node-idx">' + esc(n.badge || ('0' + (idx + 1))) + '</span>' +
            '<span class="flow-node-title">' + esc(n.title) + '</span>' +
            (n.sub ? '<span class="flow-node-sub">' + esc(n.sub) + '</span>' : '') +
            '</button>' + arrow + '</div>';
        }).join('') + '</div>' + renderDetailPanel(nodes[active]);
        el.innerHTML = html;
        el.querySelectorAll('.flow-node').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    timeline: function (el, data) {
      var active = 0;
      function draw() {
        var nodes = data.items || [];
        el.innerHTML = '<div class="timeline-bar">' + nodes.map(function (n, idx) {
          return '<button type="button" class="timeline-item ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
            '<span class="timeline-dot">' + esc(n.step || (idx + 1)) + '</span>' +
            '<span class="timeline-title">' + esc(n.title) + '</span>' +
            (n.sub ? '<span class="timeline-sub">' + esc(n.sub) + '</span>' : '') +
            '</button>';
        }).join('') + '</div>' + renderDetailPanel(nodes[active]);
        el.querySelectorAll('.timeline-item').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    grid: function (el, data) {
      var active = 0;
      function draw() {
        var nodes = data.items || [];
        el.innerHTML = '<div class="v-grid">' + nodes.map(function (n, idx) {
          return '<button type="button" class="v-grid-card ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
            (n.badge ? '<span class="v-grid-badge">' + esc(n.badge) + '</span>' : '') +
            '<span class="v-grid-title">' + esc(n.title) + '</span>' +
            (n.sub ? '<span class="v-grid-sub">' + esc(n.sub) + '</span>' : '') +
            '</button>';
        }).join('') + '</div>' + renderDetailPanel(nodes[active]) + renderFormulas(data.formulas);
        el.querySelectorAll('.v-grid-card').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    pyramid: function (el, data) {
      var active = (data.layers || []).length - 1;
      function draw() {
        var layers = data.layers || [];
        var total = layers.length;
        el.innerHTML = '<div class="pyramid-wrap">' + layers.map(function (ly, idx) {
          var widthPct = Math.round(40 + (idx / Math.max(1, total - 1)) * 56);
          return '<button type="button" class="pyramid-layer ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '" style="width:' + widthPct + '%;">' +
            (ly.badge ? '<span class="layer-tag">' + esc(ly.badge) + '</span>' : '') +
            '<span class="layer-title">' + esc(ly.title) + '</span>' +
            '</button>';
        }).join('') + '</div>' + renderDetailPanel(layers[active]);
        el.querySelectorAll('.pyramid-layer').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    matrix2x2: function (el, data) {
      var active = 0;
      function draw() {
        var cells = data.cells || [];
        el.innerHTML = '<div class="matrix-wrap">' +
          '<div class="matrix-corner">' + esc(data.corner || '') + '</div>' +
          '<div class="matrix-axis-col">' + esc(data.colLabels[0]) + '</div>' +
          '<div class="matrix-axis-col">' + esc(data.colLabels[1]) + '</div>' +
          '<div class="matrix-axis-row">' + esc(data.rowLabels[0]) + '</div>' +
          cellBtn(cells[0], 0, active) +
          cellBtn(cells[1], 1, active) +
          '<div class="matrix-axis-row">' + esc(data.rowLabels[1]) + '</div>' +
          cellBtn(cells[2], 2, active) +
          cellBtn(cells[3], 3, active) +
          '</div>' + renderDetailPanel(cells[active]);
        el.querySelectorAll('.matrix-cell').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      function cellBtn(c, idx, act) {
        if (!c) return '<div></div>';
        return '<button type="button" class="matrix-cell ' + (idx === act ? 'active' : '') + '" data-idx="' + idx + '">' +
          '<span class="matrix-cell-code">' + esc(c.badge || '') + '</span>' +
          '<span class="matrix-cell-title">' + esc(c.title) + '</span>' +
          (c.sub ? '<span class="matrix-cell-sub">' + esc(c.sub) + '</span>' : '') +
          '</button>';
      }
      draw();
    },

    balance: function (el, data) {
      var left = data.left || {};
      var right = data.right || {};
      function colHtml(col) {
        var cls = col.tone === 'good' ? 'is-good' : col.tone === 'bad' ? 'is-bad' : '';
        var rows = (col.items || []).map(function (it) {
          return '<div class="balance-item"><strong>' + esc(it.title) + '</strong><span>' + esc(it.sub || '') + '</span></div>';
        }).join('');
        return '<div class="balance-col ' + cls + '"><h4>' + esc(col.title) + '</h4><div class="balance-items">' + rows + '</div></div>';
      }
      el.innerHTML = '<div class="balance-grid">' + colHtml(left) + colHtml(right) + '</div>' +
        (data.note ? renderDetailPanel(data.note) : '');
    },

    tree: function (el, data) {
      var activeBranch = 0;
      var activeLeaf = 0;
      function draw() {
        var branches = data.branches || [];
        var curBranch = branches[activeBranch] || { children: [] };
        var children = curBranch.children || [];
        if (activeLeaf >= children.length) activeLeaf = 0;

        el.innerHTML = '<div class="tree-tabs">' + branches.map(function (br, idx) {
          return '<button type="button" class="tree-tab ' + (idx === activeBranch ? 'active' : '') + '" data-b="' + idx + '">' + esc(br.label) + '</button>';
        }).join('') + '</div>' +
          (curBranch.summary ? '<p style="margin:0 0 12px;font-size:13.5px;color:var(--text-secondary);">' + esc(curBranch.summary) + '</p>' : '') +
          '<div class="tree-children">' + children.map(function (ch, idx) {
            return '<button type="button" class="tree-leaf ' + (idx === activeLeaf ? 'active' : '') + '" data-l="' + idx + '">' +
              (ch.badge ? '<div class="v-grid-badge" style="margin-bottom:3px;">' + esc(ch.badge) + '</div>' : '') +
              '<div class="tree-leaf-title">' + esc(ch.title) + '</div>' +
              (ch.sub ? '<div class="tree-leaf-meta">' + esc(ch.sub) + '</div>' : '') +
              '</button>';
          }).join('') + '</div>' +
          renderDetailPanel(children[activeLeaf]) +
          renderFormulas(curBranch.formulas || data.formulas);

        el.querySelectorAll('.tree-tab').forEach(function (b) {
          b.addEventListener('click', function () {
            activeBranch = Number(b.getAttribute('data-b'));
            activeLeaf = 0;
            draw();
          });
        });
        el.querySelectorAll('.tree-leaf').forEach(function (b) {
          b.addEventListener('click', function () {
            activeLeaf = Number(b.getAttribute('data-l'));
            draw();
          });
        });
      }
      draw();
    },

    concentric: function (el, data) {
      var layers = data.layers || []; // inner -> outer
      var active = 0;
      var palette = ['#e11d48', '#f43f5e', '#fb7185', '#fda4af', '#fecdd3'];
      function draw() {
        var maxR = 148;
        var step = maxR / Math.max(1, layers.length);
        // Draw outer to inner so inner circles sit on top for clicking
        var circles = [];
        for (var i = layers.length - 1; i >= 0; i--) {
          var r = step * (i + 1);
          var isAct = i === active;
          var fillOp = isAct ? '0.92' : '0.26';
          var stroke = isAct ? 'var(--ch-color)' : 'var(--border-strong)';
          var textFill = isAct ? '#fff' : 'var(--text)';
          var labelY = i === 0 ? 175 : 175 - r + step * 0.52;
          circles.push(
            '<g class="svg-interactive" data-idx="' + i + '">' +
            '<circle cx="175" cy="175" r="' + r + '" fill="' + (isAct ? 'var(--ch-color)' : (palette[i % palette.length])) +
            '" fill-opacity="' + fillOp + '" stroke="' + stroke + '" stroke-width="' + (isAct ? 2.5 : 1.5) + '" />' +
            '<text x="175" y="' + labelY + '" text-anchor="middle" dominant-baseline="middle" font-size="' + (i === 0 ? 13 : 12) +
            '" font-weight="700" fill="' + textFill + '">' + esc(layers[i].short || layers[i].title) + '</text>' +
            '</g>'
          );
        }

        var legend = layers.map(function (ly, idx) {
          return '<button type="button" class="svg-legend-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
            '<span class="svg-legend-swatch" style="background:' + palette[idx % palette.length] + ';"></span>' +
            '<span><strong>' + esc(ly.badge || (idx + 1)) + ' ' + esc(ly.title) + '</strong>' +
            (ly.sub ? '<br><small style="color:var(--text-muted);">' + esc(ly.sub) + '</small>' : '') +
            '</span></button>';
        }).join('');

        el.innerHTML = '<div class="svg-split">' +
          '<div class="svg-frame"><svg viewBox="0 0 350 350" aria-label="同心圓圖解">' + circles.join('') + '</svg></div>' +
          '<div><div class="svg-legend-list">' + legend + '</div>' + renderDetailPanel(layers[active]) + '</div>' +
          '</div>';

        el.querySelectorAll('[data-idx]').forEach(function (node) {
          node.addEventListener('click', function () { active = Number(node.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    venn: function (el, data) {
      var active = 2; // center overlap by default
      function draw() {
        var items = data.items || []; // [left, right, overlap]
        var lFill = active === 0 ? 'var(--ch-color)' : 'var(--link-0)';
        var rFill = active === 1 ? 'var(--ch-color)' : 'var(--link-1)';
        var svg = '<svg viewBox="0 0 380 220" aria-label="交集圖">' +
          '<circle class="svg-interactive" data-idx="0" cx="140" cy="110" r="88" fill="' + lFill + '" fill-opacity="' + (active === 0 ? '0.45' : '0.2') + '" stroke="' + lFill + '" stroke-width="2.2" />' +
          '<circle class="svg-interactive" data-idx="1" cx="240" cy="110" r="88" fill="' + rFill + '" fill-opacity="' + (active === 1 ? '0.45' : '0.2') + '" stroke="' + rFill + '" stroke-width="2.2" />' +
          '<ellipse class="svg-interactive" data-idx="2" cx="190" cy="110" rx="36" ry="70" fill="var(--ch-color)" fill-opacity="' + (active === 2 ? '0.55' : '0.18') + '" stroke="transparent" />' +
          '<text x="102" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">' + esc(items[0].short || items[0].title) + '</text>' +
          '<text x="278" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">' + esc(items[1].short || items[1].title) + '</text>' +
          '<text x="190" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="' + (active === 2 ? '#fff' : 'var(--text)') + '">' + esc(items[2].short || items[2].title) + '</text>' +
          '</svg>';

        el.innerHTML = '<div class="svg-split">' +
          '<div class="svg-frame">' + svg + '</div>' +
          '<div><div class="svg-legend-list">' + items.map(function (it, idx) {
            return '<button type="button" class="svg-legend-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<strong>' + esc(it.title) + '</strong></button>';
          }).join('') + '</div>' + renderDetailPanel(items[active]) + '</div>' +
          '</div>';
        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    triangle: function (el, data) {
      var active = 0;
      function draw() {
        var pts = data.items || []; // 3 vertices
        var coords = [
          { x: 190, y: 42 },
          { x: 70, y: 215 },
          { x: 310, y: 215 }
        ];
        var edgeLabels = data.edges || [];
        var svg = '<svg viewBox="0 0 380 260" aria-label="三角關係圖">' +
          '<polygon points="190,48 72,212 308,212" fill="var(--ch-soft)" stroke="var(--ch-color)" stroke-width="2.2" />' +
          (edgeLabels[0] ? '<text x="115" y="122" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-secondary)">' + esc(edgeLabels[0]) + '</text>' : '') +
          (edgeLabels[1] ? '<text x="265" y="122" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-secondary)">' + esc(edgeLabels[1]) + '</text>' : '') +
          (edgeLabels[2] ? '<text x="190" y="232" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-secondary)">' + esc(edgeLabels[2]) + '</text>' : '') +
          pts.map(function (pt, idx) {
            var c = coords[idx];
            var act = idx === active;
            return '<g class="svg-interactive" data-idx="' + idx + '">' +
              '<rect x="' + (c.x - 58) + '" y="' + (c.y - 20) + '" width="116" height="40" rx="12" fill="' + (act ? 'var(--ch-color)' : 'var(--surface)') + '" stroke="var(--ch-color)" stroke-width="2" />' +
              '<text x="' + c.x + '" y="' + (c.y + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="13.5" font-weight="700" fill="' + (act ? '#fff' : 'var(--text)') + '">' + esc(pt.short || pt.title) + '</text>' +
              '</g>';
          }).join('') +
          (data.center ? '<text x="190" y="156" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ch-color)">' + esc(data.center) + '</text>' : '') +
          '</svg>';

        el.innerHTML = '<div class="svg-split">' +
          '<div class="svg-frame">' + svg + '</div>' +
          '<div><div class="svg-legend-list">' + pts.map(function (it, idx) {
            return '<button type="button" class="svg-legend-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<strong>' + esc(it.title) + '</strong></button>';
          }).join('') + '</div>' + renderDetailPanel(pts[active]) + '</div>' +
          '</div>';
        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    compare: function (el, data) {
      var entities = data.entities || [];
      var selected = entities.slice(0, 3).map(function (e) { return e.id; });
      function draw() {
        var shown = entities.filter(function (e) { return selected.indexOf(e.id) >= 0; });
        var chips = entities.map(function (e) {
          var on = selected.indexOf(e.id) >= 0;
          return '<button type="button" class="compare-chip ' + (on ? 'active' : '') + '" data-id="' + esc(e.id) + '">' + esc(e.name) + '</button>';
        }).join('');

        var head = '<thead><tr><th>比較項目</th>' + shown.map(function (e) {
          return '<th>' + esc(e.name) + '</th>';
        }).join('') + '</tr></thead>';

        var body = '<tbody>' + (data.rows || []).map(function (row) {
          return '<tr><th>' + esc(row.label) + '</th>' + shown.map(function (e) {
            var val = e.values[row.key];
            if (row.type === 'meter') {
              return '<td>' + meterHtml(val, 5) + '<small style="color:var(--text-muted);">' + esc(e.values[row.key + 'Label'] || '') + '</small></td>';
            }
            return '<td>' + esc(val) + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody>';

        el.innerHTML = '<div style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px;">點選下方業態可自由勾選並排比較（最少保留 1 項）：</div>' +
          '<div class="compare-picker">' + chips + '</div>' +
          '<div class="compare-table-wrap"><table class="compare-table">' + head + body + '</table></div>' +
          (data.note ? renderDetailPanel(data.note) : '');

        el.querySelectorAll('.compare-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-id');
            var idx = selected.indexOf(id);
            if (idx >= 0) {
              if (selected.length > 1) selected.splice(idx, 1);
            } else {
              selected.push(id);
            }
            draw();
          });
        });
      }
      draw();
    },

    sliders: function (el, data) {
      var items = data.items || [];
      var active = 0;
      function draw() {
        el.innerHTML = '<div class="split-legend">' +
          '<span><i class="split-dot" style="background:var(--ch-color);"></i>' + esc(data.leftLabel || '總部') + '</span>' +
          '<span><i class="split-dot" style="background:var(--warning);"></i>' + esc(data.rightLabel || '加盟者') + '</span>' +
          '</div>' +
          '<div class="split-cards">' + items.map(function (it, idx) {
            var bars = (it.metrics || []).map(function (m) {
              return '<div class="split-bar-row">' +
                '<div class="split-bar-label"><span>' + esc(m.label) + '</span><span>' + esc(m.text) + '</span></div>' +
                '<div class="split-track">' +
                '<div class="split-hq" style="width:' + m.leftPct + '%;"></div>' +
                '<div class="split-fr" style="width:' + (100 - m.leftPct) + '%;"></div>' +
                '</div></div>';
            }).join('');
            return '<button type="button" class="split-card ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<div class="split-head"><strong>' + esc(it.title) + '</strong><span class="split-code">' + esc(it.code) + '</span></div>' +
              bars +
              '</button>';
          }).join('') + '</div>' + renderDetailPanel(items[active]);

        el.querySelectorAll('.split-card').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    pipeline5: function (el, data) {
      var lanes = data.lanes || [];
      var active = 0;
      function draw() {
        var cur = lanes[active];
        var subCards = (cur.nodes || []).map(function (n) {
          return '<div class="tree-leaf" style="cursor:default;">' +
            (n.badge ? '<div class="v-grid-badge" style="color:' + esc(cur.color) + ';margin-bottom:3px;">' + esc(n.badge) + '</div>' : '') +
            '<div class="tree-leaf-title">' + esc(n.title) + '</div>' +
            '<div class="tree-leaf-meta">' + esc(n.desc) + '</div>' +
            '</div>';
        }).join('');

        el.innerHTML = '<div class="pipeline5-lanes">' + lanes.map(function (ln, idx) {
          return '<button type="button" class="lane-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '" style="--lane-color:' + esc(ln.color) + ';">' +
            '<span class="lane-stripe"></span>' +
            '<strong style="font-size:15px;">' + esc(ln.title) + '</strong>' +
            '<span style="font-size:11.5px;color:var(--text-muted);">' + esc(ln.sub) + '</span>' +
            '</button>';
        }).join('') + '</div>' +
          '<div class="detail-panel" style="border-color:' + esc(cur.color) + '44;">' +
          '<div class="detail-panel-head">' +
          '<span class="pill" style="background:' + esc(cur.color) + '22;color:' + esc(cur.color) + ';">' + esc(cur.sub) + '</span>' +
          '<h4 style="color:' + esc(cur.color) + ';">' + esc(cur.title) + '</h4>' +
          '</div>' +
          '<p>' + esc(cur.desc) + '</p>' +
          '<div class="tree-children" style="margin-top:12px;">' + subCards + '</div>' +
          '</div>';

        el.querySelectorAll('.lane-btn').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    plc: function (el, data) {
      var stages = data.stages || [];
      var active = 1;
      function draw() {
        var cur = stages[active];
        // Interactive stage bands on SVG (x: 40..560, 4 bands of 130)
        var bands = stages.map(function (st, idx) {
          var x = 40 + idx * 130;
          var isAct = idx === active;
          return '<g class="svg-interactive" data-idx="' + idx + '">' +
            '<rect x="' + x + '" y="20" width="130" height="200" fill="' + (isAct ? 'var(--ch-soft)' : 'transparent') + '" stroke="var(--border)" stroke-dasharray="' + (idx === 0 ? '0' : '4 4') + '" />' +
            '<text x="' + (x + 65) + '" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="' + (isAct ? 'var(--ch-color)' : 'var(--text-secondary)') + '">' + esc(st.title) + '</text>' +
            '</g>';
        }).join('');

        var svg = '<svg viewBox="0 0 600 245" aria-label="產品生命週期曲線圖">' +
          bands +
          // Zero line
          '<line x1="40" y1="175" x2="560" y2="175" stroke="var(--border-strong)" stroke-width="1.6" />' +
          '<line x1="40" y1="20" x2="40" y2="220" stroke="var(--border-strong)" stroke-width="1.6" />' +
          '<text x="32" y="178" text-anchor="end" font-size="11" fill="var(--text-muted)">0</text>' +
          '<text x="16" y="120" text-anchor="middle" font-size="11" fill="var(--text-muted)" transform="rotate(-90 16 120)">銷售額 / 利潤</text>' +
          '<text x="560" y="238" text-anchor="end" font-size="11" fill="var(--text-muted)">時間 →</text>' +
          // Sales curve
          '<path d="M 45 170 C 120 164, 175 130, 220 96 C 280 54, 340 48, 395 52 C 455 56, 510 106, 555 138" fill="none" stroke="var(--link-0)" stroke-width="3.2" stroke-linecap="round" />' +
          // Profit curve
          '<path d="M 45 190 C 90 212, 130 208, 170 175 C 215 138, 255 104, 300 106 C 350 108, 415 136, 480 156 C 515 166, 540 172, 555 175" fill="none" stroke="var(--ch-color)" stroke-width="3" stroke-dasharray="7 4" stroke-linecap="round" />' +
          // Legend
          '<line x1="415" y1="230" x2="440" y2="230" stroke="var(--link-0)" stroke-width="3" />' +
          '<text x="445" y="234" font-size="11.5" fill="var(--text-secondary)">銷售曲線</text>' +
          '<line x1="505" y1="230" x2="530" y2="230" stroke="var(--ch-color)" stroke-width="3" stroke-dasharray="5 3" />' +
          '<text x="535" y="234" font-size="11.5" fill="var(--text-secondary)">利潤曲線</text>' +
          '</svg>';

        var btns = stages.map(function (st, idx) {
          return '<button type="button" class="tree-tab ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' + esc(st.title) + '</button>';
        }).join('');

        var stats = (cur.stats || []).map(function (s) {
          return '<div class="plc-stat-box"><div class="k">' + esc(s.k) + '</div><div class="v">' + esc(s.v) + '</div></div>';
        }).join('');

        el.innerHTML = '<div class="plc-controls">' + btns + '</div>' +
          '<div class="svg-frame">' + svg + '</div>' +
          '<div class="plc-stats-grid">' + stats + '</div>' +
          renderDetailPanel(cur);

        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    stp: function (el, data) {
      var strategies = data.strategies || [];
      var active = 1;
      function makeMiniSvg(type) {
        var segs = [
          { x: 145, y: 20, label: 'S1' }, { x: 195, y: 20, label: 'S2' }, { x: 245, y: 20, label: 'S3' },
          { x: 145, y: 78, label: 'S4' }, { x: 195, y: 78, label: 'S5' }, { x: 245, y: 78, label: 'S6' }
        ];
        var prods = type === 'undiff'
          ? [{ x: 48, y: 58, label: 'P1' }]
          : type === 'diff'
            ? [{ x: 48, y: 25, label: 'P1' }, { x: 48, y: 60, label: 'P2' }, { x: 48, y: 95, label: 'P3' }]
            : [{ x: 48, y: 58, label: 'P1' }];
        var edges = [];
        if (type === 'undiff') {
          segs.forEach(function (s) { edges.push('<line x1="68" y1="58" x2="' + (s.x - 16) + '" y2="' + (s.y + 12) + '" stroke="var(--ch-color)" stroke-width="1.8" opacity="0.65" />'); });
        } else if (type === 'diff') {
          edges.push('<line x1="68" y1="25" x2="129" y2="32" stroke="var(--link-0)" stroke-width="2" />');
          edges.push('<line x1="68" y1="60" x2="179" y2="32" stroke="var(--link-1)" stroke-width="2" />');
          edges.push('<line x1="68" y1="95" x2="229" y2="90" stroke="var(--ch-color)" stroke-width="2" />');
        } else {
          edges.push('<line x1="68" y1="58" x2="179" y2="90" stroke="var(--ch-color)" stroke-width="2.6" />');
        }
        var pNodes = prods.map(function (p) {
          return '<circle cx="' + p.x + '" cy="' + p.y + '" r="15" fill="var(--ch-color)" />' +
            '<text x="' + p.x + '" y="' + (p.y + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="11.5" font-weight="700" fill="#fff">' + p.label + '</text>';
        }).join('');
        var sNodes = segs.map(function (s, idx) {
          var hi = (type === 'undiff') ||
            (type === 'diff' && (idx === 0 || idx === 1 || idx === 5)) ||
            (type === 'conc' && idx === 4);
          return '<rect x="' + (s.x - 18) + '" y="' + (s.y - 6) + '" width="36" height="36" rx="8" fill="' + (hi ? 'var(--ch-soft)' : 'var(--surface)') + '" stroke="' + (hi ? 'var(--ch-color)' : 'var(--border-strong)') + '" stroke-width="1.6" />' +
            '<text x="' + s.x + '" y="' + (s.y + 13) + '" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="var(--text)">' + s.label + '</text>';
        }).join('');
        return '<svg viewBox="0 0 286 122">' + edges.join('') + pNodes + sNodes + '</svg>';
      }

      function draw() {
        var cur = strategies[active];
        el.innerHTML = '<div class="flow-track" style="margin-bottom:16px;">' +
          '<div class="flow-step"><div class="flow-node active" style="cursor:default;"><span class="flow-node-idx">S</span><span class="flow-node-title">市場區隔</span><span class="flow-node-sub">Segmentation</span></div><span class="flow-arrow">→</span></div>' +
          '<div class="flow-step"><div class="flow-node active" style="cursor:default;"><span class="flow-node-idx">T</span><span class="flow-node-title">目標市場選擇</span><span class="flow-node-sub">Targeting</span></div><span class="flow-arrow">→</span></div>' +
          '<div class="flow-step"><div class="flow-node active" style="cursor:default;"><span class="flow-node-idx">P</span><span class="flow-node-title">市場定位</span><span class="flow-node-sub">Positioning</span></div></div>' +
          '</div>' +
          '<div class="v-grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));">' +
          strategies.map(function (st, idx) {
            return '<button type="button" class="v-grid-card ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<span class="v-grid-badge">' + esc(st.alias) + '</span>' +
              '<span class="v-grid-title">' + esc(st.title) + '</span>' +
              '<div style="margin-top:6px;">' + makeMiniSvg(st.svgType) + '</div>' +
              '</button>';
          }).join('') +
          '</div>' + renderDetailPanel(cur);

        el.querySelectorAll('.v-grid-card').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    }
  };

  window.renderVisualDiagram = function (container, diagram) {
    if (!container || !diagram) return;
    var fn = RENDERERS[diagram.type];
    if (fn) {
      fn(container, diagram);
    } else {
      container.innerHTML = '<div class="detail-panel"><p>尚未支援的圖表型態：' + esc(diagram.type) + '</p></div>';
    }
  };
})();

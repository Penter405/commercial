/* ============================================================================
   visuals.js — v2 Rich Interactive Infographic Renderers & Inline SVG Icons
   Renderers: flow, timeline, grid, pyramid (SVG trapezoid), matrix2x2,
              balance, versus (PK), tree, concentric (SVG + leader lines),
              venn (SVG), triangle (SVG), compare, sliders, pipeline5,
              plc (SVG dual-curve + peak markers), stp (SVG node-link),
              radial (SVG mind-map), rings (SVG inner/outer), pillars,
              spectrum (gradient ruler), channelMap (SVG length + density),
              quadrant (SVG coordinate map)
   ============================================================================ */
(function () {
  var ICON_PATHS = {
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-5h4v5"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
    store: '<path d="M4 9l1-5h14l1 5"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11 4.9"/><path d="M14 11a5 5 0 0 0-7.1 0L4.1 13.8a5 5 0 0 0 7.1 7.1L13 19.1"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    truck: '<rect x="2" y="7" width="12" height="9" rx="1"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.2"/><path d="M16 14.5c2.5.4 4.5 2 4.5 4.5"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M9 14l-1.5 7L12 18.5 16.5 21 15 14"/>'
  };

  window.uiIcon = function (name, size) {
    size = size || 18;
    var path = ICON_PATHS[name] || ICON_PATHS.spark;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      path + '</svg>';
  };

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
      ? '<p style="margin-top:8px;"><strong>舉例：</strong>' + esc(item.example) + '</p>'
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

  var RENDERERS = {
    /* ---------- Horizontal Flow Chain ---------- */
    flow: function (el, data) {
      var active = 0;
      function draw() {
        var nodes = data.items || [];
        el.innerHTML = '<div class="flow-track">' + nodes.map(function (n, idx) {
          var arrow = idx < nodes.length - 1 ? '<span class="flow-arrow" aria-hidden="true">➜</span>' : '';
          return '<div class="flow-step">' +
            '<button type="button" class="flow-node ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
            '<span class="flow-node-idx">' + esc(n.badge || ('0' + (idx + 1))) + '</span>' +
            '<span class="flow-node-title">' + esc(n.title) + '</span>' +
            (n.sub ? '<span class="flow-node-sub">' + esc(n.sub) + '</span>' : '') +
            '</button>' + arrow + '</div>';
        }).join('') + '</div>' + renderDetailPanel(nodes[active]);
        el.querySelectorAll('.flow-node').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Connected Infographic Timeline ---------- */
    timeline: function (el, data) {
      var active = 0;
      function draw() {
        var nodes = data.items || [];
        el.innerHTML = '<div class="ig-timeline">' + nodes.map(function (n, idx) {
          return '<button type="button" class="ig-tl-item ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '" data-step="' + esc(n.step || (idx + 1)) + '">' +
            '<div>' +
            '<div style="font-size:15.5px;font-weight:800;">' + esc(n.title) + '</div>' +
            (n.sub ? '<div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">' + esc(n.sub) + '</div>' : '') +
            '</div>' +
            (n.badge ? '<span class="pill pill-accent">' + esc(n.badge) + '</span>' : '<span style="color:var(--text-muted);font-size:12px;">展開詳情 ›</span>') +
            '</button>';
        }).join('') + '</div>' + renderDetailPanel(nodes[active]);
        el.querySelectorAll('.ig-tl-item').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Card Grid ---------- */
    grid: function (el, data) {
      var active = 0;
      function draw() {
        var nodes = data.items || [];
        el.innerHTML = '<div class="v-grid">' + nodes.map(function (n, idx) {
          return '<button type="button" class="v-grid-card ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
            (n.badge ? '<span class="v-grid-badge">' + esc(n.badge) + '</span>' : '<span></span>') +
            (n.icon ? '<span style="color:var(--ch-color);opacity:.8;">' + window.uiIcon(n.icon, 15) + '</span>' : '') +
            '</div>' +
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

    /* ---------- SVG Trapezoid Pyramid ---------- */
    pyramid: function (el, data) {
      var layers = data.layers || [];
      var active = layers.length - 1;
      function draw() {
        var W = 540, topY = 18, layerH = 58, gap = 6;
        var n = layers.length;
        var totalH = n * layerH + (n - 1) * gap + 36;
        var cx = 240;

        var polys = layers.map(function (ly, idx) {
          var y1 = topY + idx * (layerH + gap);
          var y2 = y1 + layerH;
          var wTop = 96 + (idx / n) * 290;
          var wBot = 96 + ((idx + 1) / n) * 290;
          var isAct = idx === active;
          var pts = (cx - wTop / 2) + ',' + y1 + ' ' +
                    (cx + wTop / 2) + ',' + y1 + ' ' +
                    (cx + wBot / 2) + ',' + y2 + ' ' +
                    (cx - wBot / 2) + ',' + y2;
          var opac = 0.22 + (idx / Math.max(1, n - 1)) * 0.24;
          var fill = isAct ? 'var(--ch-color)' : 'var(--ch-color)';
          var fillOp = isAct ? '0.96' : opac.toFixed(2);
          var txtColor = isAct ? '#fff' : 'var(--text)';
          var sideNote = ly.side ? '<text x="454" y="' + ((y1 + y2) / 2 + 1) + '" font-size="11.5" font-weight="700" fill="var(--text-secondary)" dominant-baseline="middle">' + esc(ly.side) + '</text>' +
            '<line x1="' + (cx + (wTop + wBot) / 4 + 8) + '" y1="' + ((y1 + y2) / 2) + '" x2="446" y2="' + ((y1 + y2) / 2) + '" stroke="var(--border-strong)" stroke-dasharray="3 3" />' : '';

          return '<g class="svg-interactive" data-idx="' + idx + '">' +
            '<polygon points="' + pts + '" fill="' + fill + '" fill-opacity="' + fillOp + '" stroke="var(--ch-color)" stroke-width="' + (isAct ? 2.4 : 1.3) + '" stroke-linejoin="round" />' +
            '<text x="' + cx + '" y="' + ((y1 + y2) / 2 - (ly.badge ? 7 : 0)) + '" text-anchor="middle" dominant-baseline="middle" font-size="14" font-weight="800" fill="' + txtColor + '">' + esc(ly.short || ly.title) + '</text>' +
            (ly.badge ? '<text x="' + cx + '" y="' + ((y1 + y2) / 2 + 11) + '" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="600" fill="' + txtColor + '" opacity="0.88">' + esc(ly.badge) + '</text>' : '') +
            sideNote +
            '</g>';
        }).join('');

        el.innerHTML = '<div class="svg-frame">' +
          '<svg viewBox="0 0 ' + W + ' ' + totalH + '" style="max-width:620px;" aria-label="金字塔圖解">' + polys + '</svg>' +
          '</div>' + renderDetailPanel(layers[active]);

        el.querySelectorAll('[data-idx]').forEach(function (node) {
          node.addEventListener('click', function () { active = Number(node.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG Radial Mind Map ---------- */
    radial: function (el, data) {
      var items = data.items || [];
      var active = 0;
      function draw() {
        var cx = 290, cy = 195, rx = 205, ry = 138;
        var count = items.length;
        var edges = [];
        var nodes = [];
        items.forEach(function (it, idx) {
          var angle = -Math.PI / 2 + (idx / count) * Math.PI * 2;
          var nx = cx + Math.cos(angle) * rx;
          var ny = cy + Math.sin(angle) * ry;
          var act = idx === active;
          var mx = (cx + nx) / 2;
          var my = (cy + ny) / 2;
          edges.push(
            '<path d="M ' + cx + ' ' + cy + ' Q ' + mx + ' ' + cy + ' ' + nx + ' ' + ny +
            '" fill="none" stroke="' + (act ? 'var(--ch-color)' : 'var(--border-strong)') +
            '" stroke-width="' + (act ? 2.8 : 1.6) + '" opacity="' + (act ? 1 : 0.65) + '" />'
          );
          nodes.push(
            '<g class="svg-interactive" data-idx="' + idx + '">' +
            '<rect x="' + (nx - 62) + '" y="' + (ny - 21) + '" width="124" height="42" rx="12" fill="' + (act ? 'var(--ch-color)' : 'var(--surface)') + '" stroke="' + (act ? 'var(--ch-color)' : 'var(--border-strong)') + '" stroke-width="' + (act ? 2.2 : 1.5) + '" />' +
            '<text x="' + nx + '" y="' + (ny + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="12.5" font-weight="700" fill="' + (act ? '#fff' : 'var(--text)') + '">' + esc(it.short || it.title) + '</text>' +
            '</g>'
          );
        });

        var hub = '<circle cx="' + cx + '" cy="' + cy + '" r="50" fill="var(--ch-soft)" stroke="var(--ch-color)" stroke-width="2.6" />' +
          '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" dominant-baseline="middle" font-size="14" font-weight="800" fill="var(--ch-color)">' + esc(data.centerTitle || '核心') + '</text>' +
          (data.centerSub ? '<text x="' + cx + '" y="' + (cy + 13) + '" text-anchor="middle" dominant-baseline="middle" font-size="10.5" font-weight="600" fill="var(--text-secondary)">' + esc(data.centerSub) + '</text>' : '');

        el.innerHTML = '<div class="svg-frame">' +
          '<svg viewBox="0 0 580 390" style="max-width:680px;" aria-label="心智放射圖">' +
          edges.join('') + nodes.join('') + hub +
          '</svg></div>' + renderDetailPanel(items[active]);

        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG Inner / Outer Rings (e.g. Risks) ---------- */
    rings: function (el, data) {
      var allItems = (data.outerItems || []).concat(data.innerItems || []);
      var active = 0;
      function draw() {
        var outer = data.outerItems || [];
        var inner = data.innerItems || [];
        var nodes = [];
        var cx = 240, cy = 190;

        outer.forEach(function (it, i) {
          var ang = -Math.PI / 2 + (i / outer.length) * Math.PI * 2;
          var x = cx + Math.cos(ang) * 145;
          var y = cy + Math.sin(ang) * 145;
          var isAct = i === active;
          nodes.push(
            '<g class="svg-interactive" data-idx="' + i + '">' +
            '<rect x="' + (x - 52) + '" y="' + (y - 19) + '" width="104" height="38" rx="11" fill="' + (isAct ? 'var(--danger)' : 'var(--surface)') + '" stroke="var(--danger)" stroke-width="2" />' +
            '<text x="' + x + '" y="' + (y + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="12.5" font-weight="800" fill="' + (isAct ? '#fff' : 'var(--text)') + '">' + esc(it.title) + '</text>' +
            '</g>'
          );
        });

        inner.forEach(function (it, i) {
          var idx = outer.length + i;
          var ang = -Math.PI / 2 + ((i + 0.5) / inner.length) * Math.PI * 2;
          var x = cx + Math.cos(ang) * 74;
          var y = cy + Math.sin(ang) * 74;
          var isAct = idx === active;
          nodes.push(
            '<g class="svg-interactive" data-idx="' + idx + '">' +
            '<rect x="' + (x - 46) + '" y="' + (y - 18) + '" width="92" height="36" rx="10" fill="' + (isAct ? 'var(--ch-color)' : 'var(--surface)') + '" stroke="var(--ch-color)" stroke-width="2" />' +
            '<text x="' + x + '" y="' + (y + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="800" fill="' + (isAct ? '#fff' : 'var(--text)') + '">' + esc(it.title) + '</text>' +
            '</g>'
          );
        });

        var svg = '<svg viewBox="0 0 480 380" style="max-width:500px;" aria-label="內外雙環風險圖">' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="172" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.6" stroke-dasharray="6 4" />' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="108" fill="var(--ch-soft)" stroke="var(--ch-color)" stroke-width="2" />' +
          '<text x="' + cx + '" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--danger)">' + esc(data.outerLabel || '外部環境') + '</text>' +
          '<text x="' + cx + '" y="' + (cy + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="11.5" font-weight="800" fill="var(--ch-color)">' + esc(data.innerLabel || '內部環境') + '</text>' +
          nodes.join('') +
          '</svg>';

        var legendBtns = allItems.map(function (it, idx) {
          var isOuter = idx < outer.length;
          return '<button type="button" class="svg-legend-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
            '<span class="pill ' + (isOuter ? 'pill-danger' : 'pill-accent') + '">' + (isOuter ? '外' : '內') + '</span>' +
            '<span><strong>' + esc(it.title) + '</strong><br><small style="color:var(--text-muted);">' + esc(it.sub || '') + '</small></span>' +
            '</button>';
        }).join('');

        el.innerHTML = '<div class="svg-split">' +
          '<div class="svg-frame">' + svg + '</div>' +
          '<div><div class="svg-legend-list">' + legendBtns + '</div>' + renderDetailPanel(allItems[active]) + '</div>' +
          '</div>';

        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Three Pillars Temple (3S etc.) ---------- */
    pillars: function (el, data) {
      var items = data.items || [];
      var active = 0;
      function draw() {
        el.innerHTML = '<div class="pillars-stage">' +
          '<div class="pillars-roof">' + esc(data.roof || '核心支柱') + '</div>' +
          '<div class="pillars-row">' +
          items.map(function (it, idx) {
            return '<button type="button" class="pillar-col ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<span class="pillar-icon">' + window.uiIcon(it.icon || 'spark', 22) + '</span>' +
              '<span class="v-grid-badge">' + esc(it.badge || '') + '</span>' +
              '<strong style="font-size:16px;">' + esc(it.title) + '</strong>' +
              '<span style="font-size:12.5px;color:var(--text-secondary);">' + esc(it.sub || '') + '</span>' +
              '</button>';
          }).join('') +
          '</div>' +
          '<div class="pillar-base">' + esc(data.base || '穩定品質 × 快速複製') + '</div>' +
          '</div>' + renderDetailPanel(items[active]);

        el.querySelectorAll('.pillar-col').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Gradient Spectrum Ruler (Payment Tools etc.) ---------- */
    spectrum: function (el, data) {
      var items = data.items || [];
      var colors = ['var(--link-1)', 'var(--link-5)', 'var(--link-0)', 'var(--link-4)', 'var(--link-2)', 'var(--link-3)'];
      var active = 0;
      function draw() {
        el.innerHTML = '<div class="spectrum-wrap">' +
          '<div class="spectrum-ends"><span>◀ ' + esc(data.leftEnd || '即時扣款') + '</span><span>' + esc(data.rightEnd || '延後付款') + ' ▶</span></div>' +
          '<div class="spectrum-rail"></div>' +
          '<div class="spectrum-cards">' +
          items.map(function (it, idx) {
            var c = colors[idx % colors.length];
            return '<button type="button" class="spectrum-stop ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '" style="--stop-color:' + c + ';">' +
              '<span style="font-size:11px;font-weight:700;color:' + c + ';">' + esc(it.badge || '') + '</span>' +
              '<strong style="font-size:13.5px;">' + esc(it.title) + '</strong>' +
              '<span style="font-size:11.5px;color:var(--text-muted);">' + esc(it.sub || '') + '</span>' +
              '</button>';
          }).join('') +
          '</div></div>' + renderDetailPanel(items[active]);

        el.querySelectorAll('.spectrum-stop').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- PK Versus Comparison ---------- */
    versus: function (el, data) {
      function sideHtml(side) {
        var tone = side.tone === 'good' ? 'is-good' : side.tone === 'bad' ? 'is-bad' : '';
        return '<div class="versus-side ' + tone + '">' +
          '<div class="versus-head"><h4>' + esc(side.title) + '</h4>' +
          (side.badge ? '<span class="pill">' + esc(side.badge) + '</span>' : '') +
          '</div>' +
          '<div class="versus-rows">' +
          (side.items || []).map(function (it) {
            return '<div class="versus-row"><strong>' + esc(it.label || it.title) + '</strong><span>' + esc(it.value || it.sub) + '</span></div>';
          }).join('') +
          '</div></div>';
      }
      el.innerHTML = '<div class="versus-wrap">' +
        sideHtml(data.left || {}) +
        '<div class="versus-mid"><span class="vs-circle">VS</span></div>' +
        sideHtml(data.right || {}) +
        '</div>' + (data.note ? renderDetailPanel(data.note) : '');
    },

    /* ---------- Legacy Balance alias (renders as sleek versus) ---------- */
    balance: function (el, data) {
      RENDERERS.versus(el, {
        left: {
          title: (data.left || {}).title,
          tone: (data.left || {}).tone,
          items: ((data.left || {}).items || []).map(function (it) { return { label: it.title, value: it.sub }; })
        },
        right: {
          title: (data.right || {}).title,
          tone: (data.right || {}).tone,
          items: ((data.right || {}).items || []).map(function (it) { return { label: it.title, value: it.sub }; })
        },
        note: data.note
      });
    },

    /* ---------- Matrix 2x2 ---------- */
    matrix2x2: function (el, data) {
      var active = 0;
      function cellBtn(c, idx, act) {
        if (!c) return '<div></div>';
        return '<button type="button" class="matrix-cell ' + (idx === act ? 'active' : '') + '" data-idx="' + idx + '">' +
          '<span class="matrix-cell-code">' + esc(c.badge || '') + '</span>' +
          '<span class="matrix-cell-title">' + esc(c.title) + '</span>' +
          (c.sub ? '<span class="matrix-cell-sub">' + esc(c.sub) + '</span>' : '') +
          '</button>';
      }
      function draw() {
        var cells = data.cells || [];
        el.innerHTML = '<div class="matrix-wrap">' +
          '<div class="matrix-corner">' + esc(data.corner || '') + '</div>' +
          '<div class="matrix-axis-col">' + esc(data.colLabels[0]) + '</div>' +
          '<div class="matrix-axis-col">' + esc(data.colLabels[1]) + '</div>' +
          '<div class="matrix-axis-row">' + esc(data.rowLabels[0]) + '</div>' +
          cellBtn(cells[0], 0, active) + cellBtn(cells[1], 1, active) +
          '<div class="matrix-axis-row">' + esc(data.rowLabels[1]) + '</div>' +
          cellBtn(cells[2], 2, active) + cellBtn(cells[3], 3, active) +
          '</div>' + renderDetailPanel(cells[active]);
        el.querySelectorAll('.matrix-cell').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG 4-Quadrant Coordinate Plane ---------- */
    quadrant: function (el, data) {
      var items = data.items || [];
      var active = 0;
      function draw() {
        var svg = '<svg viewBox="0 0 420 300" style="max-width:480px;" aria-label="四象限圖">' +
          '<rect x="44" y="24" width="166" height="118" rx="10" fill="var(--link-0)" fill-opacity="0.08" />' +
          '<rect x="216" y="24" width="166" height="118" rx="10" fill="var(--link-1)" fill-opacity="0.08" />' +
          '<rect x="44" y="148" width="166" height="118" rx="10" fill="var(--link-2)" fill-opacity="0.08" />' +
          '<rect x="216" y="148" width="166" height="118" rx="10" fill="var(--ch-color)" fill-opacity="0.09" />' +
          '<line x1="36" y1="145" x2="394" y2="145" stroke="var(--border-strong)" stroke-width="2" />' +
          '<line x1="213" y1="16" x2="213" y2="274" stroke="var(--border-strong)" stroke-width="2" />' +
          '<text x="213" y="12" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)">' + esc(data.topLabel || '') + '</text>' +
          '<text x="213" y="290" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)">' + esc(data.bottomLabel || '') + '</text>' +
          '<text x="20" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)" transform="rotate(-90 20 145)">' + esc(data.leftLabel || '') + '</text>' +
          '<text x="404" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)" transform="rotate(90 404 145)">' + esc(data.rightLabel || '') + '</text>' +
          items.map(function (it, idx) {
            var pos = [{ x: 127, y: 83 }, { x: 299, y: 83 }, { x: 127, y: 207 }, { x: 299, y: 207 }][idx] || { x: 213, y: 145 };
            var act = idx === active;
            return '<g class="svg-interactive" data-idx="' + idx + '">' +
              '<rect x="' + (pos.x - 62) + '" y="' + (pos.y - 26) + '" width="124" height="52" rx="12" fill="' + (act ? 'var(--ch-color)' : 'var(--surface)') + '" stroke="var(--ch-color)" stroke-width="' + (act ? 2.4 : 1.5) + '" />' +
              '<text x="' + pos.x + '" y="' + (pos.y - 5) + '" text-anchor="middle" dominant-baseline="middle" font-size="13" font-weight="800" fill="' + (act ? '#fff' : 'var(--text)') + '">' + esc(it.title) + '</text>' +
              '<text x="' + pos.x + '" y="' + (pos.y + 13) + '" text-anchor="middle" dominant-baseline="middle" font-size="10.5" font-weight="600" fill="' + (act ? '#fff' : 'var(--text-muted)') + '">' + esc(it.sub || '') + '</text>' +
              '</g>';
          }).join('') +
          '</svg>';

        el.innerHTML = '<div class="svg-split"><div class="svg-frame">' + svg + '</div>' +
          '<div><div class="svg-legend-list">' + items.map(function (it, idx) {
            return '<button type="button" class="svg-legend-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<span><strong>' + esc(it.title) + '</strong><br><small style="color:var(--text-muted);">' + esc(it.sub || '') + '</small></span></button>';
          }).join('') + '</div>' + renderDetailPanel(items[active]) + '</div></div>';

        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Tree ---------- */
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
          b.addEventListener('click', function () { activeBranch = Number(b.getAttribute('data-b')); activeLeaf = 0; draw(); });
        });
        el.querySelectorAll('.tree-leaf').forEach(function (b) {
          b.addEventListener('click', function () { activeLeaf = Number(b.getAttribute('data-l')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG Concentric Circles with Side Leader Lines ---------- */
    concentric: function (el, data) {
      var layers = data.layers || [];
      var active = 0;
      var palette = ['#be123c', '#e11d48', '#f43f5e', '#fb7185', '#fda4af'];
      function draw() {
        var cx = 170, cy = 175, maxR = 148;
        var step = maxR / Math.max(1, layers.length);
        var circles = [];
        var leaders = [];
        for (var i = layers.length - 1; i >= 0; i--) {
          var r = step * (i + 1);
          var isAct = i === active;
          circles.push(
            '<circle class="svg-interactive" data-idx="' + i + '" cx="' + cx + '" cy="' + cy + '" r="' + r +
            '" fill="' + (isAct ? 'var(--ch-color)' : palette[i % palette.length]) +
            '" fill-opacity="' + (isAct ? '0.9' : '0.22') +
            '" stroke="' + (isAct ? 'var(--ch-color)' : palette[i % palette.length]) +
            '" stroke-width="' + (isAct ? 2.6 : 1.4) + '" />'
          );
          var ly = 44 + i * 64;
          var anchorY = cy - r + step * 0.45;
          leaders.push(
            '<g class="svg-interactive" data-idx="' + i + '">' +
            '<circle cx="' + (cx + r * 0.35) + '" cy="' + anchorY + '" r="3.5" fill="' + (isAct ? 'var(--ch-color)' : 'var(--text-muted)') + '" />' +
            '<line x1="' + (cx + r * 0.35) + '" y1="' + anchorY + '" x2="345" y2="' + ly + '" stroke="' + (isAct ? 'var(--ch-color)' : 'var(--border-strong)') + '" stroke-width="' + (isAct ? 2 : 1.2) + '" />' +
            '<rect x="348" y="' + (ly - 17) + '" width="150" height="34" rx="9" fill="' + (isAct ? 'var(--ch-soft)' : 'var(--surface)') + '" stroke="' + (isAct ? 'var(--ch-color)' : 'var(--border)') + '" stroke-width="' + (isAct ? 1.8 : 1.2) + '" />' +
            '<text x="360" y="' + (ly + 1) + '" dominant-baseline="middle" font-size="12.5" font-weight="700" fill="' + (isAct ? 'var(--ch-color)' : 'var(--text)') + '">' + esc((layers[i].badge || '') + ' ' + (layers[i].short || layers[i].title)) + '</text>' +
            '</g>'
          );
        }

        el.innerHTML = '<div class="svg-frame">' +
          '<svg viewBox="0 0 515 350" style="max-width:600px;" aria-label="同心圓層次圖">' +
          circles.join('') + leaders.join('') +
          '</svg></div>' + renderDetailPanel(layers[active]);

        el.querySelectorAll('[data-idx]').forEach(function (node) {
          node.addEventListener('click', function () { active = Number(node.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG Venn ---------- */
    venn: function (el, data) {
      var active = 2;
      function draw() {
        var items = data.items || [];
        var lFill = active === 0 ? 'var(--ch-color)' : 'var(--link-0)';
        var rFill = active === 1 ? 'var(--ch-color)' : 'var(--link-1)';
        var svg = '<svg viewBox="0 0 380 220" aria-label="交集圖">' +
          '<circle class="svg-interactive" data-idx="0" cx="140" cy="110" r="88" fill="' + lFill + '" fill-opacity="' + (active === 0 ? '0.42' : '0.18') + '" stroke="' + lFill + '" stroke-width="2.2" />' +
          '<circle class="svg-interactive" data-idx="1" cx="240" cy="110" r="88" fill="' + rFill + '" fill-opacity="' + (active === 1 ? '0.42' : '0.18') + '" stroke="' + rFill + '" stroke-width="2.2" />' +
          '<ellipse class="svg-interactive" data-idx="2" cx="190" cy="110" rx="36" ry="70" fill="var(--ch-color)" fill-opacity="' + (active === 2 ? '0.62' : '0.2') + '" />' +
          '<text x="102" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">' + esc(items[0].short || items[0].title) + '</text>' +
          '<text x="278" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">' + esc(items[1].short || items[1].title) + '</text>' +
          '<text x="190" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="' + (active === 2 ? '#fff' : 'var(--text)') + '">' + esc(items[2].short || items[2].title) + '</text>' +
          '</svg>';

        el.innerHTML = '<div class="svg-split"><div class="svg-frame">' + svg + '</div>' +
          '<div><div class="svg-legend-list">' + items.map(function (it, idx) {
            return '<button type="button" class="svg-legend-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '"><strong>' + esc(it.title) + '</strong></button>';
          }).join('') + '</div>' + renderDetailPanel(items[active]) + '</div></div>';
        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG Triangle ---------- */
    triangle: function (el, data) {
      var active = 0;
      function draw() {
        var pts = data.items || [];
        var coords = [{ x: 190, y: 42 }, { x: 70, y: 215 }, { x: 310, y: 215 }];
        var edgeLabels = data.edges || [];
        var svg = '<svg viewBox="0 0 380 260" aria-label="三角關係圖">' +
          '<polygon points="190,48 72,212 308,212" fill="var(--ch-soft)" stroke="var(--ch-color)" stroke-width="2.4" />' +
          (edgeLabels[0] ? '<text x="115" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)">' + esc(edgeLabels[0]) + '</text>' : '') +
          (edgeLabels[1] ? '<text x="265" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)">' + esc(edgeLabels[1]) + '</text>' : '') +
          (edgeLabels[2] ? '<text x="190" y="234" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)">' + esc(edgeLabels[2]) + '</text>' : '') +
          pts.map(function (pt, idx) {
            var c = coords[idx], act = idx === active;
            return '<g class="svg-interactive" data-idx="' + idx + '">' +
              '<rect x="' + (c.x - 60) + '" y="' + (c.y - 20) + '" width="120" height="40" rx="12" fill="' + (act ? 'var(--ch-color)' : 'var(--surface)') + '" stroke="var(--ch-color)" stroke-width="2" />' +
              '<text x="' + c.x + '" y="' + (c.y + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="13" font-weight="800" fill="' + (act ? '#fff' : 'var(--text)') + '">' + esc(pt.short || pt.title) + '</text></g>';
          }).join('') +
          (data.center ? '<text x="190" y="156" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ch-color)">' + esc(data.center) + '</text>' : '') +
          '</svg>';

        el.innerHTML = '<div class="svg-split"><div class="svg-frame">' + svg + '</div>' +
          '<div><div class="svg-legend-list">' + pts.map(function (it, idx) {
            return '<button type="button" class="svg-legend-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '"><strong>' + esc(it.title) + '</strong></button>';
          }).join('') + '</div>' + renderDetailPanel(pts[active]) + '</div></div>';
        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Retail Compare Matrix + Price Ladder ---------- */
    compare: function (el, data) {
      var entities = data.entities || [];
      var selected = entities.slice(0, 3).map(function (e) { return e.id; });
      function draw() {
        var shown = entities.filter(function (e) { return selected.indexOf(e.id) >= 0; });
        var chips = entities.map(function (e) {
          var on = selected.indexOf(e.id) >= 0;
          return '<button type="button" class="compare-chip ' + (on ? 'active' : '') + '" data-id="' + esc(e.id) + '">' + esc(e.name) + '</button>';
        }).join('');
        var head = '<thead><tr><th>比較項目</th>' + shown.map(function (e) { return '<th>' + esc(e.name) + '</th>'; }).join('') + '</tr></thead>';
        var body = '<tbody>' + (data.rows || []).map(function (row) {
          return '<tr><th>' + esc(row.label) + '</th>' + shown.map(function (e) {
            var val = e.values[row.key];
            if (row.type === 'meter') {
              return '<td>' + meterHtml(val, 5) + '<small style="color:var(--text-muted);">' + esc(e.values[row.key + 'Label'] || '') + '</small></td>';
            }
            return '<td>' + esc(val) + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody>';

        var ladder = '<div style="margin-top:14px;padding:12px 14px;border-radius:12px;background:var(--surface-muted);border:1px solid var(--border);display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:13px;">' +
          '<span class="pill pill-accent">同商品價格帶</span>' +
          '<strong style="color:var(--danger);">便利商店（高）</strong><span>›</span>' +
          '<strong style="color:var(--warning);">超級市場（中）</strong><span>›</span>' +
          '<strong style="color:var(--success);">量販店（低・大包裝）</strong></div>';

        el.innerHTML = '<div style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px;">自由勾選並排比較（最少 1 項）：</div>' +
          '<div class="compare-picker">' + chips + '</div>' +
          '<div class="compare-table-wrap"><table class="compare-table">' + head + body + '</table></div>' +
          ladder +
          (data.note ? renderDetailPanel(data.note) : '');

        el.querySelectorAll('.compare-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-id');
            var idx = selected.indexOf(id);
            if (idx >= 0) { if (selected.length > 1) selected.splice(idx, 1); } else { selected.push(id); }
            draw();
          });
        });
      }
      draw();
    },

    /* ---------- Ownership Split Bars (CH5) ---------- */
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
              bars + '</button>';
          }).join('') + '</div>' + renderDetailPanel(items[active]);

        el.querySelectorAll('.split-card').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Five Flows Pipeline (CH3) ---------- */
    pipeline5: function (el, data) {
      var lanes = data.lanes || [];
      var active = 0;
      function draw() {
        var cur = lanes[active];
        var subCards = (cur.nodes || []).map(function (n) {
          return '<div class="tree-leaf" style="cursor:default;">' +
            (n.badge ? '<div class="v-grid-badge" style="color:' + esc(cur.color) + ';margin-bottom:3px;">' + esc(n.badge) + '</div>' : '') +
            '<div class="tree-leaf-title">' + esc(n.title) + '</div>' +
            '<div class="tree-leaf-meta">' + esc(n.desc) + '</div></div>';
        }).join('');

        el.innerHTML = '<div class="pipeline5-lanes">' + lanes.map(function (ln, idx) {
          return '<button type="button" class="lane-btn ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '" style="--lane-color:' + esc(ln.color) + ';">' +
            '<span class="lane-stripe"></span>' +
            (ln.icon ? '<span style="color:' + esc(ln.color) + ';">' + window.uiIcon(ln.icon, 20) + '</span>' : '') +
            '<strong style="font-size:15px;">' + esc(ln.title) + '</strong>' +
            '<span style="font-size:11.5px;color:var(--text-muted);">' + esc(ln.sub) + '</span>' +
            '</button>';
        }).join('') + '</div>' +
          '<div class="detail-panel" style="border-left:4px solid ' + esc(cur.color) + ';">' +
          '<div class="detail-panel-head">' +
          '<span class="pill" style="background:' + esc(cur.color) + '22;color:' + esc(cur.color) + ';">' + esc(cur.sub) + '</span>' +
          '<h4 style="color:' + esc(cur.color) + ';">' + esc(cur.title) + '</h4></div>' +
          '<p>' + esc(cur.desc) + '</p>' +
          '<div class="tree-children" style="margin-top:12px;">' + subCards + '</div></div>';

        el.querySelectorAll('.lane-btn').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG Channel Length x Density Map (CH6) ---------- */
    channelMap: function (el, data) {
      var densities = data.densities || [];
      var active = 0;
      function dotGrid(count, color) {
        var dots = [];
        for (var i = 0; i < 12; i++) {
          var on = i < count;
          var x = 18 + (i % 6) * 22;
          var y = 18 + Math.floor(i / 6) * 22;
          dots.push('<circle cx="' + x + '" cy="' + y + '" r="' + (on ? 6 : 4) + '" fill="' + (on ? color : 'var(--border)') + '" />');
        }
        return '<svg viewBox="0 0 148 58" style="max-width:160px;">' + dots.join('') + '</svg>';
      }
      function draw() {
        var cur = densities[active];
        var lengths = '<div class="flow-track" style="margin-bottom:16px;">' +
          '<div class="flow-step"><div class="flow-node active" style="cursor:default;"><span class="flow-node-idx">零階通路</span><span class="flow-node-title">製造商 → 消費者</span><span class="flow-node-sub">直銷・生鮮・高單價</span></div></div>' +
          '<div class="flow-step"><div class="flow-node" style="cursor:default;"><span class="flow-node-idx">一階通路</span><span class="flow-node-title">製造 → 零售 → 消費</span><span class="flow-node-sub">大型量販・超商直採</span></div></div>' +
          '<div class="flow-step"><div class="flow-node" style="cursor:default;"><span class="flow-node-idx">二階通路</span><span class="flow-node-title">製 → 批 → 零 → 消費</span><span class="flow-node-sub">日用品・一般民生品</span></div></div>' +
          '</div>';
        el.innerHTML = lengths +
          '<div class="v-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));">' +
          densities.map(function (d, idx) {
            return '<button type="button" class="v-grid-card ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<span class="v-grid-badge">' + esc(d.badge) + '</span>' +
              '<span class="v-grid-title">' + esc(d.title) + '</span>' +
              '<div style="margin:6px 0;">' + dotGrid(d.dots, idx === active ? 'var(--ch-color)' : 'var(--link-0)') + '</div>' +
              '<span class="v-grid-sub">' + esc(d.sub) + '</span></button>';
          }).join('') + '</div>' + renderDetailPanel(cur);

        el.querySelectorAll('.v-grid-card').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG PLC Dual-Curve with Loss Shading & Peak Dots ---------- */
    plc: function (el, data) {
      var stages = data.stages || [];
      var active = 1;
      function draw() {
        var cur = stages[active];
        var bands = stages.map(function (st, idx) {
          var x = 40 + idx * 130;
          var isAct = idx === active;
          return '<g class="svg-interactive" data-idx="' + idx + '">' +
            '<rect x="' + x + '" y="20" width="130" height="202" fill="' + (isAct ? 'var(--ch-soft)' : 'transparent') + '" stroke="var(--border)" stroke-dasharray="' + (idx === 0 ? '0' : '4 4') + '" />' +
            '<text x="' + (x + 65) + '" y="38" text-anchor="middle" font-size="13.5" font-weight="800" fill="' + (isAct ? 'var(--ch-color)' : 'var(--text-secondary)') + '">' + esc(st.title) + '</text></g>';
        }).join('');

        var svg = '<svg viewBox="0 0 600 250" aria-label="產品生命週期曲線圖">' +
          bands +
          // Loss shading below zero line
          '<rect x="40" y="175" width="132" height="44" fill="var(--danger-soft)" />' +
          '<text x="106" y="211" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger)">常見虧損區</text>' +
          '<line x1="40" y1="175" x2="560" y2="175" stroke="var(--border-strong)" stroke-width="1.8" />' +
          '<line x1="40" y1="20" x2="40" y2="222" stroke="var(--border-strong)" stroke-width="1.8" />' +
          '<text x="32" y="178" text-anchor="end" font-size="11" fill="var(--text-muted)">0</text>' +
          '<text x="16" y="122" text-anchor="middle" font-size="11" fill="var(--text-muted)" transform="rotate(-90 16 122)">銷售額 / 利潤</text>' +
          '<text x="560" y="240" text-anchor="end" font-size="11" fill="var(--text-muted)">時間 →</text>' +
          '<path d="M 45 170 C 120 164, 175 130, 220 96 C 280 54, 340 48, 395 52 C 455 56, 510 106, 555 138" fill="none" stroke="var(--link-0)" stroke-width="3.2" stroke-linecap="round" />' +
          '<path d="M 45 190 C 90 212, 130 208, 170 175 C 215 138, 255 104, 300 106 C 350 108, 415 136, 480 156 C 515 166, 540 172, 555 175" fill="none" stroke="var(--ch-color)" stroke-width="3" stroke-dasharray="7 4" stroke-linecap="round" />' +
          // Peak markers
          '<circle cx="296" cy="106" r="5" fill="var(--ch-color)" />' +
          '<text x="296" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ch-color)">利潤高峰</text>' +
          '<circle cx="388" cy="52" r="5" fill="var(--link-0)" />' +
          '<text x="388" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--link-0)">銷量高峰</text>' +
          '<line x1="392" y1="234" x2="417" y2="234" stroke="var(--link-0)" stroke-width="3" />' +
          '<text x="423" y="238" font-size="11.5" fill="var(--text-secondary)">銷售曲線</text>' +
          '<line x1="482" y1="234" x2="507" y2="234" stroke="var(--ch-color)" stroke-width="3" stroke-dasharray="5 3" />' +
          '<text x="513" y="238" font-size="11.5" fill="var(--text-secondary)">利潤曲線</text>' +
          '</svg>';

        var btns = stages.map(function (st, idx) {
          return '<button type="button" class="tree-tab ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' + esc(st.title) + '</button>';
        }).join('');
        var stats = (cur.stats || []).map(function (s) {
          return '<div class="plc-stat-box"><div class="k">' + esc(s.k) + '</div><div class="v">' + esc(s.v) + '</div></div>';
        }).join('');

        el.innerHTML = '<div class="plc-controls">' + btns + '</div>' +
          '<div class="svg-frame">' + svg + '</div>' +
          '<div class="plc-stats-grid">' + stats + '</div>' + renderDetailPanel(cur);
        el.querySelectorAll('[data-idx]').forEach(function (n) {
          n.addEventListener('click', function () { active = Number(n.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- SVG STP Funnel + P->S Node Maps ---------- */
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
          var hi = (type === 'undiff') || (type === 'diff' && (idx === 0 || idx === 1 || idx === 5)) || (type === 'conc' && idx === 4);
          return '<rect x="' + (s.x - 18) + '" y="' + (s.y - 6) + '" width="36" height="36" rx="8" fill="' + (hi ? 'var(--ch-soft)' : 'var(--surface)') + '" stroke="' + (hi ? 'var(--ch-color)' : 'var(--border-strong)') + '" stroke-width="1.6" />' +
            '<text x="' + s.x + '" y="' + (s.y + 13) + '" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="var(--text)">' + s.label + '</text>';
        }).join('');
        return '<svg viewBox="0 0 286 122">' + edges.join('') + pNodes + sNodes + '</svg>';
      }
      function draw() {
        var cur = strategies[active];
        el.innerHTML = '<div class="flow-track" style="margin-bottom:16px;">' +
          '<div class="flow-step"><div class="flow-node active" style="cursor:default;"><span class="flow-node-idx">S</span><span class="flow-node-title">市場區隔</span><span class="flow-node-sub">Segmentation</span></div><span class="flow-arrow">➜</span></div>' +
          '<div class="flow-step"><div class="flow-node active" style="cursor:default;"><span class="flow-node-idx">T</span><span class="flow-node-title">目標市場選擇</span><span class="flow-node-sub">Targeting</span></div><span class="flow-arrow">➜</span></div>' +
          '<div class="flow-step"><div class="flow-node active" style="cursor:default;"><span class="flow-node-idx">P</span><span class="flow-node-title">市場定位</span><span class="flow-node-sub">Positioning</span></div></div>' +
          '</div>' +
          '<div class="v-grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));">' +
          strategies.map(function (st, idx) {
            return '<button type="button" class="v-grid-card ' + (idx === active ? 'active' : '') + '" data-idx="' + idx + '">' +
              '<span class="v-grid-badge">' + esc(st.alias) + '</span>' +
              '<span class="v-grid-title">' + esc(st.title) + '</span>' +
              '<div style="margin-top:6px;">' + makeMiniSvg(st.svgType) + '</div></button>';
          }).join('') + '</div>' + renderDetailPanel(cur);
        el.querySelectorAll('.v-grid-card').forEach(function (b) {
          b.addEventListener('click', function () { active = Number(b.getAttribute('data-idx')); draw(); });
        });
      }
      draw();
    },

    /* ---------- Diff-Highlight Comparison Table (Beats static PDF!) ---------- */
    diffTable: function (el, data) {
      // data = { tables: [{ title, badge, cols: [{id,label}], rows: [{label, values: {colId: str|{text,tone,sub}}}] }], note }
      var tables = data.tables || [data];
      var diffOnly = false;
      var blurMode = false;
      var cardView = false;
      var filterQuery = '';

      // Track selected columns and Excel-style sort state per table
      var colSelections = tables.map(function (t) {
        return (t.cols || []).map(function (c) { return c.id; });
      });
      var sortStates = tables.map(function () {
        return { col: null, dir: 0 }; // col: '__label__' | colId, dir: 0 (orig) | 1 (asc) | -1 (desc)
      });

      var hasSearchable = tables.some(function (t) { return (t.rows || []).length >= 4; });

      function formatCell(val) {
        if (val == null) return '<span class="dt-cell-inner">—</span>';
        if (typeof val === 'string') return '<span class="dt-cell-inner">' + esc(val) + '</span>';
        var pill = val.tone
          ? '<span class="hl-pill hl-' + esc(val.tone) + '">' + esc(val.text) + '</span>'
          : '<strong>' + esc(val.text) + '</strong>';
        var sub = val.sub ? '<div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">' + esc(val.sub) + '</div>' : '';
        return '<span class="dt-cell-inner">' + pill + sub + '</span>';
      }

      function cellSignature(val) {
        if (val == null) return '';
        if (typeof val === 'string') return val;
        return val.text || '';
      }

      function compareText(a, b, dir) {
        var ae = !a || a === '—';
        var be = !b || b === '—';
        if (ae && be) return 0;
        if (ae) return 1; // push blanks to bottom like Excel
        if (be) return -1;
        return String(a).localeCompare(String(b), 'zh-Hant', { numeric: true }) * dir;
      }

      function getProcessedRows(tbl, tIdx, shownCols) {
        var q = filterQuery.trim().toLowerCase();
        var rows = (tbl.rows || []).slice();
        if (q) {
          rows = rows.filter(function (row) {
            if (String(row.label || '').toLowerCase().indexOf(q) >= 0) return true;
            return shownCols.some(function (c) {
              var v = row.values[c.id];
              var txt = (cellSignature(v) + ' ' + (v && v.sub ? v.sub : '')).toLowerCase();
              return txt.indexOf(q) >= 0;
            });
          });
        }
        var st = sortStates[tIdx];
        if (st && st.col && st.dir !== 0) {
          rows.sort(function (r1, r2) {
            var v1 = st.col === '__label__' ? (r1.label || '') : cellSignature(r1.values[st.col]);
            var v2 = st.col === '__label__' ? (r2.label || '') : cellSignature(r2.values[st.col]);
            return compareText(v1, v2, st.dir);
          });
        }
        return rows;
      }

      function sortArrow(st, key) {
        if (st.col !== key || st.dir === 0) return '<span class="dt-sort-ico" aria-hidden="true">⇅</span>';
        return st.dir === 1
          ? '<span class="dt-sort-ico active" aria-hidden="true">▲</span>'
          : '<span class="dt-sort-ico active" aria-hidden="true">▼</span>';
      }

      function sortAria(st, key) {
        if (st.col !== key || st.dir === 0) return 'none';
        return st.dir === 1 ? 'ascending' : 'descending';
      }

      function buildTablesHtml() {
        return tables.map(function (tbl, tIdx) {
          var selIds = colSelections[tIdx];
          var shownCols = (tbl.cols || []).filter(function (c) { return selIds.indexOf(c.id) >= 0; });
          var st = sortStates[tIdx];
          var isSorted = st.col && st.dir !== 0;

          var chips = (tbl.cols || []).length > 2
            ? '<div class="dt-chips" style="margin-bottom:8px;">' + tbl.cols.map(function (c) {
                var on = selIds.indexOf(c.id) >= 0;
                return '<button type="button" class="compare-chip ' + (on ? 'active' : '') + '" data-t="' + tIdx + '" data-col="' + esc(c.id) + '">' + esc(c.label) + '</button>';
              }).join('') + '</div>'
            : '';

          var head = '<thead><tr>' +
            '<th aria-sort="' + sortAria(st, '__label__') + '"><button type="button" class="dt-sort-btn ' + (st.col === '__label__' && st.dir !== 0 ? 'is-sorted' : '') + '" data-sort-t="' + tIdx + '" data-sort-col="__label__"><span>' + esc(tbl.rowHead || '比較項目') + '</span>' + sortArrow(st, '__label__') + '</button></th>' +
            shownCols.map(function (c) {
              var cls = st.col === c.id && st.dir !== 0 ? 'is-sorted' : '';
              return '<th aria-sort="' + sortAria(st, c.id) + '"><button type="button" class="dt-sort-btn ' + cls + '" data-sort-t="' + tIdx + '" data-sort-col="' + esc(c.id) + '"><span>' + esc(c.label) + (c.sub ? '<span class="dt-th-sub">' + esc(c.sub) + '</span>' : '') + '</span>' + sortArrow(st, c.id) + '</button></th>';
            }).join('') +
            '</tr></thead>';

          var rows = getProcessedRows(tbl, tIdx, shownCols);
          var bodyRows = rows.length
            ? rows.map(function (row) {
                var sigs = shownCols.map(function (c) { return cellSignature(row.values[c.id]); });
                var uniq = {};
                sigs.forEach(function (s) { uniq[s] = true; });
                var isDiff = Object.keys(uniq).length > 1;
                var rowCls = isDiff ? 'is-diff' : 'is-same';
                var diffBadge = (diffOnly && isDiff && shownCols.length >= 2) ? '<span class="dt-diff-mark">異</span>' : '';
                var cells = shownCols.map(function (c) {
                  var blurCls = blurMode ? 'dt-cell-blur' : '';
                  var cleanLbl = String(c.label || '').replace(/\s*[✓✕]\s*/g, '').trim();
                  var valObj = row.values[c.id];
                  var cellTone = valObj && typeof valObj === 'object' ? (valObj.tone || '') : '';
                  var toneCls = cellTone === 'green' ? ' dt-tone-green' : (cellTone === 'red' ? ' dt-tone-red' : '');
                  return '<td class="' + blurCls + toneCls + '" data-label="' + esc(cleanLbl) + '">' + formatCell(valObj) + '</td>';
                }).join('');
                return '<tr class="' + rowCls + '"><th>' + esc(row.label) + diffBadge + '</th>' + cells + '</tr>';
              }).join('')
            : '<tr class="dt-empty-row"><td colspan="' + (shownCols.length + 1) + '">沒有符合「' + esc(filterQuery) + '」的資料列</td></tr>';

          var titleBar = (tbl.title || isSorted)
            ? '<div class="dt-section-title"><span>' + esc(tbl.title || '') + '</span>' +
              (tbl.badge ? '<span class="pill pill-accent">' + esc(tbl.badge) + '</span>' : '') +
              (isSorted ? '<button type="button" class="dt-reset-sort" data-reset-t="' + tIdx + '">還原排序</button>' : '') +
              '</div>'
            : '';

          return titleBar +
            chips +
            '<div class="dt-scroll ' + (diffOnly ? 'diff-only' : '') + (cardView ? ' is-cards' : '') + '"><table class="dt-table' + (cardView ? ' as-cards' : '') + '">' + head + '<tbody>' + bodyRows + '</tbody></table></div>' +
            (tbl.note ? '<div class="sheet-callout">' + esc(tbl.note) + '</div>' : '');
        }).join('');
      }

      function bindTableEvents(root) {
        root.querySelectorAll('.compare-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var tIdx = Number(btn.getAttribute('data-t'));
            var cid = btn.getAttribute('data-col');
            var arr = colSelections[tIdx];
            var i = arr.indexOf(cid);
            if (i >= 0) {
              if (arr.length > 2) {
                arr.splice(i, 1);
                if (sortStates[tIdx].col === cid) sortStates[tIdx] = { col: null, dir: 0 };
              }
            } else {
              arr.push(cid);
            }
            updateTables();
          });
        });
        root.querySelectorAll('[data-sort-col]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var tIdx = Number(btn.getAttribute('data-sort-t'));
            var col = btn.getAttribute('data-sort-col');
            var st = sortStates[tIdx];
            if (st.col !== col) {
              sortStates[tIdx] = { col: col, dir: 1 };
            } else if (st.dir === 1) {
              sortStates[tIdx] = { col: col, dir: -1 };
            } else {
              sortStates[tIdx] = { col: null, dir: 0 };
            }
            updateTables();
          });
        });
        root.querySelectorAll('[data-reset-t]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var tIdx = Number(btn.getAttribute('data-reset-t'));
            sortStates[tIdx] = { col: null, dir: 0 };
            updateTables();
          });
        });
        root.querySelectorAll('.dt-cell-blur').forEach(function (td) {
          td.addEventListener('click', function () { td.classList.toggle('revealed'); });
        });
      }

      function updateTables() {
        var wrap = el.querySelector('.js-dt-tables');
        if (!wrap) return;
        wrap.innerHTML = buildTablesHtml();
        bindTableEvents(wrap);
      }

      function init() {
        var searchBox = hasSearchable
          ? '<div class="dt-filter-box">' +
            '<input type="search" class="dt-filter-input js-dt-filter" placeholder="篩選關鍵字…" aria-label="篩選表格列" value="' + esc(filterQuery) + '" />' +
            '</div>'
          : '';

        var topToggles =
          '<div class="dt-toolbar">' +
          searchBox +
          '<div class="dt-toggles">' +
          '<button type="button" class="dt-toggle-btn ' + (cardView ? 'active' : '') + ' js-view-toggle">' +
          (cardView ? '表格' : '卡片') + '</button>' +
          '<button type="button" class="dt-toggle-btn ' + (diffOnly ? 'active' : '') + ' js-diff-toggle">' +
          (diffOnly ? '✓ 只看差異' : '凸顯差異') + '</button>' +
          '<button type="button" class="dt-toggle-btn ' + (blurMode ? 'active' : '') + ' js-blur-toggle">' +
          (blurMode ? '✓ 遮字背誦中' : '遮字背誦') + '</button>' +
          '</div></div>';

        el.innerHTML = topToggles + '<div class="js-dt-tables">' + buildTablesHtml() + '</div>' + (data.note ? renderDetailPanel(data.note) : '');
        bindTableEvents(el.querySelector('.js-dt-tables'));

        el.querySelector('.js-view-toggle').addEventListener('click', function () {
          cardView = !cardView;
          this.classList.toggle('active', cardView);
          this.textContent = cardView ? '表格' : '卡片';
          updateTables();
        });
        el.querySelector('.js-diff-toggle').addEventListener('click', function () {
          diffOnly = !diffOnly;
          this.classList.toggle('active', diffOnly);
          this.textContent = diffOnly ? '✓ 只看差異' : '凸顯差異';
          updateTables();
        });
        el.querySelector('.js-blur-toggle').addEventListener('click', function () {
          blurMode = !blurMode;
          this.classList.toggle('active', blurMode);
          this.textContent = blurMode ? '✓ 遮字背誦中' : '遮字背誦';
          updateTables();
        });

        var inp = el.querySelector('.js-dt-filter');
        if (inp) {
          inp.addEventListener('input', function () {
            filterQuery = inp.value;
            updateTables();
          });
        }
      }
      init();
    },

    /* ---------- Side-by-Side Route Flow Cards (e.g. 過境 vs 轉口, BOT) ---------- */
    routeCompare: function (el, data) {
      var routes = data.routes || [];
      var cards = routes.map(function (r) {
        var steps = (r.steps || []).map(function (st, idx) {
          var arrow = idx < r.steps.length - 1 ? '<span class="route-arrow">➜</span>' : '';
          return '<span class="route-stop ' + (st.key ? 'is-key' : '') + '">' + esc(st.text) + '</span>' + arrow;
        }).join('');
        return '<div class="route-card" style="--r-color:' + esc(r.color || 'var(--ch-color)') + ';">' +
          '<div class="route-card-head"><h4>' + esc(r.title) + '</h4>' +
          (r.badge ? '<span class="hl-pill hl-' + esc(r.tone || 'blue') + '">' + esc(r.badge) + '</span>' : '') +
          '</div>' +
          '<div class="route-chain">' + steps + '</div>' +
          (r.note ? '<div class="route-note">' + esc(r.note) + '</div>' : '') +
          '</div>';
      }).join('');

      el.innerHTML = '<div class="route-grid">' + cards + '</div>' +
        (data.extraTable ? '<div class="js-extra-table" style="margin-top:18px;"></div>' : '') +
        (data.note ? renderDetailPanel(data.note) : '');

      if (data.extraTable) {
        RENDERERS.diffTable(el.querySelector('.js-extra-table'), { tables: [data.extraTable] });
      }
    },

    /* ---------- All-Visible Mind/Classification Tree (supports 3+ levels!) ---------- */
    mindTree: function (el, data) {
      function renderNodeList(nodes, depth) {
        return '<ul class="mt-list mt-depth-' + depth + '">' + (nodes || []).map(function (n) {
          var tone = esc(n.tone || 'blue');
          var chips = (n.tags || []).length
            ? '<div class="mt-tags">' + n.tags.map(function (tg) {
                return '<span class="mt-tag">' + esc(tg) + '</span>';
              }).join('') + '</div>'
            : '';
          var children = (n.children || []).length ? renderNodeList(n.children, depth + 1) : '';
          return '<li class="mt-item">' +
            '<div class="mt-node mt-tone-' + tone + '">' +
            '<div class="mt-node-head">' +
            '<strong>' + esc(n.title) + '</strong>' +
            (n.badge ? '<span class="hl-pill hl-' + tone + '">' + esc(n.badge) + '</span>' : '') +
            '</div>' +
            (n.desc ? '<div class="mt-desc">' + esc(n.desc) + '</div>' : '') +
            (n.example ? '<div class="mt-ex">例：' + esc(n.example) + '</div>' : '') +
            chips +
            '</div>' +
            children +
            '</li>';
        }).join('') + '</ul>';
      }

      var rootHtml = data.root
        ? '<div class="mt-root"><span>' + esc(data.root) + '</span>' +
          (data.rootSub ? '<small>' + esc(data.rootSub) + '</small>' : '') + '</div>'
        : '';

      var branches = (data.branches || []).map(function (br) {
        var tone = esc(br.tone || 'blue');
        return '<section class="mt-branch mt-tone-' + tone + '">' +
          '<div class="mt-branch-head">' +
          '<div class="mt-branch-title">' + esc(br.title) + '</div>' +
          (br.badge ? '<span class="hl-pill hl-' + tone + '">' + esc(br.badge) + '</span>' : '') +
          (br.sub ? '<span class="mt-branch-sub">' + esc(br.sub) + '</span>' : '') +
          '</div>' +
          renderNodeList(br.children, 1) +
          (br.note ? '<div class="mt-branch-note">' + esc(br.note) + '</div>' : '') +
          '</section>';
      }).join('');

      var noteHtml = data.note ? '<div class="sheet-callout" style="margin-top:12px;">' + esc(data.note) + '</div>' : '';
      el.innerHTML = '<div class="mt-wrap">' + rootHtml +
        '<div class="mt-branches cols-' + Math.min(3, Math.max(1, (data.branches || []).length)) + '">' + branches + '</div>' +
        noteHtml + '</div>';
    },

    /* ---------- All-Visible Step Timeline (Horizontal/Vertical Stages) ---------- */
    stepTimeline: function (el, data) {
      var stages = data.stages || [];
      var html = stages.map(function (st, idx) {
        var tone = esc(st.tone || 'blue');
        var subGroups = (st.groups || []).length
          ? st.groups.map(function (g) {
              return '<div class="stl-subgroup">' +
                '<div class="stl-subhead">' + esc(g.title) + '</div>' +
                '<ul class="stl-bullets">' + (g.points || []).map(function (p) {
                  return '<li>' + esc(p) + '</li>';
                }).join('') + '</ul></div>';
            }).join('')
          : '<ul class="stl-bullets">' + (st.points || []).map(function (p) {
              return '<li>' + esc(p) + '</li>';
            }).join('') + '</ul>';

        return '<article class="stl-step mt-tone-' + tone + '">' +
          '<div class="stl-marker">' +
          '<span class="stl-num">' + esc(st.step || String(idx + 1)) + '</span>' +
          (idx < stages.length - 1 ? '<span class="stl-rail" aria-hidden="true"></span>' : '') +
          '</div>' +
          '<div class="stl-card">' +
          '<div class="stl-card-head">' +
          '<div><h3>' + esc(st.title) + '</h3>' +
          (st.time ? '<span class="stl-time">' + esc(st.time) + '</span>' : '') + '</div>' +
          (st.goal ? '<span class="hl-pill hl-' + tone + '">' + esc(st.goal) + '</span>' : '') +
          '</div>' +
          subGroups +
          (st.example ? '<div class="mt-ex" style="margin-top:8px;">例：' + esc(st.example) + '</div>' : '') +
          '</div></article>';
      }).join('');

      var noteHtml = data.note ? '<div class="sheet-callout" style="margin-top:10px;">' + esc(data.note) + '</div>' : '';
      el.innerHTML = '<div class="stl-wrap">' + html + noteHtml + '</div>';
    },

    /* ---------- All-Visible 2x2 Quadrant Matrix ---------- */
    quadGrid: function (el, data) {
      var cells = data.cells || [];
      var xLabels = data.xLabels || [];
      var yLabels = data.yLabels || [];
      var topAxis = xLabels.length === 2
        ? '<div class="qg-axis-row"><div class="qg-corner"></div>' +
          '<div class="qg-x">' + esc(xLabels[0]) + '</div>' +
          '<div class="qg-x">' + esc(xLabels[1]) + '</div></div>'
        : '';

      function renderCell(c) {
        var tone = esc(c.tone || 'blue');
        var items = (c.items || []).length
          ? '<ul class="stl-bullets">' + c.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>'
          : '';
        return '<div class="qg-cell mt-tone-' + tone + '">' +
          '<div class="qg-cell-head">' +
          (c.code ? '<span class="hl-pill hl-' + tone + '">' + esc(c.code) + '</span>' : '') +
          '<strong>' + esc(c.title) + '</strong>' +
          '</div>' +
          (c.desc ? '<p class="qg-desc">' + esc(c.desc) + '</p>' : '') +
          items +
          (c.example ? '<div class="mt-ex" style="margin-top:6px;">例：' + esc(c.example) + '</div>' : '') +
          '</div>';
      }

      var rowsHtml = '';
      if (yLabels.length === 2 && cells.length === 4) {
        rowsHtml =
          '<div class="qg-row"><div class="qg-y">' + esc(yLabels[0]) + '</div>' + renderCell(cells[0]) + renderCell(cells[1]) + '</div>' +
          '<div class="qg-row"><div class="qg-y">' + esc(yLabels[1]) + '</div>' + renderCell(cells[2]) + renderCell(cells[3]) + '</div>';
      } else {
        rowsHtml = '<div class="qg-plain cols-' + Math.min(2, Math.max(1, cells.length)) + '">' + cells.map(renderCell).join('') + '</div>';
      }
      var noteHtml = data.note ? '<div class="sheet-callout" style="margin-top:10px;">' + esc(data.note) + '</div>' : '';
      el.innerHTML = '<div class="qg-wrap">' + topAxis + rowsHtml + noteHtml + '</div>';
    },

    /* ---------- All-Visible Visual Relationship / Flow Band ---------- */
    flowBand: function (el, data) {
      var lanes = data.lanes || [];
      var lanesHtml = lanes.map(function (ln) {
        var tone = esc(ln.tone || 'blue');
        var steps = (ln.nodes || []).map(function (nd, i) {
          var arrow = '';
          if (i < ln.nodes.length - 1) {
            var dir = nd.arrowDir === 'both' ? '⇄' : (nd.arrowDir === 'left' ? '←' : '→');
            arrow = '<div class="fb-arrow">' +
              (nd.edge ? '<span class="fb-edge">' + esc(nd.edge) + '</span>' : '') +
              '<span class="fb-sym">' + dir + '</span>' +
              '</div>';
          }
          return '<div class="fb-node mt-tone-' + esc(nd.tone || tone) + '">' +
            '<strong>' + esc(nd.title) + '</strong>' +
            (nd.sub ? '<span>' + esc(nd.sub) + '</span>' : '') +
            '</div>' + arrow;
        }).join('');
        return '<div class="fb-lane">' +
          (ln.label ? '<div class="fb-lane-label"><span class="hl-pill hl-' + tone + '">' + esc(ln.label) + '</span>' +
            (ln.sub ? '<small>' + esc(ln.sub) + '</small>' : '') + '</div>' : '') +
          '<div class="fb-track">' + steps + '</div></div>';
      }).join('');
      var noteHtml = data.note ? '<div class="sheet-callout" style="margin-top:10px;">' + esc(data.note) + '</div>' : '';
      el.innerHTML = '<div class="fb-wrap">' + lanesHtml + noteHtml + '</div>';
    },

    /* ---------- All-Visible Pyramid / Concentric Rings + Full Side List ---------- */
    layerStack: function (el, data) {
      var layers = data.layers || [];
      var mode = data.shape === 'concentric' ? 'concentric' : 'pyramid';
      var palette = ['#be123c', '#2563eb', '#7c3aed', '#059669', '#d97706'];
      var svgHtml = '';

      if (mode === 'concentric') {
        var cx = 135, cy = 135, maxR = 122;
        var step = maxR / Math.max(1, layers.length);
        var circles = [];
        for (var i = layers.length - 1; i >= 0; i--) {
          var r = step * (i + 1);
          var col = layers[i].hex || palette[i % palette.length];
          circles.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r.toFixed(1) + '" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2" />');
          var ly = i === 0 ? cy + 4 : cy - r + step * 0.55;
          circles.push('<text x="' + cx + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">' + esc(layers[i].short || layers[i].badge || '') + '</text>');
        }
        svgHtml = '<svg viewBox="0 0 270 270" class="ls-svg" aria-label="同心圓層次圖">' + circles.join('') + '</svg>';
      } else {
        var n = layers.length, h = 54, gap = 6, cxp = 150, topY = 12;
        var polys = layers.map(function (ly, idx) {
          var y1 = topY + idx * (h + gap);
          var y2 = y1 + h;
          var wTop = 76 + (idx / n) * 195;
          var wBot = 76 + ((idx + 1) / n) * 195;
          var col = ly.hex || palette[idx % palette.length];
          var pts = (cxp - wTop / 2) + ',' + y1 + ' ' + (cxp + wTop / 2) + ',' + y1 + ' ' + (cxp + wBot / 2) + ',' + y2 + ' ' + (cxp - wBot / 2) + ',' + y2;
          return '<polygon points="' + pts + '" fill="' + col + '" fill-opacity="0.22" stroke="' + col + '" stroke-width="2" stroke-linejoin="round" />' +
            '<text x="' + cxp + '" y="' + ((y1 + y2) / 2 + 4) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">' + esc(ly.short || ly.title) + '</text>';
        }).join('');
        svgHtml = '<svg viewBox="0 0 300 ' + (n * (h + gap) + 22) + '" class="ls-svg" aria-label="金字塔層次圖">' + polys + '</svg>';
      }

      var listHtml = layers.map(function (ly, idx) {
        var tone = esc(ly.tone || ['red', 'blue', 'purple', 'green', 'amber'][idx % 5]);
        return '<div class="ls-row mt-tone-' + tone + '">' +
          '<div class="ls-row-head">' +
          (ly.badge ? '<span class="hl-pill hl-' + tone + '">' + esc(ly.badge) + '</span>' : '') +
          '<strong>' + esc(ly.title) + '</strong>' +
          '</div>' +
          (ly.desc ? '<p>' + esc(ly.desc) + '</p>' : '') +
          (ly.example ? '<div class="mt-ex">例：' + esc(ly.example) + '</div>' : '') +
          '</div>';
      }).join('');

      var noteHtml = data.note ? '<div class="sheet-callout" style="margin-top:10px;">' + esc(data.note) + '</div>' : '';
      el.innerHTML = '<div class="ls-wrap"><div class="ls-visual">' + svgHtml + '</div><div class="ls-list">' + listHtml + '</div></div>' + noteHtml;
    },

    /* ---------- All-Visible Independent Grouped Columns (non-table!) ---------- */
    splitPills: function (el, data) {
      var groups = data.groups || [];
      var cols = Math.min(3, Math.max(1, groups.length));
      var html = groups.map(function (g) {
        var tone = esc(g.tone || 'blue');
        var items = (g.items || []).map(function (it) {
          return '<div class="sp-item">' +
            '<div class="sp-item-head"><strong>' + esc(it.title) + '</strong>' +
            (it.badge ? '<span class="hl-pill hl-' + esc(it.tone || tone) + '">' + esc(it.badge) + '</span>' : '') + '</div>' +
            (it.desc ? '<p>' + esc(it.desc) + '</p>' : '') +
            (it.example ? '<div class="mt-ex">例：' + esc(it.example) + '</div>' : '') +
            '</div>';
        }).join('');
        return '<section class="sp-col mt-tone-' + tone + '">' +
          '<div class="sp-col-head"><span>' + esc(g.title) + '</span>' +
          (g.badge ? '<span class="hl-pill hl-' + tone + '">' + esc(g.badge) + '</span>' : '') + '</div>' +
          (g.sub ? '<div class="sp-col-sub">' + esc(g.sub) + '</div>' : '') +
          '<div class="sp-items">' + items + '</div>' +
          '</section>';
      }).join('');
      var noteHtml = data.note ? '<div class="sheet-callout" style="margin-top:10px;">' + esc(data.note) + '</div>' : '';
      el.innerHTML = '<div class="sp-grid cols-' + cols + '">' + html + '</div>' + noteHtml;
    },

    /* ---------- All-Visible Visual Cheat-Sheet (mix tables & non-table visuals!) ---------- */
    sheet: function (el, data) {
      var blocks = data.blocks || [];
      var html = blocks.map(function (b, bIdx) {
        var head = '<div class="sheet-block-head"><h3>' + esc(b.title) +
          (b.badge ? ' <span class="hl-pill hl-' + esc(b.tone || 'blue') + '">' + esc(b.badge) + '</span>' : '') +
          '</h3>' + (b.sub ? '<span style="font-size:12.5px;color:var(--text-muted);">' + esc(b.sub) + '</span>' : '') + '</div>';

        var body = '';
        if (b.kind === 'cards') {
          body = '<div class="sheet-card-grid">' + (b.items || []).map(function (it) {
            return '<div class="sheet-mini-card" style="--card-c:' + esc(it.color || 'var(--ch-color)') + ';">' +
              (it.badge ? '<div><span class="hl-pill hl-' + esc(it.tone || 'blue') + '">' + esc(it.badge) + '</span></div>' : '') +
              '<strong>' + esc(it.title) + '</strong>' +
              (it.desc ? '<p>' + esc(it.desc) + '</p>' : '') +
              (it.example ? '<p style="color:var(--text-muted);font-size:11.5px;">例：' + esc(it.example) + '</p>' : '') +
              '</div>';
          }).join('') + '</div>';
        } else {
          body = '<div class="js-sheet-sub-' + bIdx + '"></div>';
        }

        var callout = b.callout ? '<div class="sheet-callout">' + esc(b.callout) + '</div>' : '';
        return '<div class="sheet-block">' + head + body + callout + '</div>';
      }).join('');

      el.innerHTML = '<div class="sheet-stack">' + html + '</div>';

      blocks.forEach(function (b, bIdx) {
        var mount = el.querySelector('.js-sheet-sub-' + bIdx);
        if (!mount) return;
        if (b.kind === 'table') {
          RENDERERS.diffTable(mount, { tables: [b.table] });
        } else if (b.kind === 'routes') {
          RENDERERS.routeCompare(mount, b.routeData);
        } else if (b.kind === 'plc') {
          RENDERERS.plc(mount, b.plcData);
        } else if (b.kind === 'mindTree') {
          RENDERERS.mindTree(mount, b.data);
        } else if (b.kind === 'stepTimeline') {
          RENDERERS.stepTimeline(mount, b.data);
        } else if (b.kind === 'quadGrid') {
          RENDERERS.quadGrid(mount, b.data);
        } else if (b.kind === 'flowBand') {
          RENDERERS.flowBand(mount, b.data);
        } else if (b.kind === 'layerStack') {
          RENDERERS.layerStack(mount, b.data);
        } else if (b.kind === 'splitPills') {
          RENDERERS.splitPills(mount, b.data);
        } else if (b.kind === 'versus') {
          RENDERERS.versus(mount, b);
        }
      });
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

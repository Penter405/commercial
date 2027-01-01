/* ============================================================================
   labs.js — Reusable Interactive Labs, Simulations & Recap Deck
   Every lab teaches WHY & HOW through direct experimentation with instant,
   explanatory feedback. Respects prefers-reduced-motion via CSS.
   ============================================================================ */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  var LABS = {
    /* 1. CH2 Insurance: Liability Limit Calculator + Coverage Judgment */
    insuranceSim: function (el) {
      var tab = 'calc';
      var people = 6;
      var claimPer = 140; // 萬
      var perPersonCap = 100;
      var perAccCap = 1000;
      var aggCap = 2000;
      var pickedCase = 0;

      var cases = [
        { q: '熱飲外帶杯未標示「高溫燙口」，顧客誤飲燙傷', kind: '產品責任險', ok: true, why: '屬「使用說明／標示不當」導致第三人體傷，在產品責任險理賠範圍內。' },
        { q: '消費者買了號稱瘦身的食品，連吃一個月體重完全沒降', kind: '產品責任險', ok: false, why: '僅功效不如預期、未造成第三人體傷或財損，不屬於產品責任險理賠範圍（可能涉及廣告不實）。' },
        { q: '賣場剛拖地未放警示牌，顧客滑倒骨折送醫', kind: '公共意外責任險', ok: true, why: '發生於營業處所且因管理疏失造成第三人體傷，屬公共意外責任險理賠範圍。' },
        { q: '工廠火災延燒到倉庫內的機器與廠房，連同「土地」要求理賠', kind: '火災保險', ok: false, why: '火災保險僅保障動產與建築物等不動產，「土地本身」不會被燒毀，不在承保標的內。' }
      ];

      function draw() {
        var head = '<div class="lab-tabs">' +
          '<button type="button" class="lab-tab ' + (tab === 'calc' ? 'active' : '') + '" data-tab="calc">責任險理賠上限試算</button>' +
          '<button type="button" class="lab-tab ' + (tab === 'cases' ? 'active' : '') + '" data-tab="cases">賠不賠情境快判</button>' +
          '</div>';

        var body = '';
        if (tab === 'calc') {
          var singlePay = Math.min(claimPer, perPersonCap);
          var rawTotal = singlePay * people;
          var actualPay = Math.min(rawTotal, perAccCap, aggCap);
          var totalDamage = claimPer * people;
          var selfPay = Math.max(0, totalDamage - actualPay);
          var payPct = totalDamage ? Math.round((actualPay / totalDamage) * 100) : 0;

          body = '<div class="lab-grid-2">' +
            '<div class="lab-controls">' +
            '<div class="lab-note">保單條件：每人體傷上限 <strong>100 萬</strong>／每意外事故體傷上限 <strong>1,000 萬</strong>／期間總額 <strong>2,000 萬</strong></div>' +
            '<label class="lab-slider"><span>受害人數：<strong>' + people + ' 人</strong></span>' +
            '<input type="range" min="1" max="15" value="' + people + '" class="js-people" /></label>' +
            '<label class="lab-slider"><span>每人求償金額：<strong>' + claimPer + ' 萬元</strong></span>' +
            '<input type="range" min="20" max="200" step="10" value="' + claimPer + '" class="js-claim" /></label>' +
            '<div class="lab-kpi-row">' +
            '<div class="lab-kpi tone-blue"><small>單人上限套用</small><strong>' + singlePay + ' 萬／人</strong></div>' +
            '<div class="lab-kpi tone-green"><small>保險實際理賠</small><strong>' + actualPay + ' 萬</strong></div>' +
            '<div class="lab-kpi tone-red"><small>企業自行吸收</small><strong>' + selfPay + ' 萬</strong></div>' +
            '</div>' +
            '</div>' +
            '<div class="lab-visual">' +
            '<div class="lab-bar-label"><span>總求償金額 ' + totalDamage + ' 萬</span><span>保險涵蓋 ' + payPct + '%</span></div>' +
            '<div class="lab-stack-bar">' +
            '<div class="lab-bar-seg seg-green" style="width:' + payPct + '%;"></div>' +
            '<div class="lab-bar-seg seg-red" style="width:' + (100 - payPct) + '%;"></div>' +
            '</div>' +
            '<div class="lab-legend"><span><i class="dot-green"></i>保險理賠 ' + actualPay + ' 萬</span><span><i class="dot-red"></i>超額自付 ' + selfPay + ' 萬</span></div>' +
            '<div class="lab-why">' +
            (claimPer > perPersonCap ? '每人求償超過 100 萬，單人先被截斷為 100 萬；' : '每人求償未超過單人 100 萬上限；') +
            (rawTotal > perAccCap ? '加總 ' + rawTotal + ' 萬再撞到「每事故 1,000 萬」天花板，最後實賠 ' + actualPay + ' 萬。' : '加總 ' + rawTotal + ' 萬未超過「每事故 1,000 萬」上限，全數依單人計賠。') +
            '</div></div></div>';
        } else {
          var c = cases[pickedCase];
          body = '<div class="lab-case-pills">' + cases.map(function (it, idx) {
            return '<button type="button" class="lab-pill ' + (idx === pickedCase ? 'active' : '') + '" data-case="' + idx + '">情境 ' + (idx + 1) + '：' + esc(it.kind) + '</button>';
          }).join('') + '</div>' +
            '<div class="lab-scenario-box">' +
            '<p class="lab-scenario-q">' + esc(c.q) + '</p>' +
            '<div class="lab-stamp-wrap">' +
            '<span class="lab-stamp ' + (c.ok ? 'is-ok' : 'is-no') + '">' + (c.ok ? '✓ 屬於理賠範圍' : '✕ 不予理賠') + '</span>' +
            '</div>' +
            '<div class="lab-why"><strong>為什麼：</strong>' + esc(c.why) + '</div>' +
            '</div>';
        }

        el.innerHTML = '<div class="lab-card">' + head + body + '</div>';
        el.querySelectorAll('[data-tab]').forEach(function (b) {
          b.addEventListener('click', function () { tab = b.getAttribute('data-tab'); draw(); });
        });
        var sp = el.querySelector('.js-people');
        if (sp) sp.addEventListener('input', function () { people = Number(sp.value); draw(); });
        var sc = el.querySelector('.js-claim');
        if (sc) sc.addEventListener('input', function () { claimPer = Number(sc.value); draw(); });
        el.querySelectorAll('[data-case]').forEach(function (b) {
          b.addEventListener('click', function () { pickedCase = Number(b.getAttribute('data-case')); draw(); });
        });
      }
      draw();
    },

    /* 2. CH2 SWOT Interactive Strategy Combiner */
    swotSandbox: function (el) {
      var pickIn = 'S';
      var pickOut = 'O';
      var matrix = {
        SO: { name: '增長性策略（SO）', tone: 'green', action: '擴大投資・搶攻新市場', why: '自身條件強（S）又遇外部順風（O），是趁勢放大成果的最好時機。', ex: '擁有核心研發技術的手錶品牌，趁運動健康潮擴推智慧錶系列。' },
        ST: { name: '多元化策略（ST）', tone: 'purple', action: '善用強項・跨領域避險', why: '外部競爭嚴峻（T），靠既有優勢（S）開拓新戰場來分散單一市場風險。', ex: '精密製造強的電腦代工廠，轉進車用電子與醫材零組件市場。' },
        WO: { name: '扭轉性策略（WO）', tone: 'blue', action: '策略聯盟・借力補短板', why: '市場有好機會（O），但自己有缺口（W），最適合結盟或引進外部資源翻身。', ex: '缺實體通路的新創茶飲品牌，與連鎖超商合作聯名上架。' },
        WT: { name: '防禦性策略（WT）', tone: 'red', action: '縮編降本・先止血求生', why: '內外交迫（W＋T），首要任務不是擴張，而是縮小虧損範圍保存現金。', ex: '客流銳減且租金高昂的分店先收掉，保留資源轉型主力門市。' }
      };

      function draw() {
        var key = pickIn + pickOut;
        var res = matrix[key];
        el.innerHTML = '<div class="lab-card">' +
          '<div class="lab-grid-2">' +
          '<div class="lab-controls">' +
          '<div class="lab-pick-group"><span class="lab-pick-label">1. 選一個內部條件</span><div class="lab-btn-pair">' +
          '<button type="button" class="lab-choice tone-green ' + (pickIn === 'S' ? 'active' : '') + '" data-in="S"><strong>S 優勢</strong><small>專利・品牌・資金強</small></button>' +
          '<button type="button" class="lab-choice tone-red ' + (pickIn === 'W' ? 'active' : '') + '" data-in="W"><strong>W 劣勢</strong><small>通路弱・設備舊</small></button>' +
          '</div></div>' +
          '<div class="lab-pick-group"><span class="lab-pick-label">2. 選一個外部條件</span><div class="lab-btn-pair">' +
          '<button type="button" class="lab-choice tone-blue ' + (pickOut === 'O' ? 'active' : '') + '" data-out="O"><strong>O 機會</strong><small>市場成長・政策利多</small></button>' +
          '<button type="button" class="lab-choice tone-amber ' + (pickOut === 'T' ? 'active' : '') + '" data-out="T"><strong>T 威脅</strong><small>新對手・替代品</small></button>' +
          '</div></div>' +
          '</div>' +
          '<div class="lab-result-pop mt-tone-' + res.tone + '">' +
          '<div class="lab-mini-quad">' +
          ['SO', 'ST', 'WO', 'WT'].map(function (q) {
            return '<div class="lab-mq-cell ' + (q === key ? 'active' : '') + '">' + q + '</div>';
          }).join('') +
          '</div>' +
          '<div class="lab-res-text">' +
          '<span class="hl-pill hl-' + res.tone + '">' + esc(res.name) + '</span>' +
          '<h4>' + esc(res.action) + '</h4>' +
          '<p>' + esc(res.why) + '</p>' +
          '<p class="mt-ex">例：' + esc(res.ex) + '</p>' +
          '</div></div></div></div>';

        el.querySelectorAll('[data-in]').forEach(function (b) {
          b.addEventListener('click', function () { pickIn = b.getAttribute('data-in'); draw(); });
        });
        el.querySelectorAll('[data-out]').forEach(function (b) {
          b.addEventListener('click', function () { pickOut = b.getAttribute('data-out'); draw(); });
        });
      }
      draw();
    },

    /* 3. CH2 Crisis Handling Branching Decision Game */
    crisisSim: function (el) {
      var stages = [
        {
          phase: '第 1 關｜潛伏期（發生前）',
          prompt: '你經營連鎖烘焙坊，品管提醒「夏季鮮奶油容易變質」。現在怎麼做？',
          choices: [
            { text: '先省成本，出事再說', delta: -20, ok: false, why: '缺乏預警與 SOP，一旦出事應變混亂、傷害會被放大。' },
            { text: '訂定回收 SOP、指定應變小組並演練', delta: 15, ok: true, why: '潛伏期關鍵在防患未然，事先演練能大幅縮短爆發時的反應時間。' }
          ]
        },
        {
          phase: '第 2 關｜爆發與處置期（發生時）',
          prompt: '社群出現 3 位顧客反映蛋糕有酸味！此刻最佳處置是？',
          choices: [
            { text: '刪除負評裝作沒看到，等熱度退去', delta: -35, ok: false, why: '掩蓋只會引發信任崩盤，甚至造成更多人誤食擴大危害。' },
            { text: '立刻預防性下架同批產品、誠實道歉並統一窗口說明', delta: 20, ok: true, why: '處置期三大關鍵：跨部門止血、誠懇負責、單一窗口透明溝通。' }
          ]
        },
        {
          phase: '第 3 關｜善後期（發生後）',
          prompt: '已退款完畢、風波暫歇，接下來該怎麼收尾？',
          choices: [
            { text: '危機解除，不用再提這件事', delta: -10, ok: false, why: '沒有檢討與改善制度，同樣失誤可能再次發生，商譽也難恢復。' },
            { text: '查明冷鏈缺口、升級設備並公開改善與複檢報告', delta: 20, ok: true, why: '善後期重點是「記取教訓、防再犯、重建品牌信任」。' }
          ]
        }
      ];

      var step = 0;
      var trust = 60;
      var lastFb = null;

      function draw() {
        var trustTone = trust >= 75 ? 'green' : (trust >= 45 ? 'amber' : 'red');
        var meter = '<div class="lab-meter-row">' +
          '<span>品牌信任指數</span>' +
          '<div class="lab-meter-track"><div class="lab-meter-fill tone-' + trustTone + '" style="width:' + clamp(trust, 0, 100) + '%;"></div></div>' +
          '<strong>' + clamp(trust, 0, 100) + ' / 100</strong></div>';

        if (step >= stages.length) {
          var verdict = trust >= 85 ? '成功轉危為安，品牌信任度更勝以往！' : (trust >= 50 ? '勉強度過危機，但仍流失部分顧客信任。' : '品牌重創，須從潛伏期重新建立 SOP！');
          el.innerHTML = '<div class="lab-card">' + meter +
            '<div class="lab-finish"><h4>演練完成</h4><p>' + verdict + '</p>' +
            '<button type="button" class="btn btn-primary btn-sm js-reset">重新挑戰</button></div></div>';
          el.querySelector('.js-reset').addEventListener('click', function () { step = 0; trust = 60; lastFb = null; draw(); });
          return;
        }

        var st = stages[step];
        var fbHtml = lastFb
          ? '<div class="lab-fb ' + (lastFb.ok ? 'is-ok' : 'is-no') + '">' +
            '<strong>' + (lastFb.ok ? '正確判斷（+' + lastFb.delta + '）' : '扣分警示（' + lastFb.delta + '）') + '：</strong>' +
            esc(lastFb.why) +
            ' <button type="button" class="btn btn-sm btn-primary js-next" style="margin-left:8px;">' + (step < stages.length - 1 ? '下一關 →' : '查看結果') + '</button></div>'
          : '';

        el.innerHTML = '<div class="lab-card">' + meter +
          '<div class="lab-stage-badge">' + esc(st.phase) + '</div>' +
          '<p class="lab-scenario-q">' + esc(st.prompt) + '</p>' +
          '<div class="lab-choice-stack">' + st.choices.map(function (c, i) {
            return '<button type="button" class="lab-action-btn" data-c="' + i + '" ' + (lastFb ? 'disabled' : '') + '>' + esc(c.text) + '</button>';
          }).join('') + '</div>' + fbHtml + '</div>';

        el.querySelectorAll('[data-c]').forEach(function (b) {
          b.addEventListener('click', function () {
            var ch = st.choices[Number(b.getAttribute('data-c'))];
            trust = clamp(trust + ch.delta, 0, 100);
            lastFb = ch;
            draw();
          });
        });
        var nxt = el.querySelector('.js-next');
        if (nxt) nxt.addEventListener('click', function () { step++; lastFb = null; draw(); });
      }
      draw();
    },

    /* 4. CH2 Risk Dial Simulator */
    riskDial: function (el) {
      var opts = { cash: false, pact: false, sop: false, ins: false };
      function draw() {
        var internalRisk = 90 - (opts.cash ? 30 : 0) - (opts.pact ? 25 : 0) - (opts.sop ? 25 : 0);
        var externalRisk = 90 - (opts.ins ? 45 : 0) - (opts.sop ? 15 : 0);
        el.innerHTML = '<div class="lab-card"><div class="lab-grid-2">' +
          '<div class="lab-controls">' +
          '<div class="lab-note">勾選防範手段，觀察「內部風險」與「外部風險」下降幅度差異：</div>' +
          '<label class="lab-check"><input type="checkbox" data-k="cash" ' + (opts.cash ? 'checked' : '') + ' /> 建立 6 個月現金預備金（降資金風險）</label>' +
          '<label class="lab-check"><input type="checkbox" data-k="pact" ' + (opts.pact ? 'checked' : '') + ' /> 簽訂書面合夥與退場協議（降合夥風險）</label>' +
          '<label class="lab-check"><input type="checkbox" data-k="sop" ' + (opts.sop ? 'checked' : '') + ' /> 建立管理制度與預警 SOP（降經營風險）</label>' +
          '<label class="lab-check"><input type="checkbox" data-k="ins" ' + (opts.ins ? 'checked' : '') + ' /> 投保產險・職災險・責任險（風險移轉）</label>' +
          '</div>' +
          '<div class="lab-visual">' +
          '<div class="lab-bar-label"><span>內部管理風險剩餘度</span><strong>' + internalRisk + '%</strong></div>' +
          '<div class="lab-meter-track"><div class="lab-meter-fill tone-' + (internalRisk <= 35 ? 'green' : 'amber') + '" style="width:' + internalRisk + '%;"></div></div>' +
          '<div class="lab-bar-label" style="margin-top:14px;"><span>外部環境風險衝擊度</span><strong>' + externalRisk + '%</strong></div>' +
          '<div class="lab-meter-track"><div class="lab-meter-fill tone-' + (externalRisk <= 45 ? 'blue' : 'red') + '" style="width:' + externalRisk + '%;"></div></div>' +
          '<div class="lab-why" style="margin-top:12px;">' +
          '<strong>發現重點：</strong>內部風險（經營・資金・合夥）可透過管理大幅壓低至 ' + internalRisk + '%；外部風險（市場・法規・天災）無法根除，須靠「投保轉嫁」與彈性應變把衝擊壓低！' +
          '</div></div></div></div>';
        el.querySelectorAll('[data-k]').forEach(function (inp) {
          inp.addEventListener('change', function () {
            opts[inp.getAttribute('data-k')] = inp.checked;
            draw();
          });
        });
      }
      draw();
    },

    /* 5. CH6 Live SVG Break-Even Point Lab */
    breakEvenLab: function (el) {
      var fc = 60000;
      var vc = 40;
      var price = 100;

      function draw() {
        var cm = Math.max(1, price - vc);
        var invalid = price <= vc;
        var bepQ = invalid ? null : Math.ceil(fc / cm);
        var maxQ = invalid ? 2000 : Math.max(1500, Math.ceil(bepQ * 1.7 / 100) * 100);
        var maxY = Math.max(fc + maxQ * vc, maxQ * price) * 1.05;

        var W = 380, H = 220, padL = 48, padR = 16, padT = 16, padB = 30;
        var pw = W - padL - padR, ph = H - padT - padB;
        function sx(q) { return padL + (q / maxQ) * pw; }
        function sy(y) { return padT + ph - (y / maxY) * ph; }

        var trPath = 'M' + sx(0).toFixed(1) + ',' + sy(0).toFixed(1) + ' L' + sx(maxQ).toFixed(1) + ',' + sy(maxQ * price).toFixed(1);
        var tcPath = 'M' + sx(0).toFixed(1) + ',' + sy(fc).toFixed(1) + ' L' + sx(maxQ).toFixed(1) + ',' + sy(fc + maxQ * vc).toFixed(1);
        var fcPath = 'M' + sx(0).toFixed(1) + ',' + sy(fc).toFixed(1) + ' L' + sx(maxQ).toFixed(1) + ',' + sy(fc).toFixed(1);

        var bepMark = '';
        if (!invalid && bepQ <= maxQ) {
          var bx = sx(bepQ), by = sy(bepQ * price);
          bepMark = '<polygon points="' + sx(0) + ',' + sy(0) + ' ' + sx(0) + ',' + sy(fc) + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + '" fill="rgba(220,38,38,0.12)" />' +
            '<polygon points="' + bx.toFixed(1) + ',' + by.toFixed(1) + ' ' + sx(maxQ) + ',' + sy(maxQ * price) + ' ' + sx(maxQ) + ',' + sy(fc + maxQ * vc) + '" fill="rgba(5,150,105,0.15)" />' +
            '<line x1="' + bx.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--text-muted)" stroke-dasharray="4 3" />' +
            '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="6" fill="var(--ch-color)" stroke="#fff" stroke-width="2" />' +
            '<text x="' + (bx + 6).toFixed(1) + '" y="' + (by - 10).toFixed(1) + '" font-size="11" font-weight="800" fill="var(--text)">BEP ' + bepQ + ' 件</text>';
        }

        el.innerHTML = '<div class="lab-card"><div class="lab-grid-2">' +
          '<div class="lab-controls">' +
          '<label class="lab-slider"><span>固定成本（房租薪資）：<strong>$' + fc.toLocaleString() + '</strong></span>' +
          '<input type="range" min="20000" max="120000" step="5000" value="' + fc + '" class="js-fc" /></label>' +
          '<label class="lab-slider"><span>單位變動成本（原料）：<strong>$' + vc + '</strong></span>' +
          '<input type="range" min="10" max="120" step="5" value="' + vc + '" class="js-vc" /></label>' +
          '<label class="lab-slider"><span>產品售價：<strong>$' + price + '</strong></span>' +
          '<input type="range" min="30" max="200" step="5" value="' + price + '" class="js-p" /></label>' +
          '<div class="lab-kpi-row">' +
          '<div class="lab-kpi tone-blue"><small>單位邊際貢獻</small><strong>$' + (price - vc) + '</strong></div>' +
          '<div class="lab-kpi tone-' + (invalid ? 'red' : 'green') + '"><small>損益兩平銷量</small><strong>' + (invalid ? '無法回本' : bepQ + ' 件') + '</strong></div>' +
          '</div>' +
          '<div class="lab-why">' + (invalid ? '售價低於或等於變動成本，賣越多虧越多！' : '每賣 1 件賺 $' + cm + ' 補固定成本，賣滿 <strong>' + bepQ + ' 件</strong>達成「總收入 ＝ 總成本」。') + '</div>' +
          '</div>' +
          '<div class="lab-visual">' +
          '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lab-svg" aria-label="損益兩平分析圖">' +
          bepMark +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" stroke-width="1.5" />' +
          '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" stroke-width="1.5" />' +
          '<path d="' + fcPath + '" fill="none" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="5 4" />' +
          '<path d="' + tcPath + '" fill="none" stroke="#dc2626" stroke-width="2.4" />' +
          '<path d="' + trPath + '" fill="none" stroke="#059669" stroke-width="2.4" />' +
          '<text x="' + (W - padR - 4) + '" y="' + (H - 8) + '" text-anchor="end" font-size="10.5" fill="var(--text-muted)">銷售量（' + maxQ + ' 件）</text>' +
          '<text x="' + (padL + 6) + '" y="' + (padT + 10) + '" font-size="10.5" font-weight="700" fill="#059669">TR 總收入</text>' +
          '<text x="' + (padL + 6) + '" y="' + (padT + 24) + '" font-size="10.5" font-weight="700" fill="#dc2626">TC 總成本</text>' +
          '</svg>' +
          '</div></div></div>';

        el.querySelector('.js-fc').addEventListener('input', function (e) { fc = Number(e.target.value); draw(); });
        el.querySelector('.js-vc').addEventListener('input', function (e) { vc = Number(e.target.value); draw(); });
        el.querySelector('.js-p').addEventListener('input', function (e) { price = Number(e.target.value); draw(); });
      }
      draw();
    },

    /* 6. CH3 Five Flows Animated Step Simulator */
    flowSim: function (el) {
      var steps = [
        { flow: '商流', tone: 'blue', title: '1. 顧客確認購買契約', desc: '商品所有權從賣家轉移給顧客（注意：此時貨還沒移動！）。' },
        { flow: '金流', tone: 'amber', title: '2. 線上付款／授權清算', desc: '透過信用卡、電子支付或銀行完成收付款。' },
        { flow: '資訊流', tone: 'purple', title: '3. POS／EDI 傳送訂單數據', desc: '訂單自動寫入系統，倉庫立刻掌握品項與數量。' },
        { flow: '物流', tone: 'green', title: '4. 揀貨・包裝・運輸配送', desc: '實體商品從倉庫運送到顧客手上（核心機能＝運輸配送）。' },
        { flow: '服務流', tone: 'red', title: '5. 售後保固與客訴回饋', desc: '透過售後關懷與 CRM 維繫顧客關係、提升回購率。' }
      ];
      var idx = 0;

      function draw() {
        var cur = steps[idx];
        var lanesHtml = steps.map(function (st, i) {
          var active = i === idx;
          var done = i < idx;
          return '<button type="button" class="lab-flow-lane ' + (active ? 'is-active' : '') + (done ? ' is-done' : '') + ' mt-tone-' + st.tone + '" data-i="' + i + '">' +
            '<span class="hl-pill hl-' + st.tone + '">' + esc(st.flow) + '</span>' +
            '<span class="lab-flow-track"><span class="lab-flow-dot"></span></span>' +
            '<span class="lab-flow-label">' + (done ? '✓' : (active ? '進行中' : '待啟動')) + '</span>' +
            '</button>';
        }).join('');

        el.innerHTML = '<div class="lab-card">' +
          '<div class="lab-flow-list">' + lanesHtml + '</div>' +
          '<div class="lab-scenario-box mt-tone-' + cur.tone + '" style="margin-top:12px;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<strong>' + esc(cur.title) + '</strong>' +
          '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="btn btn-sm js-prev" ' + (idx === 0 ? 'disabled' : '') + '>← 上一步</button>' +
          '<button type="button" class="btn btn-primary btn-sm js-next">' + (idx === steps.length - 1 ? '重播 →' : '下一步 →') + '</button>' +
          '</div></div>' +
          '<p class="lab-why" style="margin-top:6px;">' + esc(cur.desc) + '</p>' +
          '</div></div>';

        el.querySelectorAll('[data-i]').forEach(function (b) {
          b.addEventListener('click', function () { idx = Number(b.getAttribute('data-i')); draw(); });
        });
        el.querySelector('.js-prev').addEventListener('click', function () { idx = Math.max(0, idx - 1); draw(); });
        el.querySelector('.js-next').addEventListener('click', function () { idx = (idx + 1) % steps.length; draw(); });
      }
      draw();
    },

    /* 7. Generic Instant-Feedback Scenario Judge */
    conditionJudge: function (el, cfg) {
      var cases = cfg.cases || [];
      var options = cfg.options || [];
      var idx = 0;
      var picked = null;

      function draw() {
        var c = cases[idx];
        var isOk = picked !== null && picked === c.ans;
        var btns = options.map(function (opt) {
          var cls = 'lab-action-btn';
          if (picked !== null) {
            if (opt === c.ans) cls += ' is-correct';
            else if (opt === picked) cls += ' is-wrong';
          }
          return '<button type="button" class="' + cls + '" data-opt="' + esc(opt) + '" ' + (picked !== null ? 'disabled' : '') + '>' + esc(opt) + '</button>';
        }).join('');

        el.innerHTML = '<div class="lab-card">' +
          '<div class="lab-bar-label"><span>' + esc(cfg.title || '情境快判') + '</span><span>' + (idx + 1) + ' / ' + cases.length + '</span></div>' +
          '<div class="lab-scenario-box">' +
          '<p class="lab-scenario-q">' + esc(c.q) + '</p>' +
          '<div class="lab-btn-pair wrap">' + btns + '</div>' +
          (picked !== null
            ? '<div class="lab-fb ' + (isOk ? 'is-ok' : 'is-no') + '">' +
              '<strong>' + (isOk ? '判斷正確！' : '正解：' + esc(c.ans)) + '</strong> ' + esc(c.why) +
              ' <button type="button" class="btn btn-sm btn-primary js-next" style="margin-left:8px;">' + (idx === cases.length - 1 ? '再玩一輪' : '下一題 →') + '</button></div>'
            : '') +
          '</div></div>';

        el.querySelectorAll('[data-opt]').forEach(function (b) {
          b.addEventListener('click', function () { picked = b.getAttribute('data-opt'); draw(); });
        });
        var nxt = el.querySelector('.js-next');
        if (nxt) nxt.addEventListener('click', function () { idx = (idx + 1) % cases.length; picked = null; draw(); });
      }
      draw();
    },

    /* 8. CH6 Interactive PLC Curve Scrubber */
    plcExplorer: function (el) {
      var pos = 45; // 0..100
      function sample(t) {
        // smooth synthetic sales & profit curve (profit peaks earlier than sales!)
        var sales = t < 0.72 ? Math.pow(t / 0.72, 1.35) * 95 : 95 * Math.max(0.18, 1 - Math.pow((t - 0.72) / 0.34, 1.45) * 0.75);
        var profit = t < 0.16 ? -22 + (t / 0.16) * 22 : (t < 0.56 ? Math.sin(((t - 0.16) / 0.40) * Math.PI / 2) * 78 : 78 * Math.max(0.05, 1 - Math.pow((t - 0.56) / 0.48, 1.2) * 0.92));
        return { sales: sales, profit: profit };
      }

      function draw() {
        var t = pos / 100;
        var st = t < 0.22
          ? { name: '導入期', ad: '告知性廣告', comp: '極少', note: '投入高、銷量剛起，利潤通常為負值（虧損區）。', tone: 'gray' }
          : (t < 0.54
            ? { name: '成長期', ad: '說服性廣告', comp: '快速增加', note: '銷量飆升，利潤率最高並接近「利潤高峰」。', tone: 'green' }
            : (t < 0.78
              ? { name: '成熟期', ad: '提醒性廣告', comp: '最多・競爭激烈', note: '「銷量高峰」出現在這段，但利潤已開始下滑！', tone: 'amber' }
              : { name: '衰退期', ad: '減少廣告預算', comp: '逐步退出', note: '替代品崛起，銷量與利潤同步下滑並規劃停產。', tone: 'red' }));

        var W = 380, H = 190, padL = 28, padR = 12, padT = 16, padB = 26;
        var pw = W - padL - padR, ph = H - padT - padB;
        function sx(x) { return padL + x * pw; }
        function sy(v) { return padT + ph - ((v + 28) / 130) * ph; }

        var ptsS = [], ptsP = [];
        for (var i = 0; i <= 40; i++) {
          var ti = i / 40;
          var r = sample(ti);
          ptsS.push(sx(ti).toFixed(1) + ',' + sy(r.sales).toFixed(1));
          ptsP.push(sx(ti).toFixed(1) + ',' + sy(r.profit).toFixed(1));
        }
        var cur = sample(t);
        var cx = sx(t);

        el.innerHTML = '<div class="lab-card">' +
          '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lab-svg" style="max-height:210px;" aria-label="產品生命週期互動雙曲線">' +
          '<line x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + sy(0).toFixed(1) + '" stroke="var(--border-strong)" stroke-dasharray="4 3" />' +
          '<polyline points="' + ptsS.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.5" />' +
          '<polyline points="' + ptsP.join(' ') + '" fill="none" stroke="#059669" stroke-width="2.5" />' +
          '<line x1="' + cx.toFixed(1) + '" y1="' + padT + '" x2="' + cx.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--ch-color)" stroke-width="1.5" stroke-dasharray="3 3" />' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + sy(cur.sales).toFixed(1) + '" r="5" fill="#2563eb" stroke="#fff" stroke-width="1.8" />' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + sy(cur.profit).toFixed(1) + '" r="5" fill="#059669" stroke="#fff" stroke-width="1.8" />' +
          '<text x="' + sx(0.11) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">導入</text>' +
          '<text x="' + sx(0.38) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">成長</text>' +
          '<text x="' + sx(0.66) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">成熟</text>' +
          '<text x="' + sx(0.89) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">衰退</text>' +
          '</svg>' +
          '<label class="lab-slider" style="margin-top:8px;"><span>拖曳時間軸探索：<strong>' + st.name + '</strong>（藍＝銷售額・綠＝利潤）</span>' +
          '<input type="range" min="0" max="100" value="' + pos + '" class="js-pos" /></label>' +
          '<div class="lab-kpi-row">' +
          '<div class="lab-kpi tone-' + st.tone + '"><small>階段</small><strong>' + st.name + '</strong></div>' +
          '<div class="lab-kpi tone-blue"><small>廣告重點</small><strong>' + st.ad + '</strong></div>' +
          '<div class="lab-kpi tone-purple"><small>競爭者</small><strong>' + st.comp + '</strong></div>' +
          '</div>' +
          '<div class="lab-why">' + esc(st.note) + '</div></div>';

        el.querySelector('.js-pos').addEventListener('input', function (e) { pos = Number(e.target.value); draw(); });
      }
      draw();
    },

    /* 9. Range Morph Explorer (CH4 Retail & CH5 Chain Control) */
    rangeMorph: function (el, cfg) {
      var val = cfg.init != null ? cfg.init : 50;
      var stops = cfg.stops || [];
      function pickStop(v) {
        var best = stops[0];
        for (var i = 0; i < stops.length; i++) {
          if (v >= stops[i].min) best = stops[i];
        }
        return best;
      }
      function draw() {
        var st = pickStop(val);
        el.innerHTML = '<div class="lab-card">' +
          '<label class="lab-slider"><span>' + esc(cfg.left) + ' ⇄ ' + esc(cfg.right) + '（<strong>' + val + '%</strong>）</span>' +
          '<input type="range" min="0" max="100" value="' + val + '" class="js-r" /></label>' +
          '<div class="lab-result-pop mt-tone-' + esc(st.tone || 'blue') + '" style="margin-top:10px;">' +
          '<div class="lab-res-text">' +
          '<span class="hl-pill hl-' + esc(st.tone || 'blue') + '">' + esc(st.title) + '</span>' +
          '<h4>' + esc(st.headline) + '</h4>' +
          '<div class="lab-tags-row">' + (st.chips || []).map(function (c) { return '<span class="mt-tag">' + esc(c) + '</span>'; }).join('') + '</div>' +
          '<p>' + esc(st.desc) + '</p>' +
          '</div></div></div>';
        el.querySelector('.js-r').addEventListener('input', function (e) { val = Number(e.target.value); draw(); });
      }
      draw();
    },

    /* 10. CH3 Payment Card Charge Simulator */
    paymentSim: function (el) {
      var card = 'debit';
      var balance = 1000;
      var prepaid = 500;
      var bill = 0;
      var log = '請選一張卡並點擊「刷一筆 $1,200」觀察差異！';

      var meta = {
        prepaid: { name: '預付卡（Prepaid）', rule: '先儲值再消費，餘額不足無法交易，無循環息。' },
        debit: { name: '簽帳金融卡（Debit）', rule: '刷卡當下直接自存款帳戶扣款，不可透支。' },
        credit: { name: '信用卡（Credit）', rule: '先消費後付款，有信用額度，可繳最低但計循環息。' },
        charge: { name: '簽帳卡（Charge）', rule: '先消費後付款，原則無固定上限，到期須一次全繳。' }
      };

      function draw() {
        el.innerHTML = '<div class="lab-card">' +
          '<div class="lab-case-pills">' + Object.keys(meta).map(function (k) {
            return '<button type="button" class="lab-pill ' + (card === k ? 'active' : '') + '" data-card="' + k + '">' + esc(meta[k].name) + '</button>';
          }).join('') + '</div>' +
          '<div class="lab-kpi-row" style="margin:10px 0;">' +
          '<div class="lab-kpi tone-blue"><small>存款餘額</small><strong>$' + balance + '</strong></div>' +
          '<div class="lab-kpi tone-green"><small>預付卡餘額</small><strong>$' + prepaid + '</strong></div>' +
          '<div class="lab-kpi tone-amber"><small>下期帳單</small><strong>$' + bill + '</strong></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-primary btn-sm js-buy">刷一筆 $1,200</button>' +
          '<button type="button" class="btn btn-sm js-reset">重設餘額</button>' +
          '<span style="font-size:12.5px;color:var(--text-secondary);">' + esc(meta[card].rule) + '</span>' +
          '</div>' +
          '<div class="lab-why" style="margin-top:10px;">' + esc(log) + '</div></div>';

        el.querySelectorAll('[data-card]').forEach(function (b) {
          b.addEventListener('click', function () { card = b.getAttribute('data-card'); log = '已切換至 ' + meta[card].name + '。'; draw(); });
        });
        el.querySelector('.js-buy').addEventListener('click', function () {
          if (card === 'prepaid') {
            log = prepaid >= 1200 ? '成功扣款 $1,200。' : '交易失敗！預付卡僅剩 $' + prepaid + '，須先儲值才能消費。';
            if (prepaid >= 1200) prepaid -= 1200;
          } else if (card === 'debit') {
            log = balance >= 1200 ? '已即時自存款扣款 $1,200。' : '交易失敗！存款帳戶餘額僅 $' + balance + '，簽帳金融卡無法透支。';
            if (balance >= 1200) balance -= 1200;
          } else if (card === 'credit') {
            bill += 1200;
            log = '交易成功！銀行先代墊，下期帳單增加 $1,200（可選繳最低金額，但未繳清部分會計循環利息）。';
          } else {
            bill += 1200;
            log = '交易成功！無預設信用額度上限，但下期帳單到期須「一次全額繳清」（無循環利息）。';
          }
          draw();
        });
        el.querySelector('.js-reset').addEventListener('click', function () {
          balance = 1000; prepaid = 500; bill = 0; log = '已重設餘額與帳單。'; draw();
        });
      }
      draw();
    }
  };

  window.renderInteractiveLab = function (container, lab) {
    if (!container || !lab) return;
    var fn = LABS[lab.type];
    if (fn) fn(container, lab);
  };

  /* ---------- Interactive Flip-Card Quick Recap ---------- */
  window.renderRecapDeck = function (container, items) {
    if (!container || !items || !items.length) return;
    var flipped = {};
    function draw() {
      container.innerHTML = '<div class="recap-grid">' + items.map(function (it, i) {
        var on = !!flipped[i];
        return '<button type="button" class="recap-card ' + (on ? 'is-flipped' : '') + '" data-i="' + i + '">' +
          '<div class="recap-inner">' +
          '<div class="recap-face recap-front"><small>點一下揭曉</small><strong>' + esc(it.q) + '</strong></div>' +
          '<div class="recap-face recap-back"><small>重點解答</small><span>' + esc(it.a) + '</span></div>' +
          '</div></button>';
      }).join('') + '</div>';
      container.querySelectorAll('.recap-card').forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = Number(b.getAttribute('data-i'));
          flipped[idx] = !flipped[idx];
          b.classList.toggle('is-flipped', flipped[idx]);
        });
      });
    }
    draw();
  };
})();

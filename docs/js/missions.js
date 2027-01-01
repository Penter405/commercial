/* ============================================================================
   missions.js — Active Judgment Mission Engine & Original Case Scenarios
   Four genuinely different cognitive mechanics (zero A<->B matching!):
     1. judge     — Case-file verdict + deciding reason (double-layer judgment)
     2. spotError — Find the flawed clause inside a realistic memo + fix it
     3. triage    — Diagnose TWO independent axes simultaneously
     4. story     — Multi-step survival game with cash / trust trade-offs
   ============================================================================ */
(function () {
  var STORAGE_KEY = 'commercial_missions_v1';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(p) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function recordMissionClear(id, score, total, passed) {
    var p = loadProgress();
    var prev = p[id];
    var ratio = total > 0 ? score / total : 0;
    var stars = !passed ? 0 : (ratio >= 0.99 ? 3 : (ratio >= 0.75 ? 2 : 1));
    p[id] = {
      passed: Boolean(passed || (prev && prev.passed)),
      bestScore: Math.max(score, prev ? prev.bestScore || 0 : 0),
      total: total,
      stars: Math.max(stars, prev ? prev.stars || 0 : 0),
      plays: (prev ? prev.plays || 0 : 0) + 1
    };
    saveProgress(p);
    return p[id];
  }

  /* --------------------------------------------------------------------------
     Original Mission Catalog (CH2 full 6 missions + CH1, CH3-CH6 boss cases)
     -------------------------------------------------------------------------- */
  var MISSIONS = [
    /* ======================== CH2 (FULL 6 MISSIONS) ======================== */
    {
      id: 'm-ch2-insurance',
      ch: 'ch02',
      chShort: 'CH2',
      topicId: 'insurance',
      type: 'judge',
      title: '理賠審判官：6 張爭議申請單',
      role: '產壽險理賠審查員',
      goalText: '判對 5／6 張（且抓出正確原因）即合格',
      passCount: 5,
      brief: '你今天要審 6 份理賠申請單。只猜「賠或不賠」不夠——你還必須指出關鍵條款原因。',
      cases: [
        {
          no: 'C-201',
          tag: '火災保險',
          facts: [
            { k: '投保內容', v: '小型食品廠投保商業火災保險' },
            { k: '事故經過', v: '深夜電線走火燒毀倉庫設備與廠房，業者連同「廠房下方的土地價值下跌」一併申請理賠' }
          ],
          verdicts: ['核准全賠', '僅賠建築與設備（土地不賠）', '全部駁回'],
          ansVerdict: '僅賠建築與設備（土地不賠）',
          reasons: ['火災險不含土地', '電線走火屬人為免責', '倉庫設備非動產'],
          ansReason: '火災險不含土地',
          why: '火災保險保的是火災導致損害的動產與建築物等不動產，「土地」不會被燒毀，依法不在承保標的內。'
        },
        {
          no: 'C-202',
          tag: '產品責任險',
          facts: [
            { k: '投保內容', v: '生技飲料廠投保產品責任險' },
            { k: '申請內容', v: '消費者喝完宣稱「一週輕盈」的飲品體重沒變化，主張商品無效請求理賠' }
          ],
          verdicts: ['核准理賠', '駁回申請'],
          ansVerdict: '駁回申請',
          reasons: ['未造成體傷或財損', '屬公共意外險範圍', '飲料非工業產品'],
          ansReason: '未造成體傷或財損',
          why: '產品責任險只賠「缺陷造成第三人體傷或財損」，單純功效不如預期或廣告不實不在理賠範圍。'
        },
        {
          no: 'C-203',
          tag: '產品責任險',
          facts: [
            { k: '投保內容', v: '外帶熱湯品牌投保產品責任險' },
            { k: '事故經過', v: '杯蓋設計不良且未標示「高溫燙口」，顧客拿起飲用時灑出燙傷手部就醫' }
          ],
          verdicts: ['核准理賠', '駁回申請'],
          ansVerdict: '核准理賠',
          reasons: ['設計與標示不當致第三人體傷', '屬顧客個人疏忽', '屬員工職業傷害'],
          ansReason: '設計與標示不當致第三人體傷',
          why: '產品設計錯誤、製造瑕疵或使用說明標示不當造成第三人體傷或財損，正是產品責任險承保的核心。'
        },
        {
          no: 'C-204',
          tag: '公共意外責任險',
          facts: [
            { k: '投保內容', v: '複合式電影院依法投保公共意外責任險' },
            { k: '事故經過', v: '散場走道剛拖完地未放警告牌，一名觀眾滑倒骨折送醫' }
          ],
          verdicts: ['核准理賠', '駁回申請'],
          ansVerdict: '核准理賠',
          reasons: ['營業場所管理疏失致第三人體傷', '應改由產品責任險理賠', '只有員工滑倒才賠'],
          ansReason: '營業場所管理疏失致第三人體傷',
          why: '公共場所業主在營業處所執行業務或設施管理疏失造成顧客傷亡，屬公共意外責任險範圍。'
        },
        {
          no: 'C-205',
          tag: '職業災害保險',
          facts: [
            { k: '申請對象', v: '17 歲打工學生（已依法加保），騎車上班途中遭撞傷' },
            { k: '爭議點', v: '老闆說：「不在店裡受傷，而且你未滿 18 歲，應該不算職災，保險公司也不會理賠！」' }
          ],
          verdicts: ['符合職災給付', '不符合職災給付'],
          ansVerdict: '符合職災給付',
          reasons: ['滿 15 歲且通勤途中屬職傷（保險人為勞保局）', '必須滿 20 歲才可納保', '只有店內工作才算職傷'],
          ansReason: '滿 15 歲且通勤途中屬職傷（保險人為勞保局）',
          why: '職災保險強制保障年滿 15 歲以上勞工，保險人是「勞保局」而非一般保險公司；上下班合理路途往返受傷害也屬職業傷害。'
        },
        {
          no: 'C-206',
          tag: '保證保險 & 人身險區辨',
          facts: [
            { k: '投保內容', v: '零售公司擔心會計挪用公款，想投保「保證保險」' },
            { k: '新人疑問', v: '這張保單算是「財產保險」還是「人身保險」？' }
          ],
          verdicts: ['歸類財產保險', '歸類人身保險'],
          ansVerdict: '歸類財產保險',
          reasons: ['保員工不誠實致公司損失之賠償責任', '因為牽涉到「人」的行為', '只有火災與海運才算財產險'],
          ansReason: '保員工不誠實致公司損失之賠償責任',
          why: '保證保險雖然因「員工不誠實或債務人不履約」觸發，但保險標的是財產上的賠償損失，依法屬於財產保險（產險）。'
        }
      ]
    },
    {
      id: 'm-ch2-startup',
      ch: 'ch02',
      chShort: 'CH2',
      topicId: 'startup-modes',
      type: 'triage',
      title: 'SOHO 雙軸診斷所：別把兩條線混在一起',
      role: '接案顧問',
      goalText: '完整判對 4／5 份診斷單',
      passCount: 4,
      brief: '每位工作者都同時有「工作性質」與「工作型態」兩條獨立標籤，一次判準兩個軸才算過關！',
      cases: [
        {
          prompt: '小安平日是銀行全職專員，下班與假日替小商家撰寫品牌視覺與社群海報。',
          axisA: { label: '軸 1｜依工作性質', options: ['創意型', '資訊型', '諮詢型', '業務型'], ans: '創意型' },
          axisB: { label: '軸 2｜依工作型態', options: ['創業型', '自雇型', '兼差型', '在職型'], ans: '兼差型' },
          why: '設計海報屬「創意型」；另有正職、下班額外接案屬「兼差型」。'
        },
        {
          prompt: '阿凱受僱於台北軟體公司領固定月薪，但住台南遠端連線在家開發系統。',
          axisA: { label: '軸 1｜依工作性質', options: ['創意型', '資訊型', '諮詢型', '業務型'], ans: '資訊型' },
          axisB: { label: '軸 2｜依工作型態', options: ['創業型', '自雇型', '兼差型', '在職型'], ans: '在職型' },
          why: '軟體系統開發屬「資訊型」；受僱公司遠端在家辦公屬「在職型（受雇型）」。'
        },
        {
          prompt: '林小姐自己成立小型財務稅務顧問工作室，聘了 3 位助理一起服務企業客戶。',
          axisA: { label: '軸 1｜依工作性質', options: ['創意型', '資訊型', '諮詢型', '業務型'], ans: '諮詢型' },
          axisB: { label: '軸 2｜依工作型態', options: ['創業型', '自雇型', '兼差型', '在職型'], ans: '創業型' },
          why: '財稅顧問輔導屬「諮詢型」；自行創業且聘有少數員工屬「創業型」。'
        },
        {
          prompt: '陳先生不聘任何員工，自己一人靠推廣保單與房產媒合賺取佣金，自負盈虧。',
          axisA: { label: '軸 1｜依工作性質', options: ['創意型', '資訊型', '諮詢型', '業務型'], ans: '業務型' },
          axisB: { label: '軸 2｜依工作型態', options: ['創業型', '自雇型', '兼差型', '在職型'], ans: '自雇型' },
          why: '銷售推廣與仲介媒合屬「業務型」；一人接案未聘員工屬「自雇型」。'
        },
        {
          prompt: '某「拍賣網站平台方」與在上面賣二手書的「賣家」，各自主要賺什麼錢？',
          axisA: { label: '拍賣平台方', options: ['廠商廣告／手續費／刊登費', '銷貨收入', '業配費與抖內'], ans: '廠商廣告／手續費／刊登費' },
          axisB: { label: '拍賣賣家', options: ['廠商廣告／手續費／刊登費', '銷貨收入', '頻道訂閱費'], ans: '銷貨收入' },
          why: '平台提供媒合系統賺廣告・成交手續費・刊登費；賣家直接出貨賺銷貨收入。'
        }
      ]
    },
    {
      id: 'm-ch2-swot',
      ch: 'ch02',
      chShort: 'CH2',
      topicId: 'swot',
      type: 'spotError',
      title: 'SWOT 會議抓包：找出 4 份寫錯的簡報',
      role: '策略審查長',
      goalText: '抓出並修正 3／4 份簡報錯誤',
      passCount: 3,
      brief: '新創團隊交來 4 份 SWOT 草案，每份都混進了「1 個觀念硬傷」。點出錯的那句，再選對的修正！',
      cases: [
        {
          docTitle: '草案 A｜手搖飲品牌內外環境盤點',
          lines: [
            { text: 'S 優勢：擁有獨家烘茶技術與忠實會員' },
            { text: 'W 劣勢：市區門市租金偏高且人力流動大' },
            { text: 'O 機會：政府推出商圈振興補助計畫' },
            { text: 'W 劣勢：對面新開了兩家低價連鎖茶飲搶客', bad: true }
          ],
          fixes: ['應改列為 T 威脅（外部不利）', '應改列為 O 機會（外部有利）', '應改列為 S 優勢（內部有利）'],
          ansFix: '應改列為 T 威脅（外部不利）',
          why: '新競爭對手展店是企業無法控制的「外部環境不利因素」，應列為 T 威脅而非內部 W 劣勢。'
        },
        {
          docTitle: '草案 B｜運動品牌策略建議書',
          lines: [
            { text: '現況：我們研發強（S），剛好全民瘋路跑（O）' },
            { text: '診斷：屬於 SO 內外皆佳的絕佳組合' },
            { text: '建議：採 WT 防禦性策略，先關店縮編保現金', bad: true },
            { text: '備註：下季確認預算後執行' }
          ],
          fixes: ['應改採 SO 增長性策略（擴大投資搶市）', '應改採 ST 多元化策略（轉戰其他產業）', '應改採 WO 扭轉性策略（結盟補短板）'],
          ansFix: '應改採 SO 增長性策略（擴大投資搶市）',
          why: 'S＋O 是內外條件都好，應該積極投資擴張（SO 增長性），WT 才是內外交迫的止血策略。'
        },
        {
          docTitle: '草案 C｜小型甜點工作室 SWOT',
          lines: [
            { text: 'S 優勢：今年夏天氣溫偏高且觀光客暴增', bad: true },
            { text: 'W 劣勢：只有兩位師傅，產能不足接大單' },
            { text: 'O 機會：百貨公司正在招商快閃櫃' },
            { text: 'T 威脅：奶油等進口原物料持續漲價' }
          ],
          fixes: ['應改列為 O 機會（外部有利條件）', '應改列為 T 威脅（外部不利條件）', '應改列為 W 劣勢（內部不利條件）'],
          ansFix: '應改列為 O 機會（外部有利條件）',
          why: '氣溫與觀光客增加不是公司自己打造的能力，屬於「外部環境」帶來的有利條件（O 機會）。'
        },
        {
          docTitle: '草案 D｜新創咖啡機品牌策略',
          lines: [
            { text: '現況：製造強（S），但平價替代品大量出現（T）' },
            { text: '目標：利用製造強項跨足車用保溫模組避開紅海' },
            { text: '策略名稱：這是 WO 扭轉性策略', bad: true },
            { text: '預算：從既有盈餘提撥 20%' }
          ],
          fixes: ['應正名為 ST 多元化策略', '應正名為 SO 增長性策略', '應正名為 WT 防禦性策略'],
          ansFix: '應正名為 ST 多元化策略',
          why: '靠自身優勢（S）跨入新領域以分散外部威脅（T），稱為「ST 多元化策略」。'
        }
      ]
    },
    {
      id: 'm-ch2-crisis',
      ch: 'ch02',
      chShort: 'CH2',
      topicId: 'crisis',
      type: 'story',
      title: '危機 48 小時：守住品牌信任生存戰',
      role: '烘焙品牌危機指揮官',
      goalText: '完成 4 回合並守住 信任值 ≥ 60 且 現金 ≥ 20 萬',
      passRule: { trust: 60, cash: 20 },
      brief: '你剛當上 3 家分店烘焙坊的店長。接下來 48 小時要同時顧好「現金」與「品牌信任」，一旦歸零直接失敗！',
      startStats: { cash: 100, trust: 65 },
      rounds: [
        {
          stage: '潛伏期（發生前）',
          prompt: '夏天天氣變熱，品管提議花 15 萬升級冷鏈監測並演練回收 SOP。',
          choices: [
            { text: '照做！提前建立通報與回收 SOP', cash: -15, trust: 10, why: '潛伏期投資預防與演練，讓後面爆發時能大幅減少損害與賠償。' },
            { text: '太貴了先省下來，出事再說', cash: 0, trust: -15, why: '省了小錢卻缺乏預警機制，風險一旦爆發只能手忙腳亂。' }
          ]
        },
        {
          stage: '爆發期（發生當下）',
          prompt: '週五晚上 9 點，社群爆出 4 位客人吃完鮮奶蛋糕拉肚子！',
          choices: [
            { text: '立刻啟動應變小組、確認受影響批次並暫停販售', cash: -20, trust: 15, why: '爆發期第一優先是「啟動小組、確認危機位置與保護人身安全」。' },
            { text: '等週一上班再叫主管開會討論', cash: -5, trust: -35, why: '錯過黃金應變時間，更多顧客誤食會讓傷害與怒火倍增。' },
            { text: '叫工讀生在各社團各自留言解釋', cash: 0, trust: -25, why: '缺乏統一發言窗口，說法不一反而引起更多揣測與炎上。' }
          ]
        },
        {
          stage: '處置期（損害控制）',
          prompt: '確定是某一批原料運輸失溫，記者打來詢問，受害者要求退費與醫療賠償。',
          choices: [
            { text: '單一發言人公開致歉、說明原因，主動全額退費並負擔醫藥費', cash: -25, trust: 20, why: '誠懇面對＋統一對外說明＋協商補償，正是「轉危為安」的關鍵。' },
            { text: '強調都是物流商的錯，本公司也是受害者', cash: -5, trust: -30, why: '急著卸責會讓社會認為缺乏擔當，信任度瞬間崩盤。' }
          ]
        },
        {
          stage: '善後期（風波過後）',
          prompt: '賠償告一段落、風波漸息，門市生意回到 6 成。你下一步做什麼？',
          choices: [
            { text: '檢討成因、公布第三方檢驗報告與改善流程，重塑商譽', cash: -10, trust: 15, why: '善後期不只是收尾，而是「檢討績效、防再犯、重建信任」。' },
            { text: '慶幸過關，趕快促銷買一送一忘掉這件事', cash: -10, trust: -15, why: '沒有修補漏洞，同樣危機隨時重演，顧客也不會真正放心。' }
          ]
        }
      ]
    },
    {
      id: 'm-ch2-risks',
      ch: 'ch02',
      chShort: 'CH2',
      topicId: 'risks',
      type: 'triage',
      title: '創業風險急救室：分清內外與對策',
      role: '營運顧問',
      goalText: '完整判對 4／5 個創業警報',
      passCount: 4,
      brief: '遇到麻煩別急著喊衰！先分清是「外部不可直控」還是「內部能管理」，再挑對的解決手段。',
      cases: [
        {
          prompt: '附近 3 個月內連續開了 5 家類似的平價早餐店，營業額掉了 3 成。',
          axisA: { label: '風險歸屬', options: ['市場風險（外部）', '經營風險（內部）', '資金風險（內部）'], ans: '市場風險（外部）' },
          axisB: { label: '最適對策', options: ['差異化產品順勢應變', '訂書面合夥契約', '投保火災保險'], ans: '差異化產品順勢應變' },
          why: '同業飽和屬外部「市場風險」，無法靠內部管帳消除，須調整商品差異化應變。'
        },
        {
          prompt: '大客戶拖延 90 天未付貨款，下週發不出員工薪水。',
          axisA: { label: '風險歸屬', options: ['法律風險（外部）', '資金風險（內部）', '災害風險（外部）'], ans: '資金風險（內部）' },
          axisB: { label: '最適對策', options: ['強化現金流與應收帳控管', '祈禱景氣好轉', '投保公共意外險'], ans: '強化現金流與應收帳控管' },
          why: '現金周轉失靈屬內部「資金風險」，應靠預備金與帳期控管改善。'
        },
        {
          prompt: '政府公告半年後全面禁用一次性塑膠杯，包裝成本勢必上升。',
          axisA: { label: '風險歸屬', options: ['法律風險（外部）', '合夥風險（內部）', '資金風險（內部）'], ans: '法律風險（外部）' },
          axisB: { label: '最適對策', options: ['提早合規更換環保包材', '強迫顧客自備杯不改', '責怪競爭對手'], ans: '提早合規更換環保包材' },
          why: '法規政策變動屬外部「法律風險」，企業只能提早合規調整。'
        },
        {
          prompt: '兩位創辦好友對「要不要開分店」吵翻天，其中一人想直接退股搬走配方。',
          axisA: { label: '風險歸屬', options: ['市場風險（外部）', '合夥風險（內部）', '災害風險（外部）'], ans: '合夥風險（內部）' },
          axisB: { label: '最適對策', options: ['事前明訂書面權責與退場條款', '投保海上保險', '減少廣告預算'], ans: '事前明訂書面權責與退場條款' },
          why: '團隊歧見拆夥屬內部「合夥風險」，需靠契約與清楚權責預防。'
        },
        {
          prompt: '強颱侵襲淹沒一樓倉庫，存貨與包裝機幾乎報廢。',
          axisA: { label: '風險歸屬', options: ['災害風險（外部）', '經營風險（內部）', '合夥風險（內部）'], ans: '災害風險（外部）' },
          axisB: { label: '最適對策', options: ['投保火險延伸水災險（風險移轉）', '改寫員工排班表', '只做風險規避'], ans: '投保火險延伸水災險（風險移轉）' },
          why: '天災屬外部「災害風險」，適合以保險進行風險移轉降低毀滅性損失。'
        }
      ]
    },
    {
      id: 'm-ch2-entrepreneur',
      ch: 'ch02',
      chShort: 'CH2',
      topicId: 'entrepreneur',
      type: 'spotError',
      title: '創業傳記抓包：別再混寫特質與角色',
      role: '商業雜誌總編輯',
      goalText: '抓出並修正 3／3 則報導錯誤',
      passCount: 3,
      brief: '實習記者寫了 3 段企業家報導，每段都有 1 個分類錯誤。把它抓出來！',
      cases: [
        {
          docTitle: '報導 1｜跨國電器集團專訪',
          lines: [
            { text: '「總裁最讓我佩服的『組織角色』，就是他的預警性與前瞻性」', bad: true },
            { text: '他比對手早三年察覺高齡市場需求並提前佈局。' },
            { text: '同時他也積極投入偏鄉修繕，善盡公益者角色。' }
          ],
          fixes: ['預警性（前瞻性）屬「人格特質」，不是組織角色', '高齡市場屬外部風險', '公益者應改列為人格特質'],
          ansFix: '預警性（前瞻性）屬「人格特質」，不是組織角色',
          why: '預警性、自主性、競爭積極性、風險承擔性、創新性皆為內在「人格特質」。'
        },
        {
          docTitle: '報導 2｜共享空間創辦人筆記',
          lines: [
            { text: '熊彼得認為創新有五種模式。' },
            { text: '把閒置辦公室整合成共享媒合平台，創造出全新商業架構。' },
            { text: '「這不叫創新，因為沒有發明實體新機器！」', bad: true }
          ],
          fixes: ['打造新媒合架構屬熊彼得「新產業組織的創造」', '必須拿到專利才算創新', '共享平台屬於原料創新'],
          ansFix: '打造新媒合架構屬熊彼得「新產業組織的創造」',
          why: '熊彼得創新五模式含：新產品、新技術、新市場、新原料、新產業組織。'
        },
        {
          docTitle: '報導 3｜社論：企業家的兩欄清單',
          lines: [
            { text: '五大特質中的第 1 項是「自主性」。' },
            { text: '五大角色中的第 1 項是「決策者（仲裁者）」。' },
            { text: '「因此書上五大特質與五大角色是一對一固定配對。」', bad: true }
          ],
          fixes: ['兩組清單彼此獨立，並非一對一對應', '自主性應對應公益者', '企業家只需具備其中一項'],
          ansFix: '兩組清單彼此獨立，並非一對一對應',
          why: '特質描述「個性傾向」，角色描述「對組織與社會的職責」，兩軸彼此獨立。'
        }
      ]
    },

    /* =================== CH1, CH3-CH6 FLAGSHIP MISSIONS =================== */
    {
      id: 'm-ch1-boss',
      ch: 'ch01',
      chShort: 'CH1',
      topicId: 'csr',
      type: 'judge',
      title: '商業與 CSR 審查官：4 張檢舉單',
      role: '商會合規審查員',
      goalText: '判對 3／4 張檢舉單',
      passCount: 3,
      brief: '判斷案件到底屬哪一層責任，或是否構成商業行為——並說出決定性理由。',
      cases: [
        {
          no: 'C-101',
          tag: '商業行為判定',
          facts: [{ k: '案情', v: '學生社團舉辦慈善義賣蛋糕，扣除成本後所有盈餘全數捐給動保協會' }],
          verdicts: ['屬商業行為', '不屬商業行為'],
          ansVerdict: '不屬商業行為',
          reasons: ['欠缺「以營利為目的」', '蛋糕不是實體商品', '沒有雙方合意'],
          ansReason: '欠缺「以營利為目的」',
          why: '商業行為需同時符合：營利目的、對價交易、雙方自願、合法合規四要件。'
        },
        {
          no: 'C-102',
          tag: 'CSR 層級',
          facts: [{ k: '案情', v: '成衣廠在完全符合當地法規下，仍將未售出新衣全數焚毀拒絕轉贈，引發網友抵制' }],
          verdicts: ['違反法律責任', '違背倫理責任', '僅未盡自由裁量'],
          ansVerdict: '違背倫理責任',
          reasons: ['沒違法但違背社會道德期待，會被譴責', '會遭法院判刑罰金', '不會有任何負面輿論'],
          ansReason: '沒違法但違背社會道德期待，會被譴責',
          why: '「沒違法卻會被罵」是倫理責任的經典判準；「沒做也不會被罵」才是自由裁量責任。'
        },
        {
          no: 'C-103',
          tag: '商業效用陷阱',
          facts: [{ k: '案情', v: '銀行推出購屋分期貸款，讓消費者現在就能買房入住，不必等存滿 20 年' }],
          verdicts: ['創造時間效用', '創造地域效用', '創造形式效用'],
          ansVerdict: '創造時間效用',
          reasons: ['資金融通提前滿足購買力', '改變房屋地理位置', '加工改變建材形狀'],
          ansReason: '資金融通提前滿足購買力',
          why: '別只記得倉儲業！金融業透過跨期資金融通同樣創造「時間效用」。'
        },
        {
          no: 'C-104',
          tag: '貨幣辨識陷阱',
          facts: [{ k: '案情', v: '經濟學上討論「流通中的貨幣」時，是否包含你錢包裡的「信用卡」與「比特幣」？' }],
          verdicts: ['都算貨幣', '都不算貨幣'],
          ansVerdict: '都不算貨幣',
          reasons: ['信用交易工具與虛擬資產非屬經濟學貨幣', '只有現金不算貨幣', '比特幣算法定貨幣'],
          ansReason: '信用交易工具與虛擬資產非屬經濟學貨幣',
          why: '支票、塑膠貨幣（卡）、虛擬貨幣在經濟學上皆屬於「非貨幣」。'
        }
      ]
    },
    {
      id: 'm-ch3-boss',
      ch: 'ch03',
      chShort: 'CH3',
      topicId: 'consumer-law',
      type: 'judge',
      title: '消保與金流稽核員：退貨與扣款爭議',
      role: '消保稽核專員',
      goalText: '判對 3／4 件爭議案',
      passCount: 3,
      brief: '遇到網購退貨吵架、或是卡片扣款爭議，抓出法規與支付工具的關鍵界線。',
      cases: [
        {
          no: 'C-301',
          tag: '猶豫期爭議',
          facts: [{ k: '案情', v: '買家網購刻有姓名縮寫的客製化皮帶，第 3 天反悔要求依 7 天猶豫期無條件退費' }],
          verdicts: ['賣家須退費', '賣家可依法拒絕'],
          ansVerdict: '賣家可依法拒絕',
          reasons: ['屬「客製化給付」法定例外', '只有超過 30 天才不能退', '網購本來就沒猶豫期'],
          ansReason: '屬「客製化給付」法定例外',
          why: '客製化商品、生鮮易腐品、已拆封影音軟體與個人衛生用品、報刊、數位內容與國際機票皆不適用 7 天猶豫期。'
        },
        {
          no: 'C-302',
          tag: '現物要約',
          facts: [{ k: '案情', v: '消費者沒下單，某廠商卻逕自寄來一盒保健品，附單據說「不退回視同購買」' }],
          verdicts: ['消費者必須寄回否則付錢', '免負保管與付款義務'],
          ansVerdict: '免負保管與付款義務',
          reasons: ['屬未同意寄送之現物要約', '須先付一半違約金', '寄出即視為契約成立'],
          ansReason: '屬未同意寄送之現物要約',
          why: '未經消費者同意而郵寄之商品屬「現物要約」，消費者不負保管義務，更無須付款。'
        },
        {
          no: 'C-303',
          tag: '金流工具辨識',
          facts: [{ k: '案情', v: '某張卡「原則無固定信用上限，但下期帳單到期必須一次全繳、不能只繳最低」' }],
          verdicts: ['信用卡（Credit）', '簽帳卡（Charge）', '簽帳金融卡（Debit）'],
          ansVerdict: '簽帳卡（Charge）',
          reasons: ['無固定額度且不享循環息', '刷卡當下直接扣存款', '必須先儲值才能刷'],
          ansReason: '無固定額度且不享循環息',
          why: 'Debit＝即時扣存款；Credit＝有額度可循環息；Charge＝無固定額度但須一次全額繳清。'
        },
        {
          no: 'C-304',
          tag: '物流 vs 商流',
          facts: [{ k: '案情', v: '買賣雙方簽訂貨權移轉契約，貨物仍放在工廠尚未派車載走。這一步已完成哪種流？' }],
          verdicts: ['已完成商流', '已完成物流'],
          ansVerdict: '已完成商流',
          reasons: ['商流標的＝所有權移轉', '簽約就等同完成運輸', '只有交貨後才有所有權'],
          ansReason: '商流標的＝所有權移轉',
          why: '商流移轉的是「產權／所有權」，物流移轉的才是「實體貨物」。'
        }
      ]
    },
    {
      id: 'm-ch4-boss',
      ch: 'ch04',
      chShort: 'CH4',
      topicId: 'online-goods',
      type: 'triage',
      title: '通路與網購分類官：雙層判定挑戰',
      role: '通路分析師',
      goalText: '完整判對 3／4 份通路案例',
      passCount: 3,
      brief: '分辨網購商品類型與批發角色，關鍵永遠不在名稱，而在「即時互動」與「所有權」。',
      cases: [
        {
          prompt: '小美在平台買「已錄好 30 支教學影片」的自學課，另一邊又預約了「真人同步視訊一對一家教」。',
          axisA: { label: '錄播影片課', options: ['實體商品', '數位化商品', '線上服務商品'], ans: '數位化商品' },
          axisB: { label: '同步視訊家教', options: ['實體商品', '數位化商品', '線上服務商品'], ans: '線上服務商品' },
          why: '非即時互動檔案傳送＝數位化商品；即時雙向互動無形服務＝線上服務商品。'
        },
        {
          prompt: 'A 業者不買斷商品、替廠商代銷領佣金；B 業者簽約買斷整區配額、自己扛庫存賺價差。',
          axisA: { label: 'A 業者角色', options: ['代理商', '經銷商', '中立型物流'], ans: '代理商' },
          axisB: { label: 'B 業者角色', options: ['代理商', '經銷商', '封閉型物流'], ans: '經銷商' },
          why: '無所有權賺佣金＝代理商；買斷取得所有權賺價差＝經銷商。'
        },
        {
          prompt: '某物流中心開放「所有企業委託寄倉配送」，但自己完全不買賣商品。',
          axisA: { label: '物流中心型態', options: ['封閉型', '營業型', '中立型'], ans: '中立型' },
          axisB: { label: '關鍵特徵', options: ['對外接單・純配送不賣貨', '只配自家門市', '兼營銷售商品'], ans: '對外接單・純配送不賣貨' },
          why: '中立型（泛用型）對外開放但不具所有權、不賣貨。'
        },
        {
          prompt: '招牌寫「眼鏡行」與招牌寫「量販店」，分別屬業種還是業態？',
          axisA: { label: '眼鏡行', options: ['業種店（賣什麼）', '業態店（怎麼賣）'], ans: '業種店（賣什麼）' },
          axisB: { label: '量販店', options: ['業種店（賣什麼）', '業態店（怎麼賣）'], ans: '業態店（怎麼賣）' },
          why: '從店名可看出賣什麼＝業種；從經營方法命名＝業態。'
        }
      ]
    },
    {
      id: 'm-ch5-boss',
      ch: 'ch05',
      chShort: 'CH5',
      topicId: 'chain-types',
      type: 'spotError',
      title: '加盟合約顧問：抓出 3 份話術漏洞',
      role: '創業加盟顧問',
      goalText: '抓出並修正 3／3 份合約誤導',
      passCount: 3,
      brief: '創業者把想簽的說明書拿來給你看，每份都有 1 句觀念錯了，別讓對方白白簽下去！',
      cases: [
        {
          docTitle: '說明書 A｜特許加盟（FC1）簡介',
          lines: [
            { text: '店面租賃與裝潢由加盟者自行負擔。' },
            { text: '總部負責品牌、培訓與營運決策規範。' },
            { text: '「因此特許加盟（FC1）的店面所有權與全部決策權都歸加盟者。」', bad: true }
          ],
          fixes: ['FC1 店面自備，但決策管理權歸「總部」', 'FC1 店面全由總部出資', 'FC1 利潤 100% 歸總部'],
          ansFix: 'FC1 店面自備，但決策管理權歸「總部」',
          why: 'FC1 與 VC 最大差別在於「決策權在總部還是在加盟者」。'
        },
        {
          docTitle: '說明書 B｜3S 原則內部教育手冊',
          lines: [
            { text: '簡單化：用圖解降低新人操作門檻。' },
            { text: '專業化：總部採購行銷與門市服務明確分工。' },
            { text: '「統一 CIS 企業識別與中央廚房配料，這是屬於簡單化。」', bad: true }
          ],
          fixes: ['應歸類為「標準化（Standardization）」', '應歸類為「專業化」', '與 3S 原則無關'],
          ansFix: '應歸類為「標準化（Standardization）」',
          why: 'CIS、SOP 與中央廚房確保全國分店品質形象一致，屬「標準化」。'
        },
        {
          docTitle: '說明書 C｜微型企業定義備忘',
          lines: [
            { text: '微型企業指規模極小的獨立創業組織。' },
            { text: '「判定門檻是：含負責人總共未滿 5 人。」', bad: true },
            { text: '籌設分成評估・準備・營運三階段。' }
          ],
          fixes: ['應為「不含負責人」員工未滿 5 人', '應為未滿 50 人', '應為未滿 100 人'],
          ansFix: '應為「不含負責人」員工未滿 5 人',
          why: '微型企業定義為員工數（不含負責人）未滿 5 人之企業。'
        }
      ]
    },
    {
      id: 'm-ch6-boss',
      ch: 'ch06',
      chShort: 'CH6',
      topicId: 'pricing',
      type: 'story',
      title: '行銷長生存戰：新品上市 4 季抉擇',
      role: '新品行銷長（CMO）',
      goalText: '守住 利潤感 ≥ 60 且 市占信任 ≥ 60',
      passRule: { cash: 60, trust: 60 },
      brief: '你要操盤一款「智能隨身空氣清淨機」從導入到成熟，每季選錯策略都會直接傷到營收或口碑！',
      startStats: { cash: 65, trust: 65 },
      rounds: [
        {
          stage: '第 1 季｜導入期訂價',
          prompt: '這款技術領先市場、研發砸了大錢，首批搶鮮客對價格不太敏感。怎麼訂價？',
          choices: [
            { text: '高價榨取（吸脂訂價），先高價回收研發成本', cash: 20, trust: 5, why: '技術創新且初期對手少，吸脂訂價可加速回收高昂研發投入。' },
            { text: '直接比成本還低賣出，看能不能紅', cash: -25, trust: 0, why: '導入期銷量還小且推廣費高，低於成本會讓現金流劇烈虧損。' }
          ]
        },
        {
          stage: '第 2 季｜導入期廣告',
          prompt: '大家根本還沒聽過「隨身清淨機」是什麼，這季廣告要講什麼？',
          choices: [
            { text: '告知性廣告：讓市場認識產品解決什麼痛點', cash: -5, trust: 15, why: '導入期消費者缺乏認知，廣告重點在「告知」而非猛喊折扣提醒。' },
            { text: '狂發提醒性廣告：「記得再來買喔！」', cash: -15, trust: -15, why: '客人連第一次都沒認識，提醒回購完全錯位（那是成熟期的工作）。' }
          ]
        },
        {
          stage: '第 3 季｜成長期通路與產品策略',
          prompt: '銷量飆升、對手開始抄襲模仿，這時產品定位與競爭怎麼拉開？',
          choices: [
            { text: '補強「附加產品」：免費延長保固＋說服性廣告強調差異', cash: 10, trust: 15, why: '成長期採說服性廣告＋附加服務能建立差異化，延長利潤高峰。' },
            { text: '停掉廣告跟服務，等著對手把市占搶光', cash: -15, trust: -25, why: '成長期是競爭者快速湧入階段，放棄差異化會提前跌入價格戰。' }
          ]
        },
        {
          stage: '第 4 季｜成熟期推廣模式',
          prompt: '現在已經成為普及的消費品，且賣場一堆相似競品。該把錢砸向哪種模式？',
          choices: [
            { text: '拉式策略（Pull）：對消費者打提醒性廣告＋促銷帶動進店', cash: 5, trust: 10, why: '普及消費品適合「拉式策略」拉消費者指定購買，並採提醒性廣告維持記憶。' },
            { text: '全面停止對消費者溝通，只靠業務敲大工廠門', cash: -15, trust: -15, why: '人員銷售推式策略更適合工業品（B2B），消費品忽略終端會迅速失聲。' }
          ]
        }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     Predict-First Gate (used at top of Lesson before diagram/tables!)
     -------------------------------------------------------------------------- */
  window.renderPredictGate = function (container, cfg, onDone) {
    if (!container || !cfg) return;
    var picked = null;
    function draw() {
      var answered = picked !== null;
      var ok = answered && picked === cfg.ans;
      container.innerHTML =
        '<div class="pg-card ' + (answered ? (ok ? 'is-ok' : 'is-no') : '') + '">' +
        '<div class="pg-head"><span class="pg-badge">先猜一題</span>' +
        (!answered ? '<button type="button" class="pg-skip js-skip">先偷看重點</button>' : '') +
        '</div>' +
        '<p class="pg-q">' + esc(cfg.q) + '</p>' +
        '<div class="pg-opts">' + cfg.opts.map(function (o, i) {
          var cls = 'pg-opt';
          if (answered) {
            if (i === cfg.ans) cls += ' is-correct';
            else if (i === picked) cls += ' is-wrong';
          }
          return '<button type="button" class="' + cls + '" data-i="' + i + '" ' + (answered ? 'disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + '</div>' +
        (answered
          ? '<div class="pg-fb">' +
            '<strong>' + (ok ? '猜中了！' : '反差揭曉：') + '</strong> ' + esc(cfg.why) +
            '</div>'
          : '') +
        '</div>';

      container.querySelectorAll('.pg-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          picked = Number(btn.getAttribute('data-i'));
          draw();
          if (onDone) onDone(picked === cfg.ans);
        });
      });
      var sk = container.querySelector('.js-skip');
      if (sk) {
        sk.addEventListener('click', function () {
          if (onDone) onDone(false, true);
        });
      }
    }
    draw();
  };

  /* --------------------------------------------------------------------------
     Mission Runner (judge / spotError / triage / story)
     -------------------------------------------------------------------------- */
  window.renderMission = function (container, mission, opts) {
    opts = opts || {};
    if (!container || !mission) return;

    function finishHtml(passed, score, total, customLine) {
      var saved = recordMissionClear(mission.id, score, total, passed);
      var stars = '★'.repeat(saved.stars) + '☆'.repeat(3 - saved.stars);
      return '<div class="ms-finish ' + (passed ? 'is-pass' : 'is-fail') + '">' +
        '<div class="ms-stars">' + stars + '</div>' +
        '<h3>' + (passed ? '破關成功！' : '差一點，再試一次！') + '</h3>' +
        '<p>' + esc(customLine || ('得分 ' + score + ' / ' + total + '｜通關門檻：' + mission.goalText)) + '</p>' +
        '<div class="ms-finish-actions">' +
        '<button type="button" class="btn btn-primary btn-sm js-replay">再玩一次</button>' +
        (mission.topicId ? '<a href="#/chapter/' + esc(mission.ch) + '/' + esc(mission.topicId) + '" class="btn btn-sm">看對應速查圖解</a>' : '') +
        (opts.onComplete ? '<button type="button" class="btn btn-soft btn-sm js-next-ms">回任務大廳</button>' : '') +
        '</div></div>';
    }

    function wireFinish() {
      var rp = container.querySelector('.js-replay');
      if (rp) rp.addEventListener('click', function () { window.renderMission(container, mission, opts); });
      var nm = container.querySelector('.js-next-ms');
      if (nm && opts.onComplete) nm.addEventListener('click', opts.onComplete);
    }

    /* ----- Type 1: judge (Verdict + Reason) ----- */
    if (mission.type === 'judge') {
      var idx = 0, score = 0, vPick = null, rPick = null, revealed = false;
      function drawJudge() {
        if (idx >= mission.cases.length) {
          container.innerHTML = finishHtml(score >= mission.passCount, score, mission.cases.length);
          wireFinish();
          return;
        }
        var c = mission.cases[idx];
        var okAll = revealed && vPick === c.ansVerdict && rPick === c.ansReason;
        var factsHtml = c.facts.map(function (f) {
          return '<div class="ms-fact"><small>' + esc(f.k) + '</small><span>' + esc(f.v) + '</span></div>';
        }).join('');

        container.innerHTML = '<div class="ms-arena">' +
          '<div class="ms-top"><span class="hl-pill hl-blue">' + esc(c.no) + '｜' + esc(c.tag) + '</span>' +
          '<span>進度 ' + (idx + 1) + ' / ' + mission.cases.length + ' ・ 已判對 <strong>' + score + '</strong></span></div>' +
          '<div class="ms-dossier">' + factsHtml + '</div>' +
          '<div class="ms-step-label">① 蓋章判決</div>' +
          '<div class="ms-opts">' + c.verdicts.map(function (v) {
            var cls = 'ms-opt' + (vPick === v ? ' is-picked' : '');
            if (revealed) {
              if (v === c.ansVerdict) cls += ' is-correct';
              else if (v === vPick) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" data-v="' + esc(v) + '" ' + (revealed ? 'disabled' : '') + '>' + esc(v) + '</button>';
          }).join('') + '</div>' +
          '<div class="ms-step-label" style="margin-top:12px;">② 選出決定性原因</div>' +
          '<div class="ms-opts stack">' + c.reasons.map(function (r) {
            var cls = 'ms-opt' + (rPick === r ? ' is-picked' : '');
            if (revealed) {
              if (r === c.ansReason) cls += ' is-correct';
              else if (r === rPick) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" data-r="' + esc(r) + '" ' + (revealed ? 'disabled' : '') + '>' + esc(r) + '</button>';
          }).join('') + '</div>' +
          (!revealed
            ? '<div class="ms-actions"><button type="button" class="btn btn-primary btn-sm js-submit" ' + (vPick && rPick ? '' : 'disabled') + '>蓋章送出判斷</button></div>'
            : '<div class="lab-fb ' + (okAll ? 'is-ok' : 'is-no') + '">' +
              '<strong>' + (okAll ? '雙層判斷全對！' : '部分有誤：') + '</strong>' + esc(c.why) +
              ' <button type="button" class="btn btn-primary btn-sm js-next" style="margin-left:8px;">' + (idx < mission.cases.length - 1 ? '下一件 →' : '看結算') + '</button></div>') +
          '</div>';

        container.querySelectorAll('[data-v]').forEach(function (b) {
          b.addEventListener('click', function () { vPick = b.getAttribute('data-v'); drawJudge(); });
        });
        container.querySelectorAll('[data-r]').forEach(function (b) {
          b.addEventListener('click', function () { rPick = b.getAttribute('data-r'); drawJudge(); });
        });
        var sub = container.querySelector('.js-submit');
        if (sub) sub.addEventListener('click', function () {
          revealed = true;
          if (vPick === c.ansVerdict && rPick === c.ansReason) score++;
          drawJudge();
        });
        var nx = container.querySelector('.js-next');
        if (nx) nx.addEventListener('click', function () { idx++; vPick = null; rPick = null; revealed = false; drawJudge(); });
      }
      drawJudge();
      return;
    }

    /* ----- Type 2: spotError (Click flawed line + choose fix) ----- */
    if (mission.type === 'spotError') {
      var sIdx = 0, sScore = 0, linePick = null, fixPick = null, sRev = false;
      function drawSpot() {
        if (sIdx >= mission.cases.length) {
          container.innerHTML = finishHtml(sScore >= mission.passCount, sScore, mission.cases.length);
          wireFinish();
          return;
        }
        var c = mission.cases[sIdx];
        var badLineIdx = c.lines.findIndex(function (l) { return l.bad; });
        var okAll = sRev && linePick === badLineIdx && fixPick === c.ansFix;

        container.innerHTML = '<div class="ms-arena">' +
          '<div class="ms-top"><span class="hl-pill hl-amber">' + esc(c.docTitle) + '</span>' +
          '<span>進度 ' + (sIdx + 1) + ' / ' + mission.cases.length + ' ・ 已抓對 <strong>' + sScore + '</strong></span></div>' +
          '<div class="ms-step-label">① 點出寫錯的那一句</div>' +
          '<div class="ms-memo">' + c.lines.map(function (ln, li) {
            var cls = 'ms-memo-line' + (linePick === li ? ' is-picked' : '');
            if (sRev) {
              if (ln.bad) cls += ' is-bad';
              else if (linePick === li) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" data-li="' + li + '" ' + (sRev ? 'disabled' : '') + '>' + esc(ln.text) + '</button>';
          }).join('') + '</div>' +
          '<div class="ms-step-label" style="margin-top:12px;">② 選擇正確修正</div>' +
          '<div class="ms-opts stack">' + c.fixes.map(function (fx) {
            var cls = 'ms-opt' + (fixPick === fx ? ' is-picked' : '');
            if (sRev) {
              if (fx === c.ansFix) cls += ' is-correct';
              else if (fx === fixPick) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" data-fx="' + esc(fx) + '" ' + (sRev ? 'disabled' : '') + '>' + esc(fx) + '</button>';
          }).join('') + '</div>' +
          (!sRev
            ? '<div class="ms-actions"><button type="button" class="btn btn-primary btn-sm js-submit" ' + (linePick !== null && fixPick ? '' : 'disabled') + '>送出抓包</button></div>'
            : '<div class="lab-fb ' + (okAll ? 'is-ok' : 'is-no') + '">' +
              '<strong>' + (okAll ? '精準抓包！' : '漏看重點：') + '</strong>' + esc(c.why) +
              ' <button type="button" class="btn btn-primary btn-sm js-next" style="margin-left:8px;">' + (sIdx < mission.cases.length - 1 ? '下一份 →' : '看結算') + '</button></div>') +
          '</div>';

        container.querySelectorAll('[data-li]').forEach(function (b) {
          b.addEventListener('click', function () { linePick = Number(b.getAttribute('data-li')); drawSpot(); });
        });
        container.querySelectorAll('[data-fx]').forEach(function (b) {
          b.addEventListener('click', function () { fixPick = b.getAttribute('data-fx'); drawSpot(); });
        });
        var sub = container.querySelector('.js-submit');
        if (sub) sub.addEventListener('click', function () {
          sRev = true;
          if (linePick === badLineIdx && fixPick === c.ansFix) sScore++;
          drawSpot();
        });
        var nx = container.querySelector('.js-next');
        if (nx) nx.addEventListener('click', function () { sIdx++; linePick = null; fixPick = null; sRev = false; drawSpot(); });
      }
      drawSpot();
      return;
    }

    /* ----- Type 3: triage (Dual-axis simultaneous diagnosis) ----- */
    if (mission.type === 'triage') {
      var tIdx = 0, tScore = 0, aPick = null, bPick = null, tRev = false;
      function drawTriage() {
        if (tIdx >= mission.cases.length) {
          container.innerHTML = finishHtml(tScore >= mission.passCount, tScore, mission.cases.length);
          wireFinish();
          return;
        }
        var c = mission.cases[tIdx];
        var okAll = tRev && aPick === c.axisA.ans && bPick === c.axisB.ans;

        function axisHtml(ax, pick, attr) {
          return '<div class="ms-axis"><div class="ms-step-label">' + esc(ax.label) + '</div>' +
            '<div class="ms-opts">' + ax.options.map(function (o) {
              var cls = 'ms-opt' + (pick === o ? ' is-picked' : '');
              if (tRev) {
                if (o === ax.ans) cls += ' is-correct';
                else if (o === pick) cls += ' is-wrong';
              }
              return '<button type="button" class="' + cls + '" ' + attr + '="' + esc(o) + '" ' + (tRev ? 'disabled' : '') + '>' + esc(o) + '</button>';
            }).join('') + '</div></div>';
        }

        container.innerHTML = '<div class="ms-arena">' +
          '<div class="ms-top"><span class="hl-pill hl-purple">雙軸診斷</span>' +
          '<span>進度 ' + (tIdx + 1) + ' / ' + mission.cases.length + ' ・ 已判對 <strong>' + tScore + '</strong></span></div>' +
          '<div class="ms-dossier"><p class="ms-prompt">' + esc(c.prompt) + '</p></div>' +
          '<div class="ms-axes">' + axisHtml(c.axisA, aPick, 'data-a') + axisHtml(c.axisB, bPick, 'data-b') + '</div>' +
          (!tRev
            ? '<div class="ms-actions"><button type="button" class="btn btn-primary btn-sm js-submit" ' + (aPick && bPick ? '' : 'disabled') + '>送出雙軸診斷</button></div>'
            : '<div class="lab-fb ' + (okAll ? 'is-ok' : 'is-no') + '">' +
              '<strong>' + (okAll ? '兩軸全中！' : '還差一點：') + '</strong>' + esc(c.why) +
              ' <button type="button" class="btn btn-primary btn-sm js-next" style="margin-left:8px;">' + (tIdx < mission.cases.length - 1 ? '下一題 →' : '看結算') + '</button></div>') +
          '</div>';

        container.querySelectorAll('[data-a]').forEach(function (b) {
          b.addEventListener('click', function () { aPick = b.getAttribute('data-a'); drawTriage(); });
        });
        container.querySelectorAll('[data-b]').forEach(function (b) {
          b.addEventListener('click', function () { bPick = b.getAttribute('data-b'); drawTriage(); });
        });
        var sub = container.querySelector('.js-submit');
        if (sub) sub.addEventListener('click', function () {
          tRev = true;
          if (aPick === c.axisA.ans && bPick === c.axisB.ans) tScore++;
          drawTriage();
        });
        var nx = container.querySelector('.js-next');
        if (nx) nx.addEventListener('click', function () { tIdx++; aPick = null; bPick = null; tRev = false; drawTriage(); });
      }
      drawTriage();
      return;
    }

    /* ----- Type 4: story (Cash / Trust survival game) ----- */
    if (mission.type === 'story') {
      var cash = mission.startStats.cash;
      var trust = mission.startStats.trust;
      var rIdx = 0, lastChoice = null;
      var isMarketing = mission.ch === 'ch06';
      var statALabel = isMarketing ? '利潤動能' : '現金（萬）';
      var statBLabel = isMarketing ? '市占信任' : '品牌信任';

      function drawStory() {
        var dead = cash <= 0 || trust <= 0;
        if (dead || rIdx >= mission.rounds.length) {
          var passed = !dead && cash >= mission.passRule.cash && trust >= mission.passRule.trust;
          var score = (passed ? mission.rounds.length : Math.max(1, rIdx - (dead ? 1 : 0)));
          var line = dead
            ? (cash <= 0 ? statALabel + '歸零，經營破局！' : statBLabel + '歸零，顧客流失破局！')
            : ('最終 ' + statALabel + ' ' + cash + ' ｜ ' + statBLabel + ' ' + trust + '（門檻：' + mission.goalText + '）');
          container.innerHTML = finishHtml(passed, score, mission.rounds.length, line);
          wireFinish();
          return;
        }
        var rd = mission.rounds[rIdx];
        var cashTone = cash >= 40 ? 'blue' : 'red';
        var trustTone = trust >= 60 ? 'green' : (trust >= 35 ? 'amber' : 'red');

        container.innerHTML = '<div class="ms-arena">' +
          '<div class="ms-hud">' +
          '<div class="ms-stat"><span>' + statALabel + '</span><div class="lab-meter-track"><div class="lab-meter-fill tone-' + cashTone + '" style="width:' + clamp(cash, 0, 100) + '%;"></div></div><strong>' + cash + '</strong></div>' +
          '<div class="ms-stat"><span>' + statBLabel + '</span><div class="lab-meter-track"><div class="lab-meter-fill tone-' + trustTone + '" style="width:' + clamp(trust, 0, 100) + '%;"></div></div><strong>' + trust + '</strong></div>' +
          '</div>' +
          '<div class="ms-top"><span class="hl-pill hl-red">' + esc(rd.stage) + '</span><span>回合 ' + (rIdx + 1) + ' / ' + mission.rounds.length + '</span></div>' +
          '<div class="ms-dossier"><p class="ms-prompt">' + esc(rd.prompt) + '</p></div>' +
          '<div class="lab-choice-stack">' + rd.choices.map(function (ch, i) {
            return '<button type="button" class="lab-action-btn" data-ch="' + i + '" ' + (lastChoice ? 'disabled' : '') + '>' + esc(ch.text) + '</button>';
          }).join('') + '</div>' +
          (lastChoice
            ? '<div class="lab-fb ' + (lastChoice.trust >= 0 && lastChoice.cash >= -25 ? 'is-ok' : 'is-no') + '">' +
              '<strong>變化：' + statALabel + ' ' + (lastChoice.cash >= 0 ? '+' : '') + lastChoice.cash + ' ｜ ' + statBLabel + ' ' + (lastChoice.trust >= 0 ? '+' : '') + lastChoice.trust + '</strong><br/>' +
              esc(lastChoice.why) +
              ' <button type="button" class="btn btn-primary btn-sm js-next" style="margin-left:8px;">' + (rIdx < mission.rounds.length - 1 ? '下一回合 →' : '看結局') + '</button></div>'
            : '') +
          '</div>';

        container.querySelectorAll('[data-ch]').forEach(function (b) {
          b.addEventListener('click', function () {
            var ch = rd.choices[Number(b.getAttribute('data-ch'))];
            cash = clamp(cash + ch.cash, 0, 100);
            trust = clamp(trust + ch.trust, 0, 100);
            lastChoice = ch;
            drawStory();
          });
        });
        var nx = container.querySelector('.js-next');
        if (nx) nx.addEventListener('click', function () { rIdx++; lastChoice = null; drawStory(); });
      }
      drawStory();
    }
  };

  window.MISSIONS_CATALOG = MISSIONS;
  window.MissionStore = {
    getAll: loadProgress,
    get: function (id) { return loadProgress()[id] || null; },
    getClearedCount: function () {
      var p = loadProgress();
      return MISSIONS.filter(function (m) { return p[m.id] && p[m.id].passed; }).length;
    },
    getByTopic: function (chId, topicId) {
      return MISSIONS.find(function (m) { return m.ch === chId && m.topicId === topicId; }) || null;
    },
    getById: function (id) {
      return MISSIONS.find(function (m) { return m.id === id; }) || null;
    },
    reset: function () { try { localStorage.removeItem(STORAGE_KEY); } catch (e) {} }
  };
})();

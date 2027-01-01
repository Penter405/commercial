/* ============================================================================
   CH1 商業基本概念 — 100% 完整涵蓋重點整理（p.2～p.19）
   圖解：12 節互動視覺圖表｜測驗：12 個最小主題（全原創短詞，未複製 PDF 既有試題）
   ============================================================================ */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch01',
  shortTitle: 'CH1',
  title: '商業基本概念',
  icon: 'building',
  weight: '8%',
  color: 'var(--ch1)',
  softColor: 'var(--ch1-soft)',
  summary: '商業意義、四條件、五要素、生產效用、交易／貨幣／產銷演進、組織與資本貿易、現代特質、CSR／倫理／ESG／SDGs／社會企業。',
  highlights: ['四條件與五要素', '貨幣與產銷演進', '組織與 BOT/貿易', 'CSR/倫理/SDGs'],

  topics: [
    {
      id: 'conditions',
      shortTitle: '意義・條件・要素',
      title: '商業的意義、四項成立條件與五大要素',
      subtitle: '狹義與廣義定義，以及成立商業行為的四項條件',
      mnemonic: '關鍵檢查：營利目的 ＋ 對價交換 ＋ 雙方合意 ＋ 合法合規',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '狹義 vs 廣義商業',
            badge: '範圍差異',
            items: [
              { badge: '狹義（固有商業）', tone: 'blue', title: '直接買賣商品', desc: '批發業、零售業等直接賺取價差的行業。' },
              { badge: '廣義商業', tone: 'green', color: 'var(--success)', title: '固有 ＋ 輔助商業', desc: '額外包含間接促成交易的：金融、仲介、運輸、倉儲業。' }
            ]
          },
          {
            kind: 'table',
            title: '商業活動成立四條件（缺一不可）',
            badge: '✓ vs ✕ 對照',
            tone: 'amber',
            table: {
              rowHead: '條件',
              cols: [
                { id: 'desc', label: '核心要求' },
                { id: 'ok', label: '成立案例 ✓' },
                { id: 'no', label: '不成立案例 ✕' }
              ],
              rows: [
                { label: '1. 以營利為目的', values: { desc: '追求合理利潤', ok: { text: '✓ 咖啡廳賣飲品賺利潤', tone: 'green' }, no: { text: '✕ 慈善募款餐會全數捐出', tone: 'red' } } },
                { label: '2. 發生交易行為', values: { desc: '有償交換／移轉所有權', ok: { text: '✓ 付費購買吉他', tone: 'green' }, no: { text: '✕ 免費贈送親友禮物', tone: 'red' } } },
                { label: '3. 出於雙方自願', values: { desc: '買賣雙方合意', ok: { text: '✓ 雙方議價成交', tone: 'green' }, no: { text: '✕ 脅迫對方低價讓售', tone: 'red' } } },
                { label: '4. 符合法律規範', values: { desc: '必須合法合規', ok: { text: '✓ 合法書店販售授權書籍', tone: 'green' }, no: { text: '✕ 非法盜版／網路詐欺', tone: 'red' } } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '商業經營五大基本要素',
            items: [
              { badge: '要素 1', title: '商品', desc: '有形物品（手機）＋無形勞務（課程）。' },
              { badge: '要素 2', title: '勞力', desc: '體力勞動＋腦力知識與專業證照。' },
              { badge: '要素 3', title: '資本', desc: '有形（資金機器）＋無形（商標專利）。' },
              { badge: '要素 4', title: '商業信用（商譽）', desc: '憑償債信賴取得賒購與銀行借貸。' },
              { badge: '要素 5', title: '商業組織', desc: '整合前四項要素並運作之營利團體。' }
            ]
          }
        ]
      },
      hook: '朋友把二手漫畫「免費送你」，或你在網上「低價搶到盜版書」——這些算不算商業行為？',
      goals: ['區分狹義與廣義商業', '用四項條件判斷是否成立商業行為', '認識五項商業經營基本要素'],
      lab: {
        type: 'conditionJudge',
        title: '商業行為四條件檢核',
        options: ['成立商業行為', '不成立（欠缺條件）'],
        cases: [
          { q: '夜市攤商合法進貨販賣飲料賺取價差。', ans: '成立商業行為', why: '同時具備營利目的、對價交易、雙方自願與合法合規四條件。' },
          { q: '社團辦慈善義賣，所得全數捐給公益團體不留利潤。', ans: '不成立（欠缺條件）', why: '欠缺「以營利為目的」條件，因此不屬商業行為。' },
          { q: '在二手群組以話術詐欺收款不出貨。', ans: '不成立（欠缺條件）', why: '違反法律規範，欠缺「合法合規」條件。' },
          { q: '親戚逢年過節免費贈送一盒禮盒。', ans: '不成立（欠缺條件）', why: '沒有對價交換，屬單純贈與而非交易行為。' }
        ]
      },
      misconceptions: [
        { wrong: '只要有錢進帳或東西轉手就算商業行為', right: '必須同時符合營利、交易、雙方自願、合法四項條件' },
        { wrong: '商業只有買賣商品的批發業與零售業', right: '廣義商業還包含金融、運輸、倉儲、仲介等輔助商業' }
      ],
      recap: [
        { q: '狹義商業包含什麼？', a: '固有商業：批發業與零售業' },
        { q: '商業行為缺少哪項就不算合法交易？', a: '營利・對價交易・雙方自願・合法合規' },
        { q: '商標與專利屬於哪一種要素？', a: '無形資本（商業經營五大要素之一）' }
      ]
    },
    {
      id: 'utilities',
      shortTitle: '生產與效用',
      title: '四種生產與六種效用全景對照',
      subtitle: '生產分類、創增效用與交易方式演進',
      mnemonic: '商業三效用：零售＝產權｜運輸＝地域（空間）｜倉儲與金融＝時間',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '生產種類',
            cols: [
              { id: 'action', label: '做什麼事' },
              { id: 'utility', label: '創增效用' },
              { id: 'industry', label: '代表行業' },
              { id: 'ex', label: '舉例' }
            ],
            rows: [
              { label: '原始生產', values: { action: '直接利用自然資源', utility: { text: '原始（本源）效用', tone: 'blue' }, industry: '農・林・漁・牧・礦', ex: '茶農採收茶葉' } },
              { label: '形式生產', values: { action: '加工改變形態性質', utility: { text: '形式效用', tone: 'purple' }, industry: '加工業・製造業', ex: '鮮果烘成水果乾' } },
              { label: '勞務生產', values: { action: '提供無形專業服務', utility: { text: '勞務效用', tone: 'amber' }, industry: '各類服務業', ex: '醫師看診／理髮' } },
              { label: '商業生產①', values: { action: '買賣移轉擁有權', utility: { text: '所有權（產權／占有）', tone: 'green' }, industry: '批發・零售業', ex: '超商結帳給顧客' } },
              { label: '商業生產②', values: { action: '改變商品儲存地點', utility: { text: '地域（空間／地方）', tone: 'green' }, industry: '運輸・物流業', ex: '產地運往都會門市' } },
              { label: '商業生產③', values: { action: '跨期保存／提前融資', utility: { text: '時間效用', tone: 'green' }, industry: '倉儲業・金融業', ex: '冷凍跨季／貸款買房' } }
            ],
            note: '必考提醒：除了「倉儲業」，「金融業」透過資金融通提前滿足購買力，也是創造「時間效用」！'
          }
        ]
      }
    },
    {
      id: 'evolution-money',
      shortTitle: '交易與貨幣演進',
      title: '貨幣六時期 × 經濟學「是 / 不是貨幣」紅綠燈表',
      subtitle: '貨幣本質、貨幣種類與非貨幣（支票・卡片・虛擬貨幣）區分',
      mnemonic: '非貨幣三兄弟：支票（單張票據）・塑膠貨幣（卡）・虛擬貨幣（比特幣）',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '交易方式演進',
            cols: [
              { id: 'barter', label: '物物交易（直接）' },
              { id: 'money', label: '貨幣交易（間接）' },
              { id: 'credit', label: '信用交易（延期）' }
            ],
            rows: [
              { label: '核心工具', values: { barter: '以物易物（無媒介）', money: '貝殼・金銀・紙鈔・電子貨幣', credit: '支票・信用卡・簽帳卡' } },
              { label: '優點', values: { barter: '免透過媒介', money: { text: '具共同價值計算標準', tone: 'green' }, credit: { text: '延期支付・方便免帶現', tone: 'green' } } },
              { label: '缺點', values: { barter: { text: '無統一標準・不易儲存', tone: 'red' }, money: '攜帶風險高・點收不便', credit: { text: '易過度消費造成透支', tone: 'red' } } }
            ]
          },
          {
            title: '貨幣六時期：經濟學上到底算不算貨幣？',
            badge: '超高頻陷阱',
            rowHead: '類型',
            cols: [
              { id: 'tools', label: '代表工具' },
              { id: 'period', label: '所屬交易時期' },
              { id: 'isMoney', label: '經濟學貨幣？' }
            ],
            rows: [
              { label: '1. 商品貨幣', values: { tools: '貝殼、皮革、牲畜', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣', tone: 'green' } } },
              { label: '2. 金屬貨幣', values: { tools: '金、銀、銅鑄幣', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣', tone: 'green' } } },
              { label: '3. 信用貨幣', values: { tools: '紙鈔(北宋交子)・鑄幣・支存・活存', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣（單張支票✕）', tone: 'green' } } },
              { label: '4. 塑膠貨幣', values: { tools: '信用卡、簽帳卡', period: { text: '信用交易時期', tone: 'amber' }, isMoney: { text: '✕ 非貨幣', tone: 'red' } } },
              { label: '5. 電子貨幣', values: { tools: '儲值卡、電子錢包餘額', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣', tone: 'green' } } },
              { label: '6. 虛擬貨幣', values: { tools: '比特幣、乙太幣', period: '加密資產', isMoney: { text: '✕ 非貨幣（無穩定儲藏）', tone: 'red' } } }
            ]
          }
        ]
      }
    },
    {
      id: 'evolution-prod',
      shortTitle: '產銷與經濟演進',
      title: '產銷經營五時期 & 商業價值四時期',
      subtitle: '產銷經營五時期與經濟價值四時期',
      mnemonic: '手工業分離「消」費・茅舍分離「銷」售・工廠誕生「複式簿記」',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'stepTimeline',
            title: '一、產銷經營五時期演進',
            data: {
              stages: [
                { step: '1', title: '家庭生產', time: '早期', goal: '產・消合一', tone: 'gray', points: ['自給自足，偶有多餘物品進行物物交換。'] },
                { step: '2', title: '手工業生產', time: '5～15 世紀', goal: '產「消」分離', tone: 'blue', points: ['工匠專業製作賣給顧客，出現類似「同業公會」組織。'] },
                { step: '3', title: '茅舍生產', time: '16～17 世紀', goal: '產「銷」分離', tone: 'purple', points: ['商人供應原料並包銷成品，為工廠制度前身。'] },
                { step: '4', title: '工廠生產', time: '18 世紀', goal: '機器專業分工', tone: 'amber', points: ['工業革命大量生產，誕生「複式簿記」制度。'] },
                { step: '5', title: '現代化生產', time: '19 世紀後', goal: '多角化・客製化', tone: 'green', points: ['大規模公司組織出現，重視品牌與差異化服務。'] }
              ]
            }
          },
          {
            kind: 'stepTimeline',
            title: '二、商業（經濟）價值四時期',
            data: {
              stages: [
                { step: 'I', title: '農業經濟（第一級）', goal: '自給自足・低價值', tone: 'gray', points: ['原始生產・初級產品。'], example: '種稻自食' },
                { step: 'II', title: '工業經濟（第二級）', goal: '重視功能・中價值', tone: 'blue', points: ['形式生產・標準化量產。'], example: '量產素色制服' },
                { step: 'III', title: '服務業經濟（第三級）', goal: '重視品質・中高價值', tone: 'purple', points: ['勞務生產・客製化服務。'], example: '量身訂製西裝' },
                { step: 'IV', title: '體驗經濟（第四級）', goal: '重視體驗・高價值', tone: 'green', points: ['創造難忘的顧客個性化感受。'], example: '觀光工廠 DIY 體驗' }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'orgs',
      shortTitle: '商業組織與法人',
      title: '商號與五種公司差異對照表',
      subtitle: '獨資・合夥・有限合夥與五種公司法定要件比較',
      mnemonic: '無限＝連帶無限・全體同意轉｜有限＝出資額為限・過半同意轉｜股份＝自由轉・1股1權',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            title: '表一：獨資 / 合夥 / 有限合夥',
            badge: '重點在法人資格',
            rowHead: '比較項目',
            cols: [
              { id: 'sole', label: '獨資' },
              { id: 'part', label: '合夥' },
              { id: 'lp', label: '有限合夥' }
            ],
            rows: [
              { label: '設立法源', values: { sole: '商業登記法', part: '商業登記法', lp: { text: '有限合夥法', tone: 'purple' } } },
              { label: '法人資格', values: { sole: { text: '✕ 無法人', tone: 'red' }, part: { text: '✕ 無法人', tone: 'red' }, lp: { text: '✓ 社團法人', tone: 'green' } } },
              { label: '出資人數', values: { sole: '1 人', part: '2 人以上', lp: '1 普通 ＋ 1 有限以上' } },
              { label: '清償責任', values: { sole: { text: '無限責任', tone: 'blue' }, part: { text: '連帶無限責任', tone: 'blue' }, lp: { text: '普通連帶無限／有限出資額為限', tone: 'amber' } } },
              { label: '股權轉讓', values: { sole: '自由轉讓', part: '全體同意', lp: '全體同意或依契約' } },
              { label: '表決權', values: { sole: '獨自決定', part: '1 人 1 權', lp: '1 人 1 權' } }
            ]
          },
          {
            title: '表二：五種公司完整 PK（全依公司法・全為社團法人）',
            badge: '必考核心表',
            rowHead: '比較項目',
            cols: [
              { id: 'unl', label: '無限公司' },
              { id: 'ltd', label: '有限公司' },
              { id: 'mix', label: '兩合公司' },
              { id: 'pub', label: '股份有限公司' },
              { id: 'cls', label: '閉鎖性股份' }
            ],
            rows: [
              { label: '法人資格', values: { unl: '社團法人', ltd: '社團法人', mix: '社團法人', pub: '社團法人', cls: '社團法人' } },
              { label: '最低人數', values: { unl: '2 人以上', ltd: { text: '1 人以上', tone: 'green' }, mix: '1 無限 + 1 有限', pub: '2 人(或政府/法人1人)', cls: { text: '股東 ≤ 50 人', tone: 'amber' } } },
              { label: '債務清償責任', values: { unl: { text: '連帶無限', tone: 'blue' }, ltd: { text: '出資額為限', tone: 'green' }, mix: { text: '無限：連帶／有限：出資額', tone: 'amber' }, pub: { text: '出資額為限', tone: 'green' }, cls: { text: '出資額為限', tone: 'green' } } },
              { label: '股權轉讓限制', values: { unl: { text: '全體同意', tone: 'red' }, ltd: { text: '過半數同意', tone: 'amber' }, mix: '無限全體／有限過半', pub: { text: '可自由轉讓', tone: 'green' }, cls: { text: '章程明定限制', tone: 'purple' } } },
              { label: '表決權', values: { unl: '1 人 1 權', ltd: '1 人 1 權', mix: '1 人 1 權', pub: { text: '1 股 1 權', tone: 'blue' }, cls: { text: '1 股 1 權（可多權）', tone: 'purple' } } },
              { label: '公開發行股票', values: { unl: '不可', ltd: '不可', mix: '不可', pub: { text: '✓ 可公開發行', tone: 'green' }, cls: { text: '✕ 不可公開發行', tone: 'red' } } }
            ],
            note: '法人二分速記：社團法人＝以「社員（人）」為基礎（營利/公益皆可，如公司）；財團法人＝以「財產」為基礎（僅限公益，如基金會）。'
          }
        ]
      }
    },
    {
      id: 'capital-trade',
      shortTitle: '資本・貿易・經營',
      title: '過境 vs 轉口視覺路線圖 & 五種經營商差異表',
      subtitle: '過境與轉口貿易流程、BOT 模式及五種經營方式',
      mnemonic: '過境＝借道不加工｜轉口＝加工再改裝｜BOT＝興建→營運→移轉',
      hot: true,
      diagram: {
        type: 'routeCompare',
        routes: [
          {
            title: '過境貿易',
            badge: '純借道轉運',
            tone: 'blue',
            color: 'var(--link-0)',
            steps: [
              { text: '甲國（賣方出口）' },
              { text: '乙國（港口中轉）', key: true },
              { text: '丙國（買方進口）' }
            ],
            note: '貨物僅途經乙國港口轉船，原封不動送往丙國，未做任何加工或拆換包裝。'
          },
          {
            title: '轉口貿易',
            badge: '有加工改包',
            tone: 'purple',
            color: 'var(--link-4)',
            steps: [
              { text: '甲國（賣方出口）' },
              { text: '乙國（重整／再製）', key: true },
              { text: '丙國（買方進口）' }
            ],
            note: '貨物先抵達乙國進行組裝、分裝或重新貼標後，再轉售給丙國買家。'
          },
          {
            title: 'BOT 公私合營模式',
            badge: '政府＋民間',
            tone: 'green',
            color: 'var(--success)',
            steps: [
              { text: 'Build 民間興建', key: true },
              { text: 'Operate 特許營運', key: true },
              { text: 'Transfer 移轉政府' }
            ],
            note: '民間出資興建公共建設並營運收費，合約期滿後交還政府（常見於交通與大型公共場館）。'
          }
        ],
        extraTable: {
          title: '依經營方式區分（五商比較）',
          rowHead: '商業類型',
          cols: [
            { id: 'own', label: '商品所有權' },
            { id: 'name', label: '交易名義' },
            { id: 'earn', label: '主要收入／舉例' }
          ],
          rows: [
            { label: '自營商', values: { own: { text: '✓ 有', tone: 'green' }, name: '自己名義', earn: '賺價差（雜貨店）' } },
            { label: '代理商（代辦）', values: { own: { text: '✕ 無', tone: 'red' }, name: { text: '委託人名義', tone: 'blue' }, earn: '賺佣金（廣告代理）' } },
            { label: '行紀商（牙行）', values: { own: { text: '✕ 無', tone: 'red' }, name: { text: '自己名義', tone: 'purple' }, earn: '動產買賣（報關行）' } },
            { label: '居間商（掮客）', values: { own: { text: '✕ 無', tone: 'red' }, name: '撮合雙方', earn: '介紹費（房屋仲介）' } },
            { label: '承攬商', values: { own: { text: '✕ 無', tone: 'red' }, name: { text: '自己名義', tone: 'purple' }, earn: '運送費（快遞公司）' } }
          ]
        }
      }
    },
    {
      id: 'traits',
      shortTitle: '現代特質與科技',
      title: '現代商業九大特質 & 七大科技創新總覽',
      subtitle: '現代商業九大特質與七項常用科技',
      mnemonic: '九大核心：分工・標準化・資本大眾・國際・業際整合・人性管理・客製・多角・數位',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '現代商業九大特質',
            items: [
              { badge: '1', title: '分工專業化', desc: '拆分流程由專人負責，提高效率品質。' },
              { badge: '2', title: '生產標準化', desc: '統一規格作業，確保品質穩定便量產。' },
              { badge: '3', title: '資本大眾化', desc: '公開發行股票募資，兩權（所有/經營）分離。' },
              { badge: '4', title: '經營國際化', desc: '跨國採購、設廠與全球行銷布局。' },
              { badge: '5', title: '業際整合化', desc: '跨產業異業合作、互補彼此資源。' },
              { badge: '6', title: '管理人性化', desc: '重視員工需求，例：彈性工時與家庭兼顧。' },
              { badge: '7', title: '商品客製化', desc: '小量多樣生產，依個別偏好量身打造。' },
              { badge: '8', title: '經營多角化', desc: '跨足多元事業版圖以分散單一風險。' },
              { badge: '9', tone: 'green', color: 'var(--success)', title: '資訊數位化', desc: '電腦化、行動 App 與數位行銷取代紙本。' }
            ]
          },
          {
            kind: 'cards',
            title: '七大科技創新應用',
            badge: '常考新名詞',
            tone: 'purple',
            items: [
              { badge: 'Big Data', tone: 'purple', title: '大數據', desc: '剖析龐大資料量，找出有價值的商業洞察。' },
              { badge: 'FinTech', tone: 'purple', title: '金融科技', desc: '結合科技創新之金融服務與數位支付。' },
              { badge: 'IoT', tone: 'purple', title: '物聯網', desc: '透過網路讓物品互聯以自動監控管理。' },
              { badge: 'AI', tone: 'purple', title: '人工智慧', desc: '讓機器具備類似人類的推理與行為模式。' },
              { badge: 'Sharing', tone: 'amber', title: '共享經濟', desc: '分享閒置資源給需求者以換取報酬（如共享單車/住宿）。' },
              { badge: 'Industry 4.0', tone: 'blue', title: '工業 4.0', desc: '機器與機器自動傳輸訊息進行智慧製造。' },
              { badge: 'Unmanned', tone: 'green', title: '無人商店', desc: '整合 AI 與 IoT，讓顧客自行完成結帳。' }
            ]
          }
        ]
      }
    },
    {
      id: 'social-csr-dev',
      shortTitle: '社會角色・CSR演進',
      title: '商業四大社會角色 VS CSR 三大發展時期',
      subtitle: '企業四個利害面向與企業社會責任（CSR）範圍演變',
      hot: true,
      diagram: {
        type: 'versus',
        left: {
          title: '商業四大社會角色',
          badge: '影響層面',
          items: [
            { label: '對個人', value: '滿足慾望、增加選擇、賺取所得' },
            { label: '對社會', value: '促進分工、創造就業、調節供需平衡物價' },
            { label: '對國家', value: '拓展貿易累積外匯、提高國民所得繁榮經濟' },
            { label: '對世界', value: '協助國際分工提升生活水準、促進文化交流' }
          ]
        },
        right: {
          title: 'CSR 觀念三大時期',
          badge: '負責對象漸擴',
          tone: 'good',
          items: [
            { label: '1. 個人責任（商人時期）', value: '只對「企業主」負責・目標：最大利潤' },
            { label: '2. 管理者責任（商業／信託管理）', value: '對「顧客・員工・老闆」負責（1930 年代）' },
            { label: '3. 廠商責任（企業／生活品質）', value: '對「整個社會」負責・主動改善問題（1960 年代）' }
          ]
        }
      }
    },
    {
      id: 'csr',
      shortTitle: 'CSR 四層判斷',
      title: 'CSR 四層責任金字塔（由基礎到最高）',
      subtitle: '經濟・法律・倫理・自由裁量四層責任比較',
      mnemonic: '經濟（錢）・法律（法）・倫理（社會期待）・自由裁量（自願行善）',
      hot: true,
      diagram: {
        type: 'layerStack',
        shape: 'pyramid',
        layers: [
          { short: '4. 自由裁量', badge: '主動自願', tone: 'green', hex: '#059669', title: '自由裁量責任（最高層）', desc: '為公益與社會福祉主動行善。沒違法、沒做不會被社會譴責。', example: '捐助偏鄉獎學金・認養森林生態。' },
          { short: '3. 倫理責任', badge: '被動回應', tone: 'amber', hex: '#d97706', title: '倫理責任', desc: '符合道德與社會期待。沒違法，但沒做到容易被社會譴責。', example: '採用動物友善原料・減少過度包裝。' },
          { short: '2. 法律責任', badge: '義務性', tone: 'blue', hex: '#2563eb', title: '法律責任', desc: '遵守國家法規（標示・勞基・環保）。違反即觸法並受法律制裁。', example: '依法投保勞保・正確標示食品成分。' },
          { short: '1. 經濟責任', badge: '最基本生存', tone: 'gray', hex: '#64748b', title: '經濟責任（基石）', desc: '創造利潤、維持營運、提供報酬與就業機會。做不到可能倒閉失業。', example: '穩定獲利・準時發薪與配息。' }
        ]
      },
      hook: '公司沒違法，卻仍然被大眾抵制罵翻——這到底踩到哪一層社會責任？',
      goals: ['分清經濟・法律・倫理・自由裁量四層', '秒懂「沒做會不會被罵」的關鍵判斷'],
      lab: {
        type: 'conditionJudge',
        title: 'CSR 四層責任分類判定',
        options: ['經濟責任', '法律責任', '倫理責任', '自由裁量責任'],
        cases: [
          { q: '企業依《勞基法》給付加班費並幫員工投保勞保。', ans: '法律責任', why: '屬於法定強制義務，不遵守會受法律制裁。' },
          { q: '飲料廠主動認養百公頃森林並全額補助偏鄉課輔。', ans: '自由裁量責任', why: '超越法律與道德期待的自願行善，沒做不會被譴責。' },
          { q: '賣場將剩餘即期食品在未違規下全數丟棄不願折價或分享。', ans: '倫理責任', why: '雖然沒有違法，但違背環保與社會期待，容易受到輿論批評。' },
          { q: '品牌穩定獲利並準時發放薪資與股東股利。', ans: '經濟責任', why: '企業生存與提供報酬是最底層的經濟責任。' }
        ]
      },
      misconceptions: [
        { wrong: '沒違法就代表已經善盡全部社會責任', right: '法律只是最低門檻，其上還有倫理與自由裁量責任' },
        { wrong: '不做公益捐款會受社會強烈譴責', right: '主動公益屬自由裁量責任，沒做通常不會被譴責' }
      ],
      recap: [
        { q: '沒違法但會被輿論譴責是哪層？', a: '倫理責任' },
        { q: '最底層基石責任是什麼？', a: '經濟責任（獲利與生存）' },
        { q: '主動捐款做公益屬哪層？', a: '自由裁量責任' }
      ]
    },
    {
      id: 'ethics',
      shortTitle: '企業倫理',
      title: '企業倫理對象（內／外）與五大不道德行為',
      subtitle: '內部與外部利害關係人及商業倫理重點',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '企業倫理涵蓋對象',
            table: {
              rowHead: '對象分類',
              cols: [
                { id: 'who', label: '對象' },
                { id: 'focus', label: '倫理重點項目' }
              ],
              rows: [
                { label: '內部倫理', values: { who: { text: '員工', tone: 'blue' }, focus: '合理薪資福利、安全工作環境、升遷與勞工權益' } },
                { label: '內部倫理', values: { who: { text: '股東（投資者）', tone: 'blue' }, focus: '善盡管理謀利、提供透明營運資訊' } },
                { label: '外部倫理', values: { who: { text: '消費者', tone: 'green' }, focus: '誠信提供安全品質、重視顧客意見回饋' } },
                { label: '外部倫理', values: { who: { text: '供應商', tone: 'green' }, focus: '守契約重信諾、選擇負責任協力廠商' } },
                { label: '外部倫理', values: { who: { text: '競爭者', tone: 'green' }, focus: '良性競爭、尊重他人智慧財產權' } },
                { label: '外部倫理', values: { who: { text: '政府 & 社會', tone: 'green' }, focus: '守法配合政策、環保永續、參與公益' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '五大常見不道德行為',
            badge: '紅牌警戒',
            tone: 'red',
            items: [
              { badge: '1', tone: 'red', color: 'var(--danger)', title: '欺騙', desc: '刻意捏造療效或虛報成分誤導買家。' },
              { badge: '2', tone: 'red', color: 'var(--danger)', title: '賄賂', desc: '利誘廠商或官員圖利自己。' },
              { badge: '3', tone: 'red', color: 'var(--danger)', title: '侵權', desc: '非法盜用他人智慧財產權降成本。' },
              { badge: '4', tone: 'red', color: 'var(--danger)', title: '囤積貨品', desc: '物資缺乏時囤積哄抬物價賺暴利。' },
              { badge: '5', tone: 'red', color: 'var(--danger)', title: '汙染環境', desc: '製程破壞自然生態造成環境公害。' }
            ],
            callout: '注意：外包代工廠若低價剝削非法勞工，即使非本公司直接聘僱，委託公司仍面臨企業倫理爭議！'
          }
        ]
      }
    },
    {
      id: 'esg-sdgs',
      shortTitle: 'ESG 與 SDGs',
      title: 'ESG 三支柱 & 聯合國 2015 SDGs 速查表',
      subtitle: 'ESG 衡量企業永續表現；SDGs（2015 年）共 17 項核心目標。',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: 'ESG 三大支柱',
            items: [
              { badge: 'E・環境保護', tone: 'green', color: 'var(--success)', title: 'Environmental', desc: '產品包裝減量、水資源利用、綠能、碳足跡、廢棄物管理。' },
              { badge: 'S・社會責任', tone: 'blue', color: 'var(--link-0)', title: 'Social', desc: '勞工權益、多元友善職場、客戶關係、社會參與。' },
              { badge: 'G・公司治理', tone: 'purple', color: 'var(--link-4)', title: 'Governance', desc: '財務透明、內部管控稽核、股東權益、風險評估、供應鏈管理。' }
            ]
          },
          {
            kind: 'cards',
            title: '高頻必記 SDGs 編號（聯合國 2015 年提出）',
            items: [
              { badge: 'SDG 1', title: '消除貧窮', desc: '日常：將完好舊衣捐給弱勢。' },
              { badge: 'SDG 4 & 8', title: '優質教育・就業成長', desc: '企業：推動產學建教合作。' },
              { badge: 'SDG 6', title: '淨水與衛生', desc: '企業：回收再利用製程水資源。' },
              { badge: 'SDG 7', title: '可負擔永續能源', desc: '日常：隨手關燈・改用綠能。' },
              { badge: 'SDG 12', title: '責任消費與生產', desc: '日常：自備購物袋與環保杯。' },
              { badge: 'SDG 13', title: '氣候行動', desc: '企業：設定並落實減碳排放目標。' }
            ]
          }
        ]
      }
    },
    {
      id: 'social-ent',
      shortTitle: '社區・公益・社會企業',
      title: 'CSR 企業 vs 社會企業 vs 非營利組織差異高亮表',
      subtitle: '社會企業、非營利組織（NPO）與一般企業比較',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '比較項目',
            cols: [
              { id: 'csr', label: '承擔 CSR 的企業' },
              { id: 'se', label: '社會企業' },
              { id: 'npo', label: '非營利組織（NPO）' }
            ],
            rows: [
              { label: '核心營運目標', values: { csr: { text: '賺取利潤＋改善社會', tone: 'blue' }, se: { text: '改善社會問題', tone: 'green' }, npo: { text: '改善社會問題', tone: 'green' } } },
              { label: '經營／資金來源', values: { csr: { text: '商業營運獲利', tone: 'amber' }, se: { text: '商業營運自給自足', tone: 'amber' }, npo: { text: '收受捐款及補助', tone: 'purple' } } },
              { label: '盈餘分配方式', values: { csr: '分配股東＋提撥公益', se: '多再投入運作擴大公益', npo: '全數投入使命不得分配' } },
              { label: '舉例', values: { csr: '獲利提撥贊助偏鄉體育', se: '聘弱勢經營烘焙坊循環培訓', npo: '兒少關懷與慈善基金會' } }
            ],
            note: '社區三大任務：環境保護・社會參與・教育文化｜公益動機：利他（回饋社會）與利己（塑造形象）；方式：資金贊助與親身投入志工。'
          }
        ]
      }
    }
  ],

  // 100% 原創短詞配對 — 12 個純淨小主題完整涵蓋 CH1 PDF 全部重點（未複製任何 PDF 試題）
  pairs: [
    // u1-meaning: 商業意義、四條件與五要素 (10)
    { id: 'c1-m01', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '狹義商業（固有商業）', b: '直接買賣商品的批發零售業' },
    { id: 'c1-m02', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '廣義商業', b: '固有商業＋金融仲介運輸倉儲' },
    { id: 'c1-m03', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '以營利為目的（條件）', b: '排除純慈善與無償捐贈義賣' },
    { id: 'c1-m04', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '發生交易行為（條件）', b: '須有所有權移轉或等價交換' },
    { id: 'c1-m05', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '出於雙方自願（條件）', b: '建立在合意・排除強迫推銷' },
    { id: 'c1-m06', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '符合法律規範（條件）', b: '排除偽冒、詐欺與違禁品交易' },
    { id: 'c1-m07', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '商品（經營要素）', b: '供販售獲利的有形物與勞務' },
    { id: 'c1-m08', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '勞力（經營要素）', b: '體力勞動與經驗知識證照' },
    { id: 'c1-m09', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '資本（經營要素）', b: '資金設備原料＋商標專利權' },
    { id: 'c1-m10', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '商業信用（商譽要素）', b: '憑償債信賴取得賒購或借貸' },

    // u1-utilities: 生產種類與六種效用 (7)
    { id: 'c1-u01', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '原始生產（原始效用）', b: '農林漁牧礦直接採集自然資源' },
    { id: 'c1-u02', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '形式生產（形式效用）', b: '加工製造改變原料外觀性質' },
    { id: 'c1-u03', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '勞務生產（勞務效用）', b: '服務業提供專業勞務換報酬' },
    { id: 'c1-u04', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '所有權（產權）效用', b: '零售批發買賣移轉商品擁有權' },
    { id: 'c1-u05', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '地域（空間／地方）效用', b: '運輸業把貨物從產地運往都會' },
    { id: 'c1-u06', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '時間效用（倉儲業）', b: '產季冷凍保存留待非產季販售' },
    { id: 'c1-u07', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '時間效用（金融業）', b: '透過借貸融資提前實現購買力' },

    // u1-money: 交易與貨幣演進 (8)
    { id: 'c1-mn01', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '物物交易時期', b: '直接交換・無共同價值標準' },
    { id: 'c1-mn02', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '北宋「交子」', b: '世界最早使用的紙幣（信用貨幣）' },
    { id: 'c1-mn03', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '商品貨幣', b: '貝殼皮革（屬於經濟學貨幣）' },
    { id: 'c1-mn04', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '金屬貨幣', b: '金銀銅鑄幣（屬於經濟學貨幣）' },
    { id: 'c1-mn05', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '電子貨幣', b: '儲值卡・電子錢包（屬貨幣）' },
    { id: 'c1-mn06', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '支票 vs 支票存款', b: '支票不算貨幣・支存才算貨幣' },
    { id: 'c1-mn07', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '塑膠貨幣（信用交易）', b: '信用卡簽帳卡（非經濟學貨幣）' },
    { id: 'c1-mn08', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '虛擬貨幣（比特幣等）', b: '無穩定價值儲藏（非貨幣）' },

    // u1-prod-evo: 產銷經營與商業價值演進 (9)
    { id: 'c1-ev01', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '家庭生產時期', b: '自給自足・生產與消費合一' },
    { id: 'c1-ev02', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '手工業生產時期', b: '產「消」分離・出現同業公會' },
    { id: 'c1-ev03', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '茅舍生產時期（前身）', b: '產「銷」分離・商人代產包銷' },
    { id: 'c1-ev04', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '工廠生產時期', b: '機器分工・誕生複式簿記制度' },
    { id: 'c1-ev05', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '現代化生產時期', b: '公司大量出現・多角化客製化' },
    { id: 'c1-ev06', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '農業經濟（一級）', b: '初級產品・附加價值最低' },
    { id: 'c1-ev07', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '工業經濟（二級）', b: '標準化量產・重視實用功能' },
    { id: 'c1-ev08', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '服務業經濟（三級）', b: '客製化・重視無形服務品質' },
    { id: 'c1-ev09', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '體驗經濟（四級）', b: '個性感受・如觀光工廠 DIY' },

    // u1-orgs: 商號・有限合夥・五種公司・法人 (10)
    { id: 'c1-o01', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '獨資（商業登記法）', b: '非法人・1 人・無限清償責任' },
    { id: 'c1-o02', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '合夥（商業登記法）', b: '非法人・2 人+・連帶無限責任' },
    { id: 'c1-o03', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '有限合夥', b: '社團法人・普通無限＋有限合夥' },
    { id: 'c1-o04', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '無限公司', b: '2 人+・全體連帶無限・全同意轉' },
    { id: 'c1-o05', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '有限公司', b: '1 人+・出資額為限・過半同意轉' },
    { id: 'c1-o06', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '兩合公司', b: '無限股東＋有限股東混合組成' },
    { id: 'c1-o07', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '股份有限公司', b: '1 股 1 權・可自由轉讓公開發行' },
    { id: 'c1-o08', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '閉鎖性股份有限公司', b: '≤ 50 人・不可公開・轉讓受限' },
    { id: 'c1-o09', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '社團法人', b: '以社員為基礎・如公司與政黨' },
    { id: 'c1-o10', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '財團法人', b: '以財產為基礎・限非營利公益' },

    // u1-capital-trade: 資本來源・BOT・貿易・五商 (10)
    { id: 'c1-ct01', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '公營企業', b: '政府持股比例＞50%' },
    { id: 'c1-ct02', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '民營企業', b: '私人出資經營並自負風險' },
    { id: 'c1-ct03', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: 'BOT 模式', b: '興建→特許營運→期滿移轉政府' },
    { id: 'c1-ct04', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '過境貿易', b: '借道第三國轉運・不加工不改包' },
    { id: 'c1-ct05', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '轉口貿易', b: '經第三國加工或改包裝後再轉售' },
    { id: 'c1-ct06', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '自營商', b: '擁有商品所有權・自行承擔盈虧' },
    { id: 'c1-ct07', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '代理商（代辦商）', b: '無所有權・以委託人名義賺佣金' },
    { id: 'c1-ct08', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '行紀商（牙行）', b: '無所有權・以己名義經營動產買賣' },
    { id: 'c1-ct09', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '居間商（掮客）', b: '無所有權・撮合買賣雙方賺介紹費' },
    { id: 'c1-ct10', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '承攬商', b: '無所有權・以己名義承攬運送' },

    // u1-traits: 現代商業九大特質與科技創新 (14)
    { id: 'c1-t01', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '分工專業化', b: '拆解流程各司其職提效率' },
    { id: 'c1-t02', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '生產標準化', b: '統一規格・品質穩定便量產' },
    { id: 'c1-t03', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '資本大眾化', b: '股票公開發行・兩權分離' },
    { id: 'c1-t04', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '經營國際化', b: '跨國採購設廠與全球行銷' },
    { id: 'c1-t05', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '業際整合化', b: '跨產業合作互補資源' },
    { id: 'c1-t06', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '管理人性化', b: '重視員工需求與彈性工時' },
    { id: 'c1-t07', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '商品客製化', b: '小量多樣為個別顧客訂製' },
    { id: 'c1-t08', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '經營多角化', b: '跨足多元事業以分散風險' },
    { id: 'c1-t09', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '大數據（Big Data）', b: '分析海量資訊挖掘商業價值' },
    { id: 'c1-t10', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '金融科技（FinTech）', b: '結合科技創新之金融服務' },
    { id: 'c1-t11', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '物聯網（IoT）', b: '物品透過網路連結自動控管' },
    { id: 'c1-t12', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '共享經濟', b: '閒置資源分享給需求者換報酬' },
    { id: 'c1-t13', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '工業 4.0', b: '機器間自動傳輸進行智慧製造' },
    { id: 'c1-t14', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '無人商店', b: 'AI 與 IoT 讓顧客自助結帳' },

    // u1-social-dev: 四大社會角色與 CSR 三發展時期 (7)
    { id: 'c1-sd01', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對個人', b: '滿足慾望・增加選擇・賺所得' },
    { id: 'c1-sd02', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對社會', b: '促進分工就業・調節供需平衡物價' },
    { id: 'c1-sd03', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對國家', b: '拓展貿易累積外匯・繁榮經濟' },
    { id: 'c1-sd04', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對世界', b: '國際分工提升生活・文化交流' },
    { id: 'c1-sd05', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '個人責任時期（商人）', b: '只對企業主負責・追求最大利潤' },
    { id: 'c1-sd06', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '管理者責任（商業時期）', b: '兼顧老闆員工顧客（信託管理）' },
    { id: 'c1-sd07', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '廠商責任（企業時期）', b: '對整個社會負責（生活品質階段）' },

    // u1-csr: CSR 四層責任 (4)
    { id: 'c1-c01', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '經濟責任（最基本）', b: '涉及金錢報酬・合理利潤回饋' },
    { id: 'c1-c02', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '法律責任（義務性）', b: '必須守法・不得違法標示欺瞞' },
    { id: 'c1-c03', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '倫理責任（道德性）', b: '社會期待・無違法但未做易挨罵' },
    { id: 'c1-c04', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '自由裁量責任（自願）', b: '主動利他行善・未做不致被譴責' },

    // u1-ethics: 企業倫理對象與不道德行為 (7)
    { id: 'c1-et01', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '內部倫理：員工', b: '合理報酬福利・安全友善環境' },
    { id: 'c1-et02', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '內部倫理：股東', b: '善盡管理謀利・公開營運資訊' },
    { id: 'c1-et03', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '欺騙（不道德）', b: '虛報成分或刻意隱瞞真相誤導' },
    { id: 'c1-et04', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '賄賂（不道德）', b: '利誘廠商或官員圖利自己' },
    { id: 'c1-et05', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '侵權（不道德）', b: '非法盜用他人智慧財產權' },
    { id: 'c1-et06', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '囤積貨品（不道德）', b: '缺貨時囤積哄抬物價牟暴利' },
    { id: 'c1-et07', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '汙染環境（不道德）', b: '製程破壞生態造成環境公害' },

    // u1-esg-sdg: ESG 與聯合國 SDGs (8)
    { id: 'c1-e01', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：E（環境保護）', b: '碳足跡・減塑包材・綠能廢棄物' },
    { id: 'c1-e02', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：S（社會責任）', b: '勞工權益・多元職場・社區參與' },
    { id: 'c1-e03', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：G（公司治理）', b: '財務透明・內部管控・供應鏈' },
    { id: 'c1-e04', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 1 消除貧窮', b: '將完好舊衣捐給弱勢家庭' },
    { id: 'c1-e05', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 6 淨水與衛生', b: '工廠回收再利用製程水資源' },
    { id: 'c1-e06', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 7 永續能源', b: '隨手關燈並改用省電綠能' },
    { id: 'c1-e07', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 12 責任消費生產', b: '外出自備購物袋與環保隨行杯' },
    { id: 'c1-e08', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 13 氣候行動', b: '企業設定減碳目標因應暖化' },

    // u1-soc-ent: 社區・公益・社會企業 (5)
    { id: 'c1-se01', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '承擔 CSR 的企業', b: '獲利為主・提撥部分改善社會' },
    { id: 'c1-se02', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '社會企業', b: '改善社會為目標・營運自給自足' },
    { id: 'c1-se03', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '非營利組織（NPO）', b: '改善社會為目標・仰賴捐款補助' },
    { id: 'c1-se04', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '公益活動利己動機', b: '塑造企業形象・擴大品牌影響力' },
    { id: 'c1-se05', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '社區三大任務', b: '環境保護・社會參與・教育文化' }
  ],

  chains: [
    { id: 'c1-ch01', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '農林漁牧礦', b: '原始生產', c: '原始（本源）效用' },
    { id: 'c1-ch02', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '烘焙加工廠', b: '形式生產', c: '形式效用' },
    { id: 'c1-ch03', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '冷鏈運輸車', b: '空間移動', c: '地域（地方）效用' },
    { id: 'c1-ch04', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '倉儲與金融', b: '跨期保存／融資', c: '時間效用' },
    { id: 'c1-ch05', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '零售商賣出', b: '移轉擁有權', c: '產權（占有）效用' },
    { id: 'c1-ch06', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '手工業時期', b: '5～15 世紀', c: '產「消」分離' },
    { id: 'c1-ch07', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '茅舍生產時期', b: '16～17 世紀', c: '產「銷」分離' },
    { id: 'c1-ch08', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '工廠生產時期', b: '18 世紀', c: '複式簿記誕生' },
    { id: 'c1-ch09', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '過境貿易', b: '第三國純借道', c: '不加工不改包' },
    { id: 'c1-ch10', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '轉口貿易', b: '第三國再處理', c: '加工或改包裝' },
    { id: 'c1-ch11', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: 'Build→Operate', b: '期滿 Transfer', c: 'BOT 公私合營' },
    { id: 'c1-ch12', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：E（環境）', b: '減碳循環包材', c: 'SDGs 12/13' },
    { id: 'c1-ch13', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：S（社會）', b: '勞權與建教合作', c: 'SDGs 4/8' },
    { id: 'c1-ch14', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：G（治理）', b: '財務透明內控', c: '強化股東信任' }
  ],

  sorts: [
    {
      id: 'c1-s01',
      topicId: 'conditions',
      unit: 'u1-meaning',
      unitName: '意義・四條件・五要素',
      title: '判斷是否成立商業活動',
      buckets: ['成立商業活動', '不成立（欠缺條件）'],
      items: [
        { text: '付費訂閱合法影音平台', bucket: '成立商業活動' },
        { text: '超商銷售鮮奶賺合理利潤', bucket: '成立商業活動' },
        { text: '捐款贊助大學設實驗室', bucket: '不成立（欠缺條件）' },
        { text: '私下販賣偽冒名牌包', bucket: '不成立（欠缺條件）' },
        { text: '贈送親友全新吉他無對價', bucket: '不成立（欠缺條件）' },
        { text: '強迫對方低價讓出收藏品', bucket: '不成立（欠缺條件）' }
      ]
    },
    {
      id: 'c1-s02',
      topicId: 'utilities',
      unit: 'u1-utilities',
      unitName: '生產種類與效用',
      title: '生產種類歸隊（原始 / 形式 / 商業）',
      buckets: ['原始生產', '形式生產', '商業生產'],
      items: [
        { text: '茶農採收茶葉', bucket: '原始生產' },
        { text: '礦場開採煤礦', bucket: '原始生產' },
        { text: '鮮果加工製成水果乾', bucket: '形式生產' },
        { text: '棉布縫製成襯衫', bucket: '形式生產' },
        { text: '低溫車隊跨縣市配送', bucket: '商業生產' },
        { text: '超市結帳移轉所有權', bucket: '商業生產' }
      ]
    },
    {
      id: 'c1-s03',
      topicId: 'evolution-money',
      unit: 'u1-money',
      unitName: '交易方式與貨幣演進',
      title: '經濟學判別：屬於貨幣 vs 不屬於貨幣',
      buckets: ['屬於經濟學貨幣', '不屬於經濟學貨幣'],
      items: [
        { text: '商品貨幣（貝殼・皮革）', bucket: '屬於經濟學貨幣' },
        { text: '金屬貨幣（金・銀・銅）', bucket: '屬於經濟學貨幣' },
        { text: '紙鈔與支票存款', bucket: '屬於經濟學貨幣' },
        { text: '電子貨幣（儲值卡）', bucket: '屬於經濟學貨幣' },
        { text: '支票（單張票據）', bucket: '不屬於經濟學貨幣' },
        { text: '信用卡／簽帳卡（塑膠）', bucket: '不屬於經濟學貨幣' },
        { text: '比特幣（虛擬貨幣）', bucket: '不屬於經濟學貨幣' }
      ]
    },
    {
      id: 'c1-s04',
      topicId: 'orgs',
      unit: 'u1-orgs',
      unitName: '商業組織與法人',
      title: '清償責任與法人資格歸隊',
      buckets: ['有限責任（出資額為限）', '無限／連帶無限責任'],
      items: [
        { text: '獨資商號', bucket: '無限／連帶無限責任' },
        { text: '合夥商號', bucket: '無限／連帶無限責任' },
        { text: '無限公司', bucket: '無限／連帶無限責任' },
        { text: '有限公司', bucket: '有限責任（出資額為限）' },
        { text: '股份有限公司', bucket: '有限責任（出資額為限）' },
        { text: '閉鎖性股份有限公司', bucket: '有限責任（出資額為限）' }
      ]
    },
    {
      id: 'c1-s05',
      topicId: 'capital-trade',
      unit: 'u1-capital-trade',
      unitName: '資本・BOT・貿易・五商',
      title: '經營方式五商：有無商品所有權',
      buckets: ['擁有商品所有權', '無商品所有權'],
      items: [
        { text: '自營商（雜貨店）', bucket: '擁有商品所有權' },
        { text: '代理商（廣告代理）', bucket: '無商品所有權' },
        { text: '行紀商（報關行）', bucket: '無商品所有權' },
        { text: '居間商（房屋仲介）', bucket: '無商品所有權' },
        { text: '承攬商（快遞公司）', bucket: '無商品所有權' }
      ]
    },
    {
      id: 'c1-s06',
      topicId: 'traits',
      unit: 'u1-traits',
      unitName: '現代商業特質與科技',
      title: '經營管理特質 vs 數位科技創新',
      buckets: ['經營管理特質', '數位科技創新'],
      items: [
        { text: '管理人性化（彈性工時）', bucket: '經營管理特質' },
        { text: '資本大眾化（公開發行）', bucket: '經營管理特質' },
        { text: '經營多角化（分散風險）', bucket: '經營管理特質' },
        { text: '物聯網（IoT）', bucket: '數位科技創新' },
        { text: '金融科技（FinTech）', bucket: '數位科技創新' },
        { text: '共享經濟與無人商店', bucket: '數位科技創新' }
      ]
    },
    {
      id: 'c1-s07',
      topicId: 'csr',
      unit: 'u1-csr',
      unitName: 'CSR 四層責任判斷',
      title: 'CSR 四層責任情境歸隊',
      buckets: ['經濟責任', '法律責任', '倫理責任', '自由裁量責任'],
      items: [
        { text: '賺取合理利潤發放薪資', bucket: '經濟責任' },
        { text: '遵守勞基法與標示法規', bucket: '法律責任' },
        { text: '不以合法色素冒充純天然', bucket: '倫理責任' },
        { text: '捐款贊助偏鄉數位教室', bucket: '自由裁量責任' },
        { text: '派員工擔任社區淨灘志工', bucket: '自由裁量責任' }
      ]
    },
    {
      id: 'c1-s08',
      topicId: 'ethics',
      unit: 'u1-ethics',
      unitName: '企業倫理與不道德行為',
      title: '企業倫理對象：內部 vs 外部',
      buckets: ['內部倫理對象', '外部倫理對象'],
      items: [
        { text: '員工（合理薪資與升遷）', bucket: '內部倫理對象' },
        { text: '股東（公開資訊謀利）', bucket: '內部倫理對象' },
        { text: '消費者（誠信良好品質）', bucket: '外部倫理對象' },
        { text: '供應商（守約重信用）', bucket: '外部倫理對象' },
        { text: '競爭者（尊重智財權）', bucket: '外部倫理對象' },
        { text: '政府與社會（環保守法）', bucket: '外部倫理對象' }
      ]
    },
    {
      id: 'c1-s09',
      topicId: 'esg-sdgs',
      unit: 'u1-esg-sdg',
      unitName: 'ESG 與 SDGs 永續',
      title: 'ESG 三支柱歸隊',
      buckets: ['E 環境保護', 'S 社會責任', 'G 公司治理'],
      items: [
        { text: '碳足跡管理與減碳', bucket: 'E 環境保護' },
        { text: '再生水與減塑包材', bucket: 'E 環境保護' },
        { text: '勞工權益與多元職場', bucket: 'S 社會責任' },
        { text: '社區參與與教育扶助', bucket: 'S 社會責任' },
        { text: '財務報表透明公開', bucket: 'G 公司治理' },
        { text: '內部稽核與風險管控', bucket: 'G 公司治理' }
      ]
    },
    {
      id: 'c1-s10',
      topicId: 'social-ent',
      unit: 'u1-soc-ent',
      unitName: '社區・公益・社會企業',
      title: 'CSR 企業 vs 社會企業 vs 非營利組織',
      buckets: ['承擔 CSR 的企業', '社會企業', '非營利組織'],
      items: [
        { text: '以獲利為主並提撥公益', bucket: '承擔 CSR 的企業' },
        { text: '賺取利潤分配給股東', bucket: '承擔 CSR 的企業' },
        { text: '目標改善社會・營運自給', bucket: '社會企業' },
        { text: '聘弱勢賣產品盈餘再投入', bucket: '社會企業' },
        { text: '仰賴捐款補助改善社會', bucket: '非營利組織' }
      ]
    }
  ]
});

/* ============================================================================
   CH1 商業基本概念 — 12 節完整圖解知識區 & 原創測驗資料
   所有說明、舉例、配對與分類皆依據公開商管課綱與相關法規獨立編寫，
   未複製市售參考書之原文、口訣或既有試題。
   ============================================================================ */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch01',
  shortTitle: 'CH1',
  title: '商業基本概念',
  icon: 'building',
  weight: '8%',
  color: 'var(--ch1)',
  softColor: 'var(--ch1-soft)',
  summary: '商業意義與起源、四條件、五要素、生產效用、交易／貨幣／產銷演進、組織與資本貿易、現代特質與科技、社會角色、CSR／倫理／ESG／SDGs／社會企業。',
  highlights: ['四條件與五要素', '貨幣定義與演進', '組織與 BOT/貿易', 'CSR/倫理/SDGs'],

  topics: [
    {
      id: 'conditions',
      shortTitle: '意義・條件・要素',
      title: '商業的意義、四項成立條件、五大要素與起源',
      subtitle: '狹義與廣義定義、商業行為成立四條件、五大經營要素與發生原因',
      mnemonic: '營利目的 ＋ 交易行為 ＋ 雙方自願 ＋ 符合法律（缺一不可）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、狹義 vs 廣義商業',
            badge: '範圍差異',
            items: [
              { badge: '狹義（固有商業）', tone: 'blue', title: '直接買賣商品', desc: '批發業、零售業等直接透過買賣賺取價差的行業。' },
              { badge: '廣義商業', tone: 'green', color: 'var(--success)', title: '固有 ＋ 輔助商業', desc: '除買賣業外，另涵蓋間接促成交易的金融、仲介、運輸、倉儲等輔助商業。' }
            ]
          },
          {
            kind: 'table',
            title: '二、商業活動成立四條件（缺一不可）',
            badge: '✓ vs ✕',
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
            title: '三、商業經營五大基本要素',
            items: [
              { badge: '要素 1', title: '商品', desc: '供販售獲利的標的：有形物品（手機、球鞋）＋無形勞務（課程、演出）。' },
              { badge: '要素 2', title: '勞力', desc: '從事商業的各種心力付出：體力勞動＋經營經驗、專業知識與證照技能。' },
              { badge: '要素 3', title: '資本', desc: '供營運使用的工具：有形（資金、機器、原料）＋無形（商標、專利權）。' },
              { badge: '要素 4', title: '商業信用（商譽）', desc: '憑對方償債信賴給予的資金融通，例如商品賒購、銀行借貸。' },
              { badge: '要素 5', title: '商業組織', desc: '整合前四項要素並讓營利活動穩定運作的團體架構。' }
            ],
            callout: '觀念區分：此處「商業信用（商譽）」指債信與融資信賴；會計準則裡的「商譽」則屬不可辨認的無形資產（商標、專利屬可辨認無形資產）。'
          },
          {
            kind: 'cards',
            title: '四、商業發生的六大原因（起源）',
            items: [
              { badge: '主因', tone: 'blue', title: '牟利動機', desc: '追求合理報酬是促成商業交易最主要的驅動力。' },
              { badge: '2', title: '人類慾望無窮', desc: '需求多樣且不斷增加，單靠自給自足難以滿足。' },
              { badge: '3', title: '資源分布差異', desc: '各地氣候與天然物產不同，須透過交換互補有無。' },
              { badge: '4', title: '生產技術進步', desc: '產量超過自身所需後，多餘產品開始流入交易市場。' },
              { badge: '5', title: '交通運輸便利', desc: '運送距離擴大、成本下降，跨區域買賣得以成形。' },
              { badge: '6', title: '智能與技能差異', desc: '每個人擅長的事不同，透過專業分工與交換更有效率。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '只要有金錢進出或物品轉手就算商業行為', right: '必須同時符合營利、交易、雙方自願、合法四項條件' },
        { wrong: '商業只包含買賣商品的批發業與零售業', right: '廣義商業還包含金融、運輸、倉儲、仲介等輔助商業' },
        { wrong: '商業要素裡的商譽與會計科目裡的商譽完全相同', right: '前者指償債信賴與資金融通；會計上則指併購產生的不可辨認無形資產' }
      ],
      recap: [
        { q: '狹義商業包含什麼？', a: '固有商業：批發業與零售業' },
        { q: '商業行為成立的四項條件？', a: '以營利為目的、發生交易行為、出於雙方自願、符合法律規範' },
        { q: '商標與專利屬於五大要素中的哪一類？', a: '無形資本' },
        { q: '商業發生最主要的動機是什麼？', a: '牟利動機' }
      ]
    },
    {
      id: 'utilities',
      shortTitle: '生產與效用',
      title: '四種生產與六種效用全景對照',
      subtitle: '生產是能創增商品效能的活動，也是商業活動的源頭',
      mnemonic: '商業三效用：零售＝所有權｜運輸＝地域（空間）｜倉儲與金融＝時間',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            title: '四種生產與創增效用對照',
            rowHead: '生產種類',
            cols: [
              { id: 'action', label: '做什麼事' },
              { id: 'utility', label: '創增效用' },
              { id: 'industry', label: '代表行業' },
              { id: 'ex', label: '舉例' }
            ],
            rows: [
              { label: '原始生產（原料生產）', values: { action: '直接利用自然資源', utility: { text: '原始（本源）效用', tone: 'blue' }, industry: '農・林・漁・牧・礦', ex: '茶農採收茶葉' } },
              { label: '形式生產（工業生產）', values: { action: '加工改變形態性質', utility: { text: '形式效用', tone: 'purple' }, industry: '加工業・製造業', ex: '鮮果烘成水果乾' } },
              { label: '勞務生產', values: { action: '提供無形專業服務', utility: { text: '勞務效用', tone: 'amber' }, industry: '各類服務業', ex: '醫師看診／理髮' } },
              { label: '商業生產①（效用生產）', values: { action: '買賣移轉擁有權', utility: { text: '所有權（產權／占有）', tone: 'green' }, industry: '批發・零售業', ex: '超商結帳給顧客' } },
              { label: '商業生產②（效用生產）', values: { action: '改變商品儲存地點', utility: { text: '地域（空間／地方）', tone: 'green' }, industry: '運輸・物流業', ex: '產地運往都會門市' } },
              { label: '商業生產③（效用生產）', values: { action: '跨期保存／提前融資', utility: { text: '時間效用', tone: 'green' }, industry: '倉儲業・金融業', ex: '冷凍跨季／貸款買房' } }
            ],
            note: '容易忽略的重點：除了「倉儲業」把商品留到需要時販售，「金融業」透過資金融通提前實現購買力，同樣創造「時間效用」；而「商業生產」又常稱為「效用生產」。'
          }
        ]
      },
      misconceptions: [
        { wrong: '只有倉儲業才創造時間效用', right: '金融業透過借貸融資讓消費者提前買房消費，也創造時間效用' },
        { wrong: '運輸業把水果載到市區是創造形式效用', right: '沒有改變外觀性質，只改變地點，屬於地域（空間／地方）效用' }
      ],
      recap: [
        { q: '什麼是「生產」？', a: '能創增商品效能的活動，是商業活動的源頭' },
        { q: '零售業結帳移轉商品屬於哪種效用？', a: '所有權（產權／占有）效用' },
        { q: '金融業放款買屋創造哪種效用？', a: '時間效用' }
      ]
    },
    {
      id: 'evolution-money',
      shortTitle: '交易與貨幣演進',
      title: '什麼是貨幣、交易方式與貨幣六時期',
      subtitle: '先搞懂貨幣定義與三大要件，再判斷哪些工具算「經濟學貨幣」',
      mnemonic: '貨幣三大要件：交易媒介 ＋ 共同價值標準 ＋ 價值儲藏｜非貨幣：支票・卡・虛擬貨幣',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、什麼是貨幣？（定義與三大核心條件）',
            badge: '基礎定義',
            tone: 'blue',
            items: [
              { badge: '定義', tone: 'blue', title: '普遍接受的交易媒介', desc: '大眾都願意接受、具有一定價值，用來取代以物易物並促成交易的媒介。' },
              { badge: '要件 1', title: '交易媒介', desc: '不必碰巧遇到「你剛好要我的東西、我剛好要你的東西」，買賣雙方用它就能成交。' },
              { badge: '要件 2', title: '共同價值計算標準', desc: '替所有商品定出統一計價單位，方便比較貴賤與記帳。' },
              { badge: '要件 3', title: '價值儲藏功能', desc: '可以暫存到未來再花用，購買力相對穩定、不會隨便腐壞或大幅歸零。' }
            ],
            callout: '為什麼這三種不算貨幣？① 單張支票只是付款指示憑證（銀行帳戶裡的「支票存款」才算貨幣）。② 信用卡與簽帳卡屬於「信用交易」的延後付款工具。③ 虛擬貨幣價格劇烈波動、缺乏穩定價值儲藏與普遍接受度，故經濟學上不算貨幣。'
          },
          {
            kind: 'table',
            title: '二、交易方式三時期演進',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'barter', label: '1. 物物交易（直接交換）' },
                { id: 'money', label: '2. 貨幣交易（間接交換）' },
                { id: 'credit', label: '3. 信用交易（延期支付）' }
              ],
              rows: [
                { label: '運作方式', values: { barter: '以物易物，直接交換商品', money: '透過大眾接受的貨幣媒介交易', credit: '以信用為基礎延後付款' } },
                { label: '代表工具', values: { barter: '無媒介（直接拿物品換物品）', money: '商品貨幣・金屬貨幣・紙鈔鑄幣・電子貨幣', credit: '支票・信用卡・簽帳卡' } },
                { label: '優點', values: { barter: '免透過媒介，以有餘補不足', money: { text: '具共同價值計算標準', tone: 'green' }, credit: { text: '交易方便迅速・具延期支付功能', tone: 'green' } } },
                { label: '缺點', values: { barter: { text: '無統一標準・不易儲存攜帶・過程複雜', tone: 'red' }, money: '實體現金攜帶風險高・點收不便', credit: { text: '易過度消費造成財務透支', tone: 'red' } } }
              ]
            },
            callout: '補充：使用「電子貨幣」（如儲值卡、電子錢包餘額）可改善實體紙鈔與硬幣攜帶風險高、點收不便的缺點；世界最早使用的紙幣是中國北宋的「交子」。'
          },
          {
            kind: 'table',
            title: '三、貨幣六時期：經濟學上算不算貨幣？',
            badge: '高頻判別',
            tone: 'amber',
            table: {
              rowHead: '類型',
              cols: [
                { id: 'tools', label: '代表工具' },
                { id: 'period', label: '所屬交易時期' },
                { id: 'isMoney', label: '經濟學貨幣？' },
                { id: 'why', label: '關鍵原因' }
              ],
              rows: [
                { label: '1. 商品貨幣', values: { tools: '貝殼、皮革、牲畜', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣', tone: 'green' }, why: '本身具價值並獲普遍接受' } },
                { label: '2. 金屬貨幣', values: { tools: '金、銀、銅鑄幣', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣', tone: 'green' }, why: '易分割保存且具價值儲藏' } },
                { label: '3. 信用貨幣', values: { tools: '紙鈔(北宋交子)・鑄幣・支存・活存', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣', tone: 'green' }, why: '憑發行信譽流通（單張支票✕）' } },
                { label: '4. 塑膠貨幣', values: { tools: '信用卡、簽帳卡', period: { text: '信用交易時期', tone: 'amber' }, isMoney: { text: '✕ 非貨幣', tone: 'red' }, why: '屬延後付款的信用工具' } },
                { label: '5. 電子貨幣', values: { tools: '儲值卡、電子錢包餘額', period: '貨幣交易時期', isMoney: { text: '✓ 是貨幣', tone: 'green' }, why: '預存之真實貨幣價值，非賒帳' } },
                { label: '6. 虛擬貨幣', values: { tools: '比特幣、乙太幣', period: '加密資產', isMoney: { text: '✕ 非貨幣', tone: 'red' }, why: '無穩定價值儲藏與普遍接受性' } }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '只要能拿來結帳的工具都算經濟學上的貨幣', right: '支票、信用卡、簽帳卡與虛擬貨幣皆不算經濟學上的貨幣' },
        { wrong: '支票存款跟單張支票一樣都不算貨幣', right: '單張支票是付款憑證不算貨幣；銀行帳戶內的「支票存款」才算貨幣' },
        { wrong: '電子錢包儲值餘額與信用卡一樣都不算貨幣', right: '儲值卡／電子錢包裡的餘額屬「電子貨幣」，是經濟學上的貨幣' }
      ],
      recap: [
        { q: '經濟學上貨幣的定義與三大要件？', a: '大眾普遍接受的交易媒介；具備交易媒介、共同價值計算標準、價值儲藏功能' },
        { q: '支票和支票存款哪一個算貨幣？', a: '支票存款算貨幣，單張支票不算' },
        { q: '信用卡與虛擬貨幣為何不算貨幣？', a: '信用卡屬延後付款的信用工具；虛擬貨幣缺乏穩定價值儲藏功能' },
        { q: '世界上最早使用的紙幣是？', a: '中國北宋的「交子」' }
      ]
    },
    {
      id: 'evolution-prod',
      shortTitle: '產銷與經濟演進',
      title: '產銷經營五時期 & 商業價值四時期',
      subtitle: '從自給自足到現代公司，附加價值由低走向高',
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
                { step: '1', title: '家庭生產', time: '早期', goal: '產・消合一', tone: 'gray', points: ['家庭成員自給自足，多餘農產品才進行物物交換。'] },
                { step: '2', title: '手工業生產', time: '5～15 世紀', goal: '產「消」分離', tone: 'blue', points: ['專業工匠自備工具製作賣給顧客，出現類似「同業公會」組織。'] },
                { step: '3', title: '茅舍生產（工廠前身）', time: '16～17 世紀', goal: '產「銷」分離', tone: 'purple', points: ['商人提供原料設備並包銷成品，發展出代產包銷制度。', '開始萌芽生產管理與會計制度。'] },
                { step: '4', title: '工廠生產', time: '18 世紀', goal: '機器專業分工', tone: 'amber', points: ['機器取代人力大量生產、市場擴大，開始重視成本效益。', '誕生「複式簿記」制度。'] },
                { step: '5', title: '現代化生產', time: '19 世紀後', goal: '多角化・客製化', tone: 'green', points: ['大量出現專業化公司組織，趨勢為多角化、國際化、網路化與資本大眾化。'] }
              ],
              note: '複式簿記：每筆交易同時記錄「借方」與「貸方」科目，且借貸雙方的總金額必定相等。'
            }
          },
          {
            kind: 'stepTimeline',
            title: '二、商業（經濟）價值四時期（附加價值：低 → 高）',
            data: {
              stages: [
                { step: 'I', title: '農業經濟（第一級）', goal: '自給自足・附加價值最低', tone: 'gray', points: ['原始生產・初級產品。'], example: '種稻自食' },
                { step: 'II', title: '工業經濟（第二級）', goal: '重視功能・附加價值中', tone: 'blue', points: ['形式生產・標準化量產。'], example: '量產素色制服' },
                { step: 'III', title: '服務業經濟（第三級）', goal: '重視品質・附加價值中高', tone: 'purple', points: ['勞務生產・客製化服務。'], example: '量身訂製西裝' },
                { step: 'IV', title: '體驗經濟（第四級）', goal: '重視體驗・附加價值最高', tone: 'green', points: ['創造難忘的顧客個性化感受。'], example: '觀光工廠 DIY 體驗' }
              ],
              note: '補充：實務與文獻中亦有人將「知識經濟」（以知識創造經濟價值）列為第四級產業。'
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '手工業時期是「產銷分離」，茅舍時期才是「產消分離」', right: '順序剛好相反：手工業＝產「消」分離（賣給顧客）；茅舍＝產「銷」分離（商人包銷）' },
        { wrong: '多角化、國際化出現在工廠生產時期', right: '工廠時期重點是機器分工與複式簿記；多角化與國際化是現代化生產時期的特徵' }
      ],
      recap: [
        { q: '「同業公會」最早出現在哪一個時期？', a: '手工業生產時期' },
        { q: '什麼是「複式簿記」？哪一時期誕生？', a: '每筆交易借貸並記且金額相等；工廠生產時期（18 世紀）誕生' },
        { q: '附加價值最高的經濟價值時期是什麼？', a: '體驗經濟（第四級）' }
      ]
    },
    {
      id: 'orgs',
      shortTitle: '商業組織與法人',
      title: '商號與五種公司完整對照表',
      subtitle: '獨資・合夥・有限合夥與五種公司法源、出資、責任、轉讓、表決權比較',
      mnemonic: '無限＝連帶無限・全體同意轉｜有限＝出資額為限・過半同意轉｜股份＝自由轉・1股1權',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            title: '表一：獨資 / 合夥 / 有限合夥',
            badge: '法人資格差異',
            rowHead: '比較項目',
            cols: [
              { id: 'sole', label: '獨資' },
              { id: 'part', label: '合夥' },
              { id: 'lp', label: '有限合夥' }
            ],
            rows: [
              { label: '設立法源', values: { sole: '商業登記法', part: '商業登記法', lp: { text: '有限合夥法', tone: 'purple' } } },
              { label: '法人資格', values: { sole: { text: '✕ 無法人', tone: 'red' }, part: { text: '✕ 無法人', tone: 'red' }, lp: { text: '✓ 社團法人', tone: 'green' } } },
              { label: '出資人數', values: { sole: '1 人', part: '2 人以上', lp: '普通 1 人+ ＋ 有限 1 人+' } },
              { label: '出資型態', values: { sole: '金錢・其他財產', part: '金錢・財產・信用・勞務・其他利益', lp: '普通：含信用勞務／有限：限現金與財產' } },
              { label: '清償責任', values: { sole: { text: '無限責任', tone: 'blue' }, part: { text: '連帶無限責任', tone: 'blue' }, lp: { text: '普通連帶無限／有限出資額為限', tone: 'amber' } } },
              { label: '股權轉讓', values: { sole: '自由轉讓', part: '全體合夥人同意', lp: '全體同意或依契約約定' } },
              { label: '表決權', values: { sole: '獨自決定', part: '1 人 1 權', lp: '1 人 1 權' } }
            ]
          },
          {
            title: '表二：五種公司完整 PK（全依公司法・全為社團法人）',
            badge: '核心比較',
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
              { label: '最低人數', values: { unl: '2 人以上', ltd: { text: '1 人以上', tone: 'green' }, mix: '1 無限 + 1 有限', pub: '2 人（或政府/法人1人）', cls: { text: '股東 ≤ 50 人', tone: 'amber' } } },
              { label: '出資型態', values: { unl: '現金・權利・勞務', ltd: '現金・債權・財產・技術', mix: '無限含勞務／有限不含勞務', pub: '現金・債權・財產・技術', cls: { text: '現金・財產・技術・勞務', tone: 'purple' } } },
              { label: '債務清償責任', values: { unl: { text: '連帶無限', tone: 'blue' }, ltd: { text: '出資額為限', tone: 'green' }, mix: { text: '無限連帶／有限出資額', tone: 'amber' }, pub: { text: '出資額為限', tone: 'green' }, cls: { text: '出資額為限', tone: 'green' } } },
              { label: '股權轉讓限制', values: { unl: { text: '全體同意', tone: 'red' }, ltd: { text: '過半數同意', tone: 'amber' }, mix: '無限全體／有限過半', pub: { text: '可自由轉讓', tone: 'green' }, cls: { text: '章程明定限制', tone: 'purple' } } },
              { label: '表決權', values: { unl: '1 人 1 權', ltd: '1 人 1 權（章程可按出資）', mix: '1 人 1 權', pub: { text: '1 股 1 權（未公開可多權）', tone: 'blue' }, cls: { text: '1 股 1 權（可多權）', tone: 'purple' } } },
              { label: '公開發行股票', values: { unl: '不可', ltd: '不可', mix: '不可', pub: { text: '✓ 可（亦可不公開）', tone: 'green' }, cls: { text: '✕ 不可公開發行', tone: 'red' } } }
            ],
            note: '法人定義：依法成立、具備「享受權利、負擔義務」能力的組織。社團法人以「社員（人）」為基礎（營利／公益皆可，如公司、政黨）；財團法人以「財產」為基礎（僅限公益非營利，如基金會）。債務責任定義：① 無限＝出資者須扛全部債務；② 連帶無限＝多人共扛全部債務，一人還不出其他人仍須全額負擔；③ 有限＝僅以出資額為上限。閉鎖性股份公司適合新創、家族或小型企業，避免股份落入陌生第三人手中。'
          }
        ]
      },
      misconceptions: [
        { wrong: '合夥企業和有限公司一樣都有法人資格', right: '獨資與合夥依《商業登記法》登記，沒有法人資格；有限合夥與五種公司才具社團法人資格' },
        { wrong: '閉鎖性股份有限公司的股東必須超過 50 人', right: '恰恰相反：閉鎖性股份有限公司股東人數「不得超過 50 人」，且不可公開發行股票' },
        { wrong: '一般股份有限公司全部都可以用「勞務」出資', right: '一般股份與有限公司不含勞務出資；「閉鎖性」股份公司與無限／兩合無限股東才可用勞務出資' }
      ],
      recap: [
        { q: '獨資、合夥、有限合夥中，哪個具有法人資格？', a: '僅有限合夥（社團法人）' },
        { q: '不考慮政府或法人股東，哪種公司最低只需 1 人？', a: '有限公司' },
        { q: '什麼是「連帶無限清償責任」？', a: '多位出資者共同負擔全部債務，若其中一人無力償還，其他人仍須全額清償' },
        { q: '閉鎖性股份公司為何限制人數與轉讓？', a: '人數 ≤ 50 人、不公開發行，適合新創或家族企業維持股東組成單純與信賴感' }
      ]
    },
    {
      id: 'capital-trade',
      shortTitle: '資本・貿易・經營',
      title: '資本來源、通商區域、五商與行業整合',
      subtitle: '公私合營／BOT、國內與國際貿易、過境／轉口、自營與經紀四商、水平／垂直整合',
      mnemonic: '過境＝借道不加工｜轉口＝加工再改裝｜BOT＝興建→營運→移轉',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、依資本來源分類',
            items: [
              { badge: '公營', title: '公營企業', desc: '政府出資且持股比例＞50%（如國營電力、油品供應企業）。' },
              { badge: '民營', title: '民營企業', desc: '由私人出資經營並自負盈虧，含獨資、合夥與一般民間公司。' },
              { badge: '混合', tone: 'green', color: 'var(--success)', title: '公私合營（含 BOT）', desc: '政府與民間共同合作，含公營轉民營與民間興建營運移轉（BOT）模式。' }
            ]
          },
          {
            kind: 'cards',
            title: '二、依通商區域分類',
            items: [
              { badge: '國內', title: '國內交易', desc: '買賣雙方都在同一個國家內成交（如產地水果運往國內都會市場）。' },
              { badge: '國際', tone: 'blue', title: '國際貿易（進／出口）', desc: '買賣雙方位於不同國家，包含商品銷往國外（出口）與自國外買進（進口）。' },
              { badge: '借道', tone: 'blue', title: '過境貿易', desc: '第三國只借港口中轉，原封不動轉運、不加工不拆包。' },
              { badge: '加工', tone: 'purple', title: '轉口貿易', desc: '先運到第三國加工、分裝或改包裝後，再轉賣給買方國。' }
            ]
          },
          {
            kind: 'routes',
            title: '三、過境 vs 轉口 & BOT 路線圖',
            routeData: {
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
                  note: '貨物僅途經乙國轉船，未進行加工或拆換包裝。'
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
                  note: '貨物在乙國進行組裝、分裝或重新貼標後，再轉售給丙國。'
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
                  note: '常見於大型交通建設、公共自行車租賃、醫院與場館等公共建設。'
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '四、依經營方式區分（自營商 vs 經紀商四類）',
            table: {
              rowHead: '商業類型',
              cols: [
                { id: 'group', label: '大類' },
                { id: 'own', label: '商品所有權' },
                { id: 'name', label: '交易名義' },
                { id: 'earn', label: '主要收入／舉例' }
              ],
              rows: [
                { label: '自營商', values: { group: '自營', own: { text: '✓ 有', tone: 'green' }, name: '自己名義', earn: '賺價差・自負盈虧（雜貨店）' } },
                { label: '代理商（代辦）', values: { group: '經紀商', own: { text: '✕ 無', tone: 'red' }, name: { text: '委託人名義', tone: 'blue' }, earn: '賺佣金（廣告代理）' } },
                { label: '行紀商（牙行）', values: { group: '經紀商', own: { text: '✕ 無', tone: 'red' }, name: { text: '自己名義', tone: 'purple' }, earn: '動產買賣（報關行）' } },
                { label: '居間商（掮客）', values: { group: '經紀商', own: { text: '✕ 無', tone: 'red' }, name: '撮合雙方', earn: '介紹費（房屋仲介）' } },
                { label: '承攬商', values: { group: '經紀商', own: { text: '✕ 無', tone: 'red' }, name: { text: '自己名義', tone: 'purple' }, earn: '運送費（快遞公司）' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '五、批發 vs 零售 & 水平／垂直整合',
            items: [
              { badge: '行業', title: '批發業與零售業', desc: '批發業銷售對象多為商家；零售業直接賣給最終消費者（分綜合商品零售如超商超市，與專賣零售如文具店、眼鏡行）。' },
              { badge: '整合', tone: 'blue', title: '水平整合（橫向）', desc: '同業間合併以擴大市占與規模，例如兩家連鎖超市合併。' },
              { badge: '整合', tone: 'purple', title: '垂直整合（縱向）', desc: '異業或上下游廠商合併以掌握供應鏈或通路，例如製造廠併購原料廠或零售通路。' }
            ],
            callout: '中華民國行業統計分類共 20 大類（A～T），商業最核心範圍為 G 類「批發及零售業」。其餘：A 農林漁牧、B 礦業、C 製造、D 電力燃氣、E 用水與污染整治、F 營建、H 運輸倉儲、I 住宿餐飲、J 出版影音傳播、K 電信資訊服務、L 金融保險、M 不動產、N 專業科學技術、O 支援服務、P 公共行政國防、Q 教育、R 醫療保健社福、S 藝術運動休閒、T 其他服務業。'
          }
        ]
      },
      misconceptions: [
        { wrong: '過境貿易會把商品留在第三國重新包裝加工', right: '會加工或改包裝的是「轉口貿易」；「過境貿易」只是借道中轉' },
        { wrong: '代理商跟行紀商一樣都是用委託人的名義交易', right: '代理商（代辦）用「委託人」名義；行紀商（牙行）用「自己」名義，但兩者都沒有商品所有權' }
      ],
      recap: [
        { q: '公營企業的政府持股門檻是多少？', a: '政府持股比例大於 50%' },
        { q: '過境貿易與轉口貿易的差別？', a: '過境＝借道不加工；轉口＝經第三國加工或改包裝後再轉售' },
        { q: '代理商、行紀商、居間商、承攬商都屬於哪一大類？', a: '經紀商（皆不擁有商品所有權）' },
        { q: '同業合併與上下游合併分別叫什麼？', a: '同業＝水平整合；異業／上下游＝垂直整合' }
      ]
    },
    {
      id: 'traits',
      shortTitle: '現代特質與科技',
      title: '現代商業九大特質 & 七大科技創新總覽',
      subtitle: '從分工標準化、所有權經營權分離，到 AI／IoT／FinTech 應用',
      mnemonic: '九大特質：分工・標準化・資本大眾・國際・業際整合・人性管理・客製・多角・數位',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、現代商業九大特質',
            items: [
              { badge: '1', title: '分工專業化', desc: '作業程序朝簡單化與標準化拆分、職責專業分工，並透過「策略性外包」將非核心業務交由專業廠商。', example: '車廠產線各自負責單一工序，或超商將配送交由物流專責公司。' },
              { badge: '2', title: '生產標準化', desc: '統一規格、尺寸與作業程序，利於量產、降低成本並維持品質穩定。', example: '全球通用標準貨櫃，或連鎖餐飲量化溫度與時間。' },
              { badge: '3', title: '資本大眾化', desc: '公開發行股票向大眾募資，形成「所有權（股東）與經營權（專業經理人）分離」。', example: '家族企業轉型為上市公司向社會募資。' },
              { badge: '4', title: '經營國際化', desc: '跨國採購、設廠與全球行銷布局，拓展海外市場。', example: '餐飲品牌進軍多國展店。' },
              { badge: '5', title: '業際整合化', desc: '不同產業結合各自專長與客群渠道合作，創造更高價值。', example: '超商門市結合咖啡館、銀行服務或網購取貨。' },
              { badge: '6', title: '管理人性化', desc: '擬定制度時將員工需求納入考量，兼顧工作績效與生活平衡。', example: '實施彈性上下班時段。' },
              { badge: '7', title: '商品客製化', desc: '以小量多樣取代大量單一，依個別顧客需求量身製作。', example: '依居家尺寸訂製系統櫃。' },
              { badge: '8', title: '經營多角化', desc: '跨足多元事業領域或兼營副業，用以分散單一市場風險並擴大版圖。', example: '食品集團同時經營超商、咖啡與物流事業。' },
              { badge: '9', tone: 'green', color: 'var(--success)', title: '資訊數位化', desc: '用電腦系統取代紙本，並透過官網、社群專頁、官方帳號、App 與數位行銷發展電商。', example: '零售 App 行動購物＋會員分眾推播。' }
            ]
          },
          {
            kind: 'cards',
            title: '二、七大科技創新應用',
            badge: '新科技',
            tone: 'purple',
            items: [
              { badge: 'Big Data', tone: 'purple', title: '大數據', desc: '分析海量資料以發掘具價值的商業洞察。', example: '依據歷史銷售預測下季備貨量。' },
              { badge: 'FinTech', tone: 'purple', title: '金融科技', desc: '結合科技創新的各類金融與數位支付服務。', example: '手機掃碼支付、線上純網銀開戶。' },
              { badge: 'IoT', tone: 'purple', title: '物聯網', desc: '透過網路串聯物品，達成遠端監控與自動化管理。', example: '物流車感測器即時回傳溫溼度。' },
              { badge: 'AI', tone: 'purple', title: '人工智慧', desc: '讓機器具備類似人類的推理與行為模式。', example: '智慧客服自動回覆、個人化推薦商品。' },
              { badge: 'Sharing', tone: 'amber', title: '共享經濟', desc: '將閒置個人或商業資源分享給需求者換取報酬。', example: '共享單車、共享住宿或工具租借平台。' },
              { badge: 'Industry 4.0', tone: 'blue', title: '工業 4.0', desc: '機器與機器之間自動傳輸訊息進行智慧製造。', example: '感測設備自動回報並調整產線參數。' },
              { badge: 'Unmanned', tone: 'green', title: '無人商店', desc: '整合 AI 與 IoT 讓顧客自行選購並自助結帳。', example: '感應貨架搭配自動扣款閘門。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '多角化與業際整合化是一樣的觀念', right: '多角化是「同一企業跨足多個產業」分散風險；業際整合化是「不同產業互相合作」互補資源' },
        { wrong: '資本大眾化是指大家都能免費使用公司產品', right: '是指公開發行股票向大眾募資，並促成所有權與經營權分離' }
      ],
      recap: [
        { q: '哪一項現代特質促成「所有權與經營權分離」？', a: '資本大眾化' },
        { q: '「策略性外包」屬於哪一項特質？', a: '分工專業化' },
        { q: '機器對機器自動傳訊生產稱為什麼？', a: '工業 4.0（智慧製造）' }
      ]
    },
    {
      id: 'social-csr-dev',
      shortTitle: '社會角色・CSR演進',
      title: '商業四大社會角色 & CSR 發展三時期',
      subtitle: '企業對個人／社會／國家／世界的貢獻，與 CSR 負責對象的擴大演進',
      mnemonic: 'CSR 範圍由小到大：只顧老闆（個人）→ 老闆員工顧客（管理者）→ 整個社會（廠商）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'versus',
            title: '一、商業四大社會角色（影響層面）',
            left: {
              title: '個人與社會',
              items: [
                { label: '對個人', value: '滿足生產與消費慾望、增加選擇機會、賺取個人所得' },
                { label: '對社會', value: '促進專業分工、創造就業機會、調節供需平衡物價' }
              ]
            },
            right: {
              title: '國家與世界',
              tone: 'good',
              items: [
                { label: '對國家', value: '拓展貿易累積外匯、提高國民所得、繁榮經濟' },
                { label: '對世界', value: '協助國際分工提升生活水準、促進世界文化交流' }
              ]
            }
          },
          {
            kind: 'stepTimeline',
            title: '二、企業社會責任（CSR）三大發展時期',
            data: {
              stages: [
                { step: '1', title: '個人責任時期（商人時期）', time: '早期', goal: '僅對企業主負責', tone: 'gray', points: ['觀念：對企業有利就對社會有利。', '目標：賺取最大利潤。'] },
                { step: '2', title: '管理者責任時期（商業時期）', time: '1930 年代（信託管理階段）', goal: '對顧客・員工・企業主負責', tone: 'blue', points: ['觀念：對企業有利就對社會有利，兼顧員工福利與顧客需求。', '目標：賺取最大利潤＋提升經營管理績效。'] },
                { step: '3', title: '廠商責任時期（企業時期）', time: '1960 年代（生活品質階段）', goal: '對整個社會負責', tone: 'green', points: ['觀念：對社會有利也會對企業有利。', '目標：賺取利潤＋主動提撥資源改善社會問題。'] }
              ],
              note: 'CSR 意義：企業須承擔營運對社會造成的影響，「取之於社會、用之於社會」，能建立公共形象、獲得認同並提升長期競爭力。'
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '管理者責任時期就已經開始對整個社會負責', right: '管理者責任只對顧客、員工與企業主負責；「廠商責任時期（1960 年代）」才擴大到整個社會' }
      ],
      recap: [
        { q: 'CSR 哪個時期提出「對社會有利也會對企業有利」？', a: '廠商責任時期（企業時期／1960 年代生活品質階段）' },
        { q: '「調節供需平衡物價」屬於商業對誰的社會角色？', a: '對社會' },
        { q: '1930 年代管理者責任時期的目標除了賺最大利潤還有什麼？', a: '提升經營管理績效' }
      ]
    },
    {
      id: 'csr',
      shortTitle: 'CSR 四層判斷',
      title: 'CSR 四層責任金字塔、四項認識與六股力量',
      subtitle: '區分義務性 vs 自願性，掌握「沒違法但會被罵」的倫理責任判準',
      mnemonic: '經濟（錢）・法律（法）・倫理（社會期待）・自由裁量（自願行善）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'layerStack',
            title: '一、CSR 四層責任金字塔（由下而上）',
            data: {
              shape: 'pyramid',
              layers: [
                { short: '4. 自由裁量', badge: '自願性', tone: 'green', hex: '#059669', title: '自由裁量責任（慈善責任・最高層）', desc: '主動自願增進社會福祉與公益。沒違法、沒做不會被社會譴責。', example: '捐助偏鄉獎學金・認養森林生態。' },
                { short: '3. 倫理責任', badge: '義務性・道德', tone: 'amber', hex: '#d97706', title: '倫理責任（道德責任）', desc: '守法前提下符合社會期待。雖無觸法，但被動回應未做到易被輿論譴責。', example: '採用動物友善原料・避免誇大宣稱天然。' },
                { short: '2. 法律責任', badge: '義務性・強制', tone: 'blue', hex: '#2563eb', title: '法律責任', desc: '遵守國家法規（標示・勞基・環保）。違反即觸法並受法律制裁。', example: '依法投保勞保・正確標示食品成分。' },
                { short: '1. 經濟責任', badge: '義務性・基石', tone: 'gray', hex: '#64748b', title: '經濟責任（最基本責任）', desc: '以合理報酬聘員工、合理價格供商品、賺合理利潤回饋股東；失敗可能倒閉失業。', example: '穩定獲利・準時發薪與配息。' }
              ],
              note: '義務性 vs 自願性：經濟、法律、倫理屬於「義務性責任」；只有「自由裁量責任」屬於「自願性責任」。'
            }
          },
          {
            kind: 'cards',
            title: '二、企業對社會責任應有的四項認識',
            items: [
              { badge: '1', title: '共存共榮', desc: '獲利同時回饋社會，贏得信任才能永續發展。' },
              { badge: '2', title: '量力而為', desc: '在賺取合理利潤前提下，衡量自身能力適度投入資源。' },
              { badge: '3', title: '消費者運動是良性互動', desc: '消費者意見回饋可督促企業改進缺點、更貼近市場需求。' },
              { badge: '4', title: '社會問題即商機', desc: '問題代表仍有未被滿足的需求，也是企業創新開發的契機。' }
            ],
            callout: '促使企業負起社會責任的六股力量：法律、教育、輿論、宗教、人際、自我規範。'
          }
        ]
      },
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
        { q: '四層責任中哪幾層屬於「義務性責任」？', a: '經濟責任、法律責任、倫理責任' },
        { q: '促使企業承擔社會責任的六股力量？', a: '法律、教育、輿論、宗教、人際、自我規範' }
      ]
    },
    {
      id: 'ethics',
      shortTitle: '企業倫理',
      title: '企業倫理對象（內／外）與五大不道德行為',
      subtitle: '由管理者到員工共同遵守的道德準則，降低營運風險並強化形象',
      mnemonic: '內部＝員工・股東｜外部＝消費者・供應商・競爭者・政府・社會',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、企業倫理涵蓋對象',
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
            },
            callout: '企業倫理意義：企業經營時應遵守的道德標準，由上到下形成共同文化，有助降低營運風險、強化品牌形象。'
          },
          {
            kind: 'cards',
            title: '二、五大常見不道德行為',
            badge: '警戒',
            tone: 'red',
            items: [
              { badge: '1', tone: 'red', color: 'var(--danger)', title: '欺騙', desc: '誇大不實廣告或虛報成分誤導買家。' },
              { badge: '2', tone: 'red', color: 'var(--danger)', title: '賄賂', desc: '利誘廠商或官員圖利自己。' },
              { badge: '3', tone: 'red', color: 'var(--danger)', title: '侵權', desc: '非法盜用他人智慧財產權降成本。' },
              { badge: '4', tone: 'red', color: 'var(--danger)', title: '囤積貨品', desc: '物資缺乏時囤積哄抬物價牟暴利。' },
              { badge: '5', tone: 'red', color: 'var(--danger)', title: '汙染環境', desc: '製程破壞自然生態造成環境公害。' }
            ],
            callout: '不良後果：商譽受損、競爭力下降、面臨法律制裁，嚴重時陷入經營危機。外包代工廠若剝削非法勞工，委託企業仍面臨企業倫理爭議！'
          }
        ]
      },
      misconceptions: [
        { wrong: '供應商和競爭者屬於內部倫理對象', right: '內部倫理僅包含「員工」與「股東（投資者）」；供應商、消費者、競爭者、政府與社會皆屬外部倫理' },
        { wrong: '外包代工廠違反勞權與委託企業無關', right: '選擇負責任的供應商也是外部企業倫理的一部分，委託公司仍會受到爭議與波及' }
      ],
      recap: [
        { q: '企業內部倫理涵蓋哪兩個對象？', a: '員工與股東（投資者）' },
        { q: '哪五種常見行為違反企業倫理？', a: '欺騙、賄賂、侵權、囤積貨品、汙染環境' },
        { q: '不道德行為對企業會造成哪些後果？', a: '商譽受損、競爭力下降、法律制裁，嚴重者陷入經營危機' }
      ]
    },
    {
      id: 'esg-sdgs',
      shortTitle: 'ESG 與 SDGs',
      title: 'ESG 三支柱 & 聯合國 2015 SDGs 17 項目標',
      subtitle: 'ESG 衡量企業永續表現；SDGs 共 17 項核心目標、169 細項目標、230 指標',
      mnemonic: 'E 環境保護・S 社會責任・G 公司治理｜SDGs＝聯合國 2015 年 17 項目標',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、ESG 三大支柱（永續經營衡量指標）',
            items: [
              { badge: 'E・環境保護', tone: 'green', color: 'var(--success)', title: 'Environmental', desc: '產品包裝減量、水資源利用、綠能、碳足跡、廢棄物管理。' },
              { badge: 'S・社會責任', tone: 'blue', color: 'var(--link-0)', title: 'Social', desc: '勞工權益、多元友善職場、客戶關係、社會參與。' },
              { badge: 'G・公司治理', tone: 'purple', color: 'var(--link-4)', title: 'Governance', desc: '財務透明、內部管控稽核、股東權益、風險評估、供應鏈管理。' }
            ]
          },
          {
            kind: 'cards',
            title: '二、常考 SDGs 編號與生活／企業實踐',
            items: [
              { badge: 'SDG 1', title: '消除貧窮', desc: '日常：將完好舊衣捐給弱勢。' },
              { badge: 'SDG 4 & 8', title: '優質教育・就業成長', desc: '企業：推動產學建教合作。' },
              { badge: 'SDG 6', title: '淨水與衛生', desc: '企業：回收再利用製程水資源。' },
              { badge: 'SDG 7', title: '可負擔永續能源', desc: '日常：隨手關燈・改用綠能。' },
              { badge: 'SDG 12', title: '責任消費與生產', desc: '日常：自備購物袋與環保杯。' },
              { badge: 'SDG 13', title: '氣候行動', desc: '企業：設定並落實減碳排放目標。' }
            ]
          },
          {
            kind: 'table',
            title: '三、聯合國 2015 SDGs 完整 17 項核心目標（169 細項・230 指標）',
            table: {
              rowHead: '編號',
              cols: [
                { id: 'goal', label: '核心目標' },
                { id: 'esg', label: '主要對應' }
              ],
              rows: [
                { label: 'SDG 1', values: { goal: '消除貧窮', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 2', values: { goal: '終結飢餓', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 3', values: { goal: '健康與福祉', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 4', values: { goal: '優質教育', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 5', values: { goal: '性別平等', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 6', values: { goal: '淨水與衛生', esg: { text: 'E 環境', tone: 'green' } } },
                { label: 'SDG 7', values: { goal: '可負擔的永續能源', esg: { text: 'E 環境', tone: 'green' } } },
                { label: 'SDG 8', values: { goal: '就業與經濟成長', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 9', values: { goal: '永續工業與基礎建設', esg: { text: 'G 治理', tone: 'purple' } } },
                { label: 'SDG 10', values: { goal: '消弭不平等', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 11', values: { goal: '永續城鄉', esg: { text: 'S 社會', tone: 'blue' } } },
                { label: 'SDG 12', values: { goal: '責任消費與生產', esg: { text: 'E 環境', tone: 'green' } } },
                { label: 'SDG 13', values: { goal: '氣候行動', esg: { text: 'E 環境', tone: 'green' } } },
                { label: 'SDG 14', values: { goal: '永續海洋與保育', esg: { text: 'E 環境', tone: 'green' } } },
                { label: 'SDG 15', values: { goal: '陸域生態', esg: { text: 'E 環境', tone: 'green' } } },
                { label: 'SDG 16', values: { goal: '制度的正義與和平', esg: { text: 'G 治理', tone: 'purple' } } },
                { label: 'SDG 17', values: { goal: '永續發展夥伴關係', esg: { text: 'G 治理', tone: 'purple' } } }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '財務透明與供應鏈內控屬於 S（社會責任）', right: '財務透明、內控稽核、風險評估與供應鏈管理皆屬於 G（公司治理）' }
      ],
      recap: [
        { q: 'SDGs 由哪個單位、哪一年提出？共有幾項核心目標？', a: '聯合國、2015 年提出；共 17 項核心目標（169 細項、230 指標）' },
        { q: '自備環保杯與購物袋對應哪一個 SDG 編號？', a: 'SDG 12（責任消費與生產）' },
        { q: 'ESG 中的 G（公司治理）包含哪些項目？', a: '財務透明、內部管控稽核、股東權益、風險評估、供應鏈管理' }
      ]
    },
    {
      id: 'social-ent',
      shortTitle: '社區・公益・社會企業',
      title: '社區任務、公益活動與社會企業比較',
      subtitle: '社會企業＝結合「NPO 營運目標」與「CSR 企業經營方法」',
      mnemonic: 'CSR 企業＝賺錢＋做公益｜社會企業＝營運自給改善社會｜NPO＝靠捐款補助改善社會',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、CSR 企業 vs 社會企業 vs 非營利組織（NPO）',
            table: {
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
              ]
            },
            callout: '社會企業不以利潤極大化為目的，而是用商業方法自負盈虧來解決社會問題（結合非營利組織的目標＋CSR 企業的經營方法）。'
          },
          {
            kind: 'cards',
            title: '二、社區三大任務 & 公益動機／方式',
            items: [
              { badge: '社區 1', tone: 'green', color: 'var(--success)', title: '環境保護', desc: '透過環保行動維護社區生活環境品質。' },
              { badge: '社區 2', tone: 'blue', title: '社會參與', desc: '主動關懷社區發展，協助解決在地問題。' },
              { badge: '社區 3', tone: 'purple', title: '教育文化', desc: '提供資源或舉辦活動，提升教育文化水準。' },
              { badge: '公益動機', title: '利他 ＆ 利己', desc: '利他：回饋社會善盡責任；利己：塑造良好企業形象、擴大影響力。' },
              { badge: '公益方式', title: '資金贊助 ＆ 親身投入', desc: '資金贊助藝文／體育／社福／災區重建；親身投入環保、社區關懷與志工服務。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '社會企業不能透過賣商品賺錢，只能靠募款維持', right: '靠捐款補助的是非營利組織（NPO）；社會企業是靠商業營運自給自足，並將盈餘再投入改善社會' }
      ],
      recap: [
        { q: '社會企業結合了哪兩者的特色？', a: '非營利組織的營運目標 ＋ 承擔 CSR 企業的經營方法' },
        { q: '企業在社區的三大任務是什麼？', a: '環境保護、社會參與、教育文化' },
        { q: '企業做公益的兩種動機與兩種方式？', a: '動機：利他與利己；方式：資金贊助與親身投入志工' }
      ]
    }
  ],

  // 保留既有 ID 不變，僅補齊缺漏重點（如商譽差異、貨幣定義、AI 人工智慧）
  pairs: [
    // u1-meaning: 商業意義、四條件與五要素 (12)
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
    { id: 'c1-m11', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '會計上的商譽', b: '屬不可辨認的無形資產' },
    { id: 'c1-m12', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '商業發生的主因', b: '牟利動機（搭配資源與技能差異）' },

    // u1-utilities: 生產種類與六種效用 (7)
    { id: 'c1-u01', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '原始生產（原始效用）', b: '農林漁牧礦直接採集自然資源' },
    { id: 'c1-u02', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '形式生產（形式效用）', b: '加工製造改變原料外觀性質' },
    { id: 'c1-u03', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '勞務生產（勞務效用）', b: '服務業提供專業勞務換報酬' },
    { id: 'c1-u04', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '所有權（產權）效用', b: '零售批發買賣移轉商品擁有權' },
    { id: 'c1-u05', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '地域（空間／地方）效用', b: '運輸業把貨物從產地運往都會' },
    { id: 'c1-u06', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '時間效用（倉儲業）', b: '產季冷凍保存留待非產季販售' },
    { id: 'c1-u07', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '時間效用（金融業）', b: '透過借貸融資提前實現購買力' },

    // u1-money: 交易與貨幣演進 (10)
    { id: 'c1-mn01', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '物物交易時期', b: '直接交換・無共同價值標準' },
    { id: 'c1-mn02', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '北宋「交子」', b: '世界最早使用的紙幣（信用貨幣）' },
    { id: 'c1-mn03', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '商品貨幣', b: '貝殼皮革（屬於經濟學貨幣）' },
    { id: 'c1-mn04', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '金屬貨幣', b: '金銀銅鑄幣（屬於經濟學貨幣）' },
    { id: 'c1-mn05', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '電子貨幣', b: '儲值卡・電子錢包（屬貨幣）' },
    { id: 'c1-mn06', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '支票 vs 支票存款', b: '支票不算貨幣・支存才算貨幣' },
    { id: 'c1-mn07', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '塑膠貨幣（信用交易）', b: '信用卡簽帳卡（非經濟學貨幣）' },
    { id: 'c1-mn08', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '虛擬貨幣（比特幣等）', b: '無穩定價值儲藏（非貨幣）' },
    { id: 'c1-mn09', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '經濟學貨幣三大要件', b: '交易媒介・價值計算標準・價值儲藏' },
    { id: 'c1-mn10', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '電子貨幣主要改善', b: '現金攜帶風險高與點收不便' },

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

    // u1-traits: 現代商業九大特質與科技創新 (15)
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
    { id: 'c1-t15', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '人工智慧（AI）', b: '讓機器具備類人類推理與行為' },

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

  // 12 節全覆蓋多對一題組（既有 c1-s01～s10 原樣保留，新增 c1-s11～s14）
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
      title: '清償責任歸隊（有限 vs 無限／連帶無限）',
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
      id: 'c1-s12',
      topicId: 'orgs',
      unit: 'u1-orgs',
      unitName: '商業組織與法人',
      title: '股權轉讓條件歸隊',
      buckets: ['全體同意', '過半數同意', '自由轉讓', '章程明定限制'],
      items: [
        { text: '合夥商號', bucket: '全體同意' },
        { text: '無限公司', bucket: '全體同意' },
        { text: '有限公司', bucket: '過半數同意' },
        { text: '獨資商號', bucket: '自由轉讓' },
        { text: '一般股份有限公司', bucket: '自由轉讓' },
        { text: '閉鎖性股份有限公司', bucket: '章程明定限制' }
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
      id: 'c1-s14',
      topicId: 'capital-trade',
      unit: 'u1-capital-trade',
      unitName: '資本・BOT・貿易・五商',
      title: '通商區域四類判別',
      buckets: ['國內交易', '國際貿易', '過境貿易', '轉口貿易'],
      items: [
        { text: '台南水果運到新北賣場販售', bucket: '國內交易' },
        { text: '台灣把電腦零組件出口到日本', bucket: '國際貿易' },
        { text: '自澳洲進口牧草供應本地酪農', bucket: '國際貿易' },
        { text: '貨物借道他國港口換船不拆封', bucket: '過境貿易' },
        { text: '貨物送進他國分裝貼標再轉售', bucket: '轉口貿易' }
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
        { text: '人工智慧（AI）與無人商店', bucket: '數位科技創新' }
      ]
    },
    {
      id: 'c1-s11',
      topicId: 'evolution-prod',
      unit: 'u1-prod-evo',
      unitName: '產銷與經濟價值演進',
      title: '產銷經營時期特徵歸隊',
      buckets: ['手工業時期', '茅舍時期', '工廠時期', '現代化時期'],
      items: [
        { text: '產「消」分離', bucket: '手工業時期' },
        { text: '出現類似同業公會組織', bucket: '手工業時期' },
        { text: '產「銷」分離・商人包銷', bucket: '茅舍時期' },
        { text: '會計與管理制度萌芽', bucket: '茅舍時期' },
        { text: '機器分工・複式簿記誕生', bucket: '工廠時期' },
        { text: '公司林立・多角化客製化', bucket: '現代化時期' }
      ]
    },
    {
      id: 'c1-s13',
      topicId: 'social-csr-dev',
      unit: 'u1-social-dev',
      unitName: '社會角色與 CSR 演進',
      title: '商業四大社會角色歸隊',
      buckets: ['對個人', '對社會', '對國家', '對世界'],
      items: [
        { text: '滿足慾望與增加選擇', bucket: '對個人' },
        { text: '賺取個人工作所得', bucket: '對個人' },
        { text: '創造就業與平衡物價', bucket: '對社會' },
        { text: '拓展貿易累積外匯', bucket: '對國家' },
        { text: '協助國際分工提升生活', bucket: '對世界' },
        { text: '促進跨國文化交流', bucket: '對世界' }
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

/* ============================================================================
   CH5 連鎖企業及微型企業創業經營 — 5 節完整圖解知識區 & 原創測驗資料
   所有說明、舉例、配對與分類皆依據公開商管課綱與相關法規獨立編寫，
   未複製市售參考書之原文、口訣或既有試題。
   ============================================================================ */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch05',
  shortTitle: 'CH5',
  title: '連鎖企業及微型企業',
  icon: 'link',
  weight: '9%',
  color: 'var(--ch5)',
  softColor: 'var(--ch5-soft)',
  summary: '傳統商店優劣與改善、連鎖定義與五大加盟比較（含加盟三金）、3S 與八大管理範圍、異業結盟七型態、微型企業定義／四大輔導方案／籌設三階段與眾籌。',
  highlights: ['五大連鎖與加盟三金', '3S 與八大管理範圍', '異業結盟 7 型態', '微型企業與輔導方案'],

  topics: [
    {
      id: 'traditional',
      shortTitle: '傳統商店',
      title: '傳統商店優勢 VS 劣勢 & 改善三招',
      subtitle: '了解獨立小店為何需要導入 POS、優化動線或加入連鎖加盟',
      mnemonic: '優勢＝彈性・人情・低管銷｜改善＝POS 設備 ＋ 動線規劃 ＋ 連鎖聯合採購',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'versus',
            title: '一、傳統商店優勢 vs 劣勢',
            left: {
              title: '經營優勢',
              badge: '靈活親切',
              tone: 'good',
              items: [
                { label: '經營彈性', value: '隨時調整商品種類、售價與營業時間' },
                { label: '顧客關係', value: '與街坊互動頻繁・人情味濃厚' },
                { label: '固定費用', value: '裝潢簡單・行銷與管銷費用較少' }
              ]
            },
            right: {
              title: '經營劣勢',
              badge: '待改善',
              tone: 'bad',
              items: [
                { label: '管理與規模', value: '規模小・管理知識與存貨管控不足（易缺貨或積壓）' },
                { label: '採購成本', value: '進貨量少不具規模經濟・成本偏高效率差' },
                { label: '環境與服務', value: '地點與動線規劃不足・標價不明・服務品質不一' }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、傳統商店改善三招',
            items: [
              { badge: '1', tone: 'blue', title: '添購現代化設備', desc: '導入 POS 系統等工具，提升進銷存與經營效能。' },
              { badge: '2', tone: 'green', title: '加強賣場動線規劃', desc: '優化陳列、標價清晰度與購物環境。' },
              { badge: '3', tone: 'purple', title: '加入連鎖加盟體系', desc: '透過聯合採購提高議價力，壓低進貨成本。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '傳統商店為了吸引顧客通常花費高額行銷與管銷費用', right: '傳統商店裝潢簡單、缺乏促銷，反而屬於管銷費用較低的型態' },
        { wrong: '暢銷品常缺貨而滯銷品堆滿倉庫主要是因為營業時間太短', right: '主因是缺乏現代化存貨管理與銷售數據統計' }
      ],
      recap: [
        { q: '傳統商店面對進貨成本偏高的核心原因？', a: '規模小、單店進貨量有限，不具規模經濟效益' },
        { q: '傳統商店的三大改善之道？', a: '添購 POS 等設備、加強賣場動線規劃、加入連鎖加盟聯合採購' },
        { q: '傳統商店相較大型連鎖最大的軟實力優勢？', a: '經營彈性高、鄰里互動頻繁人情味濃厚、管銷費用低' }
      ]
    },
    {
      id: 'chain-types',
      shortTitle: '五大連鎖組織',
      title: '連鎖定義、五大組織 PK 表（RC / FC2 / FC1 / VC / CC）與加盟三金',
      subtitle: '掌握總部控制力光譜、費用細項拆解、加盟三金退還規則與發展五時期',
      mnemonic: '控制力高→低：RC ＞ FC2 ＞ FC1 ＞ VC ＞ CC｜FC1 店面自備・決策歸總部',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、五大連鎖組織完整權責與費用拆解',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'rc', label: '直營 (RC)' },
                { id: 'fc2', label: '委託 (FC2)' },
                { id: 'fc1', label: '特許 (FC1)' },
                { id: 'vc', label: '自願 (VC)' },
                { id: 'cc', label: '合作 (CC)' }
              ],
              rows: [
                { label: '別稱／關係', values: { rc: '所有權連鎖（非契約）', fc2: '委任／授權（契約）', fc1: '授權加盟（契約）', vc: '契約合作', cc: '同業合組聯盟總部' } },
                { label: '店面所有權', values: { rc: { text: '總部', tone: 'blue' }, fc2: { text: '總部', tone: 'blue' }, fc1: { text: '加盟者', tone: 'amber' }, vc: { text: '加盟者', tone: 'amber' }, cc: { text: '加盟者', tone: 'amber' } } },
                { label: '決策管理權', values: { rc: { text: '總部', tone: 'blue' }, fc2: { text: '總部', tone: 'blue' }, fc1: { text: '總部', tone: 'blue' }, vc: { text: '加盟者', tone: 'green' }, cc: { text: '加盟者', tone: 'green' } } },
                { label: '設備費用', values: { rc: '總部', fc2: '總部', fc1: '總部', vc: '加盟者', cc: '加盟者' } },
                { label: '租金與裝潢', values: { rc: '總部', fc2: '總部', fc1: '加盟者', vc: '加盟者', cc: '加盟者' } },
                { label: '人事與管銷', values: { rc: '總部', fc2: '加盟者', fc1: '加盟者', vc: '加盟者', cc: '加盟者' } },
                { label: '利潤分配', values: { rc: '總部全享', fc2: { text: '共享（總部＞加盟）', tone: 'purple' }, fc1: { text: '共享（加盟＞總部）', tone: 'purple' }, vc: '加盟者全享', cc: '加盟者全享' } },
                { label: '代表缺點', values: { rc: '風險全扛・拓點慢・店長難留', fc2: '總部資金重／加盟無自主利潤少', fc1: '總部易遇隱瞞營收／加盟無自主', vc: '總部無強制力・形象難一致', cc: '資源有限・股東歧見難推動' } }
              ]
            },
            callout: '連鎖定義：兩家（含）以上零售店使用相同商標品牌與模式，具備「理念一致・管理制度一致・商品服務一致・CIS 一致」四要件。總部控制力由強到弱：RC ＞ FC2 ＞ FC1 ＞ VC ＞ CC（分店自主權則相反）。'
          },
          {
            kind: 'table',
            title: '二、加盟三金比較（支付方式與退還）',
            badge: '高頻必辨',
            table: {
              rowHead: '費用名稱',
              cols: [
                { id: 'why', label: '收取目的' },
                { id: 'pay', label: '支付方式' },
                { id: 'ret', label: '結束退還？' }
              ],
              rows: [
                { label: '加盟金（授權金）', values: { why: '取得品牌商標與技術授權', pay: '一次性', ret: { text: '✕ 不退還', tone: 'red' } } },
                { label: '保證金（履約）', values: { why: '確保加盟者遵守合約履約', pay: '一次性', ret: { text: '✓ 期滿無違約退還', tone: 'green' } } },
                { label: '權利金（定期服務費）', values: { why: '合約期享用廣告與技術支援', pay: '定期支付', ret: { text: '✕ 不退還', tone: 'red' } } }
              ]
            }
          },
          {
            kind: 'stepTimeline',
            title: '三、台灣連鎖企業發展五時期',
            data: {
              stages: [
                { step: '1', title: '本土經營期（萌芽）', time: '~1979 年', goal: '本土慢速拓展', tone: 'gray', points: ['以在地品牌自主發展連鎖（例：茶飲、皮鞋、家電通路）。'] },
                { step: '2', title: '引進國際連鎖期', time: '1979–1983 年', goal: '概念興起', tone: 'blue', points: ['統一引進美國 7-ELEVEn 連鎖技術，帶動現代化連鎖。'] },
                { step: '3', title: '多元發展期（成長）', time: '1984–1990 年', goal: '業態多元蓬勃', tone: 'purple', points: ['美式速食與跨國零售進駐，各業態迅速展店。'] },
                { step: '4', title: '整合連鎖期（成熟）', time: '1991–2000 年', goal: '協會整合資源', tone: 'amber', points: ['台灣連鎖暨加盟協會成立，並開始試探海外市場。'] },
                { step: '5', title: '海外拓展期', time: '2000 年~', goal: '進軍國際', tone: 'green', points: ['餐飲與茶飲等連鎖品牌積極向海外拓點。'] }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '特許加盟（FC1）的店面所有權與決策權都歸總部', right: 'FC1 是「加盟者自備店面」，但設備與「決策管理權」歸總部（FC2 才是店面也歸總部）' },
        { wrong: '直營連鎖（RC）與加盟組織一樣依靠授權契約建立關係', right: 'RC 由總部全額出資直接經營，並非契約加盟關係' },
        { wrong: '合約結束後，加盟金與保證金都可以全數退還', right: '只有「保證金（履約押金）」期滿無違約會退還；加盟金與權利金皆不退還' }
      ],
      recap: [
        { q: '總部對分店控制力由強到弱的順序？', a: 'RC 直營 ＞ FC2 委託 ＞ FC1 特許 ＞ VC 自願 ＞ CC 合作' },
        { q: '哪一種加盟型態容易發生「隱瞞實際營業額」？', a: '特許加盟（FC1）' },
        { q: '加盟三金中哪一項是「一次性且結束可退還」？', a: '保證金（履約保證金）' },
        { q: '哪一種加盟由同性質獨立商店共同組成聯盟總部？', a: '合作加盟（CC）' }
      ]
    },
    {
      id: '3s',
      shortTitle: '3S 原則與管理',
      title: '連鎖經營 3S 三支柱 & 八大管理範圍',
      subtitle: '掌握簡單化・專業化・標準化，以及總部統籌的八項管理職能',
      mnemonic: '3S＝簡（手冊流程）・專（總部分工）・標（CIS/SOP/中央廚房）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'splitPills',
            title: '一、連鎖經營 3S 原則',
            data: {
              groups: [
                {
                  title: '簡單化 Simplification',
                  badge: '化繁為簡',
                  tone: 'blue',
                  sub: '降低作業難度，讓新人快速上手',
                  items: [
                    { title: '工作手冊與圖解', desc: '把複雜步驟簡化為清楚的作業指引。', example: '圖解沖泡比例表讓工讀生不靠經驗也能做對。' },
                    { title: '縮減不必要流程', desc: '導入 SOP 與系統減少重複操作與人工判斷。' }
                  ]
                },
                {
                  title: '專業化 Specialization',
                  badge: '職能分工',
                  tone: 'green',
                  sub: '總部與門市、內場與外場各司其職',
                  items: [
                    { title: '總部分工支援', desc: '採購、行銷、研發、稽核交由總部專業部門統籌。' },
                    { title: '門市專注服務', desc: '現場人員專注接待與銷售，並配合教育訓練。', example: '內場製餐與外場收銀明確分工。' }
                  ]
                },
                {
                  title: '標準化 Standardization',
                  badge: '品質一致',
                  tone: 'purple',
                  sub: '確保不同分店呈現一致品牌形象與品質',
                  items: [
                    { title: 'CIS 企業識別系統', desc: '統一標誌、色彩、字體、制服與裝潢規範。' },
                    { title: 'SOP 與中央廚房', desc: '統一標準流程、食材規格與中央廚房配送。', example: '全國分店配方、份量與服務話術一致。' }
                  ]
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '二、連鎖經營管理的八大範圍',
            badge: '高頻辨析',
            table: {
              rowHead: '管理範圍',
              cols: [
                { id: 'focus', label: '核心重點' },
                { id: 'ex', label: '實務作法／系統' }
              ],
              rows: [
                { label: '營業管理', values: { focus: '賣場・商品・工作流程管理', ex: '動線陳列規範、依市場反應調商品組合、標準化表單' } },
                { label: '行銷管理', values: { focus: '總部統一規劃促銷並由門市執行', ex: '決定促銷品項、價格、檔期與集點活動' } },
                { label: '採購管理', values: { focus: '統一訂購大量進貨降成本', ex: '取得批發折扣，發揮採購規模經濟' } },
                { label: '存貨管理', values: { focus: '控制合理安全存量、縮小倉庫加大賣場', ex: '結合條碼、POS、EOS 與物流中心及時補貨' } },
                { label: '人力資源管理', values: { focus: '選才・培訓・考核・留才', ex: '總部統一甄選、新進訓練、績效考核獎懲' } },
                { label: '顧客管理', values: { focus: '建立資料庫・維持忠誠與客訴處理', ex: '記錄基本資料、購買偏好與滿意度意見' } },
                { label: '財務管理', values: { focus: '統一財務制度與經營績效分析', ex: '彙整各店報表進行定期財務分析' } },
                { label: '資訊管理', values: { focus: '串聯系統彙整情報輔助決策', ex: '透過 POS、EOS、EDI 分析暢銷品與市場動態' } }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '連鎖店為了避免缺貨，應該縮小賣場空間並擴大庫房', right: '應結合 POS／EOS 與物流中心快速補貨，「縮小存貨空間、加大賣場空間」' },
        { wrong: '維持顧客忠誠度屬於人力資源管理的工作', right: '維持顧客忠誠度與處理客訴屬於「顧客管理」；甄選培訓考核才屬人力資源管理' },
        { wrong: '統一制服、招牌與中央廚房風味屬於「簡單化」', right: '確保全國分店形象與品質一致屬於「標準化（Standardization）」' }
      ],
      recap: [
        { q: 'CIS（企業識別系統）對應 3S 原則中的哪一項？', a: '標準化（Standardization）' },
        { q: '總部設計進銷退貨標準表單屬於哪一項管理範圍？', a: '營業管理（工作流程管理）' },
        { q: '透過 POS 統計暢銷品屬於八大管理中的哪一項？', a: '資訊管理' },
        { q: '總部對商品組合的決定依據是員工喜好還是市場反應？', a: '市場反應（銷售數據分析）' }
      ]
    },
    {
      id: 'alliance',
      shortTitle: '異業結盟',
      title: '異業結盟七大型態、五大優勢與成功關鍵',
      subtitle: '不同業種／業態企業透過契約互補資源，創造「1＋1＞2」綜效',
      mnemonic: '契約具時效・資源須互補・文化一致・溝通暢通（綜效 1＋1＞2）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、七大異業結盟型態對照表',
            badge: '高頻必辨',
            table: {
              rowHead: '結盟型態',
              cols: [
                { id: 'goal', label: '主要目的' },
                { id: 'how', label: '常見合作方式' },
                { id: 'ex', label: '舉例' }
              ],
              rows: [
                { label: '生產製造型', values: { goal: { text: '提高產製效能', tone: 'blue' }, how: '委託代工・統一採購・合資設廠', ex: '兩品牌合資設立烘焙工廠降本' } },
                { label: '技術研發型', values: { goal: { text: '提高創新能力', tone: 'purple' }, how: '專利共用・技術移轉・共同研發', ex: '車廠與科技公司共同研發自駕系統' } },
                { label: '行銷及售後服務型', values: { goal: { text: '提升銷量與形象', tone: 'amber' }, how: '聯名企劃・互導優惠・共用通路', ex: '服飾與咖啡聯名禮盒、刷卡電影折扣' } },
                { label: '人力資源型', values: { goal: { text: '培育專業人才', tone: 'green' }, how: '產學合作・建教實習・人才交流', ex: '飯店集團與科大開設實習專班' } },
                { label: '財務型', values: { goal: { text: '強化財務能力', tone: 'blue' }, how: '資金挹注・聯合投資融資', ex: '集團注資協助旅館業興建據點' } },
                { label: '資訊型', values: { goal: { text: '取得情報降蒐集成本', tone: 'red' }, how: '顧客情報交流（須守個資法）', ex: '電商與銀行共享去識別信用數據' } },
                { label: '通路（流通）型', values: { goal: { text: '提高物流配送效率', tone: 'green' }, how: '結合專業物流或即時外送平台', ex: '零售商串接外送平台提供即時送' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、四大特性、五大優勢與六大成功關鍵',
            items: [
              { badge: '4 特性', title: '契約・時效・互補・目標', desc: '以契約規範權責，合約到期關係即結束（非永續）；雙方具資源互補與共同策略目標。' },
              { badge: '5 優勢', tone: 'green', title: '創造綜效 1＋1＞2', desc: '① 創造綜效 ② 降低投資風險 ③ 規模經濟降本 ④ 提高進入障礙 ⑤ 相互提升知名度。' },
              { badge: '6 成功關鍵', tone: 'blue', title: '合作前須審慎評估對象', desc: '協議明確具彈性、資源互補、共同目標、組織文化一致、聯絡管道暢通、互信互助。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '異業結盟一旦簽訂就是永久持續的合作關係', right: '結盟以契約為基礎並「具時效性」，合約到期若未續約即結束' },
        { wrong: '超商賣自有礦泉水也算是異業結盟', right: '那是本業一般進貨銷售；須為「不同業種／業態企業」互補資源合作才算異業結盟' }
      ],
      recap: [
        { q: '異業結盟創造整體價值「1＋1＞2」稱為什麼？', a: '綜效（Synergy）' },
        { q: '銀行信用卡與影城合作推購票折扣屬哪一型結盟？', a: '行銷及售後服務型結盟' },
        { q: '資訊型結盟交換顧客數據時必須特別遵守哪項法規？', a: '個人資料保護法（個資法）' },
        { q: '共同合資設廠或聯合採購屬於哪一型結盟？', a: '生產製造型結盟' }
      ]
    },
    {
      id: 'micro',
      shortTitle: '微型企業',
      title: '微型企業定義、政府輔導方案、籌設三階段與眾籌',
      subtitle: '我國定義員工（不含負責人）未滿 5 人；國際（OECD/EU/ILO）則為 10 人以下',
      mnemonic: '我國未滿 5 人（不含負責人）｜輔導：鳳凰 200・小頭家 500・青創 1,800・天使投資 2,000 萬',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、政府四大微型／新創輔導方案',
            badge: '金額與性質必辨',
            table: {
              rowHead: '方案名稱',
              cols: [
                { id: 'org', label: '推動單位' },
                { id: 'who', label: '適用對象' },
                { id: 'cap', label: '上限／性質' }
              ],
              rows: [
                { label: '微型創業鳳凰貸款', values: { org: '勞動部', who: '未滿 45 歲女性・45–65 歲・離島 ≤ 65 歲', cap: { text: '200 萬（貸款）', tone: 'blue' } } },
                { label: '企業小頭家貸款', values: { org: '經濟部中企署', who: '員工人數 10 人以下營利事業', cap: { text: '500 萬（貸款）', tone: 'blue' } } },
                { label: '青年創業及啟動金貸款', values: { org: '經濟部中企署', who: '18–45 歲國民', cap: { text: '1,800 萬（貸款）', tone: 'amber' } } },
                { label: '創業天使投資方案', values: { org: '國家發展委員會', who: '成立未滿 5 年、資本額 ≤ 1 億新創', cap: { text: '2,000 萬（投資）', tone: 'purple' } } }
              ]
            },
            callout: '定義比較：我國經濟部、APEC＝員工（不含負責人）未滿 5 人；OECD、EU、ILO＝10 人以下。\n微型企業 3 特色：組織規模小（傳令快）、員工相互支援（一人兼數職）、經營彈性大。常見 4 型態：自營店、網路商店、個人工作室（SOHO）、加盟店。'
          },
          {
            kind: 'stepTimeline',
            title: '二、微型企業籌設三階段',
            data: {
              stages: [
                {
                  step: '1',
                  title: '創業評估階段',
                  goal: '盤點適不適合',
                  tone: 'blue',
                  points: [
                    '評估創業條件（資金、知識、抗壓性）並做性向測驗',
                    '依專長與經驗選擇投入行業（台灣常見餐飲小吃與零售服務）',
                    '評估創業模式（獨資／合夥、網路商店、工作室）'
                  ]
                },
                {
                  step: '2',
                  title: '創業準備階段',
                  goal: '擬定計畫與籌資',
                  tone: 'amber',
                  points: [
                    '研擬創業計畫書 6 要素：① 摘要 ② 基本資料 ③ 市場分析 ④ 經營模式 ⑤ 財務預估 ⑥ 總結與附錄',
                    '籌措資金（自有、貸款、合夥投資、群眾募資）',
                    '評估開店地點（租金、客流、競爭者）與目標客群分析'
                  ]
                },
                {
                  step: '3',
                  title: '創業營運階段',
                  goal: '執行與動態修正',
                  tone: 'green',
                  points: [
                    '店務管理（進銷存與環境）、人員管理（工作分析與福利）',
                    '行銷活動（善用網路與小型促銷）、財務控管（收支與周轉金）',
                    '持續創新研發，依市場回饋動態調整產品與服務'
                  ]
                }
              ]
            }
          },
          {
            kind: 'cards',
            title: '三、籌資新管道：群眾募資（眾籌）四種方式',
            items: [
              { badge: '回饋型', title: '優先獲得產品', desc: '支持者出資贊助，完成後優先取得成品。' },
              { badge: '股權型', title: '取得公司股權', desc: '出資者以換取股權成為小股東。' },
              { badge: '債權型', title: '借款賺取利息', desc: '以借貸方式投入，約定到期還本付息。' },
              { badge: '公益型', title: '純捐贈協助', desc: '直接無償捐贈，不要求實質回報。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '我國對微型企業的認定是「含負責人總共未滿 5 人」', right: '經濟部與 APEC 定義皆為「不含負責人」之員工人數未滿 5 人' },
        { wrong: '研擬創業計畫書屬於「創業評估階段」的工作', right: '評估階段只評估適不適合、行業與模式；研擬創業計畫書屬於「創業準備階段」' },
        { wrong: '創業天使投資方案與青創貸款一樣都是政府借錢貸款', right: '天使方案由國發會執行，性質是「投資」（最高 2,000 萬），而非貸款' }
      ],
      recap: [
        { q: '我國經濟部認定微型企業的人數門檻？', a: '員工人數（不含負責人）未滿 5 人' },
        { q: '青年創業及啟動金貸款的最高額度是多少？', a: '1,800 萬元（經濟部中企署推動・貸款）' },
        { q: '微型企業「創業計畫書」包含哪六大要素？', a: '摘要、基本資料、市場分析、經營模式、財務預估、總結／附錄' },
        { q: '群眾募資常見的四種回報方式？', a: '產品回饋、取得股權、借款賺息、直接捐贈' }
      ]
    }
  ],

  // 保留既有全部 pair IDs，僅補齊缺漏的傳統商店、加盟三金、八大管理與政府方案
  pairs: [
    // u5-traditional（新增：傳統商店）
    { id: 'c5-tr01', topicId: 'traditional', unit: 'u5-traditional', unitName: '傳統商店經營', a: '傳統商店經營優勢', b: '彈性高・人情味濃・管銷低' },
    { id: 'c5-tr02', topicId: 'traditional', unit: 'u5-traditional', unitName: '傳統商店經營', a: '進貨成本偏高原因', b: '規模小不具議價與規模經濟' },
    { id: 'c5-tr03', topicId: 'traditional', unit: 'u5-traditional', unitName: '傳統商店經營', a: '暢銷缺貨與滯銷積壓', b: '缺乏現代化存貨管理系統' },
    { id: 'c5-tr04', topicId: 'traditional', unit: 'u5-traditional', unitName: '傳統商店經營', a: '傳統商店改善三招', b: 'POS 設備・動線・連鎖採購' },
    // u5-chains（五大連鎖加盟組織與三金）
    { id: 'c5-p01', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '直營連鎖（RC）', b: '總部全出資・政策貫徹力最強' },
    { id: 'c5-p02', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '委託加盟（FC2）', b: '總部出硬體與決策・利潤共享' },
    { id: 'c5-p03', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '特許加盟（FC1）', b: '加盟者自備店・總部掌握決策' },
    { id: 'c5-p04', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '自願加盟（VC）', b: '加盟者全額自負盈虧・自主高' },
    { id: 'c5-p05', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '合作加盟（CC）', b: '獨立同業合組聯盟總部' },
    { id: 'c5-p05b', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '加盟金（授權金）', b: '一次性支付・合約結束不退還' },
    { id: 'c5-p05c', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '保證金（履約）', b: '一次性押金・無違約可退還' },
    { id: 'c5-p05d', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '權利金（定期服務費）', b: '定期支付・合約結束不退還' },
    // u5-3s（3S 原則與管理範圍）
    { id: 'c5-p06', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '簡單化（Simplification）', b: '工作手冊・簡化作業程序' },
    { id: 'c5-p07', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '專業化（Specialization）', b: '總部與門市分工・各司其職' },
    { id: 'c5-p08', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '標準化（Standardization）', b: 'CIS 統一形象・中央廚房品質' },
    { id: 'c5-p08b', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '企業識別系統（CIS）', b: '統一招牌裝潢制服（標準化）' },
    { id: 'c5-p08c', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '營業管理（連鎖管理）', b: '賣場動線・商品組合・工作流程' },
    { id: 'c5-p08d', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '存貨管理（連鎖管理）', b: '控管安全存量・縮倉儲擴賣場' },
    // u5-alliance（異業結盟七大型態與核心特性）
    { id: 'c5-p09', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '生產製造型結盟', b: '聯合採購・合資設廠壓低成本' },
    { id: 'c5-p10', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '技術研發型結盟', b: '專利共享・共同開發新技術' },
    { id: 'c5-p11', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '行銷及售後服務型結盟', b: '跨品牌聯名・互導優惠促銷' },
    { id: 'c5-p12', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '人力資源型結盟', b: '企業與學校產學建教實習' },
    { id: 'c5-p13', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '財務型結盟', b: '資金挹注・協助融資擴張' },
    { id: 'c5-p14', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '資訊型結盟', b: '交換顧客情報（須守個資法）' },
    { id: 'c5-p15', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '通路型（流通型）結盟', b: '結合外送或專業物流配送' },
    { id: 'c5-p15b', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '綜效（Synergy）', b: '合作整體價值 1＋1＞2' },
    { id: 'c5-p15c', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '結盟契約時效性', b: '合約到期合作關係即結束' },
    { id: 'c5-p15d', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '結盟資源互補性', b: '以對方優勢補強己方不足' },
    { id: 'c5-p15e', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '組織文化一致', b: '減少認知差異・結盟易成功' },
    // u5-micro（微型企業與輔導方案）
    { id: 'c5-p16', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '微型企業規模定義', b: '員工（不含負責人）未滿 5 人' },
    { id: 'c5-p17', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '創業評估階段', b: '創業性向測驗・確認抗壓性' },
    { id: 'c5-p18', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '創業準備階段', b: '撰寫營運計畫書 6 大要素' },
    { id: 'c5-p19', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '創業營運階段', b: '開業管理・依回饋彈性修正' },
    { id: 'c5-p20', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '微型創業鳳凰貸款', b: '勞動部・最高 200 萬（貸款）' },
    { id: 'c5-p21', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '企業小頭家貸款', b: '經濟部・最高 500 萬（貸款）' },
    { id: 'c5-p22', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '青年創業及啟動金貸款', b: '經濟部・最高 1,800 萬（貸款）' },
    { id: 'c5-p23', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '創業天使投資方案', b: '國發會・最高 2,000 萬（投資）' }
  ],

  chains: [
    { id: 'c5-ch01', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '直營連鎖', b: 'RC', c: '所有權與管理權全歸總部' },
    { id: 'c5-ch02', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '特許加盟', b: 'FC1', c: '加盟自備店・總部管決策' },
    { id: 'c5-ch03', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '委託加盟', b: 'FC2', c: '總部交店委託經營・利潤共享' },
    { id: 'c5-ch04', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '自願加盟', b: 'VC', c: '加盟者自備店且自主決策' },
    { id: 'c5-ch06', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '餐飲業與科大建教', b: '人力資源型結盟', c: '培育並交流專業人才' },
    { id: 'c5-ch07', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '超商串接外送平台', b: '通路型結盟', c: '提高即時物流效率' },
    { id: 'c5-ch08', topicId: 'alliance', unit: 'u5-alliance', unitName: '異業結盟七型態', a: '兩品牌聯名推周邊', b: '行銷售後型結盟', c: '提升銷量與品牌形象' }
  ],

  // 既有 c5-s01～s03 保留；新增 c5-s04～s07 讓全部 5 節皆有深度多對一
  sorts: [
    {
      id: 'c5-s04',
      topicId: 'traditional',
      unit: 'u5-traditional',
      unitName: '傳統商店經營',
      title: '傳統商店：優勢 vs 劣勢 vs 改善之道',
      buckets: ['經營優勢', '經營劣勢', '改善之道'],
      items: [
        { text: '隨時調整商品售價與營業時間', bucket: '經營優勢' },
        { text: '鄰里人情味濃・管銷費用低', bucket: '經營優勢' },
        { text: '進貨量小・不具規模經濟', bucket: '經營劣勢' },
        { text: '標價不明且服務品質不一', bucket: '經營劣勢' },
        { text: '導入 POS 系統改善進銷存', bucket: '改善之道' },
        { text: '加入連鎖體系聯合採購', bucket: '改善之道' }
      ]
    },
    {
      id: 'c5-s01',
      topicId: 'chain-types',
      unit: 'u5-chains',
      unitName: '五大連鎖組織',
      title: '連鎖店面所有權歸誰？',
      buckets: ['店面歸總部所有', '店面歸加盟者所有'],
      items: [
        { text: '直營連鎖（RC）', bucket: '店面歸總部所有' },
        { text: '委託加盟（FC2）', bucket: '店面歸總部所有' },
        { text: '特許加盟（FC1）', bucket: '店面歸加盟者所有' },
        { text: '自願加盟（VC）', bucket: '店面歸加盟者所有' },
        { text: '合作加盟（CC）', bucket: '店面歸加盟者所有' }
      ]
    },
    {
      id: 'c5-s05',
      topicId: 'chain-types',
      unit: 'u5-chains',
      unitName: '五大連鎖組織',
      title: '加盟三金退還與付款特性',
      buckets: ['一次性・不退還', '一次性・期滿可退還', '定期支付・不退還'],
      items: [
        { text: '加盟金（取得授權）', bucket: '一次性・不退還' },
        { text: '授權金（品牌技術使用）', bucket: '一次性・不退還' },
        { text: '保證金（確保履約）', bucket: '一次性・期滿可退還' },
        { text: '履約押金（無違約歸還）', bucket: '一次性・期滿可退還' },
        { text: '權利金（定期服務費）', bucket: '定期支付・不退還' }
      ]
    },
    {
      id: 'c5-s02',
      topicId: '3s',
      unit: 'u5-3s',
      unitName: '連鎖 3S 原則',
      title: '3S 原則實務舉例歸隊',
      buckets: ['簡單化', '專業化', '標準化'],
      items: [
        { text: '編寫新員工圖解工作手冊', bucket: '簡單化' },
        { text: '導入點餐機簡化作業步驟', bucket: '簡單化' },
        { text: '內場製餐與外場收銀分工', bucket: '專業化' },
        { text: '總部專責採購研發行銷', bucket: '專業化' },
        { text: '全國統一招牌制服（CIS）', bucket: '標準化' },
        { text: '中央廚房維持口味一致', bucket: '標準化' }
      ]
    },
    {
      id: 'c5-s06',
      topicId: '3s',
      unit: 'u5-3s',
      unitName: '連鎖 3S 原則',
      title: '連鎖經營管理範圍歸隊',
      buckets: ['營業管理', '人力資源管理', '顧客管理', '資訊管理'],
      items: [
        { text: '設計進銷退貨標準表單流程', bucket: '營業管理' },
        { text: '規劃賣場動線與商品組合', bucket: '營業管理' },
        { text: '辦理新進人員甄選與訓練', bucket: '人力資源管理' },
        { text: '處理客訴與維持顧客忠誠度', bucket: '顧客管理' },
        { text: '用 POS／EOS 統計暢銷品', bucket: '資訊管理' }
      ]
    },
    {
      id: 'c5-s07',
      topicId: 'alliance',
      unit: 'u5-alliance',
      unitName: '異業結盟七型態',
      title: '異業結盟型態案例歸隊',
      buckets: ['生產製造型', '技術研發型', '行銷售後型', '人力資源型', '通路型'],
      items: [
        { text: '合資設廠與聯合採購降本', bucket: '生產製造型' },
        { text: '共用專利研發智慧電動車', bucket: '技術研發型' },
        { text: '跨品牌聯名推周邊與刷卡優惠', bucket: '行銷售後型' },
        { text: '企業與科大產學建教實習', bucket: '人力資源型' },
        { text: '零售商串接即時外送平台', bucket: '通路型' }
      ]
    },
    {
      id: 'c5-s03',
      topicId: 'micro',
      unit: 'u5-micro',
      unitName: '微型企業籌設',
      title: '微型企業籌設三階段歸隊',
      buckets: ['創業評估階段', '創業準備階段', '創業營運階段'],
      items: [
        { text: '做創業性向測驗', bucket: '創業評估階段' },
        { text: '評估抗壓性與個人能力', bucket: '創業評估階段' },
        { text: '撰寫營運計畫書 6 要素', bucket: '創業準備階段' },
        { text: '選址與辦理營業登記', bucket: '創業準備階段' },
        { text: '開業後執行行銷與品管', bucket: '創業營運階段' },
        { text: '依顧客回饋修正經營', bucket: '創業營運階段' }
      ]
    }
  ]
});

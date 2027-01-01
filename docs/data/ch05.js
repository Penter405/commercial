/* CH5 連鎖企業及微型企業創業經營 — 圖解資料 + 原創短詞配對池 */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch05',
  shortTitle: 'CH5',
  title: '連鎖企業及微型企業',
  icon: 'link',
  weight: '9%',
  color: 'var(--ch5)',
  softColor: 'var(--ch5-soft)',
  summary: '傳統商店優劣、五大連鎖加盟權責比較、3S 原則、異業結盟七型態與微型創業。',
  highlights: ['五大連鎖組織', '3S 原則', '異業結盟 7 型態', '微型企業'],

  topics: [
    {
      id: 'traditional',
      shortTitle: '傳統商店',
      title: '傳統商店優勢 VS 劣勢 & 改善三招',
      subtitle: '了解獨立小店為何需要導入 POS 或加入連鎖加盟。',
      diagram: {
        type: 'versus',
        left: {
          title: '經營優勢',
          badge: '靈活親切',
          tone: 'good',
          items: [
            { label: '經營彈性', value: '隨時調整商品、售價與營業時間' },
            { label: '顧客關係', value: '鄰里互動頻繁・人情味濃厚' },
            { label: '固定費用', value: '裝潢簡單・行銷管銷費用低' }
          ]
        },
        right: {
          title: '經營劣勢',
          badge: '待改善',
          tone: 'bad',
          items: [
            { label: '管理與規模', value: '規模小・存貨不易掌控' },
            { label: '採購成本', value: '缺乏議價力・進貨成本偏高' },
            { label: '服務與標價', value: '品質不一・賣場動線待加強' }
          ]
        },
        note: {
          badge: '改善三招',
          title: '導入 POS・優化賣場動線・加入連鎖加盟',
          desc: '透過聯合採購降低成本、用科技管理庫存，才能對抗大型零售競爭。'
        }
      }
    },
    {
      id: 'chain-types',
      shortTitle: '五大連鎖組織',
      title: '五大連鎖組織全景 PK 表（RC / FC2 / FC1 / VC / CC）',
      subtitle: '直營・自願・委託・特許加盟之權責與費用比較',
      mnemonic: '關鍵區分：FC1 店面自備・決策歸總部｜FC2 總部出硬體・利潤共享',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '比較項目',
            cols: [
              { id: 'rc', label: '直營 (RC)' },
              { id: 'fc2', label: '委託加盟 (FC2)' },
              { id: 'fc1', label: '特許加盟 (FC1)' },
              { id: 'vc', label: '自願加盟 (VC)' },
              { id: 'cc', label: '合作加盟 (CC)' }
            ],
            rows: [
              { label: '店面所有權', values: { rc: { text: '總部', tone: 'blue' }, fc2: { text: '總部', tone: 'blue' }, fc1: { text: '加盟者', tone: 'amber' }, vc: { text: '加盟者', tone: 'amber' }, cc: { text: '加盟者', tone: 'amber' } } },
              { label: '決策管理權', values: { rc: { text: '總部', tone: 'blue' }, fc2: { text: '總部', tone: 'blue' }, fc1: { text: '總部', tone: 'blue' }, vc: { text: '加盟者', tone: 'green' }, cc: { text: '加盟者', tone: 'green' } } },
              { label: '費用分擔', values: { rc: '總部全額負擔', fc2: '總部出硬體／加盟營運', fc1: '總部設備／餘加盟者', vc: '加盟者全額負擔', cc: '加盟者全額負擔' } },
              { label: '利潤分配', values: { rc: '總部全享', fc2: { text: '利潤共享', tone: 'purple' }, fc1: { text: '利潤共享（多歸加盟）', tone: 'purple' }, vc: '加盟者全享', cc: '加盟者全享' } },
              { label: '核心特色', values: { rc: '政策貫徹最強・風險全扛', fc2: '總部交店委託經營', fc1: '加盟帶店・依總部指導', vc: '總部風險低・自主高', cc: '獨立同業合組聯盟總部' } }
            ]
          }
        ]
      },
      hook: '同樣掛著連鎖招牌，拖曳滑桿看看當「總部控制權」從低拉到高，出資方、決策權與利潤會怎麼翻轉！',
      goals: ['一眼區分 RC・FC2・FC1・VC・CC', '記牢 FC1 與 FC2 最大差異'],
      lab: {
        type: 'rangeMorph',
        init: 50,
        left: '加盟者自主高',
        right: '總部控制力強',
        stops: [
          { min: 0, title: '自願加盟（VC）', tone: 'green', headline: '加盟者全額出資・經營自主權最高', chips: ['店面：加盟者', '決策：加盟者', '盈虧：加盟者全扛'], desc: '類似獨立小店合組進貨體系，總部風險最低但約束力較弱。' },
          { min: 35, title: '特許加盟（FC1）', tone: 'purple', headline: '加盟者帶店加入・總部掌決策', chips: ['店面：加盟者', '決策：總部', '利潤：共享（多歸加盟）'], desc: '硬體店面由加盟者自備，但品牌規範與營運決策須配合總部。' },
          { min: 65, title: '委託加盟（FC2）', tone: 'amber', headline: '總部出硬體・委託加盟者營運', chips: ['店面：總部', '決策：總部', '利潤：共享'], desc: '店面與主要設備由總部準備，降低加盟者資金門檻。' },
          { min: 85, title: '直營連鎖（RC）', tone: 'blue', headline: '總部全資直營・政策貫徹力最強', chips: ['店面：總部', '決策：總部', '利潤：總部全享'], desc: '店長為總部受僱員工，總部承擔全部盈虧風險。' }
        ]
      },
      recap: [
        { q: '店面自備、決策歸總部是哪種加盟？', a: '特許加盟（FC1）' },
        { q: '總部出硬體、利潤共享是哪種加盟？', a: '委託加盟（FC2）' }
      ]
    },
    {
      id: '3s',
      shortTitle: '3S 原則',
      title: '連鎖經營 3S 三支柱',
      subtitle: '簡單化・專業化・標準化（3S 原則）',
      mnemonic: '簡（手冊流程）・專（總部分工）・標（CIS / SOP / 中央廚房）',
      hot: true,
      diagram: {
        type: 'splitPills',
        groups: [
          {
            title: '簡單化 Simplification',
            badge: '化繁為簡',
            tone: 'blue',
            sub: '降低作業難度，讓新人快速上手',
            items: [
              { title: '工作手冊與圖解', desc: '把複雜步驟簡化為清楚的作業指引。', example: '圖解沖泡比例表讓工讀生不靠經驗也能做對。' },
              { title: '縮減不必要流程', desc: '減少重複操作與人工判斷，降低出錯率。' }
            ]
          },
          {
            title: '專業化 Specialization',
            badge: '職能分工',
            tone: 'green',
            sub: '總部與門市、內場與外場各司其職',
            items: [
              { title: '總部分工支援', desc: '採購、行銷、研發、稽核交由總部專業部門統籌。' },
              { title: '門市專注服務', desc: '現場人員專注執行銷售與顧客接待，配合教育訓練。', example: '內場製餐與外場收銀明確分工。' }
            ]
          },
          {
            title: '標準化 Standardization',
            badge: '品質一致',
            tone: 'purple',
            sub: '確保不同分店呈現一致品牌形象與品質',
            items: [
              { title: 'CIS 企業識別系統', desc: '統一標誌、配色、制服與店鋪裝潢規範。' },
              { title: 'SOP 與中央廚房', desc: '統一標準作業流程、食材規格與中央廚房配送。', example: '全國分店配方、份量與服務話術一致。' }
            ]
          }
        ]
      }
    },
    {
      id: 'alliance',
      shortTitle: '異業結盟',
      title: '異業結盟七大型態 & 成功關鍵速查表',
      subtitle: '七種異業結盟方式之目的與運作特徵',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、七大異業結盟型態對照表',
            badge: '幾乎必考',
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
                { label: '行銷售後型', values: { goal: { text: '提升銷量與形象', tone: 'amber' }, how: '聯名企劃・互導客流・共用通路', ex: '服飾與咖啡聯名推出限量禮盒' } },
                { label: '人力資源型', values: { goal: { text: '培育專業人才', tone: 'green' }, how: '產學合作・建教實習・人才交流', ex: '飯店集團與科大開設實習專班' } },
                { label: '財務型', values: { goal: { text: '強化財務能力', tone: 'blue' }, how: '資金挹注・聯合融資投資', ex: '創投或集團注資協助新創擴張' } },
                { label: '資訊型', values: { goal: { text: '取得情報降蒐集成本', tone: 'red' }, how: '顧客情報交流（須守個資法）', ex: '電商與銀行共享去識別信用數據' } },
                { label: '通路（流通）型', values: { goal: { text: '提高物流配送效率', tone: 'green' }, how: '結合專業物流或即時外送平台', ex: '零售商串接外送平台提供即時送' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、四大特性與核心優勢',
            items: [
              { badge: '綜效', title: '1 ＋ 1 ＞ 2', desc: '整合雙方優勢創造超越單獨經營的價值。' },
              { badge: '契約時效', title: '以契約為基礎・具時效性', desc: '合約到期若未續約，結盟關係即結束。' },
              { badge: '互補關鍵', title: '資源互補・共同目標', desc: '以對方強項補自身不足，朝共同策略前進。' },
              { badge: '文化溝通', title: '組織文化一致・溝通暢通', desc: '減少認知歧見並建立互信互助機制。' }
            ]
          }
        ]
      }
    },
    {
      id: 'micro',
      shortTitle: '微型企業',
      title: '微型企業籌設三階段 & 營運計畫書六要素',
      subtitle: '員工（不含負責人）未滿 5 人之企業發展三階段',
      diagram: {
        type: 'stepTimeline',
        stages: [
          {
            step: '1',
            title: '創業評估階段',
            goal: '盤點適不適合',
            tone: 'blue',
            points: [
              '檢視個人特質、抗壓能力與創業動機',
              '盤點專業技能、人脈及可用資金與資源'
            ]
          },
          {
            step: '2',
            title: '創業準備階段',
            goal: '擬定計畫與登記',
            tone: 'amber',
            points: [
              '商圈評估與選址、辦理商業或公司登記',
              '撰寫營運計畫書六大要素：① 計畫摘要 ② 基本資料 ③ 市場分析 ④ 經營模式 ⑤ 財務預估 ⑥ 總結與附錄'
            ]
          },
          {
            step: '3',
            title: '創業營運階段',
            goal: '執行與動態修正',
            tone: 'green',
            points: [
              '落實日常行銷、服務品質與現金流財務控管',
              '依據顧客回饋與業績指標彈性調整商品與策略'
            ]
          }
        ]
      }
    }
  ],

  pairs: [
    // u5-chains（只考五大連鎖加盟組織）
    { id: 'c5-p01', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '直營連鎖（RC）', b: '總部全出資・政策貫徹力最強' },
    { id: 'c5-p02', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '委託加盟（FC2）', b: '總部出硬體與決策・利潤共享' },
    { id: 'c5-p03', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '特許加盟（FC1）', b: '加盟者自備店・總部掌握決策' },
    { id: 'c5-p04', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '自願加盟（VC）', b: '加盟者全額自負盈虧・自主高' },
    { id: 'c5-p05', topicId: 'chain-types', unit: 'u5-chains', unitName: '五大連鎖組織', a: '合作加盟（CC）', b: '獨立同業合組聯盟總部' },
    // u5-3s（只考 3S 原則）
    { id: 'c5-p06', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '簡單化（Simplification）', b: '工作手冊・簡化作業程序' },
    { id: 'c5-p07', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '專業化（Specialization）', b: '總部與門市分工・各司其職' },
    { id: 'c5-p08', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '標準化（Standardization）', b: 'CIS 統一形象・中央廚房品質' },
    { id: 'c5-p08b', topicId: '3s', unit: 'u5-3s', unitName: '連鎖 3S 原則', a: '企業識別系統（CIS）', b: '統一招牌裝潢制服（標準化）' },
    // u5-alliance（只考異業結盟七大型態與核心特性）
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
    // u5-micro（只考微型企業籌設）
    { id: 'c5-p16', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '微型企業規模定義', b: '員工（不含負責人）未滿 5 人' },
    { id: 'c5-p17', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '創業評估階段', b: '創業性向測驗・確認抗壓性' },
    { id: 'c5-p18', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '創業準備階段', b: '撰寫營運計畫書 6 大要素' },
    { id: 'c5-p19', topicId: 'micro', unit: 'u5-micro', unitName: '微型企業籌設', a: '創業營運階段', b: '開業管理・依回饋彈性修正' }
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

  sorts: [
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

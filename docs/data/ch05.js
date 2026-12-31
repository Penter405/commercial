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
      title: '傳統商店優勢 VS 劣勢 PK',
      subtitle: '了解獨立小店為何需要透過 POS 或加盟來補強規模劣勢。',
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
      title: '五大連鎖組織權責分布圖',
      subtitle: '用視覺色條一眼看懂「店面所有權、決策權、費用與利潤」誰扛！',
      mnemonic: '特許（FC1）總部設、決，其他加盟者出｜委託（FC2）總部交店利潤共享',
      hot: true,
      diagram: {
        type: 'sliders',
        leftLabel: '總部（HQ）',
        rightLabel: '加盟者（Franchisee）',
        items: [
          {
            code: 'RC',
            title: '直營連鎖',
            desc: '又稱所有權連鎖。總部全額出資聘請店長經營，執行力最強但擴張較慢、風險全由總部承擔。',
            tags: ['統帥力最強', '總部負全部盈虧'],
            metrics: [
              { label: '店面所有權', text: '總部', leftPct: 100 },
              { label: '決策管理權', text: '總部', leftPct: 100 },
              { label: '費用與利潤', text: '總部全扛全享', leftPct: 100 }
            ]
          },
          {
            code: 'FC2',
            title: '委託加盟',
            desc: '總部把已設好的店面交給加盟者經營，裝潢與設備主要由總部出，加盟者分擔人事管銷並與總部共享利潤。',
            tags: ['總部出硬體', '利潤共享'],
            metrics: [
              { label: '店面所有權', text: '總部', leftPct: 100 },
              { label: '決策管理權', text: '總部', leftPct: 100 },
              { label: '費用分擔', text: '總部硬體／加盟營運', leftPct: 62 }
            ]
          },
          {
            code: 'FC1',
            title: '特許加盟',
            desc: '口訣「特許總部設、決，其他加盟者出」。加盟者自備店面並付多數費用，但經營決策仍須聽總部指導。',
            tags: ['加盟者自備店', '總部掌握決策'],
            metrics: [
              { label: '店面所有權', text: '加盟者', leftPct: 0 },
              { label: '決策管理權', text: '總部', leftPct: 100 },
              { label: '費用分擔', text: '總部設備／餘加盟', leftPct: 28 }
            ]
          },
          {
            code: 'VC',
            title: '自願加盟',
            desc: '加盟者自備店面、負擔全部費用並自負盈虧，自主性最高，僅依合約共同進貨與共用品牌。',
            tags: ['總部風險最低', '加盟自主高'],
            metrics: [
              { label: '店面所有權', text: '加盟者', leftPct: 0 },
              { label: '決策管理權', text: '加盟者', leftPct: 0 },
              { label: '費用與利潤', text: '加盟者全扛全享', leftPct: 0 }
            ]
          },
          {
            code: 'CC',
            title: '合作加盟',
            desc: '由性質相同的獨立零售商共同組成聯盟總部，對抗大型連鎖，聯合採購並共用品牌識別。',
            tags: ['同業合組總部', '總部資源較少'],
            metrics: [
              { label: '店面所有權', text: '加盟者', leftPct: 0 },
              { label: '決策管理權', text: '加盟者', leftPct: 0 },
              { label: '費用與利潤', text: '加盟者全扛全享', leftPct: 0 }
            ]
          }
        ]
      }
    },
    {
      id: '3s',
      shortTitle: '3S 原則',
      title: '連鎖經營 3S 三支柱圖',
      subtitle: '撐起全國連鎖一致品質與快速複製能力的三大支柱。',
      mnemonic: '簡（手冊流程）・專（總部分工）・標（CIS / SOP / 中央廚房）',
      hot: true,
      diagram: {
        type: 'pillars',
        roof: '連鎖企業成功經營（3S 原則）',
        base: '統一形象 × 穩定品質 × 快速複製展店',
        items: [
          {
            icon: 'zap',
            badge: 'Simplification',
            title: '簡單化',
            sub: '化繁為簡',
            desc: '編寫易懂的工作手冊與簡化作業流程，讓新員工能快速上手並減少出錯。',
            example: '飲料店用圖解比例表標示甜度冰塊操作步驟。',
            tags: ['工作手冊', '簡化程序']
          },
          {
            icon: 'users',
            badge: 'Specialization',
            title: '專業化',
            sub: '職能分工',
            desc: '總部專責開發採購與行銷，門市專責銷售服務；店內亦分內場與外場各司其職。',
            example: '總部研發新菜單與行銷，分店員工分工收銀與出餐。',
            tags: ['分工合作', '各司其職', '教育訓練']
          },
          {
            icon: 'shield',
            badge: 'Standardization',
            title: '標準化',
            sub: '標準一致',
            desc: '透過 CIS 統一招牌裝潢與制服形象，並用 SOP 與中央廚房確保每家分店品質相同。',
            example: '全國分店使用相同配方與標準話術迎賓。',
            tags: ['CIS 企業識別', 'SOP 標準流程', '中央廚房']
          }
        ]
      }
    },
    {
      id: 'alliance',
      shortTitle: '異業結盟',
      title: '異業結盟七大型態心智圖',
      subtitle: '幾乎年年必考！以「綜效 1+1>2」為核心，點擊外圍七型態看合作手段。',
      hot: true,
      diagram: {
        type: 'radial',
        centerTitle: '異業結盟',
        centerSub: '綜效 1+1>2',
        items: [
          { badge: '提高產製效能', short: '生產製造型', title: '生產製造型結盟', desc: '透過委託代工、統一採購、專利共用或合資設廠壓低成本。', tags: ['聯合採購', '合資設廠'] },
          { badge: '提高創新能力', short: '技術研發型', title: '技術研究發展型結盟', desc: '跨業分享關鍵技術或共同投入新產品／新系統開發。', tags: ['共同研發', '技術交換'] },
          { badge: '提升銷量形象', short: '行銷售後型', title: '行銷及售後服務型結盟', desc: '和消費行為最相關，如聯名商品、互贈優惠券、共用銷售平台。', tags: ['聯名活動', '促銷合作'] },
          { badge: '培育專業人才', short: '人力資源型', title: '人力資源型結盟', desc: '企業與學校或不同組織共同培訓與交流專業人才。', tags: ['建教合作', '共同培訓'] },
          { badge: '提升財務能力', short: '財務型', title: '財務型結盟', desc: '透過資金投資、聯合融資強化財務結構或協助擴張。', tags: ['資金挹注', '共同投資'] },
          { badge: '取得顧客資訊', short: '資訊型', title: '資訊型結盟', desc: '交換去識別化交易情報或數據分析以降低蒐集成本（須遵循個資法）。', tags: ['數據交流', '遵守個資法'] },
          { badge: '提高物流效率', short: '通路（流通）型', title: '通路型（流通型）結盟', desc: '結合配送業者或即時外送平台，讓商品快速抵達消費者。', tags: ['外送平台', '物流合作'] }
        ]
      }
    },
    {
      id: 'micro',
      shortTitle: '微型企業',
      title: '微型企業籌設三階段流程圖',
      subtitle: '員工（不含負責人）未滿 5 人之企業，從評估到營運的完整步驟。',
      diagram: {
        type: 'timeline',
        items: [
          {
            step: '1',
            title: '創業評估階段',
            sub: '盤點自己適不適合',
            desc: '進行創業性向測驗、評估抗壓性、技術能力與家庭資源是否足夠。',
            tags: ['性向測驗', '自身資源盤點']
          },
          {
            step: '2',
            title: '創業準備階段',
            sub: '撰寫營運計畫書',
            desc: '完成市場分析、選址與資金規劃，計畫書包含摘要、基本資料、市場分析、經營模式、財務預估與總結附錄 6 大要素。',
            tags: ['營運計畫書 6 要素', '辦理登記']
          },
          {
            step: '3',
            title: '創業營運階段',
            sub: '日常經營與調整',
            desc: '開業執行行銷、品質控管、帳務追蹤並依顧客回饋彈性修正經營方向。',
            tags: ['執行與修正', '財務控管']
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

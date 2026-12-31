/* CH4 商業的經營型態 — 圖解資料 + 原創短詞配對池 */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch04',
  shortTitle: 'CH4',
  title: '商業的經營型態',
  icon: 'store',
  weight: '9.5%',
  color: 'var(--ch4)',
  softColor: 'var(--ch4-soft)',
  summary: '業種與業態、六大有店鋪零售業比較、無店鋪與網購、物流中心與代理經銷。',
  highlights: ['業種 vs 業態', '零售業比較', '網購商品', '物流中心'],

  topics: [
    {
      id: 'kind-vs-type',
      shortTitle: '業種 vs 業態',
      title: '業種店 VS 業態店 PK 對決',
      subtitle: '一句話分辨：業種看「賣什麼」，業態看「怎麼賣」。',
      mnemonic: '業種＝替廠商賣貨（看店名知商品）｜業態＝替顧客挑貨（重經營型態）',
      hot: true,
      diagram: {
        type: 'versus',
        left: {
          title: '業種店（賣什麼）',
          badge: '傳統思維',
          items: [
            { label: '興起背景', value: '物資缺乏（需求＞供給）' },
            { label: '判斷方式', value: '可從店名猜出商品種類' },
            { label: '核心理念', value: '以販賣特定商品為主' },
            { label: '商家角色', value: '銷售代理（替製造商賣）' },
            { label: '原創短例', value: '五金行・眼鏡店・麵包店' }
          ]
        },
        right: {
          title: '業態店（怎麼賣）',
          badge: '現代思維',
          tone: 'good',
          items: [
            { label: '興起背景', value: '物質充足（需求＜供給）' },
            { label: '判斷方式', value: '無法從店名判斷單一商品' },
            { label: '核心理念', value: '滿足顧客多樣化需求' },
            { label: '商家角色', value: '採購代理（替顧客挑貨）' },
            { label: '原創短例', value: '超商・量販店・百貨・購物中心' }
          ]
        }
      }
    },
    {
      id: 'store-retail',
      shortTitle: '零售業比較',
      title: '六大有店鋪零售業互動比較矩陣',
      subtitle: '自由勾選想比較的業態，一眼對照商品特性、周轉率與價格帶。',
      hot: true,
      diagram: {
        type: 'compare',
        rows: [
          { key: 'hours', label: '營業時間' },
          { key: 'turnover', label: '商品周轉率', type: 'meter' },
          { key: 'price', label: '同商品價格帶', type: 'meter' },
          { key: 'main', label: '主力商品' },
          { key: 'need', label: '滿足需求' }
        ],
        entities: [
          {
            id: 'cvs',
            name: '便利商店',
            values: {
              hours: '多為 24 小時・全年無休',
              turnover: 5, turnoverLabel: '極高',
              price: 5, priceLabel: '最高（較貴）',
              main: '鮮食・飲料・便利服務',
              need: '即時性・臨時需求'
            }
          },
          {
            id: 'super',
            name: '超級市場',
            values: {
              hours: '固定時段（部分 24H）',
              turnover: 4, turnoverLabel: '高',
              price: 3, priceLabel: '中等',
              main: '生鮮蔬果・一般食品・日用品',
              need: '社區一次購足'
            }
          },
          {
            id: 'hyper',
            name: '量販店',
            values: {
              hours: '固定時段（較長）',
              turnover: 4, turnoverLabel: '高',
              price: 2, priceLabel: '較低（大包裝）',
              main: '大包裝食品・家電・日用品',
              need: '大量採買・低價一次購足'
            }
          },
          {
            id: 'dept',
            name: '百貨公司',
            values: {
              hours: '固定時段',
              turnover: 2, turnoverLabel: '中低',
              price: 5, priceLabel: '較高（精緻）',
              main: '服飾・美妝・家電・餐飲',
              need: '追求流行與品牌形象'
            }
          },
          {
            id: 'mall',
            name: '購物中心',
            values: {
              hours: '固定時段',
              turnover: 2, turnoverLabel: '中低',
              price: 4, priceLabel: '中高',
              main: '全客層零售 + 餐飲 + 娛樂設施',
              need: '逛街休閒一站體驗'
            }
          },
          {
            id: 'spec',
            name: '專賣店',
            values: {
              hours: '固定時段',
              turnover: 3, turnoverLabel: '視品類',
              price: 4, priceLabel: '依定位兩極化',
              main: '單一類別或特定品牌商品',
              need: '專業深度選擇與服務'
            }
          }
        ],
        note: {
          badge: '價格排序速記',
          title: '同一商品通常價格：便利商店 ＞ 超級市場 ＞ 量販店',
          desc: '便利商店賣的是「時間與地點便利」，量販店透過大包裝與大量採購壓低單價。'
        }
      }
    },
    {
      id: 'mlm-vs-pyramid',
      shortTitle: '傳銷 vs 老鼠會',
      title: '多層次傳銷（合法）VS 老鼠會（違法）',
      subtitle: '高頻辨析！關鍵看「收入來源」是賣商品還是拉人頭繳會費。',
      mnemonic: '合法＝賣商品＋有報備＋可退貨｜違法＝拉人頭＋高額會費＋無報備',
      hot: true,
      diagram: {
        type: 'versus',
        left: {
          title: '合法：多層次傳銷',
          badge: '公平會報備',
          tone: 'good',
          items: [
            { label: '主管報備', value: '有向公平交易委員會報備' },
            { label: '入會門檻', value: '低或免入會費' },
            { label: '收入來源', value: '零售獎金＋組織銷售額佣金' },
            { label: '退貨保障', value: '訂價合理・一定期間可退貨' }
          ]
        },
        right: {
          title: '違法：老鼠會',
          badge: '法令禁止',
          tone: 'bad',
          items: [
            { label: '主管報備', value: '未報備（變質多層次傳銷）' },
            { label: '入會門檻', value: '收取高額入會費' },
            { label: '收入來源', value: '純靠新人入會費（拉人頭）' },
            { label: '退貨保障', value: '價格虛高・不可退或條件嚴苛' }
          ]
        }
      }
    },
    {
      id: 'online-goods',
      shortTitle: '網購商品分類',
      title: '網購商品種類四象限座標圖',
      subtitle: '關鍵判別：「錄播函授課程（非即時）」＝數位化；「同步視訊（即時互動）」＝線上服務！',
      hot: true,
      diagram: {
        type: 'quadrant',
        topLabel: '需物流／實體交付',
        bottomLabel: '透過網路傳送／無實體',
        leftLabel: '非即時互動',
        rightLabel: '即時雙向／服務',
        items: [
          { title: '實體商品', sub: '常溫零售・須宅配', desc: '具有實際形體，須透過貨運或超商取貨交付消費者。', example: '運動鞋、藍牙耳機、日用百貨。', tags: ['物流配送', '超商取貨'] },
          { title: 'O2O 實體結合', sub: '線上下單・到店體驗', desc: '線上選購預約，線下門市取貨或享受實體服務。', example: '網訂咖啡門市快取、線上下訂預約保養。', tags: ['虛實整合', '複合通路'] },
          { title: '數位化商品', sub: '非即時互動・檔案', desc: '無實體包裝，可透過網路直接下載或串流觀看。錄播函授屬此類！', example: '電子書、遊戲軟體、預錄影音課程。', tags: ['零運費', '非即時互動'] },
          { title: '線上服務商品', sub: '即時互動・雲端服務', desc: '透過網路即時提供雙向互動或功能性服務。', example: '同步視訊家教、線上購票、求職媒合、雲端 AI。', tags: ['即時互動', '無形服務'] }
        ]
      }
    },
    {
      id: 'fresh-logistics',
      shortTitle: '生鮮與物流中心',
      title: '生鮮處理中心五步驟 & 物流中心三大經營型態',
      subtitle: '掌握「封閉型／營業型／中立型」有沒有對外、有沒有賣貨！',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '物流中心：依經營型態',
            summary: '超高頻考點！快速判斷「是否對外配送」與「是否擁有商品所有權」。',
            children: [
              { badge: '專用／專屬型', title: '封閉型物流中心', sub: '只配自家・不對外', desc: '專責服務自身企業體系內門市或關係企業，不接外部客戶訂單。', tags: ['只配自家', '不對外開放'] },
              { badge: '開放／混合型', title: '營業型物流中心', sub: '自家為主＋對外＋可能賣貨', desc: '除了配送自家商品，也承接其他廠商配送，部分業者會擁有所有權兼營商品銷售。', tags: ['可對外配送', '部分兼賣商品'] },
              { badge: '泛用型', title: '中立型物流中心', sub: '純代配送・不賣貨', desc: '開放替各家委託企業配送貨物，但不從事商品買賣（無商品所有權）。', tags: ['服務大眾企業', '無所有權'] }
            ]
          },
          {
            label: '生鮮處理中心五步驟',
            summary: '產地直採後送達超市前的標準處理流程。',
            children: [
              { badge: '步驟 1', title: '集貨', sub: '產地採購', desc: '直接向農場或產地大量蒐集生鮮原料。' },
              { badge: '步驟 2', title: '加工', sub: '清洗截切', desc: '進行清洗、去皮、分切等前處理。' },
              { badge: '步驟 3', title: '分級', sub: '品質分類', desc: '依大小、鮮度、外觀或產地分級標示。' },
              { badge: '步驟 4', title: '包裝', sub: '緩衝保鮮', desc: '使用減少碰撞與耗損的保鮮包材。' },
              { badge: '步驟 5', title: '儲存及運送', sub: '低溫冷鏈', desc: '真空或冷藏冷凍控溫配送至各門市。' }
            ]
          }
        ]
      }
    },
    {
      id: 'wholesalers',
      shortTitle: '盤商・代理・經銷',
      title: '盤商、代理商與經銷商的關鍵差異',
      subtitle: '最容易搞混的一題！看「有沒有買斷商品所有權」就能秒分。',
      mnemonic: '判斷關鍵：代理商無商品所有權（領佣金）／經銷商買斷取得所有權（賺價差）',
      hot: true,
      diagram: {
        type: 'grid',
        items: [
          { badge: '所有權：有', title: '大盤商 / 中盤商', sub: '批發賺價差', desc: '大盤向製造商大批進貨再分銷給中盤；中盤再分批賣給零售商。', tags: ['一次批發商', '二次批發商'] },
          { badge: '所有權：無', title: '代理商', sub: '受託辦理・賺佣金', desc: '以委託人名義代銷、代購或執行廣告，並未買斷商品所有權。', tags: ['不扛存貨所有權', '領取佣金'] },
          { badge: '所有權：有', title: '經銷商', sub: '簽約進貨・賺價差', desc: '於約定區域與期間向供應商進貨取得所有權，再自行轉售獲利。', tags: ['先買貨', '區域經銷權'] },
          { badge: '代理細分', title: '銷售代理商', sub: '代售並影響訂價條件', desc: '受製造商委託代為銷售產品，對價格與銷售條件有一定影響力。', tags: ['例：特定汽車代理'] },
          { badge: '代理細分', title: '製造代理商', sub: '代售 2 家+ 互補品', desc: '同時代表兩家以上互補產品的製造商向外銷售（如車用周邊組）。', tags: ['互補產品線'] },
          { badge: '代理細分', title: '採購 / 廣告代理商', sub: '代採購或代規劃廣告', desc: '採購代理商協助驗收倉儲配送；廣告代理商負責廣告創意與執行。', tags: ['專業委外'] }
        ]
      }
    }
  ],

  pairs: [
    // u4-kindtype（只考業種 vs 業態）
    { id: 'c4-p01', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業種店（核心）', b: '看賣什麼・替廠商賣貨' },
    { id: 'c4-p02', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業態店（核心）', b: '看怎麼賣・替顧客挑貨' },
    { id: 'c4-p02b', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業種店判斷線索', b: '通常可從店名判別商品' },
    { id: 'c4-p02c', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業態店興起背景', b: '物質充足（需求＜供給）' },
    // u4-retail（只考有店鋪零售業）
    { id: 'c4-p03', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '便利商店', b: '24H 高周轉・即時需求' },
    { id: 'c4-p04', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '超級市場', b: '生鮮蔬果為主・社區採買' },
    { id: 'c4-p05', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '量販店', b: '數萬種大包裝・單價較低' },
    { id: 'c4-p06', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '百貨公司', b: '流行精緻・同類同樓層' },
    { id: 'c4-p06a', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '購物中心', b: '零售＋餐飲＋娛樂一站體驗' },
    { id: 'c4-p06b', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '專賣店', b: '單一類別或特定品牌深度' },
    { id: 'c4-p06c', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '同商品單價最高通路', b: '便利商店（賣時間地點便利）' },
    { id: 'c4-p06d', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '同商品單價最低通路', b: '量販店（大包裝大量採購）' },
    { id: 'c4-p06e', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '收費式會員制量販代表', b: '好市多（Costco）' },
    // u4-mlm（只考合法傳銷 vs 老鼠會）
    { id: 'c4-p07', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '合法多層次傳銷（報備）', b: '有向公平會合法報備' },
    { id: 'c4-p07b', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '合法多層次傳銷（收入）', b: '零售獎金與組織銷售佣金' },
    { id: 'c4-p08', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '違法老鼠會（入會費）', b: '收取高額入會費・禁退貨' },
    { id: 'c4-p08b', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '違法老鼠會（利潤來源）', b: '純靠新人入會費（拉人頭）' },
    // u4-online（只考網購商品分類）
    { id: 'c4-p09', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '實體商品（網購）', b: '耳機家電・須物流配送' },
    { id: 'c4-p10', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '數位化商品（網購）', b: '電子書・單機遊戲軟體' },
    { id: 'c4-p10b', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '預錄式函授課程', b: '非即時互動→數位化商品' },
    { id: 'c4-p11', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '線上服務商品（網購）', b: '同步視訊家教・線上購票' },
    // u4-logistics（只考物流中心型態）
    { id: 'c4-p12', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '封閉型物流中心', b: '只配自家體系・不對外' },
    { id: 'c4-p13', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '營業型物流中心', b: '自家為主＋對外＋可賣貨' },
    { id: 'c4-p14', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '中立型物流中心', b: '專責代配送・不擁有商品' },
    { id: 'c4-p14b', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '生鮮處理中心', b: '集貨→加工→分級→包裝→冷運' },
    // u4-wholesaler（只考盤商代理經銷）
    { id: 'c4-p15', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '代理商', b: '無商品所有權・賺取佣金' },
    { id: 'c4-p16', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '經銷商', b: '買斷取得所有權・賺價差' },
    { id: 'c4-p16b', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '銷售代理商', b: '代售商品・對價格有影響力' },
    { id: 'c4-p17', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '製造代理商', b: '代售 2 家+ 互補商品' },
    { id: 'c4-p17b', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '採購代理商', b: '受託收貨驗貨與倉儲採購' },
    { id: 'c4-p17c', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '廣告代理商', b: '代為規劃設計與執行廣告' },
    { id: 'c4-p18', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '大盤商', b: '向製造商進貨（一次批發）' },
    { id: 'c4-p18b', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '中盤商', b: '向大盤商進貨（二次批發）' }
  ],

  chains: [
    { id: 'c4-ch01', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '街角眼鏡行', b: '業種店', c: '從店名可判別商品' },
    { id: 'c4-ch02', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '大型購物中心', b: '業態店', c: '整合多元業態服務' },
    { id: 'c4-ch03', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '預錄線上函授', b: '非即時互動', c: '數位化商品' },
    { id: 'c4-ch04', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '即時互動家教', b: '同步線上提供', c: '線上服務商品' },
    { id: 'c4-ch05', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '封閉型物流', b: '專用／專屬型', c: '僅配自身企業體系' },
    { id: 'c4-ch06', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '中立型物流', b: '泛用型', c: '純配送・無所有權' },
    { id: 'c4-ch07', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '代理商', b: '無商品所有權', c: '領取委託佣金' },
    { id: 'c4-ch08', topicId: 'wholesalers', unit: 'u4-wholesaler', unitName: '盤商・代理・經銷', a: '經銷商', b: '有商品所有權', c: '轉售賺取價差' }
  ],

  sorts: [
    {
      id: 'c4-s01',
      topicId: 'online-goods',
      unit: 'u4-online',
      unitName: '網購商品三分法',
      title: '網購商品三分法歸隊',
      buckets: ['實體商品', '數位化商品（非即時）', '線上服務商品（即時互動）'],
      items: [
        { text: '藍牙耳機與鍵盤', bucket: '實體商品' },
        { text: '常溫堅果零食禮盒', bucket: '實體商品' },
        { text: '電子書與單機軟體', bucket: '數位化商品（非即時）' },
        { text: '預錄式函授影音課', bucket: '數位化商品（非即時）' },
        { text: '真人同步線上英文課', bucket: '線上服務商品（即時互動）' },
        { text: '線上購票與求職媒合', bucket: '線上服務商品（即時互動）' }
      ]
    },
    {
      id: 'c4-s02',
      topicId: 'kind-vs-type',
      unit: 'u4-kindtype',
      unitName: '業種店 vs 業態店',
      title: '門市歸類：業種店 vs 業態店',
      buckets: ['業種店（看賣什麼）', '業態店（看怎麼賣）'],
      items: [
        { text: '街角眼鏡行', bucket: '業種店（看賣什麼）' },
        { text: '傳統五金行', bucket: '業種店（看賣什麼）' },
        { text: '社區皮鞋店', bucket: '業種店（看賣什麼）' },
        { text: '24H 便利商店', bucket: '業態店（看怎麼賣）' },
        { text: '倉儲式量販店', bucket: '業態店（看怎麼賣）' },
        { text: '大型百貨公司', bucket: '業態店（看怎麼賣）' }
      ]
    },
    {
      id: 'c4-s03',
      topicId: 'mlm-vs-pyramid',
      unit: 'u4-mlm',
      unitName: '傳銷 vs 老鼠會',
      title: '多層次傳銷（合法）vs 老鼠會（違法）',
      buckets: ['合法：多層次傳銷', '違法：老鼠會'],
      items: [
        { text: '有向公平會完成報備', bucket: '合法：多層次傳銷' },
        { text: '收入來自實際商品銷售', bucket: '合法：多層次傳銷' },
        { text: '一定期間內可退貨保障', bucket: '合法：多層次傳銷' },
        { text: '收取高額入會費', bucket: '違法：老鼠會' },
        { text: '利潤純靠拉人頭入會費', bucket: '違法：老鼠會' },
        { text: '禁止退貨或條件嚴苛', bucket: '違法：老鼠會' }
      ]
    },
    {
      id: 'c4-s04',
      topicId: 'fresh-logistics',
      unit: 'u4-logistics',
      unitName: '物流中心型態',
      title: '物流中心三大經營型態歸隊',
      buckets: ['封閉型（專用）', '營業型（開放混合）', '中立型（泛用）'],
      items: [
        { text: '只配自家門市・不對外', bucket: '封閉型（專用）' },
        { text: '專屬單一企業體系使用', bucket: '封閉型（專用）' },
        { text: '自家為主也接外部委託', bucket: '營業型（開放混合）' },
        { text: '部分兼營銷售自有商品', bucket: '營業型（開放混合）' },
        { text: '開放替各委託企業配送', bucket: '中立型（泛用）' },
        { text: '純代配送無商品所有權', bucket: '中立型（泛用）' }
      ]
    },
    {
      id: 'c4-s05',
      topicId: 'wholesalers',
      unit: 'u4-wholesaler',
      unitName: '盤商・代理・經銷',
      title: '批發角色：有無商品所有權？',
      buckets: ['擁有商品所有權（賺價差）', '無商品所有權（賺佣金）'],
      items: [
        { text: '大盤商（一次批發）', bucket: '擁有商品所有權（賺價差）' },
        { text: '中盤商（二次批發）', bucket: '擁有商品所有權（賺價差）' },
        { text: '區域經銷商', bucket: '擁有商品所有權（賺價差）' },
        { text: '銷售代理商', bucket: '無商品所有權（賺佣金）' },
        { text: '製造代理商', bucket: '無商品所有權（賺佣金）' },
        { text: '採購與廣告代理商', bucket: '無商品所有權（賺佣金）' }
      ]
    }
  ]
});

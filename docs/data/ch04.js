/* CH4 商業的經營型態 — 圖解資料 + 原創短詞配對池 */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch04',
  shortTitle: 'CH4',
  title: '商業的經營型態',
  weight: '9.5%',
  color: 'var(--ch4)',
  softColor: 'var(--ch4-soft)',
  summary: '業種與業態、六大有店鋪零售業比較、無店鋪與網購、物流中心與代理經銷。',
  highlights: ['業種 vs 業態', '零售業比較', '網購商品', '物流中心'],

  topics: [
    {
      id: 'kind-vs-type',
      shortTitle: '業種 vs 業態',
      title: '業種店 vs 業態店雙欄對比',
      subtitle: '一句話分辨：業種看「賣什麼」，業態看「怎麼賣」。',
      hot: true,
      diagram: {
        type: 'balance',
        left: {
          title: '業種店（賣什麼商品）',
          items: [
            { title: '興起背景', sub: '物資缺乏（需求＞供給）' },
            { title: '判斷方式', sub: '通常可從店名猜出商品' },
            { title: '核心理念', sub: '以販賣商品為主' },
            { title: '商家角色', sub: '銷售代理（替製造商賣）' },
            { title: '原創舉例', sub: '五金行・眼鏡店・麵包店' }
          ]
        },
        right: {
          title: '業態店（怎麼經營方式）',
          tone: 'good',
          items: [
            { title: '興起背景', sub: '物質充足（需求＜供給）' },
            { title: '判斷方式', sub: '通常無法從店名判斷單一商品' },
            { title: '核心理念', sub: '滿足顧客多樣化需求' },
            { title: '商家角色', sub: '採購代理（替顧客挑貨）' },
            { title: '原創舉例', sub: '超商・量販店・百貨・購物中心' }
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
      title: '多層次傳銷（合法）vs 老鼠會（違法）',
      subtitle: '高頻辨析！關鍵看「收入來源」是賣商品還是拉人頭繳會費。',
      hot: true,
      diagram: {
        type: 'balance',
        left: {
          title: '合法：多層次傳銷',
          tone: 'good',
          items: [
            { title: '向公平會報備', sub: '有合法登記報備' },
            { title: '入會費', sub: '低或無' },
            { title: '利潤與收入來源', sub: '零售獎金＋組織銷售額佣金' },
            { title: '商品與退貨', sub: '合理訂價・一定期間可退貨' }
          ]
        },
        right: {
          title: '違法：老鼠會',
          tone: 'bad',
          items: [
            { title: '向公平會報備', sub: '無報備（法令禁止）' },
            { title: '入會費', sub: '高額入會費' },
            { title: '利潤與收入來源', sub: '純靠新人入會費（拉人頭）' },
            { title: '商品與退貨', sub: '價格虛高・不可退或條件嚴苛' }
          ]
        }
      }
    },
    {
      id: 'online-goods',
      shortTitle: '網購商品分類',
      title: '無店鋪零售與網路購物商品三分法',
      subtitle: '區分「實體商品」、「數位化商品」與「線上服務商品（即時互動）」！',
      hot: true,
      diagram: {
        type: 'flow',
        items: [
          {
            badge: '有形交付',
            title: '實體商品',
            sub: '須物流配送',
            desc: '具有實際形體，須透過貨運或超商取貨交付消費者。',
            example: '球鞋、藍牙耳機、常溫零食、書本。',
            tags: ['物流配送', '超商取貨']
          },
          {
            badge: '網路傳送・非即時互動',
            title: '數位化商品',
            sub: '下載或串流檔案',
            desc: '無實體包裝，可透過網路直接傳輸內容。錄播函授課程亦屬此類。',
            example: '電子書、遊戲軟體、預錄影音課程、串流音樂。',
            tags: ['零運送運費', '非即時互動']
          },
          {
            badge: '網路提供・即時互動',
            title: '線上服務商品',
            sub: '即時體驗與媒合',
            desc: '透過網路即時提供服務或雙向互動功能。',
            example: '線上真人同步家教、線上購票、求職媒合、雲端 AI 對話。',
            tags: ['即時互動', '無形服務']
          }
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
      subtitle: '口訣：「代理不買貨（賺佣金）、經銷先買貨（賺價差）」。',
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
    { id: 'c4-p01', topicId: 'kind-vs-type', a: '業種店', b: '看賣什麼・替廠商賣貨' },
    { id: 'c4-p02', topicId: 'kind-vs-type', a: '業態店', b: '看怎麼賣・替顧客挑貨' },
    { id: 'c4-p03', topicId: 'store-retail', a: '便利商店', b: '24H 高周轉・即時需求' },
    { id: 'c4-p04', topicId: 'store-retail', a: '量販店', b: '數萬種大包裝・單價較低' },
    { id: 'c4-p05', topicId: 'store-retail', a: '百貨公司', b: '流行精緻・同類同樓層' },
    { id: 'c4-p06', topicId: 'store-retail', a: '專賣店', b: '單一類別或特定品牌深度' },
    { id: 'c4-p07', topicId: 'mlm-vs-pyramid', a: '合法多層次傳銷', b: '向公平會報備・賣貨抽佣' },
    { id: 'c4-p08', topicId: 'mlm-vs-pyramid', a: '違法老鼠會', b: '高額入會費・靠拉人頭賺錢' },
    { id: 'c4-p09', topicId: 'online-goods', a: '實體商品（網購）', b: '耳機・家電・須物流配送' },
    { id: 'c4-p10', topicId: 'online-goods', a: '數位化商品（網購）', b: '電子書・預錄函授課程' },
    { id: 'c4-p11', topicId: 'online-goods', a: '線上服務商品（網購）', b: '同步視訊家教・線上購票' },
    { id: 'c4-p12', topicId: 'fresh-logistics', a: '封閉型物流中心', b: '只配自家體系・不對外' },
    { id: 'c4-p13', topicId: 'fresh-logistics', a: '營業型物流中心', b: '自家為主＋對外＋可賣貨' },
    { id: 'c4-p14', topicId: 'fresh-logistics', a: '中立型物流中心', b: '專責代配送・不擁有商品' },
    { id: 'c4-p15', topicId: 'wholesalers', a: '代理商', b: '無商品所有權・賺取佣金' },
    { id: 'c4-p16', topicId: 'wholesalers', a: '經銷商', b: '買斷取得所有權・賺價差' },
    { id: 'c4-p17', topicId: 'wholesalers', a: '製造代理商', b: '代售 2 家+ 互補商品' },
    { id: 'c4-p18', topicId: 'wholesalers', a: '大盤商', b: '向製造商進貨（一次批發）' }
  ],

  chains: [
    { id: 'c4-ch01', topicId: 'kind-vs-type', a: '街角眼鏡行', b: '業種店', c: '從店名可判別商品' },
    { id: 'c4-ch02', topicId: 'kind-vs-type', a: '大型購物中心', b: '業態店', c: '整合多元業態服務' },
    { id: 'c4-ch03', topicId: 'online-goods', a: '預錄線上函授', b: '非即時互動', c: '數位化商品' },
    { id: 'c4-ch04', topicId: 'online-goods', a: '即時互動家教', b: '同步線上提供', c: '線上服務商品' },
    { id: 'c4-ch05', topicId: 'fresh-logistics', a: '封閉型物流', b: '專用／專屬型', c: '僅配自身企業體系' },
    { id: 'c4-ch06', topicId: 'fresh-logistics', a: '中立型物流', b: '泛用型', c: '純配送・無所有權' },
    { id: 'c4-ch07', topicId: 'wholesalers', a: '代理商', b: '無商品所有權', c: '領取委託佣金' },
    { id: 'c4-ch08', topicId: 'wholesalers', a: '經銷商', b: '有商品所有權', c: '轉售賺取價差' }
  ]
});

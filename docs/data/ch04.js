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
      title: '業種店 VS 業態店差異對照表',
      subtitle: '五個維度直接並列：按下「凸顯差異列」或「遮字背誦」秒分兩者！',
      mnemonic: '業種＝看賣什麼（替廠商賣貨）／業態＝看怎麼賣（替顧客挑貨）',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '比較項目',
            cols: [
              { id: 'kind', label: '業種店（賣什麼）' },
              { id: 'type', label: '業態店（怎麼賣）' }
            ],
            rows: [
              { label: '興起背景', values: { kind: { text: '物資缺乏（需求＞供給）', tone: 'gray' }, type: { text: '物質充足（需求＜供給）', tone: 'green' } } },
              { label: '從店名判斷', values: { kind: { text: '✓ 通常可判斷所售商品', tone: 'blue' }, type: { text: '✕ 無法判斷單一商品', tone: 'amber' } } },
              { label: '核心理念', values: { kind: '以推銷特定商品為主', type: '以滿足顧客多元需求為主' } },
              { label: '商家角色', values: { kind: { text: '銷售代理（替廠商賣）', tone: 'purple' }, type: { text: '採購代理（替顧客挑）', tone: 'green' } } },
              { label: '經營重心', values: { kind: '專精商品知識', type: '掌握顧客情報與行銷' } },
              { label: '原創短例', values: { kind: '五金行・眼鏡店・麵包店', type: '便利商店・量販店・百貨・購物中心' } }
            ]
          }
        ]
      }
    },
    {
      id: 'store-retail',
      shortTitle: '零售業比較',
      title: '六大有店鋪零售業全景差異表',
      subtitle: '自由勾選 2～3 家 PK 並排，直接比對營業時間、周轉率、價格帶與主力商品。',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '比較項目',
            cols: [
              { id: 'cvs', label: '便利商店' },
              { id: 'super', label: '超級市場' },
              { id: 'hyper', label: '量販店' },
              { id: 'dept', label: '百貨公司' },
              { id: 'mall', label: '購物中心' },
              { id: 'spec', label: '專賣店' }
            ],
            rows: [
              { label: '營業時間', values: { cvs: { text: '多為 24H・全年無休', tone: 'green' }, super: '固定時段（部分 24H）', hyper: '固定較長時段', dept: '固定時段', mall: '固定時段', spec: '固定時段' } },
              { label: '商品周轉率', values: { cvs: { text: '極高', tone: 'green' }, super: { text: '高', tone: 'blue' }, hyper: { text: '高', tone: 'blue' }, dept: '中低', mall: '中低', spec: '視品類' } },
              { label: '同品價格帶', values: { cvs: { text: '最高', tone: 'red' }, super: { text: '中等', tone: 'amber' }, hyper: { text: '最低（大包裝）', tone: 'green' }, dept: { text: '偏高精緻', tone: 'purple' }, mall: '中高', spec: '依定位兩極化' } },
              { label: '主力商品', values: { cvs: '鮮食・飲料・代收服務', super: '生鮮蔬果・日用品', hyper: '大包裝食品・家電', dept: '服飾・美妝・餐飲', mall: '零售＋餐飲＋娛樂', spec: '單一品類深度' } },
              { label: '核心需求', values: { cvs: '即時與臨時需求', super: '社區日常一次購足', hyper: '大量採買省錢購足', dept: '流行與品牌形象', mall: '全客層休閒體驗', spec: '專業深度選購' } }
            ],
            note: '同商品單價通常排序：便利商店 ＞ 超級市場 ＞ 量販店（便利店賣時間地點方便；量販店以量壓價）。'
          }
        ]
      }
    },
    {
      id: 'mlm-vs-pyramid',
      shortTitle: '傳銷 vs 老鼠會',
      title: '多層次傳銷（合法）VS 老鼠會（違法）對照表',
      subtitle: '依《多層次傳銷管理法》，一眼分辨合法銷售與違法吸金的四大界線！',
      mnemonic: '合法＝賣商品＋報備＋可退貨／違法＝拉人頭＋高額入會費＋無報備',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '辨別指標',
            cols: [
              { id: 'mlm', label: '合法：多層次傳銷' },
              { id: 'pyr', label: '違法：老鼠會（變質傳銷）' }
            ],
            rows: [
              { label: '法規報備', values: { mlm: { text: '✓ 有向公平交易委員會報備', tone: 'green' }, pyr: { text: '✕ 未報備（法令禁止）', tone: 'red' } } },
              { label: '入會費用', values: { mlm: { text: '低或無入會費', tone: 'green' }, pyr: { text: '收取高額入會費', tone: 'red' } } },
              { label: '收入與利潤來源', values: { mlm: '商品零售獎金＋組織銷售額佣金', pyr: { text: '純靠新人繳交之入會費（拉人頭）', tone: 'red' } } },
              { label: '商品訂價與保證', values: { mlm: '訂價合理・具商品保證或責任險', pyr: '價格虛高或無實質價值・無保證' } },
              { label: '退貨制度', values: { mlm: { text: '✓ 一定期間內可依法退貨', tone: 'green' }, pyr: { text: '✕ 不可退貨或條件極苛', tone: 'red' } } }
            ]
          }
        ]
      }
    },
    {
      id: 'online-goods',
      shortTitle: '網購商品分類',
      title: '無店鋪零售分類 & 網購商品三分法速查表',
      subtitle: '重點必分：「錄播課程（非即時）」屬數位化商品；「同步視訊（即時互動）」屬線上服務商品！',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、網購商品三大類別對照',
            badge: '超高頻考點',
            table: {
              rowHead: '商品類別',
              cols: [
                { id: 'form', label: '交付方式' },
                { id: 'sync', label: '即時互動？' },
                { id: 'ex', label: '原創短例' }
              ],
              rows: [
                { label: '實體商品', values: { form: '物流宅配／超商取貨', sync: '—', ex: '運動鞋、藍牙耳機、常溫零食' } },
                { label: '數位化商品', values: { form: { text: '網路傳送／下載檔案', tone: 'blue' }, sync: { text: '✕ 非即時互動', tone: 'amber' }, ex: '電子書、遊戲軟體、預錄函授影音課' } },
                { label: '線上服務商品', values: { form: { text: '透過網路提供無形服務', tone: 'purple' }, sync: { text: '✓ 即時互動', tone: 'green' }, ex: '同步視訊家教、線上購票、求職媒合、雲端 AI' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、無店鋪零售三大途徑',
            items: [
              { badge: '無人化', title: '自動販賣', desc: '販賣機 24H 營運，常見於車站與商場人潮處。' },
              { badge: '面對面', title: '人員銷售（直銷）', desc: '當面推銷可檢視實體（含訪問、展示、聚會、傳銷）。' },
              { badge: '非面對面', title: '直效行銷（通訊交易）', desc: '透過型錄、電視、網路等媒介，未見實體即下單。' }
            ]
          }
        ]
      }
    },
    {
      id: 'fresh-logistics',
      shortTitle: '生鮮與物流中心',
      title: '物流中心三大經營型態差異表 & 生鮮處理五步驟',
      subtitle: '兩欄直覺判斷：這家物流中心「接不接外部單？」、「自己有沒有買賣商品？」。',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '物流中心依經營型態比較',
            badge: '必考差異',
            table: {
              rowHead: '物流型態',
              cols: [
                { id: 'alias', label: '別稱' },
                { id: 'out', label: '對外接單？' },
                { id: 'own', label: '擁有商品所有權？' }
              ],
              rows: [
                { label: '封閉型', values: { alias: '專用／專屬型', out: { text: '✕ 只配自家體系', tone: 'red' }, own: '依體系安排' } },
                { label: '營業型', values: { alias: '開放／混合型', out: { text: '✓ 自家為主＋可對外', tone: 'green' }, own: { text: '部分兼營銷售（有）', tone: 'amber' } } },
                { label: '中立型', values: { alias: '泛用型', out: { text: '✓ 開放各委託企業', tone: 'green' }, own: { text: '✕ 純配送不賣貨', tone: 'blue' } } }
              ]
            }
          },
          {
            kind: 'routes',
            title: '生鮮處理中心五步驟流水線',
            routeData: {
              routes: [
                {
                  title: '產地直採到門市冷鏈',
                  badge: '5 步驟',
                  tone: 'green',
                  color: 'var(--ch4)',
                  steps: [
                    { text: '1. 集貨' },
                    { text: '2. 加工' },
                    { text: '3. 分級' },
                    { text: '4. 包裝' },
                    { text: '5. 儲存與冷運', key: true }
                  ],
                  note: '透過清洗分級、緩衝保鮮與低溫配送，維持生鮮蔬果與肉品品質並降低耗損。'
                }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'wholesalers',
      shortTitle: '盤商・代理・經銷',
      title: '盤商・代理商・經銷商差異表 & 四類代理商',
      subtitle: '直接看「商品所有權」與「獲利來源」，一秒不再混淆！',
      mnemonic: '判斷關鍵：代理商無商品所有權（領佣金）／經銷商買斷取得所有權（賺價差）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、三大批發角色核心差異',
            table: {
              rowHead: '角色',
              cols: [
                { id: 'own', label: '商品所有權' },
                { id: 'earn', label: '主要收入' },
                { id: 'role', label: '功能定位' }
              ],
              rows: [
                { label: '大盤 / 中盤商', values: { own: { text: '✓ 有所有權', tone: 'green' }, earn: '轉售價差', role: '一次批發（向工廠買）→ 二次批發（向大盤買）' } },
                { label: '代理商', values: { own: { text: '✕ 無所有權', tone: 'red' }, earn: { text: '委託佣金', tone: 'blue' }, role: '以委託人名義代銷、代購或代辦廣告' } },
                { label: '經銷商', values: { own: { text: '✓ 有所有權', tone: 'green' }, earn: { text: '轉售價差', tone: 'amber' }, role: '簽約取得區域經銷權・進貨買斷再賣' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、常見四種代理商細分',
            items: [
              { badge: '1', title: '銷售代理商', desc: '代售製造商商品，對價格與銷售條件有一定影響力。' },
              { badge: '2', title: '製造代理商', desc: '同時代表 2 家以上生產「互補產品」的製造商代售。' },
              { badge: '3', title: '採購代理商', desc: '受託採購並協助收貨、驗貨、倉儲與配送作業。' },
              { badge: '4', title: '廣告代理商', desc: '受託規劃、設計與執行整體廣告行銷活動。' }
            ]
          }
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

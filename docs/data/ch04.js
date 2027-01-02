/* ============================================================================
   CH4 商業的經營型態 — 6 節完整圖解知識區 & 原創測驗資料
   所有說明、舉例、配對與分類皆依據公開商管課綱與相關法規獨立編寫，
   未複製市售參考書之原文、口訣或既有試題。
   ============================================================================ */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch04',
  shortTitle: 'CH4',
  title: '商業的經營型態',
  icon: 'store',
  weight: '9.5%',
  color: 'var(--ch4)',
  softColor: 'var(--ch4-soft)',
  summary: '業種與業態及新興業態原因、零售業特性與六大有店鋪比較、無店鋪／傳銷／網購商品、批發機能、生鮮與物流中心（MDC/RDC/WDC/TDC）及代理經銷。',
  highlights: ['業種 vs 業態', '六大有店鋪零售業', '傳銷 vs 老鼠會', '網購三分與物流中心'],

  topics: [
    {
      id: 'kind-vs-type',
      shortTitle: '業種 vs 業態',
      title: '業種店 VS 業態店差異對照與新興業態原因',
      subtitle: '業種看「賣什麼」，業態看「怎麼賣」；並掌握新興業態興起四大原因',
      mnemonic: '業種＝看賣什麼（出清商品・銷售代理）／業態＝看怎麼賣（留暢銷汰滯銷・採購代理）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、業種店 vs 業態店五大差異',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'kind', label: '業種店（賣什麼）' },
                { id: 'type', label: '業態店（怎麼賣）' }
              ],
              rows: [
                { label: '興起背景', values: { kind: { text: '物資缺乏（需求＞供給）', tone: 'gray' }, type: { text: '物質充足（需求＜供給）', tone: 'green' } } },
                { label: '從店名判斷', values: { kind: { text: '✓ 通常可判斷所售商品', tone: 'blue' }, type: { text: '✕ 無法判斷單一商品', tone: 'amber' } } },
                { label: '核心理念', values: { kind: '以推銷特定商品為主', type: '以滿足顧客多元需求為主' } },
                { label: '經營方針（行銷目標）', values: { kind: '致力於出清商品', type: { text: '販賣暢銷品、淘汰滯銷品', tone: 'green' } } },
                { label: '商家角色', values: { kind: { text: '銷售代理（替廠商賣）', tone: 'purple' }, type: { text: '採購代理（替顧客挑）', tone: 'green' } } },
                { label: '經營重心（知識）', values: { kind: '注重產品面・專精商品知識', type: '注重行銷面・掌握顧客情報' } },
                { label: '舉例', values: { kind: '五金行・眼鏡店・麵包店', type: '便利商店・量販店・百貨・購物中心' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、新興業態興起的四大原因',
            items: [
              { badge: '主因', tone: 'blue', title: '滿足消費者需求', desc: '消費者需求趨於多元，催生新服務型態（例：餐飲外送平台）。' },
              { badge: '2', title: '市場競爭激烈', desc: '業者為在紅海突圍，開發差異化新業態（例：超市設立生鮮處理中心）。' },
              { badge: '3', title: '市場空隙存在', desc: '瞄準尚未被滿足的市場缺口（例：介於超商超市間的迷你超市、暢貨中心 Outlet）。' },
              { badge: '4', tone: 'purple', title: '技術創新', desc: '資訊與管理技術進步帶動新型態交易（例：區塊鏈 NFT 數位憑證商品）。' }
            ],
            callout: '補充：NFT（非同質化代幣）是利用區塊鏈追蹤所有權的數位憑證，常作為數位收藏品或創作品的權利證明。'
          }
        ]
      },
      misconceptions: [
        { wrong: '先有業態店，後來才慢慢發展出業種店', right: '物資缺乏時期先出現「業種店」，物質充足、需求多元後才發展出「業態店」' },
        { wrong: '把滯銷書或商品快速下架反映的是「核心理念」不同', right: '賣暢銷品、淘汰滯銷品反映的是業態店的「經營方針（行銷目標）」' }
      ],
      recap: [
        { q: '「替顧客採購商品（採購代理）」屬於業種店還是業態店？', a: '業態店' },
        { q: '新興業態興起「最主要」的原因是什麼？', a: '滿足消費者多元的需求' },
        { q: 'Outlet 或迷你超市的出現主要屬於哪個興起原因？', a: '市場空隙存在' }
      ]
    },
    {
      id: 'store-retail',
      shortTitle: '零售業比較',
      title: '零售業特性功能 & 六大有店鋪零售業全景表',
      subtitle: '掌握周轉率、價格帶、所得門檻、發展時間序與專櫃／自有品牌辨析',
      mnemonic: '同品單價：超商 ＞ 超市 ＞ 量販｜所得門檻：百貨 1千 → 超市 3千 → 超商 6千 → 量販 1萬 → 購物中心 1.2萬',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、六大有店鋪零售業全景比較',
            table: {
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
                { label: '國民所得門檻', values: { cvs: '6,000 美元↑', super: '3,000 美元↑', hyper: '10,000 美元↑', dept: '1,000 美元↑', mall: '12,000 美元↑', spec: '無特定（最早期）' } },
                { label: '營業時間', values: { cvs: { text: '多為 24H・全年無休', tone: 'green' }, super: '固定（部分 24H）', hyper: '固定（節慶延長）', dept: '固定時段', mall: '固定時段', spec: '固定時段' } },
                { label: '地點／面積', values: { cvs: '人潮處・20–70 坪', super: '住宅區・數十至上百坪', hyper: '都郊區・數百至上千坪', dept: '都會區・數千至上萬坪', mall: '都郊區・上萬坪', spec: '人潮處・視規模' } },
                { label: '銷售方式', values: { cvs: '自助式', super: '自助式', hyper: '自助式', dept: { text: '專人服務', tone: 'blue' }, mall: { text: '專人服務', tone: 'blue' }, spec: { text: '專人服務', tone: 'blue' } } },
                { label: '商品周轉率', values: { cvs: { text: '極高', tone: 'green' }, super: { text: '高', tone: 'blue' }, hyper: { text: '高', tone: 'blue' }, dept: '中低', mall: '中低', spec: '視品類' } },
                { label: '同品價格帶', values: { cvs: { text: '最高', tone: 'red' }, super: { text: '中等', tone: 'amber' }, hyper: { text: '最低（大包裝）', tone: 'green' }, dept: { text: '中高精緻', tone: 'purple' }, mall: '依進駐商店而定', spec: '依定位兩極化' } },
                { label: '主力商品', values: { cvs: '鮮食・飲料・代收服務', super: '生鮮蔬果・日用品', hyper: '大包裝食品・日用品', dept: '服飾・美妝・餐飲', mall: '零售＋餐飲＋娛樂', spec: '單一品類深度（窄而深）' } },
                { label: '核心需求', values: { cvs: '即時與臨時需求', super: '社區日常一次購足', hyper: '批發＋零售大量採買', dept: '流行與品牌（同類同樓層）', mall: '全客層休閒體驗', spec: '專業深度選購' } }
              ]
            },
            callout: '發展順序：百貨（法國起・經濟櫥窗）→ 超市（美國起）→ 超商（美國起）→ 量販（法國起・唯一收費會員制代表為好市多）→ 購物中心（美國起）。另有新興「暢貨中心（Outlet）」主打多品牌低價出清。'
          },
          {
            kind: 'cards',
            title: '二、零售業特性、功能與易混淆名詞',
            items: [
              { badge: '4 特性', title: '周轉高・促銷・長時・刷卡', desc: '少量多樣周轉率高、促銷多元、營業時間長；付款整體已轉為信用卡為主（超商／超市小額仍常現金）。' },
              { badge: '6 功能', tone: 'blue', title: '對製造商 3 ＋ 對消費者 3', desc: '對製造商：商品儲存、配銷、市場情報；對消費者：少量多樣選擇、舒適環境、售後服務。' },
              { badge: '百貨專屬', tone: 'purple', title: '專櫃 vs 自營櫃', desc: '專櫃＝廠商承租賣自家品；自營櫃＝百貨自行進貨或設自營品牌經營（自有品牌則是零售商委託代工冠己名）。' },
              { badge: '購物中心', tone: 'green', title: '主力商店 vs 專門店', desc: '主力商店＝具集客力的核心（影城／百貨／超市）；專門店＝獨立品牌門市。分都會大型、都會小型、郊區三類。' },
              { badge: '專賣店 2 類', title: '品牌 vs 產品線專賣店', desc: '品牌專賣店專賣單一品牌（如蘋果直營店）；產品線專賣店專賣同一類多品牌（如家電專賣通路）。' },
              { badge: '分類', title: '綜合 vs 專賣零售業', desc: '依行業統計分類（G 類）：綜合商品零售多屬業態，專賣零售多屬業種（另含零售中介與攤販）。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '百貨公司、購物中心與專賣店都以「專櫃」方式經營', right: '專櫃與自營櫃是「百貨公司」特色；購物中心多為主力商店與專門店，專賣店多為獨立店鋪' },
        { wrong: '便利商店、超市與量販店都能滿足「一次購足」需求', right: '便利商店空間小、主打即時與臨時需求，較不適合一次購足' },
        { wrong: '專賣店的產品線是「又寬又深」', right: '專賣店是「產品線窄而深」（類別少、但單一類別樣式選擇多）' }
      ],
      recap: [
        { q: '同品價格由高到低排列？', a: '便利商店 ＞ 超級市場 ＞ 量販店' },
        { q: '素有「經濟櫥窗」之稱的是哪一種零售業態？', a: '百貨公司' },
        { q: '哪一種業態兼具「批發（大量進出）」與「零售」雙重特性？', a: '量販店' },
        { q: '自有品牌與自營品牌的差異？', a: '自有品牌＝零售商委外代工掛己名；自營品牌＝百貨為經營自營櫃自行開發或代理' }
      ]
    },
    {
      id: 'mlm-vs-pyramid',
      shortTitle: '傳銷 vs 老鼠會',
      title: '多層次傳銷（合法）VS 老鼠會（違法）對照表',
      subtitle: '依《多層次傳銷管理法》辨識合法傳銷與違法變質吸金組織',
      mnemonic: '合法＝賣商品＋報備公平會＋可退貨／違法＝拉人頭＋高額入會費＋無報備',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、合法多層次傳銷 vs 違法老鼠會',
            badge: '法規紅綠燈',
            table: {
              rowHead: '辨別指標',
              cols: [
                { id: 'mlm', label: '合法：多層次傳銷' },
                { id: 'pyr', label: '違法：老鼠會（變質傳銷）' }
              ],
              rows: [
                { label: '法規報備', values: { mlm: { text: '✓ 有向公平交易委員會報備', tone: 'green' }, pyr: { text: '✕ 未報備（法令禁止）', tone: 'red' } } },
                { label: '入會費用', values: { mlm: { text: '低或無入會費', tone: 'green' }, pyr: { text: '收取高額入會費', tone: 'red' } } },
                { label: '從業人員收入', values: { mlm: '商品零售獎金＋組織銷售額佣金', pyr: { text: '介紹新人入會的佣金', tone: 'red' } } },
                { label: '公司利潤來源', values: { mlm: '整體商品銷售業績', pyr: { text: '新人繳交的入會費（拉人頭）', tone: 'red' } } },
                { label: '號召／理念', values: { mlm: '努力獲得成就・長期滿足需求', pyr: '低付出高報酬・短期吸金謀暴利' } },
                { label: '商品訂價與保證', values: { mlm: '訂價合理・具商品保證或責任險', pyr: '價格虛高或無實質價值・無保證' } },
                { label: '退貨制度', values: { mlm: { text: '✓ 一定期間內可依法退貨', tone: 'green' }, pyr: { text: '✕ 不可退貨或條件極苛', tone: 'red' } } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、多層次傳銷五大特徵',
            items: [
              { badge: '別稱', title: '網絡／結構行銷・倍增市場學', desc: '建立多層級組織網銷售商品，包含零售獎金與下線組織佣金兩種收入。' },
              { badge: '成本', title: '佣金支出高・省門市人事費', desc: '佣金支出常高於製造／進貨成本；無大量實體門市租金，且多屬合作而非雇傭關係。' },
              { badge: '經營', title: '工作自主高・善用體驗行銷', desc: '可兼職經營彈性大；常透過試用體驗建立認同感，主力品項為營養保健食品。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '多層次傳銷的傳銷人員都領公司固定底薪、自主性低', right: '屬獨立直銷系統，多無固定底薪、屬於合作關係且工作自主彈性高' },
        { wrong: '只要是多層級組織就一定是違法的老鼠會', right: '合法與否看是否向公平會報備、利潤來自商品銷售而非入會費、以及退貨保障' }
      ],
      recap: [
        { q: '合法多層次傳銷須向哪個機關報備？', a: '公平交易委員會' },
        { q: '多層次傳銷的兩種合法收入是什麼？', a: '零售獎金 ＋ 組織網銷售額的佣金' },
        { q: '老鼠會主要的利潤來源是什麼？', a: '拉人頭收取的新人高額入會費' }
      ]
    },
    {
      id: 'online-goods',
      shortTitle: '網購商品分類',
      title: '無店鋪零售分類 & 網購商品三分法速查表',
      subtitle: '錄播課程（非即時）＝數位化商品；同步視訊（即時互動）＝線上服務商品',
      mnemonic: '數位化＝傳檔非即時（電子書・錄播課）｜線上服務＝即時互動（視訊家教・AI・購票）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、網購商品三大類別對照',
            badge: '高頻辨析',
            table: {
              rowHead: '商品類別',
              cols: [
                { id: 'form', label: '交付方式' },
                { id: 'sync', label: '即時互動？' },
                { id: 'ex', label: '舉例' }
              ],
              rows: [
                { label: '實體商品', values: { form: '物流宅配／超商取貨', sync: '—', ex: '運動鞋、藍牙耳機、常溫零食' } },
                { label: '數位化商品', values: { form: { text: '網路傳送／下載檔案', tone: 'blue' }, sync: { text: '✕ 非即時互動', tone: 'amber' }, ex: '電子書、單機軟體、串流影音、預錄函授課' } },
                { label: '線上服務商品', values: { form: { text: '透過網路提供無形服務', tone: 'purple' }, sync: { text: '✓ 即時互動', tone: 'green' }, ex: '同步視訊家教、線上購票、求職仲介、雲端 AI 服務' } }
              ]
            }
          },
          {
            kind: 'mindTree',
            title: '二、無店鋪零售三大途徑與細分',
            data: {
              root: '無店鋪零售業（省租金・營運彈性高）',
              branches: [
                { title: '自動販賣', badge: '無人化', tone: 'gray', children: [{ title: '自動販賣機', desc: '24 小時無人銷售，常設於車站、校園與人潮處。', tone: 'gray' }] },
                {
                  title: '人員銷售（直銷・面對面）',
                  badge: '可檢視實體',
                  tone: 'blue',
                  children: [
                    { title: '四種常見現場', tags: ['訪問銷售', '展示銷售', '聚會銷售', '多層次傳銷'], desc: '於非固定地點面對面推銷（其中訪問銷售對應消保法訪問交易）。', tone: 'blue' },
                    { title: '依與公司關係分 2 類', desc: '傳統直銷（有保障底薪業務員） vs 獨立直銷（無底薪靠獎金：單層次／多層次傳銷）。', tone: 'blue' }
                  ]
                },
                { title: '直效行銷（通訊交易）', badge: '未見實體下單', tone: 'purple', children: [{ title: '三大媒介', tags: ['型錄購物（郵購）', '電視購物', '網路購物'], desc: '透過媒介促成訂購（對應消保法通訊交易）。', tone: 'purple' }] }
              ],
              note: '網路購物 4 大特徵：不受時空限制（24H）、展示空間不受限、免店鋪租金、消費者購物自主權高。\n發展趨勢：商品多樣化、衝擊實體通路、線上訂購＋超商取貨付款之複合式通路、持續提升物流配送效率。'
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '只要在網路上買的課程都叫線上服務商品', right: '預錄影片（非即時）＝數位化商品；同步視訊（即時互動）＝線上服務商品' },
        { wrong: '展覽館設攤面對面推銷屬於直效行銷', right: '面對面可檢視實體的「展示銷售」屬於「人員銷售（直銷）」' },
        { wrong: '無店鋪零售業全部都不必面對面接觸顧客', right: '只有自動販賣與直效行銷非面對面；「人員銷售」須面對面推銷' }
      ],
      recap: [
        { q: '型錄購物又稱什麼？屬無店鋪哪一類？', a: '郵購（屬直效行銷／通訊交易）' },
        { q: '預錄函授課與真人視訊家教各屬哪類網購商品？', a: '預錄＝數位化商品；同步視訊＝線上服務商品' },
        { q: '傳統直銷與獨立直銷的核心差別？', a: '傳統直銷多有保障底薪；獨立直銷無底薪、全靠業績獎金' },
        { q: '線上購票與雲端 AI 服務屬於哪一類網購商品？', a: '線上服務商品' }
      ]
    },
    {
      id: 'fresh-logistics',
      shortTitle: '生鮮與物流中心',
      title: '批發業機能、生鮮處理中心與物流中心雙分類',
      subtitle: '掌握成立者（MDC/RDC/WDC/TDC）與經營型態（封閉/營業/中立）兩組獨立分類',
      mnemonic: '成立者：M製造・R零售・W批發(兼商流)・T貨運｜型態：封閉不對外・營業兼賣貨・中立純配送',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、物流中心依「成立者」分類（4 類）',
            table: {
              rowHead: '類型（縮寫）',
              cols: [
                { id: 'who', label: '成立者' },
                { id: 'mode', label: '運作模式與重點' }
              ],
              rows: [
                { label: '製造商型（M.D.C.）', values: { who: '上游製造商', mode: '向下整合，直接送貨給零售商，縮短通路降成本' } },
                { label: '零售商型（R.D.C.）', values: { who: '下游零售商', mode: '向上整合批發物流作業，降低配送成本並增議價空間' } },
                { label: '批發商型（W.D.C.）', values: { who: '批發商／代理商', mode: { text: '向製造商進貨轉賣零售商，兼具「商流＋物流」', tone: 'blue' } } },
                { label: '轉運／貨運型（T.D.C.）', values: { who: '貨運公司', mode: '善用自有車隊與集貨站，替不特定對象配送貨品' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '二、物流中心依「經營型態」分類（3 類）',
            badge: '高頻差異',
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
            kind: 'flowBand',
            title: '三、生鮮處理中心（PC 廠／P.D.C.）五步驟冷鏈流程',
            data: {
              lanes: [
                {
                  label: '冷鏈 5 步',
                  tone: 'green',
                  sub: '生鮮特性：易腐・易耗損・型態不一・受季節限制',
                  nodes: [
                    { title: '1. 集貨', sub: '產地採購' },
                    { title: '2. 加工', sub: '清洗分切' },
                    { title: '3. 分級', sub: '依品質大小' },
                    { title: '4. 包裝', sub: '緩衝減損' },
                    { title: '5. 儲存冷運', sub: '低溫配送' }
                  ]
                }
              ],
              note: '批發業特性：販售單位大、價格較便宜、顧客較固定（少做廣告與門面裝潢）。\n批發業功能：對製造商（降存貨風險、市場情報、化零為整降成本、促產銷分離）；對零售商（便於取得商品服務、提供月結融資、降存貨風險）。\n物流中心成功 5 因素：儲位高流通、EOS 縮短訂單時間、降配送成本、合宜交通地點（郊區近幹道）、資訊科技自動化管理。'
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '生鮮食品通常具有「規格齊一性」', right: '農漁畜生鮮食品型態大小不一，且易腐、易耗損、受季節與環境影響' },
        { wrong: '中立型物流中心同時會買斷商品再對外銷售', right: '兼營銷售商品（有所有權）的是「營業型」；「中立型（泛用型）」只代配送不賣貨' },
        { wrong: '物流中心也負責把原料製造成實體產品', right: '物流中心涵蓋倉儲、運輸、流通加工整理，不含生產製造' }
      ],
      recap: [
        { q: '哪一類物流中心兼具「商流＋物流」功能？', a: '批發商型物流中心（W.D.C.）' },
        { q: '中立型與營業型物流中心最大差異？', a: '中立型純配送不賣貨（無所有權）；營業型自家為主兼對外且部分兼營銷售' },
        { q: '生鮮處理中心的 5 步驟作業順序？', a: '集貨 → 加工 → 分級 → 包裝 → 儲存與運送' },
        { q: '批發業相較零售業的三個典型特性？', a: '販售單位大、批發價較便宜、顧客較固定' }
      ]
    },
    {
      id: 'wholesalers',
      shortTitle: '盤商・代理・經銷',
      title: '盤商・代理商・經銷商差異表 & 四類代理商',
      subtitle: '代理商有代理權無所有權（領佣金）；經銷商買斷取得所有權（賺價差）',
      mnemonic: '代理不買貨（無所有權・領佣金）／經銷先買貨（買斷取得所有權・賺價差）',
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
                { id: 'role', label: '權利與功能定位' }
              ],
              rows: [
                { label: '大盤 / 中盤商', values: { own: { text: '✓ 有所有權', tone: 'green' }, earn: '轉售價差', role: '一次批發（向工廠買）→ 二次批發（向大盤買）' } },
                { label: '代理商', values: { own: { text: '✕ 無所有權', tone: 'red' }, earn: { text: '委託佣金', tone: 'blue' }, role: '具代理權・以委託人名義代銷、代購或代辦廣告' } },
                { label: '經銷商', values: { own: { text: '✓ 有所有權', tone: 'green' }, earn: '轉售價差', role: '具經銷權・簽約區域進貨買斷再轉售自負盈虧' } }
              ]
            }
          },
          {
            kind: 'mindTree',
            title: '二、常見四種代理商細分',
            data: {
              root: '代理商（無商品所有權・賺佣金）',
              branches: [
                {
                  title: '依代理業務區分',
                  tone: 'blue',
                  children: [
                    { title: '銷售代理商', desc: '代售製造商商品，對售價與銷售條件有較大影響力。', example: '汽車品牌銷售總代理。', tone: 'blue' },
                    { title: '製造代理商', desc: '同時代表 2 家以上生產「互補產品」之製造商代售。', example: '同時代理雨刷與胎壓偵測器之零件代理商。', tone: 'blue' },
                    { title: '採購代理商', desc: '受託採購並協助收貨、驗貨、倉儲與配送作業。', example: '海外百貨選品採購代理商。', tone: 'blue' },
                    { title: '廣告代理商', desc: '受託規劃、設計與執行整體廣告行銷活動。', example: '替品牌統籌整合行銷與媒體投放之公司。', tone: 'blue' }
                  ]
                }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '代理商因為負責賣貨，所以也扛庫存損失', right: '代理商沒有取得商品所有權，純以委託人名義代辦領佣金' },
        { wrong: '製造代理商是指負責替工廠製造產品的廠商', right: '是指同時代表 2 家以上生產互補產品之製造商「代為銷售」的代理商' }
      ],
      recap: [
        { q: '代理商與經銷商在「所有權」上有何不同？', a: '代理商無所有權（領佣金）；經銷商買斷有所有權（賺價差）' },
        { q: '同時代表 2 家以上互補商品製造商代售的是哪類代理商？', a: '製造代理商' },
        { q: '大盤商與中盤商分別又稱什麼？', a: '大盤＝一次批發商；中盤＝二次批發商' }
      ]
    }
  ],

  // 保留既有全部 pair IDs 不變
  pairs: [
    // u4-kindtype（業種 vs 業態）
    { id: 'c4-p01', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業種店（核心）', b: '看賣什麼・替廠商賣貨' },
    { id: 'c4-p02', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業態店（核心）', b: '看怎麼賣・替顧客挑貨' },
    { id: 'c4-p02b', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業種店判斷線索', b: '通常可從店名判別商品' },
    { id: 'c4-p02c', topicId: 'kind-vs-type', unit: 'u4-kindtype', unitName: '業種店 vs 業態店', a: '業態店興起背景', b: '物質充足（需求＜供給）' },
    // u4-retail（有店鋪零售業）
    { id: 'c4-p03', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '便利商店', b: '24H 高周轉・即時需求' },
    { id: 'c4-p04', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '超級市場', b: '生鮮蔬果為主・社區採買' },
    { id: 'c4-p05', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '量販店', b: '數萬種大包裝・單價較低' },
    { id: 'c4-p06', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '百貨公司', b: '流行精緻・同類同樓層' },
    { id: 'c4-p06a', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '購物中心', b: '零售＋餐飲＋娛樂一站體驗' },
    { id: 'c4-p06b', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '專賣店', b: '單一類別或特定品牌深度' },
    { id: 'c4-p06c', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '同商品單價最高通路', b: '便利商店（賣時間地點便利）' },
    { id: 'c4-p06d', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '同商品單價最低通路', b: '量販店（大包裝大量採購）' },
    { id: 'c4-p06e', topicId: 'store-retail', unit: 'u4-retail', unitName: '有店鋪零售業', a: '收費式會員制量販代表', b: '好市多（Costco）' },
    // u4-mlm（合法傳銷 vs 老鼠會）
    { id: 'c4-p07', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '合法多層次傳銷（報備）', b: '有向公平會合法報備' },
    { id: 'c4-p07b', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '合法多層次傳銷（收入）', b: '零售獎金與組織銷售佣金' },
    { id: 'c4-p08', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '違法老鼠會（入會費）', b: '收取高額入會費・禁退貨' },
    { id: 'c4-p08b', topicId: 'mlm-vs-pyramid', unit: 'u4-mlm', unitName: '傳銷 vs 老鼠會', a: '違法老鼠會（利潤來源）', b: '純靠新人入會費（拉人頭）' },
    // u4-online（網購商品分類）
    { id: 'c4-p09', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '實體商品（網購）', b: '耳機家電・須物流配送' },
    { id: 'c4-p10', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '數位化商品（網購）', b: '電子書・單機遊戲軟體' },
    { id: 'c4-p10b', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '預錄式函授課程', b: '非即時互動→數位化商品' },
    { id: 'c4-p11', topicId: 'online-goods', unit: 'u4-online', unitName: '網購商品三分法', a: '線上服務商品（網購）', b: '同步視訊家教・線上購票' },
    // u4-logistics（物流中心型態與成立者）
    { id: 'c4-p12', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '封閉型物流中心', b: '只配自家體系・不對外' },
    { id: 'c4-p13', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '營業型物流中心', b: '自家為主＋對外＋可賣貨' },
    { id: 'c4-p14', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '中立型物流中心', b: '專責代配送・不擁有商品' },
    { id: 'c4-p14b', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: '生鮮處理中心', b: '集貨→加工→分級→包裝→冷運' },
    { id: 'c4-p14c', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: 'M.D.C. 製造商型', b: '製造商向下整合直送零售' },
    { id: 'c4-p14d', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: 'R.D.C. 零售商型', b: '零售商向上整合降配送成本' },
    { id: 'c4-p14e', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: 'W.D.C. 批發商型', b: '兼具「商流＋物流」功能' },
    { id: 'c4-p14f', topicId: 'fresh-logistics', unit: 'u4-logistics', unitName: '物流中心型態', a: 'T.D.C. 轉運貨運型', b: '貨運車隊替不特定對象配送' },
    // u4-wholesaler（盤商代理經銷）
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

  // 既有 c4-s01～s05 保留；新增 c4-s06（有店鋪零售業）、c4-s07（M/R/W/T.D.C.）讓全部 6 節皆有深度多對一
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
      id: 'c4-s06',
      topicId: 'store-retail',
      unit: 'u4-retail',
      unitName: '有店鋪零售業',
      title: '有店鋪零售業特徵歸隊',
      buckets: ['便利商店', '量販店', '百貨公司', '專賣店'],
      items: [
        { text: '24H・20–70 坪・同品單價最高', bucket: '便利商店' },
        { text: '兼批發與零售・大包裝低價', bucket: '量販店' },
        { text: '專櫃與自營櫃・經濟櫥窗', bucket: '百貨公司' },
        { text: '產品線窄而深・專人解說', bucket: '專賣店' },
        { text: '同類商品通常規劃同一樓層', bucket: '百貨公司' },
        { text: '分品牌型與產品線型兩類', bucket: '專賣店' }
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
      id: 'c4-s07',
      topicId: 'fresh-logistics',
      unit: 'u4-logistics',
      unitName: '物流中心型態',
      title: '依成立者區分物流中心（M/R/W/T.D.C.）',
      buckets: ['M.D.C. 製造商型', 'R.D.C. 零售商型', 'W.D.C. 批發商型', 'T.D.C. 轉運貨運型'],
      items: [
        { text: '上游製造商向下整合直送零售', bucket: 'M.D.C. 製造商型' },
        { text: '下游零售商向上整合降成本', bucket: 'R.D.C. 零售商型' },
        { text: '進貨轉賣兼具商流與物流', bucket: 'W.D.C. 批發商型' },
        { text: '代理或批發商成立之物流中心', bucket: 'W.D.C. 批發商型' },
        { text: '貨運車隊替不特定對象配送', bucket: 'T.D.C. 轉運貨運型' }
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

/* ============================================================================
   CH3 商業現代化機能 — 5 節完整圖解知識區 & 原創測驗資料
   所有說明、舉例、配對與分類皆依據公開商管課綱與相關法規獨立編寫，
   未複製市售參考書之原文、口訣或既有試題。
   ============================================================================ */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch03',
  shortTitle: 'CH3',
  title: '商業現代化機能',
  icon: 'layers',
  weight: '11%',
  color: 'var(--ch3)',
  softColor: 'var(--ch3-soft)',
  summary: '商業現代化 6 大策略與消保法關鍵天數、五流（商／物／金／資／服）整合機能與科技工具。',
  highlights: ['現代化 6 策略 & 消保法', '商流 vs 物流', '支付工具與電支', 'EOS/RFID/NFC/服務金三角'],

  topics: [
    {
      id: 'consumer-law',
      shortTitle: '現代化與消保',
      title: '商業現代化六大策略 & 消保法特種交易速查表',
      subtitle: '政府推動商業現代化之五大目標與六項策略，以及定型化契約與特種交易規範',
      mnemonic: '定型化契約＝30 天內合理審閱期｜通訊／訪問交易＝7 天猶豫期（7 類例外）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、商業現代化六大策略與措施',
            table: {
              rowHead: '策略主軸',
              cols: [
                { id: 'items', label: '主要措施' },
                { id: 'note', label: '關鍵概念／案例' }
              ],
              rows: [
                { label: '擴大空間・改善環境', values: { items: '設工商綜合區、活化地方商圈、傳統市場更新、攤販輔導管理', note: '整合倉儲物流／購物展覽；形象商圈塑造地方特色' } },
                { label: '提升商業服務品質', values: { items: '獎勵績優業者、輔導建立顧客滿意指標、推動連鎖與設計廣告', note: '優良服務認證（GSP，2004–2015）；顧客滿意指標（CSI）' } },
                { label: '強化商業團體與法人', values: { items: '委託公會、工會與財團法人協助政策推動', note: '如資策會、工研院、商研院、中國生產力中心' } },
                { label: '健全主體・維護秩序', values: { items: '修訂公司法、健全會計制度、標準營業代碼與工商資訊系統', note: '辦理登記須選填標準化營業代碼' } },
                { label: '提升商業技術水準', values: { items: '商業自動化與電子化、管理輔導、基礎資訊蒐集、培育人才', note: '輔導 3C 流通業等導入資訊科技處理訂單行銷' } },
                { label: '落實消費者權益保護', values: { items: '消保法／公平法、商品標示法、定型化契約、特種交易規範', note: '維護交易公平並建立友善消費環境' } }
              ]
            },
            callout: '商業現代化五大目標：改善商業環境、促進經濟建設與城鄉均衡發展、降低流通成本、維護公平合理商業秩序、創造良好消費環境。3C 產品＝Computers（電腦）、Consumer Electronics（消費性電子）、Communications（通訊）。'
          },
          {
            kind: 'table',
            title: '二、消保法：定型化契約與四種特種交易',
            badge: '關鍵天數',
            table: {
              rowHead: '交易類型 / 規範',
              cols: [
                { id: 'def', label: '核心定義' },
                { id: 'rule', label: '消費者保障重點' }
              ],
              rows: [
                { label: '定型化契約', values: { def: '業者預先擬定供多數人簽訂之同類條款（不限書面，牌示／網頁條款亦屬）', rule: { text: '30 天以內合理審閱期・平等互惠・誠信原則', tone: 'blue' } } },
                { label: '通訊交易', values: { def: '網購・電視型錄・電話（未能檢視實體商品）', rule: { text: '收貨後 7 天猶豫期無條件退貨', tone: 'green' } } },
                { label: '訪問交易', values: { def: '未經邀約在住家、職場或公共場所推銷成交', rule: { text: '收貨後 7 天猶豫期無條件退貨', tone: 'green' } } },
                { label: '分期付款', values: { def: '付頭期後交貨，餘款分期清償', rule: { text: '須書面載明總價、頭期與利率', tone: 'amber' } } },
                { label: '現物要約', values: { def: '未經消費者同意逕行郵寄投遞商品', rule: { text: '消費者免負保管與付款義務', tone: 'purple' } } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '三、不適用 7 天猶豫期的 7 類例外',
            badge: '法定例外',
            tone: 'red',
            items: [
              { badge: '1', tone: 'red', color: 'var(--danger)', title: '易腐敗／短效期', desc: '鮮奶、生鮮蔬果、即期熟食。' },
              { badge: '2', tone: 'red', color: 'var(--danger)', title: '客製化商品', desc: '刻名印章、量身訂製公仔。' },
              { badge: '3', tone: 'red', color: 'var(--danger)', title: '報紙・期刊・雜誌', desc: '具時效性之出版刊物。' },
              { badge: '4', tone: 'red', color: 'var(--danger)', title: '已拆封影音或軟體', desc: '光碟、遊戲序號封膜已拆。' },
              { badge: '5', tone: 'red', color: 'var(--danger)', title: '數位內容／即成服務', desc: '電子書、線上串流音樂。' },
              { badge: '6', tone: 'red', color: 'var(--danger)', title: '已拆封個人衛生用品', desc: '貼身衣物、刮鬍刀等。' },
              { badge: '7', tone: 'red', color: 'var(--danger)', title: '國際航空客運服務', desc: '國際航班機票交易。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '定型化契約審閱期也是 7 天', right: '審閱期為「30 天以內合理期間」，通訊／訪問交易猶豫期才是 7 天' },
        { wrong: '只有白紙黑字的紙本合約才算定型化契約', right: '放映字幕、現場牌示、網站服務條款皆屬定型化契約條款' },
        { wrong: '建立營業項目標準化代碼屬於「提升技術水準」', right: '營業代碼與工商管理資訊系統屬於「健全營運主體・維護商業秩序」' }
      ],
      recap: [
        { q: '定型化契約的合理審閱期上限？', a: '30 天以內（須平等互惠且符合誠信原則）' },
        { q: '哪兩種特種交易原則適用 7 天猶豫期？', a: '通訊交易與訪問交易' },
        { q: '收到沒訂購的郵寄商品怎麼辦？', a: '屬現物要約，消費者免負保管義務' },
        { q: 'CSI 與營業項目標準代碼各屬哪一現代化策略？', a: 'CSI＝提升服務品質；標準代碼＝健全主體・維護秩序' }
      ]
    },
    {
      id: 'five-flows',
      shortTitle: '五流總覽比較',
      title: '五流總覽、商流 vs 物流 & 廣義物流五大類',
      subtitle: '商流移轉產權是源頭；物流處理實體配送（核心＝運輸配送，不含研發・製造・銷售）',
      mnemonic: '商流＝所有權移轉（長廣低價 vs 短窄高價）｜物流＝實體搬運（核心＝運輸配送）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'flowBand',
            title: '一、現代化商業「五流」接力總覽',
            data: {
              lanes: [
                {
                  label: '商流',
                  tone: 'blue',
                  sub: '移轉所有權・一切交易源頭',
                  nodes: [
                    { title: '供應商／賣方', sub: '持有所有權', tone: 'blue', edge: '買賣契約' },
                    { title: '所有權移轉', sub: '發票・收據憑證', tone: 'blue', edge: '移轉產權' },
                    { title: '買方／消費者', sub: '取得所有權', tone: 'blue' }
                  ]
                },
                {
                  label: '物流',
                  tone: 'green',
                  sub: '實體物品流通（不含研發・製造・銷售）',
                  nodes: [
                    { title: '工廠／產地', sub: '消費品／工業品', tone: 'green', edge: '倉儲・包裝' },
                    { title: '物流中心', sub: '裝卸・分類・加工', tone: 'green', edge: '運輸配送' },
                    { title: '門市／顧客端', sub: '實體送達', tone: 'green' }
                  ]
                },
                {
                  label: '金流',
                  tone: 'amber',
                  sub: '安全快速收付款項',
                  nodes: [
                    { title: '買方付款', sub: '傳統現金／現代卡與行動支付', tone: 'amber', edge: '清算結算' },
                    { title: '金融／支付機構', sub: 'Debit ≠ Credit ≠ Charge', tone: 'amber', edge: '撥付貨款' },
                    { title: '賣方收款', sub: '完成資金移轉', tone: 'amber' }
                  ]
                },
                {
                  label: '資訊流',
                  tone: 'purple',
                  sub: '蒐集整合數據・輔助決策',
                  nodes: [
                    { title: '銷售與感測端', sub: '條碼・POS・RFID・NFC', tone: 'purple', edge: 'EOS／EDI' },
                    { title: '數據交換分析', sub: 'VAN 封閉安全網・大數據', tone: 'purple', edge: '即時回饋' },
                    { title: '庫存與決策端', sub: '補貨預測與行銷調整', tone: 'purple' }
                  ]
                },
                {
                  label: '服務流',
                  tone: 'red',
                  sub: '售前・售中・售後無形價值與 CRM',
                  nodes: [
                    { title: '售前諮詢', sub: '無形性・異質性', tone: 'red', edge: '履行承諾' },
                    { title: '售中體驗', sub: '不可分割性（同時性）', tone: 'red', edge: '維繫關係' },
                    { title: '售後維繫', sub: '易消逝性（不可儲存）', tone: 'red' }
                  ]
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '二、商流 vs 物流 ＆ 開放型 vs 選擇型商流比較',
            table: {
              rowHead: '比較面向',
              cols: [
                { id: 'c1', label: '商流 / 開放型商流' },
                { id: 'c2', label: '物流 / 選擇型商流' }
              ],
              rows: [
                { label: '核心定義', values: { c1: '商流：商品所有權移轉（含進銷退貨與發票）', c2: '物流：實體物品的空間流通' } },
                { label: '有無交易活動', values: { c1: { text: '✓ 有交易活動（流通源頭）', tone: 'green' }, c2: { text: '✕ 不涉及交易活動', tone: 'red' } } },
                { label: '創造效用', values: { c1: { text: '所有權效用', tone: 'blue' }, c2: { text: '地域效用', tone: 'green' } } },
                { label: '商流通路特點', values: { c1: '開放型：多批發零售・通路長而廣', c2: '選擇型：特定商家・通路短而窄' } },
                { label: '商流商品特性', values: { c1: '價格較低・購買頻率高（日用品：衛生紙、醬油）', c2: '價格較高・頻率低・重解說售後與品牌（汽車、家電、珠寶）' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '三、廣義物流五大類（狹義＝僅含銷售物流）',
            table: {
              rowHead: '物流類型',
              cols: [
                { id: 'scope', label: '包含於狹義？' },
                { id: 'desc', label: '流動說明' }
              ],
              rows: [
                { label: '1. 資材物流（供應）', values: { scope: { text: '✕ 僅廣義', tone: 'red' }, desc: '原物料由供應商運送給製造商' } },
                { label: '2. 生產物流', values: { scope: { text: '✕ 僅廣義', tone: 'red' }, desc: '原物料與半成品在工廠內部移動' } },
                { label: '3. 銷售物流（商業物流）', values: { scope: { text: '✓ 狹義物流', tone: 'green' }, desc: '製成品銷售至批發、零售與消費者' } },
                { label: '4. 逆向物流（回收）', values: { scope: { text: '✕ 僅廣義', tone: 'red' }, desc: '滯銷品、退貨或送修品反向回收' } },
                { label: '5. 廢棄物物流', values: { scope: { text: '✕ 僅廣義', tone: 'red' }, desc: '報廢物品送往處理廠之流通' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '四、商流通路階層、商流 5 機能與物流 6 機能',
            items: [
              { badge: '通路階層', tone: 'blue', title: '計算「中間商」層數', desc: '零階（直接通路：製造→消費）；一階（加零售）；二階（加批發＋零售）；三階（產地批發＋消費地批發＋零售）。' },
              { badge: '商流 5 機能', title: '所有權移轉最重要', desc: '① 執行所有權移轉（核心）② 提供交易管道 ③ 回傳交易情報給上游 ④ 提供商品資訊 ⑤ 發掘顧客需求。' },
              { badge: '物流類型', tone: 'green', title: '消費品 vs 工業品物流', desc: '消費品物流供最終消費者（民生品宅配）；工業品物流供製造商生產（原物料輸送）。' },
              { badge: '物流 6 機能', tone: 'green', title: '不含研發・製造・銷售', desc: '① 運輸配送（核心）② 裝卸搬運 ③ 倉儲保管 ④ 加工包裝（組禮盒貼標，非製造）⑤ 資訊提供 ⑥ 業務協調。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '製造商賣給零售商再賣給消費者是「二階通路」', right: '階層數只計算中間機構（不含製造商與消費者），只有零售商 1 個中間商屬「一階通路」' },
        { wrong: '商流就是把貨物運到門市；物流包含工廠製造', right: '商流＝所有權移轉；物流＝實體配送，不包含產品研發、製造與銷售' },
        { wrong: '狹義物流包含退貨回收與原物料供應', right: '狹義物流僅指「銷售物流（製成品銷售流通）」；逆向與資材物流皆屬廣義物流' }
      ],
      recap: [
        { q: '商流與物流哪一個不涉及交易活動？', a: '物流（僅處理實體物品流通）' },
        { q: '哪種商流適合汽車、家電等高單價需解說商品？', a: '選擇型商流（通路短而窄、重售後與品牌）' },
        { q: '物流的六大機能中，最核心的是哪一項？', a: '運輸配送' },
        { q: '狹義物流指的是廣義五類中的哪一類？', a: '銷售物流（商業物流）' }
      ]
    },
    {
      id: 'payment-tools',
      shortTitle: '金流工具比較',
      title: '金流支付工具、行動支付與選擇六考量',
      subtitle: 'Debit／Credit／Charge 差別，以及第三方支付 vs 電子支付法規比較',
      mnemonic: 'Debit＝立刻扣款｜Credit＝有額度可循環｜Charge＝無額度須全繳｜電支＝可儲值轉帳',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、五大現代卡片金流工具比較',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'pre', label: '預付卡' },
                { id: 'atm', label: '金融卡' },
                { id: 'deb', label: '簽帳金融卡' },
                { id: 'crd', label: '信用卡' },
                { id: 'chg', label: '簽帳卡' }
              ],
              rows: [
                { label: '英文名稱', values: { pre: 'Prepaid', atm: 'ATM Card', deb: 'Debit Card', crd: 'Credit Card', chg: 'Charge Card' } },
                { label: '付款時機', values: { pre: { text: '先付款後消費', tone: 'green' }, atm: { text: '即時扣款', tone: 'blue' }, deb: { text: '即時扣款', tone: 'blue' }, crd: { text: '先消費後付款', tone: 'amber' }, chg: { text: '先消費後付款', tone: 'amber' } } },
                { label: '額度上限', values: { pre: '已儲值金額', atm: '帳戶餘額', deb: '帳戶餘額', crd: { text: '核准信用額度', tone: 'purple' }, chg: { text: '無固定額度限制', tone: 'red' } } },
                { label: '繳款／利息', values: { pre: '無循環息', atm: '無循環息', deb: '無循環息', crd: { text: '可繳最低・計循環息', tone: 'red' }, chg: { text: '到期須一次全繳', tone: 'green' } } },
                { label: '採用技術', values: { pre: '晶片／RFID／NFC', atm: '插卡讀晶片', deb: '晶片／RFID／NFC', crd: '晶片／磁條／RFID／NFC', chg: '磁條／RFID／NFC' } }
              ]
            },
            callout: '傳統金流（現金、票據）速度慢且有遺失偽鈔風險；現代金流（卡片與數位支付）效率高，但須留意盜用與個資外洩。預付卡含企業發行之儲值卡（禮券性質）與依法核准發行之儲值卡（舊稱電子票證）。'
          },
          {
            kind: 'table',
            title: '二、行動支付：第三方支付 vs 電子支付',
            badge: '主管機關常考',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'tp', label: '第三方支付' },
                { id: 'ep', label: '電子支付' }
              ],
              rows: [
                { label: '核心功能', values: { tp: '代理收付（暫存貨款、收貨再撥款）', ep: { text: '代理收付 ＋ 儲值 ＋ 轉帳', tone: 'green' } } },
                { label: '主管機關', values: { tp: { text: '數位發展部', tone: 'blue' }, ep: { text: '金融監督管理委員會（金管會）', tone: 'purple' } } },
                { label: '實名身分確認', values: { tp: { text: '✕ 不強制', tone: 'red' }, ep: { text: '✓ 依法須確認身分', tone: 'green' } } },
                { label: '門檻／許可', values: { tp: '代收付總餘額 ＞ 20 億元須申請成為電支機構', ep: '須向主管機關申請許可始得設立' } }
              ]
            },
            callout: '行動信用卡（如手機綁定實體卡）功能等同原信用卡／簽帳金融卡；另有「電信小額付費」（將消費併入電信帳單）。'
          },
          {
            kind: 'cards',
            title: '三、金流常見名詞 & 支付工具六大考量',
            items: [
              { badge: '非金流', tone: 'red', color: 'var(--danger)', title: '現金卡（借款工具）', desc: '供在信用額度內提領現金的融資工具（屬負債），不是交易金流工具。' },
              { badge: '非貨幣', tone: 'red', color: 'var(--danger)', title: '比特幣等虛擬商品', desc: '透過運算與區塊鏈移轉，風險高且投機性強，台灣視為虛擬商品。' },
              { badge: '硬體', title: '智慧卡（IC 卡）', desc: '內建積體電路晶片，具儲存運算覆寫功能（如健保卡、自然人憑證、晶片卡）。' },
              { badge: '載具', title: '電子錢包', desc: '將實體錢包虛擬化，可儲值或綁定卡片方便交易付款。' },
              { badge: '六考量①', tone: 'blue', title: '安全・便利・時效', desc: '安全性為第一考量（防盜遺）；便利性重普及；時效性看收款快慢降呆帳。' },
              { badge: '六考量②', tone: 'blue', title: '公開・有效・財務', desc: '公開性＝具公認憑證；有效性＝防偽卡偽鈔；財務性＝利於資金調度。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '簽帳金融卡（Debit）跟信用卡一樣可以先刷後付', right: 'Debit 是當下直接從存款帳戶扣款，不能透支也不計循環息' },
        { wrong: '現金卡與信用卡都是常見的交易金流支付工具', right: '現金卡屬於信用借款融資工具（負債），不屬於交易金流工具' },
        { wrong: '第三方支付也可以提供帳戶間儲值與轉帳', right: '只有「電子支付」（金管會監理、須實名）具儲值與轉帳功能；第三方支付僅代理收付' }
      ],
      recap: [
        { q: '第三方支付與電子支付的主管機關分別是？', a: '第三方支付＝數位發展部；電子支付＝金管會' },
        { q: '第三方支付代收付總餘額超過多少須升格申請電支？', a: '20 億元' },
        { q: '選擇支付工具的「第一考量」是什麼？', a: '安全性（避免盜用或遺失）' },
        { q: '現金卡是否屬於金流交易工具？', a: '否，現金卡屬資金融通（借款負債）工具' }
      ]
    },
    {
      id: 'info-tools',
      shortTitle: '資訊流科技',
      title: '資訊流九大技術 & 條碼／RFID／NFC 規格比較',
      subtitle: '涵蓋商業自動化五大面向、EOS 訂貨系統、條碼結構與容量讀取差異',
      mnemonic: 'POS＝結帳統計｜EOS＝電子訂貨｜EDI＝跨企標準表單｜RFID＝批次長距｜NFC＝短距支付｜CAPS＝亮燈揀貨',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、資訊流九大核心工具總表（含 EOS）',
            table: {
              rowHead: '技術工具',
              cols: [
                { id: 'how', label: '運作特性' },
                { id: 'use', label: '核心效益與應用' }
              ],
              rows: [
                { label: '一維／二維條碼', values: { how: '黑白條紋（13/8 碼）或幾何點陣（QR code）', use: '資訊流通標準化基礎；降低結帳錯誤、加速查詢' } },
                { label: 'POS（銷售時點）', values: { how: '前台收銀掃碼＋後台主機紀錄分析', use: { text: '商品銷售自動化；加速結帳、存雲端發票與銷量分析', tone: 'blue' } } },
                { label: 'EOS（電子訂貨）', values: { how: '網路傳遞訂貨資料給總部／批發／製造', use: { text: '選配自動化；控管安全存量、降缺貨與人力錯單', tone: 'blue' } } },
                { label: 'EDI（電子資料交換）', values: { how: '跨企業以標準化電子格式互通單據', use: '取代人工重複輸入、無紙化降成本' } },
                { label: 'RFID（無線射頻）', values: { how: '電波感應標籤，可遠距批次讀寫', use: { text: '倉庫盤點、防盜、門禁、ETC', tone: 'green' } } },
                { label: 'NFC（近距通訊）', values: { how: 'RFID 演變，約 10 公分低耗電高安全', use: { text: '手機行動支付、資料傳輸、門禁', tone: 'purple' } } },
                { label: '巨量資料（Big Data）', values: { how: '3Vs：Volume 大量・Velocity 快速・Variety 多樣', use: '電腦挖掘商業洞察，輔助行銷決策' } },
                { label: 'VAN（加值型網路）', values: { how: '電信業者提供的封閉式網路系統', use: { text: '較開放網際網路更穩定安全，利上下游結盟', tone: 'amber' } } },
                { label: 'CAPS（電子標籤揀貨）', values: { how: '儲位電子燈號指引揀貨品項數量', use: '取代紙本揀貨單、提升正確性與速度' } }
              ]
            },
            callout: '商業自動化五大面向：① 資訊流通標準化（條碼／EDI）② 銷售自動化（POS）③ 選配自動化（EOS／VAN／CAPS）④ 流通自動化（自動揀貨裝卸）⑤ 會計記帳標準化。'
          },
          {
            kind: 'table',
            title: '二、條碼・RFID・NFC 容量與讀取規格比較',
            badge: '高頻比較',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'b1', label: '一維條碼' },
                { id: 'b2', label: '二維條碼' },
                { id: 'rfid', label: 'RFID' },
                { id: 'nfc', label: 'NFC' }
              ],
              rows: [
                { label: '最大容量', values: { b1: '約 50 bytes', b2: '約 3,000 bytes', rfid: { text: '數 MB（最大）', tone: 'green' }, nfc: '約 1 MB' } },
                { label: '資料可否更新', values: { b1: { text: '✕ 不可', tone: 'red' }, b2: { text: '✕ 不可', tone: 'red' }, rfid: { text: '✓ 可更新重複用', tone: 'green' }, nfc: { text: '✓ 可更新', tone: 'green' } } },
                { label: '讀取距離', values: { b1: '近距離', b2: '近距離', rfid: { text: '遠（最遠約 100–200m）', tone: 'blue' }, nfc: '極近（約 10cm）' } },
                { label: '讀取方式', values: { b1: '光學掃描', b2: '光學掃描', rfid: '電波感應', nfc: '電波感應' } },
                { label: '單次讀取數量', values: { b1: '1 個／次', b2: '1 個／次', rfid: { text: '✓ 可多個／次', tone: 'green' }, nfc: '1 個／次' } },
                { label: '金流常見應用', values: { b1: '超商條碼付款', b2: 'QR 掃碼付款', rfid: '實體卡片感應', nfc: '手機綁定虛擬卡感應' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '三、條碼結構與印製來源分類',
            items: [
              { badge: '13 碼', title: '一維標準碼結構', desc: '國家代碼（3 碼，台灣 471）＋廠商代碼（4–6 碼）＋產品代碼（3–5 碼）＋檢核碼（1 碼）。' },
              { badge: '8 碼', title: '一維縮短碼結構', desc: '無廠商代碼：國家代碼＋產品代碼＋檢核碼，適用於體積較小商品。' },
              { badge: '二維', title: '堆疊式 vs 矩陣式', desc: '矩陣式最常見（如 QR code），容量大、防偽性強、具抗損性，可存網址表單影像。' },
              { badge: '印製來源', title: '原印／配銷／店內條碼', desc: '原印＝製造時印包裝；配銷＝印外箱供配送；店內＝店家自編不對外流通。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: 'POS 系統的主要功能是用網路向供應商下單補貨', right: '向供應商電子下單是「EOS（電子訂貨系統）」；POS 則是收銀結帳與蒐集銷售情報' },
        { wrong: 'RFID 與 NFC 都能一次同時批次感應數十張標籤', right: '只有 RFID 支援遠距一次讀取多個；NFC 為約 10 公分近距離，一次僅讀 1 個' },
        { wrong: '一維縮短碼（8 碼）缺少的是「檢核碼」', right: '縮短碼省去的是「廠商代碼」，仍保留國家、產品與檢核碼' }
      ],
      recap: [
        { q: '台灣的商品條碼國家代碼是多少？', a: '471' },
        { q: 'EOS 與 EDI 有什麼差別？', a: 'EOS＝零售商向供應商電子下單；EDI＝企業間標準化電子單據交換' },
        { q: '巨量資料的 3Vs 是哪三個特性？', a: '大量（Volume）、快速（Velocity）、多樣（Variety）' },
        { q: '實體信用卡與手機綁定信用卡感應常用哪種技術？', a: '實體卡＝RFID；手機虛擬卡＝NFC' }
      ]
    },
    {
      id: 'service-tri',
      shortTitle: '服務三角形',
      title: '服務行銷三角形、四大特性對策與 CRM',
      subtitle: '服務所有權不可移轉；掌握四大特性缺點對策、三階段服務與 CRM 四步驟',
      mnemonic: '外（公司→顧客設承諾）・內（公司→員工培訓）・互動（員工→顧客履約）',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'routes',
            title: '一、服務行銷三角形（三種互動關係）',
            routeData: {
              routes: [
                { title: '外部行銷', badge: '設定承諾', tone: 'blue', color: 'var(--link-0)', steps: [{ text: '公司' }, { text: '廣告／官網', key: true }, { text: '顧客' }], note: '透過價格與宣傳對顧客做出服務承諾。' },
                { title: '內部行銷', badge: '賦能員工', tone: 'amber', color: 'var(--warning)', steps: [{ text: '公司' }, { text: '培訓／激勵', key: true }, { text: '員工' }], note: '提升第一線員工履行承諾的能力與意願。' },
                { title: '互動行銷', badge: '履行承諾', tone: 'green', color: 'var(--success)', steps: [{ text: '員工' }, { text: '現場服務', key: true }, { text: '顧客' }], note: '現場服務體驗直接決定滿意度與回購。' }
              ]
            }
          },
          {
            kind: 'table',
            title: '二、服務業四大固有特性：問題與解決對策',
            table: {
              rowHead: '特性（別稱）',
              cols: [
                { id: 'issue', label: '產生問題' },
                { id: 'fix', label: '解決對策／實例' }
              ],
              rows: [
                { label: '無形性', values: { issue: '購買前無法觸摸試用、難預測品質', fix: '具體化與透明化（如出示檢定證照、統一制服）' } },
                { label: '不可分割性（同時性／不可分離）', values: { issue: '提供與消費同時發生，雙方須在場', fix: '加強人員教育訓練，提升當下服務技巧品質' } },
                { label: '易變性（異質性／可變性）', values: { issue: '品質易因人員、時間與環境而不穩', fix: '建立標準化 SOP 與教育訓練維持一致性' } },
                { label: '易消逝性（易逝性／不可儲存）', values: { issue: '無法庫存，尖峰缺人、離峰閒置（空房空位歸零）', fix: '離尖峰人力調度、預約分流、離峰優惠差別定價' } }
              ]
            },
            callout: '提醒：實體商品會移轉所有權，但「服務的所有權不能移轉」。'
          },
          {
            kind: 'table',
            title: '三、顧客服務三階段（依銷售流程）',
            table: {
              rowHead: '階段',
              cols: [
                { id: 'work', label: '重點工作' }
              ],
              rows: [
                { label: '售前服務', values: { work: '依需求研發商品、行銷宣傳、塑造企業與品牌形象，讓顧客安心購買' } },
                { label: '售中服務', values: { work: '營造舒適環境、專業解說、親切態度與流暢服務流程' } },
                { label: '售後服務', values: { work: '配送安裝維修、積極回應疑慮、妥善處理抱怨與使用關懷' } }
              ]
            }
          },
          {
            kind: 'flowBand',
            title: '四、CRM 顧客關係管理四大實施步驟',
            data: {
              lanes: [
                {
                  label: 'CRM 閉環',
                  tone: 'purple',
                  sub: '維繫舊客＋開發新客',
                  nodes: [
                    { title: '1. 資料蒐集', sub: '全面即時便利・避免過度繁瑣', tone: 'purple', edge: '下一步' },
                    { title: '2. 資料儲存', sub: '兼顧便利安全・重視個資隱私', tone: 'purple', edge: '下一步' },
                    { title: '3. 資料分析', sub: '洞察顧客需求與市場動態', tone: 'purple', edge: '下一步' },
                    { title: '4. 資訊運用', sub: '改善品質技巧・滿足顧客需求', tone: 'green' }
                  ]
                }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '用標準化服務流程可以解決「易消逝性」', right: '標準化流程解決的是「易變性（品質不穩）」；「易消逝性」要靠離尖峰調度、預約分流或差別定價' },
        { wrong: '顧客買完飯店住宿後，就擁有了房間的「所有權」', right: '服務只有使用體驗，所有權不能移轉' }
      ],
      recap: [
        { q: '飯店空房隔天就歸零無法賣，屬於哪項特性？', a: '易消逝性（易逝性／不可儲存性）' },
        { q: '標準化服務 SOP 主要改善哪項服務特性？', a: '易變性（異質性）' },
        { q: 'CRM 四大實施步驟依序是？', a: '資料蒐集 → 資料儲存 → 資料分析 → 資訊運用' },
        { q: '員工培訓屬於服務金三角的哪一條？', a: '內部行銷（公司→員工）' }
      ]
    }
  ],

  // 保留既有全部 pair IDs，僅補齊缺漏的 EOS
  pairs: [
    // u3-law（消保法與現代化）
    { id: 'c3-p01', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '定型化契約審閱期', b: '30 天以內合理時間' },
    { id: 'c3-p02', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '通訊／訪問交易猶豫期', b: '7 天內可無條件退貨' },
    { id: 'c3-p03', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '現物要約', b: '未同意寄送・免負保管義務' },
    { id: 'c3-p04', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '不適用 7 天猶豫期', b: '客製商品・生鮮・國際機票' },
    { id: 'c3-p04b', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '顧客滿意指標（CSI）', b: '屬於「提升商業服務品質」策略' },
    // u3-flows（商流與物流）
    { id: 'c3-p05', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '商流核心機能', b: '所有權移轉・發掘需求' },
    { id: 'c3-p06', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '物流核心機能', b: '實體運輸配送' },
    { id: 'c3-p07', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '選擇型商流', b: '通路短窄・重專業與售後' },
    { id: 'c3-p08', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '一般型商流', b: '通路長廣・多為日用品' },
    { id: 'c3-p08b', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '狹義物流', b: '僅指製成品的「銷售物流」' },
    // u3-payment（金流支付工具與考量因素）
    { id: 'c3-p09', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '金融卡（ATM Card）', b: 'ATM 提款・帳戶轉帳' },
    { id: 'c3-p10', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '簽帳金融卡（Debit）', b: '直接自存款帳戶即時扣款' },
    { id: 'c3-p11', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '信用卡（Credit）', b: '有額度・可繳最低享循環息' },
    { id: 'c3-p12', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '簽帳卡（Charge）', b: '無固定額度・到期一次全繳' },
    { id: 'c3-p12b', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '預付卡（Prepaid）', b: '先儲值再消費' },
    { id: 'c3-p12c', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '電子錢包', b: '手機虛擬錢包綁卡或儲值' },
    { id: 'c3-p12d', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '公開性（支付考量）', b: '具公認憑證如發票匯款單' },
    { id: 'c3-p12e', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '有效性（支付考量）', b: '避免偽鈔偽票與不明卡片' },
    { id: 'c3-p12f', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '財務性（支付考量）', b: '具備理財或資金調度彈性' },
    { id: 'c3-p12g', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '第三方支付主管機關', b: '數位發展部（僅代理收付）' },
    { id: 'c3-p12h', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '電子支付主管機關', b: '金管會（含儲值轉帳・須實名）' },
    // u3-info（資訊流科技）
    { id: 'c3-p13a', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: '一維條碼（Bar Code）', b: '黑白條紋・需對準光學掃描' },
    { id: 'c3-p13b', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: '二維條碼（QR Code）', b: '可儲存較多文字與網址連結' },
    { id: 'c3-p13c', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'EOS 電子訂貨系統', b: '透過網路傳送訂貨資料補貨' },
    { id: 'c3-p13', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'POS 系統', b: '結帳掃碼・即時統計分析' },
    { id: 'c3-p14', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'RFID 無線射頻辨識', b: '免對準批次盤點・ETC' },
    { id: 'c3-p15', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'NFC 近距離無線通訊', b: '幾公分感應・行動支付' },
    { id: 'c3-p16', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'CAPS 電子標籤系統', b: '倉庫亮燈輔助快速揀貨' },
    { id: 'c3-p17', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'EDI 電子資料交換', b: '企業間標準電子表單互通' },
    { id: 'c3-p18', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'VAN 加值型網路', b: '電信業者提供封閉安全網路' },
    { id: 'c3-p18b', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: '巨量資料 3Vs 特性', b: '大量・快速・多樣（3Vs）' },
    { id: 'c3-p18c', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'VAN 相較網際網路', b: '封閉式架構穩定度較高' },
    // u3-service（服務行銷三角形與 CRM）
    { id: 'c3-p19', topicId: 'service-tri', unit: 'u3-service', unitName: '服務行銷三角形', a: '外部行銷', b: '公司對顧客設定承諾' },
    { id: 'c3-p20', topicId: 'service-tri', unit: 'u3-service', unitName: '服務行銷三角形', a: '內部行銷', b: '訓練員工提升履約能力' },
    { id: 'c3-p21', topicId: 'service-tri', unit: 'u3-service', unitName: '服務行銷三角形', a: '互動行銷', b: '員工直接對顧客履行承諾' },
    { id: 'c3-p22', topicId: 'service-tri', unit: 'u3-service', unitName: '服務行銷三角形', a: 'CRM 顧客關係管理', b: '分析紀錄維繫長期忠誠' }
  ],

  chains: [
    { id: 'c3-ch01', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '商流', b: '核心目的', c: '所有權移轉' },
    { id: 'c3-ch02', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '物流', b: '核心機能', c: '實體運輸配送' },
    { id: 'c3-ch03', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'RFID', b: '非接觸批次讀取', c: '倉庫盤點與 ETC' },
    { id: 'c3-ch04', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'NFC', b: '極短距離雙向', c: '手機感應支付' },
    { id: 'c3-ch05', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'CAPS', b: '電子燈號指引', c: '簡化揀貨免紙本' },
    { id: 'c3-ch06', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'POS', b: '連結條碼與電腦', c: '加速結帳與銷量分析' },
    { id: 'c3-ch07', topicId: 'service-tri', unit: 'u3-service', unitName: '服務行銷三角形', a: '內部行銷', b: '公司對員工', c: '培訓提升履約力' },
    { id: 'c3-ch08', topicId: 'service-tri', unit: 'u3-service', unitName: '服務行銷三角形', a: '互動行銷', b: '員工對顧客', c: '現場完成服務承諾' },
    { id: 'c3-ch09', topicId: 'service-tri', unit: 'u3-service', unitName: '服務行銷三角形', a: '外部行銷', b: '公司對顧客', c: '透過廣告設定承諾' }
  ],

  // 既有 c3-s01～s04 保留；新增 c3-s05～s08 讓全部 5 節都有深度多對一題組
  sorts: [
    {
      id: 'c3-s01',
      topicId: 'consumer-law',
      unit: 'u3-law',
      unitName: '消保法特種交易',
      title: '網購商品：適用 vs 不適用 7 天猶豫期',
      buckets: ['適用 7 天猶豫期', '不適用（例外品類）'],
      items: [
        { text: '標準尺寸衣服', bucket: '適用 7 天猶豫期' },
        { text: '未拆封藍牙滑鼠', bucket: '適用 7 天猶豫期' },
        { text: '鮮奶與當季蔬果', bucket: '不適用（例外品類）' },
        { text: '刻字客製印章', bucket: '不適用（例外品類）' },
        { text: '已下載電子書', bucket: '不適用（例外品類）' },
        { text: '國際航空機票', bucket: '不適用（例外品類）' }
      ]
    },
    {
      id: 'c3-s05',
      topicId: 'consumer-law',
      unit: 'u3-law',
      unitName: '消保法特種交易',
      title: '商業現代化策略措施歸隊',
      buckets: ['擴大空間・改善環境', '提升服務品質', '健全主體・維護秩序', '提升技術水準'],
      items: [
        { text: '設置工商綜合區與魅力商圈', bucket: '擴大空間・改善環境' },
        { text: '輔導建立顧客滿意指標 CSI', bucket: '提升服務品質' },
        { text: '優良服務認證計畫（GSP）', bucket: '提升服務品質' },
        { text: '建立標準化營業項目代碼', bucket: '健全主體・維護秩序' },
        { text: '修正公司法與健全會計制度', bucket: '健全主體・維護秩序' },
        { text: '推動商業自動化與電子化', bucket: '提升技術水準' }
      ]
    },
    {
      id: 'c3-s06',
      topicId: 'five-flows',
      unit: 'u3-flows',
      unitName: '商流與物流',
      title: '商流 vs 物流特徵歸隊',
      buckets: ['商流（所有權）', '物流（實體物品）'],
      items: [
        { text: '買賣契約與發票憑證', bucket: '商流（所有權）' },
        { text: '創造所有權（產權）效用', bucket: '商流（所有權）' },
        { text: '為一切流通活動的源頭', bucket: '商流（所有權）' },
        { text: '創造地域（空間）效用', bucket: '物流（實體物品）' },
        { text: '不直接涉及交易買賣行為', bucket: '物流（實體物品）' },
        { text: '核心機能為運輸配送', bucket: '物流（實體物品）' }
      ]
    },
    {
      id: 'c3-s02',
      topicId: 'payment-tools',
      unit: 'u3-payment',
      unitName: '金流支付工具',
      title: '支付工具扣款時機歸隊',
      buckets: ['先儲值 / 即時扣款', '先消費 / 延後付款'],
      items: [
        { text: '預付卡 / 交通票證', bucket: '先儲值 / 即時扣款' },
        { text: '簽帳金融卡（Debit）', bucket: '先儲值 / 即時扣款' },
        { text: 'ATM 金融卡扣款', bucket: '先儲值 / 即時扣款' },
        { text: '信用卡（Credit）', bucket: '先消費 / 延後付款' },
        { text: '簽帳卡（Charge）', bucket: '先消費 / 延後付款' }
      ]
    },
    {
      id: 'c3-s07',
      topicId: 'payment-tools',
      unit: 'u3-payment',
      unitName: '金流支付工具',
      title: '新興支付與融資工具屬性歸隊',
      buckets: ['第三方支付', '電子支付', '非金流交易工具'],
      items: [
        { text: '主管機關為數位發展部', bucket: '第三方支付' },
        { text: '僅代理收付・不強制實名', bucket: '第三方支付' },
        { text: '主管機關為金管會', bucket: '電子支付' },
        { text: '具代理收付・儲值・轉帳功能', bucket: '電子支付' },
        { text: '現金卡（信用額度借款負債）', bucket: '非金流交易工具' },
        { text: '比特幣（台灣視為虛擬商品）', bucket: '非金流交易工具' }
      ]
    },
    {
      id: 'c3-s03',
      topicId: 'info-tools',
      unit: 'u3-info',
      unitName: '資訊流科技',
      title: '資訊流工具用途歸隊',
      buckets: ['感應辨識與支付', '結帳與倉儲作業', '企業間資料交換'],
      items: [
        { text: 'RFID（批次盤點/ETC）', bucket: '感應辨識與支付' },
        { text: 'NFC（手機感應付款）', bucket: '感應辨識與支付' },
        { text: 'POS 銷售時點系統', bucket: '結帳與倉儲作業' },
        { text: 'CAPS 亮燈輔助揀貨', bucket: '結帳與倉儲作業' },
        { text: 'EOS 電子訂貨系統', bucket: '企業間資料交換' },
        { text: 'EDI 電子資料交換', bucket: '企業間資料交換' },
        { text: 'VAN 加值型網路', bucket: '企業間資料交換' }
      ]
    },
    {
      id: 'c3-s04',
      topicId: 'service-tri',
      unit: 'u3-service',
      unitName: '服務行銷三角形',
      title: '服務行銷三邊歸隊',
      buckets: ['外部行銷（公司→顧客）', '內部行銷（公司→員工）', '互動行銷（員工→顧客）'],
      items: [
        { text: '廣告承諾 30 分鐘送達', bucket: '外部行銷（公司→顧客）' },
        { text: '官網標示退換貨保證', bucket: '外部行銷（公司→顧客）' },
        { text: '新進員工教育訓練', bucket: '內部行銷（公司→員工）' },
        { text: '服務達標績效獎金', bucket: '內部行銷（公司→員工）' },
        { text: '店員親切解說與協助', bucket: '互動行銷（員工→顧客）' },
        { text: '售後電話關懷維修', bucket: '互動行銷（員工→顧客）' }
      ]
    },
    {
      id: 'c3-s08',
      topicId: 'service-tri',
      unit: 'u3-service',
      unitName: '服務行銷三角形',
      title: '服務四大特性解決對策歸隊',
      buckets: ['無形性', '不可分割性', '易變性（異質性）', '易消逝性（不可存）'],
      items: [
        { text: '出示專業證照讓品質具體化', bucket: '無形性' },
        { text: '強化當下互動的人員服務技巧', bucket: '不可分割性' },
        { text: '訂定標準化 SOP 維持品質一致', bucket: '易變性（異質性）' },
        { text: '採預約分流平衡離尖峰人數', bucket: '易消逝性（不可存）' },
        { text: '離峰推出優惠價減少空位閒置', bucket: '易消逝性（不可存）' }
      ]
    }
  ]
});

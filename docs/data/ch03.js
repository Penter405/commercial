/* CH3 商業現代化機能 — 圖解資料 + 原創短詞配對池 */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch03',
  shortTitle: 'CH3',
  title: '商業現代化機能',
  icon: 'layers',
  weight: '11%',
  color: 'var(--ch3)',
  softColor: 'var(--ch3-soft)',
  summary: '商業現代化與消保法關鍵天數、五流（商/物/金/資/服）整合機能。',
  highlights: ['消保法 7 天', '五流管線', 'RFID / NFC', '服務三角形'],

  topics: [
    {
      id: 'consumer-law',
      shortTitle: '現代化與消保',
      title: '消保法關鍵天數 & 四種特種交易速查表',
      subtitle: '定型化契約審閱期、通訊／訪問交易猶豫期及例外商品',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '特種交易與法定期間比較',
            badge: '消保法規範',
            table: {
              rowHead: '交易類型 / 規範',
              cols: [
                { id: 'def', label: '核心定義' },
                { id: 'rule', label: '消費者保障重點' }
              ],
              rows: [
                { label: '定型化契約', values: { def: '業者預先擬定之共同條款', rule: { text: '30 天以內合理審閱期', tone: 'blue' } } },
                { label: '通訊交易', values: { def: '網購・電視型錄（未能檢視實體）', rule: { text: '收貨後 7 天猶豫期無因退貨', tone: 'green' } } },
                { label: '訪問交易', values: { def: '未經邀約上門或公共場所推銷', rule: { text: '收貨後 7 天猶豫期無因退貨', tone: 'green' } } },
                { label: '分期付款', values: { def: '付頭期後交貨・餘款分期繳', rule: { text: '須明載總價、期數與利率', tone: 'amber' } } },
                { label: '現物要約', values: { def: '未經同意逕行郵寄商品', rule: { text: '消費者免負保管義務', tone: 'purple' } } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '不適用 7 天猶豫期的 7 類例外（消保法規定）',
            badge: '紅牌例外',
            tone: 'red',
            items: [
              { badge: '1', tone: 'red', color: 'var(--danger)', title: '易腐敗／短效期', desc: '鮮奶、生鮮蔬果、即期熟食。' },
              { badge: '2', tone: 'red', color: 'var(--danger)', title: '客製化商品', desc: '刻名印章、量身訂製公仔。' },
              { badge: '3', tone: 'red', color: 'var(--danger)', title: '報紙・期刊・雜誌', desc: '具時效性之出版刊物。' },
              { badge: '4', tone: 'red', color: 'var(--danger)', title: '已拆封影音或軟體', desc: '光碟、遊戲序號封膜已拆。' },
              { badge: '5', tone: 'red', color: 'var(--danger)', title: '數位內容／即成服務', desc: '電子書、線上串流音樂。' },
              { badge: '6', tone: 'red', color: 'var(--danger)', title: '已拆封個人衛生用品', desc: '貼身衣物、刮鬍刀等。' },
              { badge: '7', tone: 'red', color: 'var(--danger)', title: '國際航空客運服務', desc: '國際航班機票交易。' }
            ],
            callout: '3C 產品涵蓋：電腦（Computers）、消費性電子（Consumer Electronics）、通訊（Communications）。'
          }
        ]
      },
      hook: '網路買到「客製刻名印章」或「剛拆封的耳罩式衛生耳塞」，也能主張 7 天內無條件退貨嗎？',
      goals: ['分辨 30 天審閱期與 7 天猶豫期', '記熟 7 類不適用猶豫期的例外品項'],
      lab: {
        type: 'conditionJudge',
        title: '7 天猶豫期適用快判',
        options: ['適用 7 天猶豫期', '不適用（法定例外）'],
        cases: [
          { q: '網購一雙未客製的標準尺碼運動鞋，未試穿破損。', ans: '適用 7 天猶豫期', why: '屬一般通訊交易實體商品，7 天內可無條件解除契約退貨。' },
          { q: '網購刻有買家全名的客製化皮夾。', ans: '不適用（法定例外）', why: '依消費者要求所為之「客製化給付」，屬法定例外。' },
          { q: '已拆封的藍光電影光碟。', ans: '不適用（法定例外）', why: '「已拆封之影音商品或電腦軟體」可輕易複製，不適用 7 天猶豫期。' },
          { q: '訂購的國際來回航空機票。', ans: '不適用（法定例外）', why: '「國際航空客運服務」明列為不適用猶豫期之項目。' }
        ]
      },
      misconceptions: [
        { wrong: '定型化契約審閱期也是 7 天', right: '審閱期為「30 天內合理期間」，通訊／訪問交易猶豫期才是 7 天' }
      ],
      recap: [
        { q: '收到沒訂購的郵寄商品怎麼辦？', a: '屬現物要約，消費者免負保管義務' },
        { q: '網購生鮮蔬果適用 7 天退貨嗎？', a: '不適用（易腐敗・保存期限較短）' }
      ]
    },
    {
      id: 'five-flows',
      shortTitle: '五流總覽比較',
      title: '現代化商業「五流」流動圖',
      subtitle: '商流・物流・金流・資訊流・服務流之標的與機能',
      hot: true,
      diagram: {
        type: 'flowBand',
        lanes: [
          {
            label: '商流',
            tone: 'blue',
            sub: '發掘需求・移轉產權（非實體運貨）',
            nodes: [
              { title: '供應商／賣方', sub: '持有所有權', tone: 'blue', edge: '交易買賣' },
              { title: '所有權移轉', sub: '一般型（長廣）／選擇型（短窄）', tone: 'blue', edge: '移轉產權' },
              { title: '買方／消費者', sub: '取得所有權', tone: 'blue' }
            ]
          },
          {
            label: '物流',
            tone: 'green',
            sub: '核心＝運輸配送（不含研發・製造・銷售）',
            nodes: [
              { title: '工廠／產地', sub: '消費品／工業品物流', tone: 'green', edge: '倉儲・包裝' },
              { title: '物流中心', sub: '集貨・分類・流通加工', tone: 'green', edge: '運輸配送' },
              { title: '門市／顧客端', sub: '實體貨物送達', tone: 'green' }
            ]
          },
          {
            label: '金流',
            tone: 'amber',
            sub: '安全快速收付款項',
            nodes: [
              { title: '買方付款', sub: '傳統現金票據／現代卡與行動支付', tone: 'amber', edge: '清算結算' },
              { title: '金融／支付機構', sub: 'Debit ≠ Credit ≠ Charge', tone: 'amber', edge: '撥付貨款' },
              { title: '賣方收款', sub: '完成資金移轉', tone: 'amber' }
            ]
          },
          {
            label: '資訊流',
            tone: 'purple',
            sub: '蒐集分析數據・加速決策',
            nodes: [
              { title: '銷售與感測端', sub: '條碼・POS・RFID・NFC', tone: 'purple', edge: 'EDI／VAN' },
              { title: '數據交換分析', sub: 'VAN 為封閉式安全網・巨量資料', tone: 'purple', edge: '即時回饋' },
              { title: '庫存與決策端', sub: '補貨預測與行銷調整', tone: 'purple' }
            ]
          },
          {
            label: '服務流',
            tone: 'red',
            sub: '售前・售中・售後無形價值與 CRM',
            nodes: [
              { title: '售前諮詢', sub: '無形性・異質性', tone: 'red', edge: '履行承諾' },
              { title: '售中體驗', sub: '不可分割性（產消同步）', tone: 'red', edge: '維繫關係' },
              { title: '售後維繫', sub: '易逝性（無法儲存）', tone: 'red' }
            ]
          }
        ]
      },
      hook: '點完一份網購商品按下結帳，背後其實同時有「五條流動」在接力！',
      goals: ['分辨五流各自的流動標的', '理解「商流≠物流」的本質差異'],
      lab: { type: 'flowSim' },
      misconceptions: [
        { wrong: '商流就是把貨物運到店裡', right: '商流是「所有權移轉」；實體搬運才是物流' },
        { wrong: '物流範圍包含產品研發與工廠製造', right: '物流核心為運輸配送（含倉儲包裝），不含研發、製造與銷售' }
      ],
      recap: [
        { q: 'VAN（加值型網路）最大特色？', a: '封閉式安全網路，比開放網路穩定' },
        { q: '服務無法預先庫存是哪項特性？', a: '易逝性' }
      ]
    },
    {
      id: 'payment-tools',
      shortTitle: '金流工具比較',
      title: '現代金流支付工具全景 PK 表',
      subtitle: '簽帳金融卡・信用卡・簽帳卡與電子支付工具比較',
      mnemonic: 'Debit＝立刻扣款｜Credit＝有額度可循環｜Charge＝無額度須全繳',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '比較項目',
            cols: [
              { id: 'pre', label: '預付卡' },
              { id: 'atm', label: '金融卡' },
              { id: 'deb', label: '簽帳金融卡' },
              { id: 'crd', label: '信用卡' },
              { id: 'chg', label: '簽帳卡' }
            ],
            rows: [
              { label: '英文名稱', values: { pre: 'Prepaid Card', atm: 'ATM Card', deb: 'Debit Card', crd: 'Credit Card', chg: 'Charge Card' } },
              { label: '付款時機', values: { pre: { text: '先付款後消費', tone: 'green' }, atm: { text: '即時扣款', tone: 'blue' }, deb: { text: '即時扣款', tone: 'blue' }, crd: { text: '先消費後付款', tone: 'amber' }, chg: { text: '先消費後付款', tone: 'amber' } } },
              { label: '信用額度', values: { pre: '以儲值金為限', atm: '以帳戶餘額為限', deb: '以帳戶餘額為限', crd: { text: '有固定信用額度', tone: 'purple' }, chg: { text: '原則無固定上限', tone: 'red' } } },
              { label: '循環利息', values: { pre: '無', atm: '無', deb: '無', crd: { text: '✓ 可繳最低計循環息', tone: 'red' }, chg: { text: '✕ 到期須一次全繳', tone: 'green' } } },
              { label: '主要用途', values: { pre: '交通票證／禮券儲值', atm: '提款・轉帳・帳戶扣款', deb: '特約商店刷卡即扣', crd: '分期延付・資金調度', chg: '高額一次清償消費' } }
            ],
            note: '選擇支付工具六大考量：安全性、便利性、時效性、公開性（有公認憑證）、有效性（防偽）、財務性（可調度資金）。'
          }
        ]
      },
      hook: '帳戶只有 $1,000，卻刷了一筆 $1,200——哪幾張卡會當場失敗，哪張卡能過但要全額繳清？',
      goals: ['實測比較預付卡・Debit・Credit・Charge', '熟記支付工具六大考量因素'],
      lab: { type: 'paymentSim' },
      misconceptions: [
        { wrong: '簽帳金融卡（Debit）跟信用卡一樣可以先刷後付', right: 'Debit 是當下直接從存款帳戶扣款，不能透支也不計循環息' },
        { wrong: '簽帳卡（Charge）可以只繳最低應繳金額', right: 'Charge 原則無固定上限，但到期須一次全額繳清' }
      ],
      recap: [
        { q: '哪張卡有固定額度且可計循環息？', a: '信用卡（Credit Card）' },
        { q: '哪張卡先儲值再消費？', a: '預付卡（Prepaid Card）' }
      ]
    },
    {
      id: 'info-tools',
      shortTitle: '資訊流科技',
      title: '資訊流八大技術規格差異表',
      subtitle: '條碼・RFID・NFC・POS・EDI・VAN・CAPS 等自動化技術',
      mnemonic: 'RFID＝盤點/ETC（免對準批次）｜NFC＝極短距支付｜CAPS＝亮燈揀貨',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '技術工具',
            cols: [
              { id: 'how', label: '運作特性' },
              { id: 'dist', label: '接觸／距離' },
              { id: 'use', label: '核心效益與應用' }
            ],
            rows: [
              { label: '一維 / 二維條碼', values: { how: '光學黑白條紋 / QR 方陣', dist: '須視線對準掃描', use: '成本低；二維可存大量網址文字' } },
              { label: 'POS 系統', values: { how: '連結條碼機與電腦', dist: '櫃檯結帳節點', use: { text: '加速結帳・即時銷量統計', tone: 'blue' } } },
              { label: 'RFID', values: { how: '無線電波讀寫標籤', dist: { text: '免對準・可批次隔空', tone: 'green' }, use: '倉庫盤點、門禁、高速公路收費' } },
              { label: 'NFC', values: { how: '近場雙向無線通訊', dist: { text: '幾公分極短距', tone: 'purple' }, use: '安全性高・手機感應行動支付' } },
              { label: 'EDI', values: { how: '標準化電子表單交換', dist: '跨企業系統直連', use: '無紙化收發訂單・減少人為打錯' } },
              { label: 'VAN', values: { how: '電信業封閉式加值網', dist: '上下游網路結盟', use: { text: '比開放網路更穩定安全', tone: 'amber' } } },
              { label: 'CAPS', values: { how: '儲位裝設電子燈號', dist: '倉儲揀貨現場', use: '亮燈指引數量・免紙本快速揀貨' } },
              { label: '巨量資料', values: { how: '3Vs（大量/快速/多樣）', dist: '雲端分析運算', use: '挖掘消費趨勢・輔助行銷決策' } }
            ]
          }
        ]
      }
    },
    {
      id: 'service-tri',
      shortTitle: '服務三角形',
      title: '服務行銷三角形（全展開三邊＋四特性）',
      subtitle: '內部・外部・互動行銷關係與服務業四大特性',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'routes',
            title: '服務行銷三大互動路徑',
            routeData: {
              routes: [
                { title: '外部行銷', badge: '設定承諾', tone: 'blue', color: 'var(--link-0)', steps: [{ text: '公司' }, { text: '廣告／官網', key: true }, { text: '顧客' }], note: '透過價格、宣傳對顧客做出服務承諾。' },
                { title: '內部行銷', badge: '賦能員工', tone: 'amber', color: 'var(--warning)', steps: [{ text: '公司' }, { text: '培訓／激勵', key: true }, { text: '員工' }], note: '提升第一線履行服務承諾的能力與意願。' },
                { title: '互動行銷', badge: '履行承諾', tone: 'green', color: 'var(--success)', steps: [{ text: '員工' }, { text: '現場服務', key: true }, { text: '顧客' }], note: '直接決定顧客體驗與回購意願（含 CRM）。' }
              ]
            }
          },
          {
            kind: 'cards',
            title: '服務業四大固有特性',
            items: [
              { badge: '1', title: '無形性', desc: '購買前難以觸摸或試用實體。' },
              { badge: '2', title: '異質性', desc: '服務品質易因人員、時間與環境而異。' },
              { badge: '3', title: '不可分割性', desc: '服務的「提供」與「消費」同時發生。' },
              { badge: '4', title: '易逝性', desc: '空房或空機位無法儲存至隔天再賣。' }
            ]
          }
        ]
      }
    }
  ],

  pairs: [
    // u3-law（只考消保法規範）
    { id: 'c3-p01', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '定型化契約審閱期', b: '30 天以內合理時間' },
    { id: 'c3-p02', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '通訊／訪問交易猶豫期', b: '7 天內可無條件退貨' },
    { id: 'c3-p03', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '現物要約', b: '未同意寄送・免負保管義務' },
    { id: 'c3-p04', topicId: 'consumer-law', unit: 'u3-law', unitName: '消保法特種交易', a: '不適用 7 天猶豫期', b: '客製商品・生鮮・國際機票' },
    // u3-flows（只考商流與物流）
    { id: 'c3-p05', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '商流核心機能', b: '所有權移轉・發掘需求' },
    { id: 'c3-p06', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '物流核心機能', b: '實體運輸配送' },
    { id: 'c3-p07', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '選擇型商流', b: '通路短窄・重專業與售後' },
    { id: 'c3-p08', topicId: 'five-flows', unit: 'u3-flows', unitName: '商流與物流', a: '一般型商流', b: '通路長廣・多為日用品' },
    // u3-payment（只考金流支付工具與考量因素）
    { id: 'c3-p09', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '金融卡（ATM Card）', b: 'ATM 提款・帳戶轉帳' },
    { id: 'c3-p10', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '簽帳金融卡（Debit）', b: '直接自存款帳戶即時扣款' },
    { id: 'c3-p11', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '信用卡（Credit）', b: '有額度・可繳最低享循環息' },
    { id: 'c3-p12', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '簽帳卡（Charge）', b: '無固定額度・到期一次全繳' },
    { id: 'c3-p12b', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '預付卡（Prepaid）', b: '先儲值再消費' },
    { id: 'c3-p12c', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '電子錢包', b: '手機虛擬錢包綁卡或儲值' },
    { id: 'c3-p12d', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '公開性（支付考量）', b: '具公認憑證如發票匯款單' },
    { id: 'c3-p12e', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '有效性（支付考量）', b: '避免偽鈔偽票與不明卡片' },
    { id: 'c3-p12f', topicId: 'payment-tools', unit: 'u3-payment', unitName: '金流支付工具', a: '財務性（支付考量）', b: '具備理財或資金調度彈性' },
    // u3-info（只考資訊流科技）
    { id: 'c3-p13a', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: '一維條碼（Bar Code）', b: '黑白條紋・需對準光學掃描' },
    { id: 'c3-p13b', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: '二維條碼（QR Code）', b: '可儲存較多文字與網址連結' },
    { id: 'c3-p13', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'POS 系統', b: '結帳掃碼・即時統計分析' },
    { id: 'c3-p14', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'RFID 無線射頻辨識', b: '免對準批次盤點・ETC' },
    { id: 'c3-p15', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'NFC 近距離無線通訊', b: '幾公分感應・行動支付' },
    { id: 'c3-p16', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'CAPS 電子標籤系統', b: '倉庫亮燈輔助快速揀貨' },
    { id: 'c3-p17', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'EDI 電子資料交換', b: '企業間標準電子表單互通' },
    { id: 'c3-p18', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'VAN 加值型網路', b: '電信業者提供封閉安全網路' },
    { id: 'c3-p18b', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: '巨量資料 3Vs 特性', b: '大量・快速・多樣（3Vs）' },
    { id: 'c3-p18c', topicId: 'info-tools', unit: 'u3-info', unitName: '資訊流科技', a: 'VAN 相較網際網路', b: '封閉式架構穩定度較高' },
    // u3-service（只考服務行銷三角形）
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
    }
  ]
});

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
      title: '商業現代化措施與消保法關鍵規範',
      subtitle: '記住兩個必考數字：30 天審閱期、7 天猶豫期（及 7 類例外）。',
      hot: true,
      diagram: {
        type: 'grid',
        items: [
          { badge: '30 天內', title: '定型化契約審閱期', sub: '合理審閱時間', desc: '業者預先擬定之定型化契約，須給予消費者 30 天以內合理審閱期。', tags: ['預先擬定條款', '保障知情權'] },
          { badge: '7 天內', title: '通訊／訪問交易猶豫期', sub: '無條件退貨', desc: '網購（通訊交易）與未經邀約上門推銷（訪問交易）可於收貨後 7 天內無因退貨。', tags: ['免說明理由', '免負擔費用'] },
          { badge: '特種交易', title: '分期付款', sub: '先付頭期交付商品', desc: '約定支付頭期款後即交付商品，餘款分期繳納。', tags: ['特種交易之一'] },
          { badge: '特種交易', title: '現物要約', sub: '未同意逕行寄送', desc: '業者未經消費者同意直接寄來商品，消費者「不負保管義務」。', tags: ['無須主動退回', '免保管義務'] },
          { badge: '7 類例外', title: '不適用 7 天猶豫期', sub: '生鮮・客製・數位', desc: '易腐短效期、客製商品、報刊雜誌、已拆封影音軟體、數位內容、已拆封衛生用品、國際機票。', tags: ['鮮奶蔬果', '刻字印章', '電子書/串流', '已拆封內衣褲', '國際機票'] },
          { badge: '3C 產品', title: '資訊電子 3C', sub: '現代化常見品類', desc: '電腦（Computers）、消費性電子（Consumer Electronics）、通訊（Communications）。', tags: ['筆電', '電視音響', '手機'] }
        ]
      }
    },
    {
      id: 'five-flows',
      shortTitle: '五流總覽',
      title: '現代化商業「五流」彩色管線圖',
      subtitle: '點擊任一條色帶，立即掌握該流的定義與核心子機能。',
      hot: true,
      diagram: {
        type: 'pipeline5',
        lanes: [
          {
            title: '商流',
            sub: '所有權移轉',
            icon: 'store',
            color: 'var(--link-0)',
            desc: '重點在「交易談判與所有權移轉」，最核心的機能是發掘消費者需求。',
            nodes: [
              { badge: '長廣低價', title: '一般型商流', desc: '經多家批發零售，通路長而廣、單價較低（如日用品）。' },
              { badge: '短窄高價', title: '選擇型商流', desc: '篩選特定通路與專人解說，重售後服務（如精品家電）。' },
              { badge: '核心機能', title: '發掘顧客需求', desc: '並傳遞交易情報給上游、提供消費者商品資訊。' }
            ]
          },
          {
            title: '物流',
            sub: '實體物品移動',
            icon: 'truck',
            color: 'var(--link-1)',
            desc: '不含研發、製造與銷售；關鍵在於自動化與準確配送。',
            nodes: [
              { badge: '核心機能', title: '運輸配送', desc: '縮短地域距離限制，加速實體貨物流通效率。' },
              { badge: '六機能', title: '裝卸・倉儲・加工包裝', desc: '堆高機搬運、倉庫保管、貼中文標示與分裝保護。' },
              { badge: '類型二分', title: '消費品 vs 工業品', desc: '民生宅配屬消費品物流；工廠原料搬運屬工業品物流。' }
            ]
          },
          {
            title: '金流',
            sub: '資金款項流動',
            icon: 'card',
            color: 'var(--link-2)',
            desc: '從現金票據的傳統金流，演進到即時便利的卡片與行動支付。',
            nodes: [
              { badge: '即時扣款', title: '簽帳金融卡（Debit）', desc: '直接自存款帳戶扣款，不可透支。' },
              { badge: '延遲付款', title: '信用卡（Credit）', desc: '有信用額度，可全繳或付循環息。' },
              { badge: '無額度・全繳', title: '簽帳卡（Charge）', desc: '無固定額度限制，但到期須全額一次付清。' }
            ]
          },
          {
            title: '資訊流',
            sub: '數據情報交換',
            icon: 'cpu',
            color: 'var(--link-4)',
            desc: '貫穿整條供應鏈的數據神經系統，降低錯誤並輔助決策。',
            nodes: [
              { badge: '資料收集', title: '條碼 & POS', desc: '結帳掃碼即時彙整銷量，加速結帳並輔助訂貨決策。' },
              { badge: '無線辨識', title: 'RFID & NFC', desc: 'RFID 適合盤點/ETC 感應；NFC 極短距用於手機感應支付。' },
              { badge: '供應鏈系統', title: 'EDI / VAN / CAPS', desc: '電子資料交換、加值型網路、電子標籤輔助揀貨。' }
            ]
          },
          {
            title: '服務流',
            sub: '無形顧客價值',
            icon: 'users',
            color: 'var(--link-3)',
            desc: '橫跨售前諮詢、售中協助與售後維修，創造差異化體驗。',
            nodes: [
              { badge: '特性', title: '無形・異質・不可分・易逝', desc: '難以觸摸、每次品質不同、生產消費同步且不可儲存。' },
              { badge: '銷售階段', title: '售前／售中／售後', desc: '預約諮詢 → 導購體驗 → 保固退換與滿意追蹤。' },
              { badge: '關係管理', title: 'CRM 顧客關係管理', desc: '分析顧客消費紀錄，建立長期忠誠度與回購率。' }
            ]
          }
        ]
      }
    },
    {
      id: 'payment-tools',
      shortTitle: '金流工具',
      title: '現代金流工具光譜尺規',
      subtitle: '由左到右：從「先有錢即時扣款」過渡到「先消費延後付款」。',
      mnemonic: 'Debit＝立刻扣款｜Credit＝有額度可循環｜Charge＝無額度須全繳',
      hot: true,
      diagram: {
        type: 'spectrum',
        leftEnd: '先有錢／即時扣款',
        rightEnd: '先消費／延後付款',
        items: [
          { badge: '預付型', title: '預付卡', sub: '先儲值再扣', desc: '先將現金存入卡片或電子票證再扣款消費，不需信用審查。', tags: ['交通票證', '禮物卡'] },
          { badge: 'ATM Card', title: '金融卡', sub: '提款／轉帳', desc: '供存款人於 ATM 提領現金與轉帳；連結特約商店亦可直接扣款。', tags: ['帳戶餘額為限'] },
          { badge: 'Debit', title: '簽帳金融卡', sub: '刷卡即時扣', desc: '可於 VISA 等特約商店刷卡，金額「立刻」從存款帳戶扣除。', tags: ['不可透支', '即時扣款'] },
          { badge: '行動支付', title: '電子錢包', sub: '綁定或儲值', desc: '透過手機 App 虛擬錢包感應或掃碼付款，須留意安全性與便利性。', tags: ['NFC 感應', '掃碼支付'] },
          { badge: 'Credit', title: '信用卡', sub: '有額度可循環', desc: '先消費後付款，有信用額度限制，可繳最低應繳（餘額計循環利息）。', tags: ['延後付款', '信用額度'] },
          { badge: 'Charge', title: '簽帳卡', sub: '無額度須全繳', desc: '先消費後付款，原則無固定額度限制，但繳款日必須「一次付清」。', tags: ['無循環息', '例：美國運通'] }
        ]
      }
    },
    {
      id: 'info-tools',
      shortTitle: '資訊流科技',
      title: '資訊流八大關鍵技術心智圖',
      subtitle: '以「資訊流」為中心放射展開八大工具，點擊外圍節點確認用途。',
      mnemonic: 'RFID＝盤點/ETC（免對準批次）｜NFC＝極短距支付｜CAPS＝亮燈揀貨',
      hot: true,
      diagram: {
        type: 'radial',
        centerTitle: '資訊流',
        centerSub: '八大關鍵技術',
        items: [
          { badge: 'Bar Code', short: '條碼', title: '條碼（一維／二維）', desc: '一維記錄商品編號；二維（QR）可存更多資訊與網址，須對準光學掃描。', tags: ['成本低', '需對準'] },
          { badge: 'POS', short: 'POS 系統', title: '銷售時點情報系統', desc: '連結條碼機與電腦，提高結帳正確率，並即時統計熱銷品輔助決策。', tags: ['減少舞弊', '銷量分析'] },
          { badge: 'EDI', short: 'EDI 資料交換', title: '電子資料交換', desc: '讓上下游企業電腦以標準化電子表單自動收發訂單，減少紙本與錯誤。', tags: ['無紙化', '格式標準化'] },
          { badge: 'RFID', short: 'RFID', title: '無線射頻辨識', desc: '免對準即可隔空讀寫多筆標籤，廣泛用於倉庫盤點、門禁與高速公路 ETC。', tags: ['批次讀取', 'ETC / 盤點'] },
          { badge: 'NFC', short: 'NFC', title: '近距離無線通訊', desc: '距離極短（幾公分內），安全性較高，常見於手機感應支付與資料配對。', tags: ['極短距離', '雙向通訊'] },
          { badge: 'VAN', short: 'VAN 加值網', title: '加值型網路系統', desc: '整合網路與資料處理服務，讓供應鏈上下游快速交流庫存與訂單情報。', tags: ['資訊結盟', '省人力'] },
          { badge: 'CAPS', short: 'CAPS 揀貨', title: '電子標籤輔助揀貨', desc: '倉庫儲位裝設電子燈號顯示數量，簡化人工揀貨流程、大幅提高正確率。', tags: ['無紙化揀貨', '燈號指引'] },
          { badge: 'Big Data', short: '巨量資料', title: '巨量資料分析', desc: '運用電腦演算法剖析大量交易與行為資料，發掘潛在偏好。', tags: ['精準行銷', '決策支援'] }
        ]
      }
    },
    {
      id: 'service-tri',
      shortTitle: '服務三角形',
      title: '服務行銷三角形與四大特性',
      subtitle: '把公司、員工、顧客三個角連起來，才算完成完整的服務承諾。',
      diagram: {
        type: 'triangle',
        center: '服務承諾',
        edges: ['內部行銷', '外部行銷', '互動行銷'],
        items: [
          {
            short: '公司（管理層）',
            title: '外部行銷（公司 → 顧客）',
            badge: '設定承諾',
            desc: '透過廣告、價格與官網資訊對顧客做出服務承諾。',
            tags: ['例：保證 30 分鐘送達']
          },
          {
            short: '員工（第一線）',
            title: '內部行銷（公司 → 員工）',
            badge: '賦能員工',
            desc: '透過訓練、福利與制度提升員工履行服務承諾的能力與意願。',
            tags: ['例：教育訓練與獎金']
          },
          {
            short: '顧客（服務體驗）',
            title: '互動行銷（員工 → 顧客）',
            badge: '履行承諾',
            desc: '第一線員工面對顧客提供服務，直接決定顧客感受與滿意度。',
            tags: ['例：親切結帳與售後排除']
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

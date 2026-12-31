/* CH2 企業家精神與創業 — 圖解資料 + 原創短詞配對池 */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch02',
  shortTitle: 'CH2',
  title: '企業家精神與創業',
  icon: 'spark',
  weight: '11.5%',
  color: 'var(--ch2)',
  softColor: 'var(--ch2-soft)',
  summary: '企業家特質、創業模式與風險、保險與危機處理、SWOT 策略矩陣。',
  highlights: ['創業風險', '企業保險', '危機三階段', 'SWOT 矩陣'],

  topics: [
    {
      id: 'entrepreneur',
      shortTitle: '特質與角色',
      title: '企業家特質 VS 組織角色',
      subtitle: '左右 PK 對照，快速分清「內在特質」與「對外對內扮演的功能角色」。',
      diagram: {
        type: 'versus',
        left: {
          title: '五大特質（個性）',
          badge: '內在特質',
          tone: 'good',
          items: [
            { label: '自主性', value: '獨立判斷・掌握決定權' },
            { label: '預警性（前瞻性）', value: '提前察覺趨勢變化' },
            { label: '競爭積極性', value: '主動搶占市場先機' },
            { label: '風險承擔性', value: '面對不確定・勇於負責' },
            { label: '創新性', value: '推出新點子與新模式' }
          ]
        },
        right: {
          title: '五大角色（職責）',
          badge: '扮演功能',
          items: [
            { label: '決策者（仲裁者）', value: '拍板方向・化解歧見' },
            { label: '公益者', value: '回饋社會與環境' },
            { label: '人際關係維繫者', value: '聯絡・協商夥伴關係' },
            { label: '資訊傳遞者', value: '內外溝通政策與情報' },
            { label: '資源整合者', value: '統籌資金、人才與技術' }
          ]
        }
      }
    },
    {
      id: 'startup-modes',
      shortTitle: '創業模式',
      title: '常見自行創業模式與網路經濟',
      subtitle: 'SOHO 類型、斜槓、宅經濟與自媒體變現方式速覽。',
      diagram: {
        type: 'grid',
        items: [
          { badge: 'SOHO', title: '家庭辦公室（SOHO）', sub: '自宅獨立接案', desc: '依型態可分創業型、自雇型、兼差型、在職型（遠端受僱）。', tags: ['低租金', '時間彈性'] },
          { badge: '斜槓', title: '斜槓族（Slasher）', sub: '多重身分並行', desc: '同時擁有兩項以上專業職務與收入來源，以「／」連結角色。', tags: ['多元技能', '多重收入'] },
          { badge: '趨勢', title: '宅經濟', sub: '居家消費與接案', desc: '一指在家工作創收，二指因應居家潮流帶動外送、網購與串流商機。', tags: ['居家辦公', '外送商機'] },
          { badge: '網路開業', title: '網紅 / YouTuber', sub: '影音內容創作者', desc: '經營社群影響力與流量，透過品牌合作、廣告分潤變現。', tags: ['影音流量', '社群影響力'] },
          { badge: '網路開業', title: 'Podcaster（播客）', sub: '聲音節目創作者', desc: '透過串流平台發布音頻節目，適合通勤或深度收聽族群。', tags: ['聲音經濟', '訂閱/業配'] },
          { badge: '變現名詞', title: '業配 / 抖內（Donate）', sub: '廠商合作與贊助', desc: '業配為「業務配合」置入行銷；抖內為觀眾自願打賞贊助創作者。', tags: ['業配=廠商付費', '抖內=觀眾贊助'] }
        ]
      }
    },
    {
      id: 'risks',
      shortTitle: '創業風險',
      title: '創業風險內外雙環圖',
      subtitle: '超高頻重點！用同心雙環一眼區分「無法直控的外部環境」與「可改善的內部因素」。',
      mnemonic: '外部不可控（市場・法律・災害）／內部可管理改善（經營・資金・合夥）',
      hot: true,
      diagram: {
        type: 'rings',
        outerLabel: '外部風險（外在環境引起）',
        innerLabel: '內部風險（自身引起）',
        outerItems: [
          { title: '市場風險', sub: '景氣波動・競爭飽和', desc: '因市場需求轉變、景氣衰退、政治變動或競爭者湧入導致營收下滑。', tags: ['景氣循環', '市場飽和'] },
          { title: '法律風險', sub: '法規政策突然變動', desc: '政府政策與法規修訂或企業未能符合新規範所帶來的衝擊。', tags: ['環保新規', '法規修訂'] },
          { title: '災害風險', sub: '天災・疫病・火災', desc: '颱風、地震、火災、交通意外或傳染病造成營運中斷。', tags: ['不可抗力', '職災人禍'] }
        ],
        innerItems: [
          { title: '經營風險', sub: '管理不善・策略失誤', desc: '研發技術不足、人力管理不當、錯估需求或行銷失靈。', tags: ['策略因素', '人才流失'] },
          { title: '資金風險', sub: '現金周轉不靈', desc: '資金調度不當、現金準備不足或資產配置失衡。', tags: ['財務調度', '周轉失靈'] },
          { title: '合夥風險', sub: '理念不合而拆夥', desc: '創辦團隊間意見分歧、權責不清導致拆夥停業。', tags: ['團隊風險', '權責溝通'] }
        ]
      }
    },
    {
      id: 'insurance',
      shortTitle: '企業保險',
      title: '保險關係人與企業保險分類',
      subtitle: '先搞懂保險三大類型，再分辨誰簽約、誰受保障、誰領錢。',
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '四大關係人',
            summary: '一份保險契約中各方的角色分工。',
            children: [
              { badge: '收保費・理賠', title: '保險人', sub: '保險公司／勞保局', desc: '承擔風險並於事故發生時負責賠償的一方。', tags: ['例：產險公司', '勞保為勞保局'] },
              { badge: '簽約・繳保費', title: '要保人', sub: '申請訂約者', desc: '向保險公司提出投保並負有繳交保費義務的人。', tags: ['繳費義務'] },
              { badge: '受保障對象', title: '被保險人', sub: '標的之主體', desc: '保險事故發生在誰身上就以誰為被保險人。', tags: ['風險承載對象'] },
              { badge: '領取保險金', title: '受益人', sub: '指定受領者', desc: '於保險事故發生後享有賠償金請求權的人。', tags: ['請求理賠'] }
            ]
          },
          {
            label: '主要保險分類',
            summary: '企業常透過投保將潛在損失轉嫁給保險人。',
            children: [
              { badge: '物與責任', title: '財產保險', sub: '火險・責任險', desc: '保障廠房設備毀損、貨物運輸損失或對第三人賠償責任。', tags: ['火災保險', '公共意外責任險'] },
              { badge: '生命與健康', title: '人身保險', sub: '壽險・醫療・意外', desc: '保障員工或個人之傷病、失能、醫療與死亡給付。', tags: ['勞工保險', '團體醫療險'] },
              { badge: '企業視角', title: '企業保險核心功能', sub: '分散風險・維持營運', desc: '以可預期的保費成本，換取意外重創後的財務復原保障。', tags: ['降低衝擊', '保障債權'] }
            ]
          }
        ]
      }
    },
    {
      id: 'crisis',
      shortTitle: '危機處理',
      title: '危機處理三階段時間軸',
      subtitle: '區分「潛伏期事前準備」、「爆發期即時處置」與「善後期檢討改善」。',
      hot: true,
      diagram: {
        type: 'timeline',
        items: [
          {
            step: '前',
            title: '潛伏期（發生前）',
            sub: '預防與演練',
            desc: '建立預警機制、擬定標準作業流程（SOP）並定期進行危機處理演練。',
            example: '餐廳定期演練火警疏散與食安通報流程。',
            tags: ['預先擬定 SOP', '危機演練', '風險預警']
          },
          {
            step: '中',
            title: '爆發與處置期（發生時）',
            sub: '即時止血',
            desc: '立即啟動應變小組、誠實對外說明事實、優先保護人身安全與控制損害擴大。',
            example: '產品異常立即公告下架並啟動退換貨窗口。',
            tags: ['啟動應變機制', '誠信溝通', '控制損害']
          },
          {
            step: '後',
            title: '善後期（發生後）',
            sub: '檢討與修復',
            desc: '記取教訓檢討成因、修訂流程防止再犯，並積極重建品牌信譽與顧客信任。',
            example: '事後全面更換檢測設備並公開改善報告。',
            tags: ['記取教訓', '制度改善', '重建形象']
          }
        ]
      }
    },
    {
      id: 'swot',
      shortTitle: 'SWOT 矩陣',
      title: '互動式 SWOT 交叉策略矩陣',
      subtitle: '統測年年必考！點擊四格查看對應策略與原創短例。',
      mnemonic: 'SO 增・WO 扭・ST 多・WT 防（內 S/W × 外 O/T）',
      hot: true,
      diagram: {
        type: 'matrix2x2',
        corner: '外在 \\ 內在',
        colLabels: ['優勢（S）內部有利', '劣勢（W）內部不利'],
        rowLabels: ['機會（O）外在有利', '威脅（T）外在不利'],
        cells: [
          {
            badge: 'SO 策略',
            title: '增長性策略',
            sub: '優勢 + 機會',
            desc: '內外條件皆佳，應擴大投資、開發新市場或乘勝追擊拓展商機。',
            example: '研發實力強的運動品牌搭上健康熱潮，擴大推出智慧機能系列。',
            tags: ['積極進攻', '擴大產能', '拓展商機']
          },
          {
            badge: 'WO 策略',
            title: '扭轉性策略',
            sub: '劣勢 + 機會',
            desc: '外有好機會但自身有短板，應透過策略聯盟、補強弱點或調整模式掌握機會。',
            example: '缺實體通路的新創茶飲品牌搭上網購趨勢，與超商結盟上架。',
            tags: ['補強不足', '尋求結盟', '調整模式']
          },
          {
            badge: 'ST 策略',
            title: '多元化策略',
            sub: '優勢 + 威脅',
            desc: '本身底子厚但外在競爭激烈，應善用強項跨入新領域以分散風險。',
            example: '具強大製造能力的傳統筆電廠面臨市場萎縮，跨足電動車零組件。',
            tags: ['分散風險', '開拓新領域', '善用強項']
          },
          {
            badge: 'WT 策略',
            title: '防禦性策略',
            sub: '劣勢 + 威脅',
            desc: '內外交迫時應採保守緊縮，降低成本、縮減規模或淘汰虧損部門以止血。',
            example: '客流下降且租金負擔過重的連鎖店，先關閉虧損分店保住現金流。',
            tags: ['保守止血', '縮減規模', '守住基本盤']
          }
        ]
      }
    }
  ],

  pairs: [
    // u2-entrepreneur（只考企業家特質與角色）
    { id: 'c2-p01', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '自主性（特質）', b: '獨立決策・掌握主導權' },
    { id: 'c2-p02', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '預警性（前瞻性）', b: '提前察覺市場變化趨勢' },
    { id: 'c2-p03', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '資源整合者（角色）', b: '統籌資金、人力與技術' },
    { id: 'c2-p03b', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '決策者（仲裁者）', b: '拍板方向・化解歧見' },
    // u2-startup（完整涵蓋 SOHO 四性質、四型態與網路開業）
    { id: 'c2-p04a', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '創意型 SOHO', b: '圖文設計・影音與音樂創作' },
    { id: 'c2-p04b', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '資訊型 SOHO', b: '軟體開發・網頁與網管維護' },
    { id: 'c2-p04c', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '諮詢型 SOHO', b: '管理顧問・心理諮詢・代書' },
    { id: 'c2-p04d', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '業務型 SOHO', b: '保險・房仲・商品銷售推廣' },
    { id: 'c2-p04e', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '創業型 SOHO', b: '自行創業並聘雇少數員工' },
    { id: 'c2-p04f', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '自雇型 SOHO', b: '未聘員工・身兼老闆與夥計' },
    { id: 'c2-p04g', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '兼差型 SOHO', b: '有正職・下班時間另外接案' },
    { id: 'c2-p04h', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '在職型 SOHO', b: '受僱公司・遠端連網在家工作' },
    { id: 'c2-p04', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '斜槓族（Slasher）', b: '同時具備多重專業身分' },
    { id: 'c2-p04i', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '自由工作者（Freelancer）', b: '無固定雇主・彈性接案' },
    { id: 'c2-p04j', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '宅經濟', b: '居家工作與居家消費衍生商機' },
    { id: 'c2-p05', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '業配', b: '廠商付費的業務配合置入' },
    { id: 'c2-p06', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '抖內（Donate）', b: '觀眾自願打賞贊助創作者' },
    { id: 'c2-p06b', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: 'KOL（意見領袖）', b: '網路上具影響力的指標人物' },
    { id: 'c2-p07', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: 'Podcaster（播客）', b: '網路聲音廣播節目創作者' },
    { id: 'c2-p07b', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '架設電商平台收入', b: '成交手續費・廣告・管理費' },
    { id: 'c2-p07c', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '入口網站收入來源', b: '以刊登廠商廣告費為主' },
    { id: 'c2-p07d', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '拍賣賣家收入來源', b: '以銷售商品的銷貨收入為主' },
    // u2-risks（只考創業風險）
    { id: 'c2-p08', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '市場風險（外部）', b: '景氣變差・競爭者湧入' },
    { id: 'c2-p09', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '法律風險（外部）', b: '政策法規突然修改' },
    { id: 'c2-p10', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '災害風險（外部）', b: '颱風地震或疫病停擺' },
    { id: 'c2-p11', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '經營風險（內部）', b: '管理不佳或策略失誤' },
    { id: 'c2-p12', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '資金風險（內部）', b: '現金周轉不靈' },
    { id: 'c2-p13', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '合夥風險（內部）', b: '創辦團隊理念不合拆夥' },
    // u2-insurance（只考保險關係人）
    { id: 'c2-p14', topicId: 'insurance', unit: 'u2-insurance', unitName: '保險四大關係人', a: '要保人', b: '簽約投保並繳交保費者' },
    { id: 'c2-p15', topicId: 'insurance', unit: 'u2-insurance', unitName: '保險四大關係人', a: '受益人', b: '事故後有權領取保險金者' },
    { id: 'c2-p16', topicId: 'insurance', unit: 'u2-insurance', unitName: '保險四大關係人', a: '被保險人', b: '風險事故發生之受保障主體' },
    { id: 'c2-p16b', topicId: 'insurance', unit: 'u2-insurance', unitName: '保險四大關係人', a: '保險人', b: '承擔風險並負責理賠者' },
    // u2-crisis（只考危機處理三階段）
    { id: 'c2-p17', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機潛伏期（發生前）', b: '擬定 SOP・事先進行演練' },
    { id: 'c2-p18', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機爆發期（發生時）', b: '立即啟動應變小組通知' },
    { id: 'c2-p18b', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機處置期（發生時）', b: '誠實說明・控制損害擴大' },
    { id: 'c2-p19', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機善後期（發生後）', b: '檢討成因・重建品牌信譽' },
    // u2-swot（只考 SWOT 策略）
    { id: 'c2-p20', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：SO 策略', b: '增長性（擴大優勢搶機會）' },
    { id: 'c2-p21', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：WO 策略', b: '扭轉性（補強短板搭機會）' },
    { id: 'c2-p22', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：ST 策略', b: '多元化（強項分散外在威脅）' },
    { id: 'c2-p23', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：WT 策略', b: '防禦性（縮減規模度過危機）' }
  ],

  chains: [
    { id: 'c2-ch01', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '同業搶開致飽和', b: '市場風險', c: '外部風險（外在環境）' },
    { id: 'c2-ch02', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '現金不足付貨款', b: '資金風險', c: '內部風險（財務控管）' },
    { id: 'c2-ch03', topicId: 'risks', unit: 'u2-risks', unitName: '創業風險（外/內）', a: '好友意見歧異拆夥', b: '合夥風險', c: '內部風險（團隊溝通）' },
    { id: 'c2-ch04', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: '優勢(S) + 機會(O)', b: 'SO 增長性策略', c: '擴大投資拓商機' },
    { id: 'c2-ch05', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: '劣勢(W) + 機會(O)', b: 'WO 扭轉性策略', c: '策略聯盟補短板' },
    { id: 'c2-ch06', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: '優勢(S) + 威脅(T)', b: 'ST 多元化策略', c: '跨入新領域避險' },
    { id: 'c2-ch07', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: '劣勢(W) + 威脅(T)', b: 'WT 防禦性策略', c: '關店縮編減損失' }
  ],

  sorts: [
    {
      id: 'c2-s01',
      topicId: 'risks',
      unit: 'u2-risks',
      unitName: '創業風險（外/內）',
      title: '創業風險：外部 vs 內部',
      buckets: ['外部風險（外在環境）', '內部風險（自身管理）'],
      items: [
        { text: '同業瘋狂展店導致飽和', bucket: '外部風險（外在環境）' },
        { text: '環保法規突然大幅修改', bucket: '外部風險（外在環境）' },
        { text: '強震與颱風造成停業', bucket: '外部風險（外在環境）' },
        { text: '現金周轉不足付貨款', bucket: '內部風險（自身管理）' },
        { text: '合夥人理念歧異拆夥', bucket: '內部風險（自身管理）' },
        { text: '管理不善致員工集體離職', bucket: '內部風險（自身管理）' }
      ]
    },
    {
      id: 'c2-s02',
      topicId: 'swot',
      unit: 'u2-swot',
      unitName: 'SWOT 交叉策略',
      title: 'SWOT 四象限因素歸類',
      buckets: ['S 優勢（內利）', 'W 劣勢（內弊）', 'O 機會（外利）', 'T 威脅（外弊）'],
      items: [
        { text: '擁有獨家專利技術', bucket: 'S 優勢（內利）' },
        { text: '設備老舊、資金短缺', bucket: 'W 劣勢（內弊）' },
        { text: '政府補助新興產業', bucket: 'O 機會（外利）' },
        { text: '替代品大量出現', bucket: 'T 威脅（外弊）' },
        { text: '品牌形象佳、行銷強', bucket: 'S 優勢（內利）' },
        { text: '新競爭者低價搶市', bucket: 'T 威脅（外弊）' }
      ]
    },
    {
      id: 'c2-s03',
      topicId: 'entrepreneur',
      unit: 'u2-entrepreneur',
      unitName: '企業家特質與角色',
      title: '企業家：人格特質 vs 組織角色',
      buckets: ['人格特質（個性）', '組織角色（功能）'],
      items: [
        { text: '自主性', bucket: '人格特質（個性）' },
        { text: '預警性（前瞻性）', bucket: '人格特質（個性）' },
        { text: '風險承擔性', bucket: '人格特質（個性）' },
        { text: '決策者（仲裁者）', bucket: '組織角色（功能）' },
        { text: '資源整合者', bucket: '組織角色（功能）' },
        { text: '人際關係維繫者', bucket: '組織角色（功能）' }
      ]
    },
    {
      id: 'c2-s04',
      topicId: 'crisis',
      unit: 'u2-crisis',
      unitName: '危機處理三階段',
      title: '危機處理行動歸隊',
      buckets: ['潛伏期（發生前）', '爆發處置期（發生時）', '善後期（發生後）'],
      items: [
        { text: '事先擬定標準流程 SOP', bucket: '潛伏期（發生前）' },
        { text: '定期舉辦防災應變演練', bucket: '潛伏期（發生前）' },
        { text: '立即下架問題商品止血', bucket: '爆發處置期（發生時）' },
        { text: '誠實對外召開說明會', bucket: '爆發處置期（發生時）' },
        { text: '檢討成因修訂內部制度', bucket: '善後期（發生後）' },
        { text: '公開改善報告重建信譽', bucket: '善後期（發生後）' }
      ]
    },
    {
      id: 'c2-s05',
      topicId: 'startup-modes',
      unit: 'u2-startup',
      unitName: 'SOHO 與網路開業',
      title: 'SOHO 工作性質四大分類歸隊',
      buckets: ['創意型', '資訊型', '諮詢型', '業務型'],
      items: [
        { text: '插畫與影音剪輯接案', bucket: '創意型' },
        { text: '品牌視覺與音樂創作', bucket: '創意型' },
        { text: 'App 開發與網頁設計', bucket: '資訊型' },
        { text: '電腦維修與網管維護', bucket: '資訊型' },
        { text: '心理諮商與企業顧問', bucket: '諮詢型' },
        { text: '保險與房仲業務推廣', bucket: '業務型' }
      ]
    },
    {
      id: 'c2-s06',
      topicId: 'startup-modes',
      unit: 'u2-startup',
      unitName: 'SOHO 與網路開業',
      title: 'SOHO 工作型態（自主程度）歸隊',
      buckets: ['創業型（有聘人）', '自雇型（一人老闆）', '兼差型（下班接案）', '在職型（遠端受僱）'],
      items: [
        { text: '開事務所並聘 3 位助理', bucket: '創業型（有聘人）' },
        { text: '獨立接案無雇用員工', bucket: '自雇型（一人老闆）' },
        { text: '白天上班晚上剪片賺外快', bucket: '兼差型（下班接案）' },
        { text: '正職員工線上打卡在家辦公', bucket: '在職型（遠端受僱）' },
        { text: '一人工作室自負盈虧', bucket: '自雇型（一人老闆）' },
        { text: '小團隊創辦工作室聘 2 人', bucket: '創業型（有聘人）' }
      ]
    }
  ]
});

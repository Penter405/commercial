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
      title: '企業家精神：五大特質 VS 五大角色 & 社會貢獻',
      subtitle: '左右並列一眼分清「創業者本身的個性特質」與「對組織／社會扮演的功能角色」。',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '五大特質 vs 五大角色對照表',
            badge: '內在個性 vs 功能職責',
            table: {
              rowHead: '維度',
              cols: [
                { id: 'trait', label: '人格特質（個性）' },
                { id: 'role', label: '組織角色（功能）' }
              ],
              rows: [
                { label: '1', values: { trait: { text: '自主性（獨立掌握決定權）', tone: 'blue' }, role: { text: '決策者／仲裁者（拍板方向・化解歧見）', tone: 'green' } } },
                { label: '2', values: { trait: { text: '預警性／前瞻性（提前察覺變化）', tone: 'blue' }, role: { text: '資源整合者（統籌資金人力技術）', tone: 'green' } } },
                { label: '3', values: { trait: { text: '競爭積極性（主動搶先機）', tone: 'blue' }, role: { text: '資訊傳遞者（內外溝通政策情報）', tone: 'green' } } },
                { label: '4', values: { trait: { text: '風險承擔性（面對不確定負責）', tone: 'blue' }, role: { text: '人際關係維繫者（聯絡協商夥伴）', tone: 'green' } } },
                { label: '5', values: { trait: { text: '創新性（新點子・新模式）', tone: 'blue' }, role: { text: '公益者（回饋社會與環境）', tone: 'green' } } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '企業家對社會的三大貢獻',
            items: [
              { badge: '商品服務', title: '提升生活品質', desc: '生產優良產品、提供便利優質服務。' },
              { badge: '就業安定', title: '創造就業機會', desc: '提供工作崗位，促進社會穩定與家庭所得。' },
              { badge: '經濟發展', title: '貢獻稅收與競爭力', desc: '帶動產業創新並增加政府稅收。' }
            ]
          }
        ]
      }
    },
    {
      id: 'startup-modes',
      shortTitle: 'SOHO 與網路開業',
      title: 'SOHO 雙維度分類表 & 網路開業收入模式全景',
      subtitle: '直接把「工作性質 4 類」、「自主程度 4 類」與「網路開業賺什麼錢」全部攤開！',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            title: '表一：SOHO 族兩種分類方式一次看',
            badge: '雙軸區分',
            rowHead: '依工作性質',
            cols: [
              { id: 'focus', label: '核心內容' },
              { id: 'ex', label: '原創短例' },
              { id: 'auto', label: '對應自主程度類型' },
              { id: 'autoDesc', label: '僱傭／聘人特徵' }
            ],
            rows: [
              { label: '創意型', values: { focus: { text: '設計・創作發想', tone: 'purple' }, ex: '插畫・剪輯・配樂', auto: '創業型 SOHO', autoDesc: '自行開業・有聘少數員工' } },
              { label: '資訊型', values: { focus: { text: '程式・網站維運', tone: 'blue' }, ex: 'App 開發・系統維護', auto: '自雇型 SOHO', autoDesc: '一人工作室・未聘員工' } },
              { label: '諮詢型', values: { focus: { text: '專業知識顧問', tone: 'green' }, ex: '管理顧問・心理諮詢', auto: '兼差型 SOHO', autoDesc: '另有正職・下班時間接案' } },
              { label: '業務型', values: { focus: { text: '產品推廣銷售', tone: 'amber' }, ex: '保險規劃・仲介推廣', auto: '在職型 SOHO', autoDesc: '受僱公司・遠端在家辦公' } }
            ],
            note: '延伸名詞：自由工作者（無固定雇主、彈性接案）／斜槓族（同時擁有兩項以上專業身分）／宅經濟（居家接案與居家消費衍生商機）。'
          },
          {
            title: '表二：網路開業常見型態與收入來源比較',
            badge: '平台方 vs 經營者',
            rowHead: '開業型態',
            cols: [
              { id: 'role', label: '扮演角色' },
              { id: 'rev', label: '主要收入來源' },
              { id: 'ex', label: '概念說明' }
            ],
            rows: [
              { label: '入口網站', values: { role: '平台方', rev: { text: '廠商廣告費', tone: 'blue' }, ex: '提供搜尋與資訊吸引廣告投放' } },
              { label: '電商平台架設', values: { role: '平台方', rev: { text: '成交手續費・廣告・管理費', tone: 'purple' }, ex: '提供店家開店與交易系統' } },
              { label: '自設網路商店', values: { role: '賣家／品牌', rev: { text: '銷貨收入', tone: 'green' }, ex: '直接銷售自有或選品商品' } },
              { label: '拍賣賣家', values: { role: '賣家', rev: { text: '銷貨收入', tone: 'green' }, ex: '於拍賣平台競標或直購販售' } },
              { label: '影音／直播／播客', values: { role: '創作者（KOL）', rev: { text: '廣告分潤・業配・觀眾贊助（抖內）', tone: 'amber' }, ex: '業配＝廠商付費；抖內＝觀眾打賞' } }
            ]
          }
        ]
      }
    },
    {
      id: 'risks',
      shortTitle: '創業風險',
      title: '創業風險內外差異表 & 雙環總覽',
      subtitle: '直接分清「無法直控的外部環境」與「可透過管理改善的內部因素」。',
      mnemonic: '外部不可控（市場・法律・災害）／內部可管理改善（經營・資金・合夥）',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '風險類型',
            cols: [
              { id: 'side', label: '內／外部' },
              { id: 'cause', label: '主要成因' },
              { id: 'ex', label: '原創情境' },
              { id: 'ctrl', label: '企業可控度' }
            ],
            rows: [
              { label: '市場風險', values: { side: { text: '外部風險', tone: 'red' }, cause: '景氣波動・需求改變・競爭飽和', ex: '同業大量湧入造成價格戰', ctrl: { text: '低（需順勢應變）', tone: 'amber' } } },
              { label: '法律風險', values: { side: { text: '外部風險', tone: 'red' }, cause: '政策與法規修正', ex: '環保新規要求全面更換包材', ctrl: { text: '低（須合規調整）', tone: 'amber' } } },
              { label: '災害風險', values: { side: { text: '外部風險', tone: 'red' }, cause: '天災・疫病・火災・職災', ex: '颱風地震導致物流停擺', ctrl: { text: '低（可投保轉嫁）', tone: 'amber' } } },
              { label: '經營風險', values: { side: { text: '內部風險', tone: 'blue' }, cause: '管理不善・技術不足・策略失誤', ex: '人員流動率過高影響品質', ctrl: { text: '高（可優化制度）', tone: 'green' } } },
              { label: '資金風險', values: { side: { text: '內部風險', tone: 'blue' }, cause: '現金周轉失靈・財務配置不當', ex: '帳款收不回導致發薪困難', ctrl: { text: '高（加強財控）', tone: 'green' } } },
              { label: '合夥風險', values: { side: { text: '內部風險', tone: 'blue' }, cause: '團隊理念不合・權責不清', ex: '創辦人意見歧異而拆夥', ctrl: { text: '高（明定契約）', tone: 'green' } } }
            ]
          }
        ]
      }
    },
    {
      id: 'insurance',
      shortTitle: '企業保險',
      title: '保險四大關係人 & 保險分類對照表',
      subtitle: '一眼看清「誰簽約繳錢、誰是標的、誰領理賠金」，以及財產 vs 人身保險。',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '保險契約四大關係人',
            table: {
              rowHead: '角色',
              cols: [
                { id: 'duty', label: '權利／義務' },
                { id: 'ex', label: '常見例子' }
              ],
              rows: [
                { label: '保險人', values: { duty: { text: '收取保費・事故發生時理賠', tone: 'blue' }, ex: '產險公司・壽險公司（勞保為勞保局）' } },
                { label: '要保人', values: { duty: { text: '簽訂契約・負繳交保費義務', tone: 'amber' }, ex: '提出投保申請的個人或企業' } },
                { label: '被保險人', values: { duty: { text: '保險事故發生之受保障主體', tone: 'green' }, ex: '投保員工或企業資產主體' } },
                { label: '受益人', values: { duty: { text: '享有保險金／賠償請求權', tone: 'purple' }, ex: '契約指定領取理賠金者' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '財產保險 vs 人身保險比較',
            table: {
              rowHead: '保險大類',
              cols: [
                { id: 'target', label: '保障對象' },
                { id: 'types', label: '常見險種' }
              ],
              rows: [
                { label: '財產保險', values: { target: '有形資產毀損・對第三人賠償責任', types: '火災保險、貨物運輸險、公共意外責任險' } },
                { label: '人身保險', values: { target: '生命、健康、傷病、失能、死亡', types: '勞工保險（年滿 15 歲勞工）、團體醫療與意外險' } }
              ]
            },
            callout: '企業投保核心功能：以可預期的保費成本，將突發重大損失轉嫁給保險人，維持營運連續性。'
          }
        ]
      }
    },
    {
      id: 'crisis',
      shortTitle: '危機處理',
      title: '危機處理三階段重點對照表',
      subtitle: '直接比較「發生前・發生時・發生後」各自該做什麼關鍵動作。',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '關鍵項目',
            cols: [
              { id: 'before', label: '1. 潛伏期（發生前）' },
              { id: 'during', label: '2. 爆發與處置期（發生時）' },
              { id: 'after', label: '3. 善後期（發生後）' }
            ],
            rows: [
              { label: '核心目標', values: { before: { text: '防患未然', tone: 'blue' }, during: { text: '即時止血', tone: 'red' }, after: { text: '檢討修復', tone: 'green' } } },
              { label: '標準工作', values: { before: '建立預警・擬定應變 SOP', during: '啟動應變小組・優先護人身安全', after: '分析成因・修訂流程防再犯' } },
              { label: '溝通與演練', values: { before: '定期舉辦危機應變演練', during: '統一窗口誠實對外說明', after: '公開改善進度・重建品牌信任' } },
              { label: '原創短例', values: { before: '食品廠定期演練通報回收', during: '異常批次立即停售與退費', after: '升級檢驗設備並公布報告' } }
            ]
          }
        ]
      }
    },
    {
      id: 'swot',
      shortTitle: 'SWOT 矩陣',
      title: 'SWOT 交叉策略矩陣 & 四類因素速查',
      subtitle: '內（S 優勢 / W 劣勢）× 外（O 機會 / T 威脅）直接交叉對應策略與舉例。',
      mnemonic: 'SO 增・WO 扭・ST 多・WT 防（內 S/W × 外 O/T）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、先分內外再分利弊（SWOT 因素判斷）',
            table: {
              rowHead: '面向',
              cols: [
                { id: 'good', label: '有利條件' },
                { id: 'bad', label: '不利條件' }
              ],
              rows: [
                { label: '內部環境（企業自身）', values: { good: { text: 'S 優勢（專利・資金充裕・品牌強）', tone: 'green' }, bad: { text: 'W 劣勢（設備老舊・行銷弱・資金缺）', tone: 'red' } } },
                { label: '外部環境（市場大環境）', values: { good: { text: 'O 機會（市場成長・政策補助・對手退出）', tone: 'blue' }, bad: { text: 'T 威脅（新進對手・替代品・景氣衰退）', tone: 'amber' } } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、四大交叉策略行動',
            items: [
              { badge: 'SO・增長性策略', tone: 'green', color: 'var(--success)', title: '優勢 ＋ 機會', desc: '內外皆佳：擴大投資、增產或拓新市場。', example: '強研發運動品牌趁健康潮擴推智慧系列。' },
              { badge: 'WO・扭轉性策略', tone: 'blue', color: 'var(--link-0)', title: '劣勢 ＋ 機會', desc: '外有機會但己有短板：尋求結盟、補強弱點。', example: '缺通路的新創飲品與超商合作上架。' },
              { badge: 'ST・多元化策略', tone: 'purple', color: 'var(--link-4)', title: '優勢 ＋ 威脅', desc: '自身強但外部險峻：善用強項跨新領域分散風險。', example: '製造能力強的電腦廠跨足車用零件。' },
              { badge: 'WT・防禦性策略', tone: 'red', color: 'var(--danger)', title: '劣勢 ＋ 威脅', desc: '內外交迫：縮編降本、關閉虧損點止血。', example: '客流銳減且高租金分店先關店保現金。' }
            ]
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

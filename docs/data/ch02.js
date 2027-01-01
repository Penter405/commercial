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
      title: '企業家精神：五大特質與五大角色',
      subtitle: '內在人格特質與對外組織角色（兩欄獨立對照）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '五大特質與五大角色對照表',
            badge: '兩欄獨立',
            table: {
              rowHead: '項次',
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
              ],
              note: '左右兩欄彼此獨立，僅並列呈現，非一對一對應關係。'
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
      title: 'SOHO 兩種分類方式 & 網路開業型態與收入來源',
      subtitle: '區分「工作性質」與「工作型態」兩組獨立分類，並完整比較網路開業平台方與經營者的收入模式',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            title: '表一：SOHO 族依「工作性質」分類（做什麼專業內容）',
            badge: '4 種專長取向',
            rowHead: '工作性質',
            cols: [
              { id: 'core', label: '核心能力與工作內容' },
              { id: 'ex', label: '舉例' }
            ],
            rows: [
              { label: '創意型 SOHO', values: { core: { text: '運用設計美感、發想與創作能力執行企劃或產出作品', tone: 'purple' }, ex: '品牌視覺設計・影音剪輯・商業插畫' } },
              { label: '資訊型 SOHO', values: { core: { text: '具備程式撰寫、軟硬體整合與網路系統維運專長', tone: 'blue' }, ex: '網站前後端開發・App 開發・系統維護' } },
              { label: '諮詢型 SOHO', values: { core: { text: '憑藉特定領域專業知識與經驗，提供顧問建議或輔導', tone: 'green' }, ex: '財務稅務顧問・職涯諮詢・企業診斷' } },
              { label: '業務型 SOHO', values: { core: { text: '以商品或服務的推廣、客戶開發及媒合簽約為核心', tone: 'amber' }, ex: '保險理財規劃・不動產仲介・代理推廣' } }
            ],
            note: '分類重點：依「工作性質」著重專業技能領域（例如創意型設計或資訊型寫程式），與以下「工作型態」屬於兩條彼此獨立的分類軸，不可混為一談。'
          },
          {
            title: '表二：SOHO 族依「工作型態（自主程度）」分類（僱傭與營運方式）',
            badge: '4 種僱傭關係',
            rowHead: '工作型態',
            cols: [
              { id: 'rel', label: '僱傭關係與人數規模' },
              { id: 'feature', label: '營運模式與主要特徵' },
              { id: 'ex', label: '舉例' }
            ],
            rows: [
              { label: '創業型 SOHO', values: { rel: { text: '自行創業・聘有少數員工（常為 10 人以下）', tone: 'purple' }, feature: '具備小型企業規模，須負責團隊管理與損益', ex: '5 人設計工作室・小型軟體開發團隊' } },
              { label: '自雇型 SOHO', values: { rel: { text: '未聘請員工・一人身兼經營者與執行者', tone: 'blue' }, feature: '獨立向客戶承接案件並自負盈虧，營運自主度最高', ex: '獨立接案攝影師・專職自由譯者' } },
              { label: '兼差型 SOHO', values: { rel: { text: '另有正職工作・利用下班或假日額外接案', tone: 'green' }, feature: '正職之外增加第二份收入，風險較全職接案低', ex: '平日任職公司行政・週末接案設計簡報' } },
              { label: '在職型 SOHO', values: { rel: { text: '受僱於特定企業・以遠距連線方式居家辦公', tone: 'amber' }, feature: '本質上屬受僱員工（受雇型），領取公司固定薪資', ex: '遠端全職工程師・居家線上客服專員' } }
            ],
            note: 'SOHO 優缺點：優點為工時地點彈性、省通勤成本、依興趣專長發展；缺點為收入起伏較大、缺乏企業福利保障與團隊支援、須高度自律。\n相似名詞區分：自由工作者（Freelancer，無長期固定雇主、按件計酬）／斜槓族（Slasher，同時具備兩項以上專業身分）／宅經濟（居家工作與居家消費帶動的商機）。'
          },
          {
            title: '表三：網路開業型態、扮演角色與收入來源總表',
            badge: '平台方 vs 經營者／創作者',
            rowHead: '開業型態',
            cols: [
              { id: 'role', label: '扮演角色' },
              { id: 'rev', label: '主要收入來源' },
              { id: 'desc', label: '運作模式說明' }
            ],
            rows: [
              { label: '入口網站經營', values: { role: '網站平台方', rev: { text: '廠商廣告費', tone: 'blue' }, desc: '彙整搜尋引擎、即時資訊與分類內容吸引流量，向廠商收取版位廣告費' } },
              { label: '網路商店（開店平台）', values: { role: '系統平台方', rev: { text: '廠商廣告費・部分收成交手續費／管理費', tone: 'purple' }, desc: '架設整合式電商交易系統，提供商家進駐開店並處理金流物流串接' } },
              { label: '網路商店（開設商店）', values: { role: '商店賣家／品牌', rev: { text: '銷貨收入・部分收會員費', tone: 'green' }, desc: '自行建置官網或租用平台開店販售商品，並可透過付費會員制度經營回購' } },
              { label: '網路拍賣（拍賣平台）', values: { role: '拍賣平台方', rev: { text: '廠商廣告費・部分收成交手續費／刊登費', tone: 'purple' }, desc: '提供買賣雙方競標或直購媒合空間，依成交金額抽成或收取商品刊登費' } },
              { label: '網路拍賣（拍賣賣家）', values: { role: '個人／商家賣家', rev: { text: '銷貨收入', tone: 'green' }, desc: '利用拍賣網站上架新品或二手物，透過競價或直購完成交易賺取貨款' } },
              { label: '社群網站（社群平台）', values: { role: '社群平台方', rev: { text: '廠商廣告費・部分收會員費', tone: 'blue' }, desc: '打造即時互動與內容分享空間，向投放精準廣告的廠商收費或推出付費會員功能' } },
              { label: '社群專頁／意見領袖', values: { role: '網紅・網美・KOL', rev: { text: '業配費等商業合作報酬', tone: 'amber' }, desc: '經營社群累積追蹤者與影響力，接受廠商委託置入或開箱推薦商品' } },
              { label: '線上遊戲經營', values: { role: '遊戲營運商', rev: { text: '銷貨收入（軟體／遊玩權限／點數／虛擬寶物）', tone: 'green' }, desc: '採軟體買斷、點數扣時或免費遊玩搭售虛擬寶物與商城道具等方式獲利' } },
              { label: '網路直播（直播平台）', values: { role: '直播平台方', rev: { text: '廠商廣告費・觀眾贊助費・頻道訂閱費', tone: 'purple' }, desc: '建置低延遲影音串流系統與打賞／訂閱機制，收款後依約定比例分潤予創作者' } },
              { label: '網路直播（直播主）', values: { role: '直播創作者／帶貨主', rev: { text: '與平台分潤（贊助／訂閱）・業配費・直播銷貨收入', tone: 'amber' }, desc: '開播互動累積粉絲以獲打賞訂閱分潤，並可接廠商合作或在直播中直接銷售商品' } },
              { label: '影音／Podcast（平台）', values: { role: '內容平台方', rev: { text: '廠商廣告費・觀眾贊助費・頻道訂閱費・會員費', tone: 'purple' }, desc: '提供影音或音頻節目的託管、推播與無廣告付費訂閱會員服務' } },
              { label: '影音／Podcast（創作者）', values: { role: 'YouTuber／Podcaster', rev: { text: '與平台分潤・業配費・觀眾抖內（贊助）', tone: 'amber' }, desc: '製作影音或音頻節目累積固定受眾，結合平台廣告分潤、工商置入與粉絲打賞' } }
            ],
            note: '網路開業核心優勢：可大幅節省實體店面租金、水電與現場人力成本，並突破地域與營業時間限制，觸及更多跨區客群。\n重要名詞辨析：網紅／網美（在網路擁有高人氣與話題度者）／KOL（關鍵意見領袖，具備特定領域影響力、能帶動受眾消費決策者）／業配（廠商付費請創作者置入或體驗推廣商品）／抖內（Donate，觀眾自願金錢贊助創作者）／Podcast（可線上收聽與訂閱下載的音頻節目，製作者稱 Podcaster）。'
          }
        ]
      }
    },
    {
      id: 'risks',
      shortTitle: '創業風險',
      title: '創業風險內外差異表 & 雙環總覽',
      subtitle: '外部環境風險（不可直控）與內部管理風險（可改善）',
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
      subtitle: '保險四大關係人與財產／人身保險分類',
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
      subtitle: '潛伏期・爆發與處置期・善後期之關鍵行動',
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
              { label: '舉例', values: { before: '食品廠定期演練通報回收', during: '異常批次立即停售與退費', after: '升級檢驗設備並公布報告' } }
            ]
          }
        ]
      }
    },
    {
      id: 'swot',
      shortTitle: 'SWOT 矩陣',
      title: 'SWOT 交叉策略矩陣 & 四類因素速查',
      subtitle: '內部（S・W）與外部（O・T）交叉策略',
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
    { id: 'c2-p07e', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '自設網路商店收入', b: '銷貨收入・部分收會員費' },
    { id: 'c2-p07f', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '拍賣平台收入來源', b: '廠商廣告・部分手續費／刊登費' },
    { id: 'c2-p07g', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '社群平台收入來源', b: '廠商廣告費・部分收會員費' },
    { id: 'c2-p07h', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '網紅・網美・KOL 收入', b: '業配費等商業合作報酬' },
    { id: 'c2-p07i', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '線上遊戲經營收入', b: '軟體・遊玩權限・點數・虛擬寶物' },
    { id: 'c2-p07j', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '直播平台收入來源', b: '廣告費・觀眾贊助・頻道訂閱費' },
    { id: 'c2-p07k', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '直播主收入來源', b: '平台分潤・業配・直播銷貨收入' },
    { id: 'c2-p07l', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: '影音／Podcast 平台收入', b: '廣告・贊助・訂閱・會員費' },
    { id: 'c2-p07m', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: 'YouTuber／Podcaster 收入', b: '廣告分潤・業配費・觀眾抖內' },
    { id: 'c2-p07n', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: 'SOHO 主要優點', b: '工時彈性・省通勤・依專長發展' },
    { id: 'c2-p07o', topicId: 'startup-modes', unit: 'u2-startup', unitName: 'SOHO 與網路開業', a: 'SOHO 主要缺點', b: '收入不穩・缺福利・須高度自律' },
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

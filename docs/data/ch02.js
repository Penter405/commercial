/* ============================================================================
   CH2 企業家精神與創業 — 6 節完整圖解知識區 & 原創測驗資料
   所有說明、舉例、配對與分類皆依據公開商管課綱與相關法規獨立編寫，
   未複製市售參考書之原文、口訣或既有試題。
   ============================================================================ */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch02',
  shortTitle: 'CH2',
  title: '企業家精神與創業',
  icon: 'spark',
  weight: '11.5%',
  color: 'var(--ch2)',
  softColor: 'var(--ch2-soft)',
  summary: '企業家精神／特質／角色／熊彼得創新、SOHO 雙軸與網路開業收入、創業風險、企業保險、危機七特性與六原則及三階段、企業願景與 SWOT 策略。',
  highlights: ['創業風險', '企業保險', '危機特性・原則・三階段', '願景與 SWOT 矩陣'],

  topics: [
    {
      id: 'entrepreneur',
      shortTitle: '特質與角色',
      title: '企業家精神：五大特質、五大角色、熊彼得創新說與社會貢獻',
      subtitle: '發揮創新、整合資源、解決問題與承擔社會責任的核心動力；特質與角色彼此獨立',
      mnemonic: '內在特質（自主・預警・積極・承險・創新）≠ 組織角色（決策・整合・傳遞・維繫・公益）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'splitPills',
            title: '一、五大特質 vs 五大角色（各自獨立清單）',
            data: {
              groups: [
                {
                  title: '人格特質（內在個性）',
                  badge: '5 項',
                  tone: 'blue',
                  sub: '創業者本身具備的心理與行為傾向',
                  items: [
                    { title: '自主性', desc: '具高度決策與主導權，能獨立拍板並整合資源執行計畫。' },
                    { title: '預警性（前瞻性）', desc: '敏銳洞察環境變化與潛在商機，提前布局因應策略。' },
                    { title: '競爭積極性', desc: '面對市場競爭態度進取、企圖心強，持續創造新價值。' },
                    { title: '風險承擔性', desc: '願面對不確定性與挑戰，勇於承擔結果並化解危機。' },
                    { title: '創新性', desc: '突破既有框架，持續嘗試新點子、新產品或新營運模式。' }
                  ]
                },
                {
                  title: '組織角色（對外與對內功能）',
                  badge: '5 項',
                  tone: 'green',
                  sub: '企業家對組織、夥伴與社會扮演的職責',
                  items: [
                    { title: '決策者（仲裁者）', desc: '統整各部門意見、及時發現問題並拍板方向，排解內部衝突與歧見。' },
                    { title: '資源整合者', desc: '因應環境變化，適時重新統籌並分配資金、人力、技術與資訊。' },
                    { title: '資訊傳遞者', desc: '掌握內外部動態，對內傳達經營政策，對外代表企業說明營運方向。' },
                    { title: '人際關係維繫者', desc: '對內凝聚向心力、對外聯絡協商；必要時擔任意見領袖（政策建言者）與政府溝通。' },
                    { title: '公益者', desc: '秉持取之於社會、用之於社會，獲利同時投入公益創造社會福祉。' }
                  ]
                }
              ],
              note: '企業家精神：整合創新、資源統籌、問題解決與社會責任的能力，是推動企業成長與創造價值的核心動力。\n以上「人格特質」與「組織角色」兩份清單各自獨立，並非一對一對應關係。'
            }
          },
          {
            kind: 'cards',
            title: '二、熊彼得五種創新模式',
            badge: '知識延伸',
            tone: 'purple',
            items: [
              { badge: '1', tone: 'purple', color: 'var(--link-4)', title: '新產品', desc: '推出過去未曾出現的全新商品或服務。', example: '家用清潔或照護服務型機器人。' },
              { badge: '2', tone: 'purple', color: 'var(--link-4)', title: '新技術', desc: '導入新的生產工法、製程或數位技術。', example: '以擴增實境（AR）導引倉儲揀貨與導航。' },
              { badge: '3', tone: 'purple', color: 'var(--link-4)', title: '新市場', desc: '開拓原本尚未開發的新客群或地區市場。', example: '將既有醫療產品延伸應用到健康管理族群。' },
              { badge: '4', tone: 'purple', color: 'var(--link-4)', title: '新原料', desc: '採用替代性原料或新能源來投入生產。', example: '開發再生材料或新型替代能源。' },
              { badge: '5', tone: 'purple', color: 'var(--link-4)', title: '新產業組織', desc: '建立新的商業組織形式或平台媒合架構。', example: '整合閒置資源的線上媒合共享平台。' }
            ]
          },
          {
            kind: 'cards',
            title: '三、企業家對社會的三大貢獻',
            items: [
              { badge: '商品服務', title: '提升生活品質', desc: '生產優良產品、提供便利優質服務。' },
              { badge: '就業安定', title: '創造就業機會', desc: '提供工作崗位，促進社會穩定與家庭所得。' },
              { badge: '經濟發展', title: '貢獻稅收與競爭力', desc: '帶動產業創新、增加政府稅收並提升國家競爭力。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '表列第 1 項特質一定對應第 1 項角色', right: '五大特質與五大角色是兩份各自獨立清單，沒有一對一對應' },
        { wrong: '創新只能靠發明前所未有的新產品', right: '熊彼得指出新技術、新市場、新原料、新產業組織都算創新' },
        { wrong: '代表同業與政府溝通政策屬於「預警性」特質', right: '屬於組織角色中的「人際關係維繫者」（兼具意見領袖／政策建言者功能）' }
      ],
      recap: [
        { q: '負責拍板方向與化解歧見的角色？', a: '決策者（仲裁者）' },
        { q: '熊彼得五種創新包含哪五項？', a: '新產品・新技術・新市場・新原料・新產業組織' },
        { q: '對內凝聚、對外協商並向政府建言是哪個角色？', a: '人際關係維繫者（意見領袖／政策建言者）' },
        { q: '企業家對社會的三項貢獻？', a: '優質商品服務・創造就業安定・稅收與經濟競爭力' }
      ]
    },
    {
      id: 'startup-modes',
      shortTitle: 'SOHO 與網路開業',
      title: 'SOHO 兩種分類方式 & 網路開業型態與收入來源',
      subtitle: '區分「工作性質」與「工作型態」兩組獨立分類，並完整比較網路開業平台方與經營者的收入模式',
      mnemonic: '平台方賺廣告／手續費／刊登費｜賣家賺銷貨收入｜創作者賺分潤／業配／抖內',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'mindTree',
            title: '一、SOHO 族兩種獨立分類方式',
            badge: '雙軸分開看',
            tone: 'purple',
            data: {
              root: 'SOHO（Small Office Home Office／家庭辦公室）',
              rootSub: '利用住家或小型空間工作（通常屬微型企業）；以下兩條分類軸彼此獨立',
              branches: [
                {
                  title: '依「工作性質」分類',
                  badge: '4 種專長',
                  tone: 'blue',
                  sub: '看從事哪一類專業內容',
                  children: [
                    { title: '創意型 SOHO', desc: '運用設計美感、發想與創作能力執行企劃或產出作品', example: '品牌視覺設計・影音剪輯・商業插畫・音樂創作', tone: 'blue' },
                    { title: '資訊型 SOHO', desc: '具備程式撰寫、軟硬體整合與網路系統維運專長', example: '網站開發・App 製作・電腦維修・系統維護', tone: 'blue' },
                    { title: '諮詢型 SOHO', desc: '憑藉特定領域專業知識與經驗提供顧問建議或輔導', example: '財稅顧問・心理諮商・代書・企業診斷', tone: 'blue' },
                    { title: '業務型 SOHO', desc: '以商品或服務推廣、客戶開發及媒合簽約為核心', example: '保險規劃・不動產仲介・代理銷售', tone: 'blue' }
                  ]
                },
                {
                  title: '依「工作型態（自主程度）」分類',
                  badge: '4 種僱傭關係',
                  tone: 'purple',
                  sub: '看有沒有聘人、有沒有正職與僱傭關係',
                  children: [
                    { title: '創業型 SOHO', badge: '有聘少數員工', desc: '自行創業並聘僱少數員工（常見為 10 人以下），須負責團隊管理與損益', example: '5 人設計工作室・小型軟體團隊', tone: 'purple' },
                    { title: '自雇型 SOHO', badge: '一人工作室', desc: '未聘請員工，身兼經營者與執行者，獨立接案自負盈虧，自主度最高', example: '獨立攝影師・專職自由譯者', tone: 'purple' },
                    { title: '兼差型 SOHO', badge: '下班兼差', desc: '另有正職工作，利用下班或假日額外接案增加收入，風險較低', example: '平日任職行政・週末接案做簡報', tone: 'purple' },
                    { title: '在職型 SOHO', badge: '遠端受僱', desc: '受僱於特定企業並領固定薪資，採遠距連線居家辦公（又稱受雇型）', example: '遠端全職工程師・居家線上客服', tone: 'purple' }
                  ]
                }
              ],
              note: 'SOHO 優缺點：優點＝自主性高、兼顧家庭與事業、時間彈性、創業成本低；缺點＝工作與生活難區分、無固定上下班、工作量與收入不穩定（須做好時間管控與自我學習）。\n相似名詞：自由工作者（Freelancer，無固定雇主按件計酬）／斜槓族（Slasher，同時擁有多重專業身分，強調多元職涯）／宅經濟（居家工作，或宅在家風潮衍生之商機）。'
            }
          },
          {
            kind: 'table',
            title: '二、網路開業型態、扮演角色與收入來源總表',
            badge: '平台方 vs 經營者／創作者',
            tone: 'green',
            table: {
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
              note: '網路開業特性與優點：突破時間與空間限制、可即時互動溝通，並節省實體店面租金、水電與現場人力成本，接觸更廣客群。\n名詞辨析：網紅（網路知名度高者）／網美（因外型受到關注者）／KOL（關鍵意見領袖，能影響受眾消費決策者）／業配（廠商付費合作推廣）／抖內（Donate，觀眾自願贊助）／Podcast（線上音頻節目）／YouTuber（影音平台創作者）／Podcaster（聲音節目創作者）。'
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '創意型 SOHO 就一定是創業型 SOHO', right: '工作性質（做什麼）與工作型態（僱傭關係）互相獨立，創意型也可以是自雇、兼差或遠端在職' },
        { wrong: '拍賣網站平台與拍賣賣家收入都靠賣貨', right: '平台方靠廣告／手續費／刊登費；賣家才靠銷貨收入' },
        { wrong: '宅經濟只指在家上班工作', right: '也指因應「宅在家」風潮所衍生出的居家消費商機' }
      ],
      recap: [
        { q: '未聘員工一人接案叫哪型 SOHO？', a: '自雇型 SOHO' },
        { q: '受僱公司遠端在家辦公叫哪型？', a: '在職型（受雇型）SOHO' },
        { q: '線上遊戲主要賺取什麼收入？', a: '銷貨收入（軟體・權限・點數・虛擬寶物）' },
        { q: '業配與抖內的差別？', a: '業配＝廠商付費推廣；抖內＝觀眾自願贊助' }
      ]
    },
    {
      id: 'risks',
      shortTitle: '創業風險',
      title: '創業風險分類：外部環境風險 vs 內部管理風險',
      subtitle: '外部環境風險（不可直控）與內部管理風險（可改善），危機背後也常潛藏商機',
      mnemonic: '外部不可控（市場・法律・災害）／內部可管理改善（經營・資金・合夥）',
      hot: true,
      diagram: {
        type: 'splitPills',
        groups: [
          {
            title: '外部風險（外在環境）',
            badge: '可控度低',
            tone: 'red',
            sub: '企業無法直接決定，須順勢應變或投保轉嫁',
            items: [
              { title: '市場風險', badge: '不可直控', tone: 'red', desc: '景氣波動、消費需求改變、競爭者增加或政治因素等外在市場變動。', example: '同業密集展店引發價格戰。' },
              { title: '法律風險', badge: '須合規', tone: 'amber', desc: '政府政策、稅制或產業法規突然修正，或法規未能與時俱進提高遵循成本。', example: '環保新規要求全面改用可分解包材。' },
              { title: '災害風險', badge: '可投保', tone: 'amber', desc: '自然災害（颱風、地震）、人為災害（火災、交通事故、疫病）與職業災害造成傷亡停擺。', example: '強震與颱風導致倉儲與物流停擺。' }
            ]
          },
          {
            title: '內部風險（自身管理）',
            badge: '可控度高',
            tone: 'blue',
            sub: '可透過制度設計、財務控管與溝通協商加以改善',
            items: [
              { title: '經營風險', badge: '優化管理', tone: 'green', desc: '研發技術與生產能力不足、人力管理不佳、錯估需求或行銷策略失誤。', example: '人員流動率過高使服務品質不穩。' },
              { title: '資金風險', badge: '強化財控', tone: 'green', desc: '現金周轉失靈、資產配置不當、應收帳款收不回或財務槓桿過高。', example: '客戶拖欠貨款造成發薪困難。' },
              { title: '合夥風險（團隊風險）', badge: '明定契約', tone: 'green', desc: '創辦團隊理念不合、意見分歧，或權責與利潤分配不清。', example: '股東意見歧異導致中途拆夥。' }
            ]
          }
        ],
        note: '風險與商機並存：創業者須妥善因應、化危機為轉機。常見因應方式：風險規避（避開高風險）、風險降低（預防與內控）、風險自留（自行承擔小損）、風險移轉（投保保險）。\n跨章提醒：「經營風險」在 CH2 指創業營運策略／能力／管理風險；在 CH8 財務管理則涵蓋償債的「財務風險」與受收入／成本影響利潤的「營運風險」。'
      },
      misconceptions: [
        { wrong: '資金周轉不靈屬於市場大環境，算外部風險', right: '現金控管與資產配置屬企業自身財務管理，歸類為內部風險' },
        { wrong: '買了保險就代表風險完全不會發生', right: '保險是「風險移轉」，發生時由保險人承擔損失，並不會消除風險本身' }
      ],
      recap: [
        { q: '外部三大風險是？', a: '市場風險・法律風險・災害風險' },
        { q: '內部三大風險是？', a: '經營風險・資金風險・合夥風險（團隊風險）' },
        { q: '災害風險包含哪三大類？', a: '自然災害（颱風地震）、人為災害（火災／事故／疫病）、職業災害' }
      ]
    },
    {
      id: 'insurance',
      shortTitle: '企業保險',
      title: '企業保險：四大關係人・財產與人身保險完整分類樹',
      subtitle: '涵蓋保險定義、財產保險 5 大類、人身保險 4 大類＋職災保險、保險標的總表與責任限額',
      mnemonic: '財產 5 類（火海陸保責）｜人身 4＋1（壽健傷年＋職災）｜要保繳錢・受益領錢',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'flowBand',
            title: '一、保險的意義與契約四大關係人',
            badge: '得互為同一人',
            tone: 'blue',
            data: {
              lanes: [
                {
                  label: '契約與資金流',
                  tone: 'amber',
                  sub: '誰訂約繳錢 → 誰收錢理賠',
                  nodes: [
                    { title: '要保人', sub: '訂立契約・負交付保費義務', tone: 'amber', edge: '交付保費' },
                    { title: '保險人（承保人）', sub: '具保費請求權・依約理賠（職災險為勞保局）', tone: 'blue', edge: '支付保險金' },
                    { title: '受益人', sub: '依約定享有賠償／給付請求權', tone: 'purple' }
                  ]
                },
                {
                  label: '保障標的',
                  tone: 'green',
                  sub: '誰承受風險損害',
                  nodes: [
                    { title: '被保險人', sub: '事故發生遭受損害之主體・享賠償請求權', tone: 'green', arrowDir: 'both', edge: '可約定同一人' },
                    { title: '要保人／受益人', sub: '實務上要保人、被保險人、受益人得為同一人', tone: 'gray' }
                  ]
                }
              ],
              note: '保險的意義：集合多數面臨相同危險的個體，當少數個體發生損失時，由全體透過保費共同合理分攤風險損失的制度。'
            }
          },
          {
            kind: 'mindTree',
            title: '二、保險種類完整分類樹（依《保險法》）',
            badge: '財產 5 大類・人身 4＋1 類',
            tone: 'green',
            data: {
              root: '我國保險法保險分類',
              rootSub: '依保險標的區分為財產保險與人身保險',
              branches: [
                {
                  title: '財產保險（產物保險）',
                  badge: '5 大類',
                  tone: 'blue',
                  sub: '以財產及相關利益（含應負責任）為保險標的',
                  children: [
                    { title: '火災保險', desc: '保標的：火災造成損害之動產與不動產（不含土地）', tags: ['延伸：颱風險', '延伸：地震險', '延伸：水災險'], tone: 'blue' },
                    { title: '海上保險', desc: '保標的：海上航行危險所致損害之財產（船舶、貨物）；依約可延展至陸上、內河、湖泊與內陸水道', tone: 'blue' },
                    { title: '陸空保險', desc: '保標的：陸上、內河及航空運輸過程中發生危險造成損害之財產', tone: 'blue' },
                    { title: '保證保險', desc: '保標的：員工不誠實行為或債務人不履行債務造成損失之賠償責任', tone: 'blue' },
                    {
                      title: '責任保險（第三人責任險）',
                      badge: '常見 5 種',
                      desc: '保標的：對保險契約雙方（要保人・保險人）以外之「第三人」造成體傷或財損應負之賠償責任',
                      tone: 'purple',
                      children: [
                        { title: '產品責任險', desc: '產品設計／製造／標示不當致第三人體傷或財損（不含單純效果不佳或不好吃）', tone: 'purple' },
                        { title: '公共意外責任險', desc: '營業處所或公共活動意外致第三人體傷或財損（商場、影城、大型餐廳依法必保）', tone: 'purple' },
                        { title: '其他常見責任險', tags: ['汽車責任險', '工程保險', '旅遊不便險'], tone: 'gray' }
                      ]
                    }
                  ]
                },
                {
                  title: '人身保險',
                  badge: '4 大類＋職災',
                  tone: 'green',
                  sub: '以人的生命或身體（死亡・疾病・意外）為保險標的',
                  children: [
                    {
                      title: '人壽保險',
                      badge: '3 子類',
                      desc: '保標的：人的生命',
                      tone: 'green',
                      children: [
                        { title: '死亡保險', desc: '保險期間內身故給付；含定期壽險、終身壽險', tone: 'green' },
                        { title: '生存保險', desc: '保險期限屆滿仍生存時給付', tone: 'green' },
                        { title: '生死合險', desc: '結合死亡與生存兩種給付條件', tone: 'green' }
                      ]
                    },
                    { title: '健康保險', desc: '保標的：人身健康（疾病、分娩及其所致失能或死亡）', tone: 'green' },
                    { title: '傷害保險', desc: '保標的：人身安全（意外傷害及其所致失能或死亡）', tone: 'green' },
                    { title: '年金保險', desc: '保標的：於保險期間內依約一次或分期給付一定金額', tone: 'green' },
                    {
                      title: '職業災害保險（強制社會保險）',
                      badge: '勞保局承保',
                      desc: '性質近似健康＋傷害險；依《勞工職業災害保險及保護法》保障年滿 15 歲以上勞工',
                      tags: ['職業傷害（含通勤往返）', '職業病', '給付：傷病・醫療・失能・死亡・失蹤'],
                      tone: 'amber'
                    }
                  ]
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '三、各種保險「保險標的」速查表',
            table: {
              rowHead: '險種',
              cols: [
                { id: 'cat', label: '大類' },
                { id: 'target', label: '保險標的' }
              ],
              rows: [
                { label: '火災保險', values: { cat: { text: '財產', tone: 'blue' }, target: '火災損害之動產與不動產（不含土地）' } },
                { label: '海上保險', values: { cat: { text: '財產', tone: 'blue' }, target: '海上航行危險所致之船舶與貨物損害' } },
                { label: '陸空保險', values: { cat: { text: '財產', tone: 'blue' }, target: '陸上・內河・航空運輸過程之財產損害' } },
                { label: '保證保險', values: { cat: { text: '財產', tone: 'blue' }, target: '員工不誠實或債務人不履約損失責任' } },
                { label: '產品責任險', values: { cat: { text: '財產・責任', tone: 'purple' }, target: '產品缺陷致第三人體傷或財損責任' } },
                { label: '公共意外責任險', values: { cat: { text: '財產・責任', tone: 'purple' }, target: '公共場所意外致第三人體傷或財損責任' } },
                { label: '死亡／生存／生死合險', values: { cat: { text: '人身・壽險', tone: 'green' }, target: '人的生命（身故／期滿生存／兩者兼具）' } },
                { label: '健康保險', values: { cat: { text: '人身', tone: 'green' }, target: '人身健康（疾病・分娩致失能或死亡）' } },
                { label: '傷害保險', values: { cat: { text: '人身', tone: 'green' }, target: '人身安全（意外傷害致失能或死亡）' } },
                { label: '年金保險', values: { cat: { text: '人身', tone: 'green' }, target: '保險期間依約一次或分期定額給付' } },
                { label: '職業災害保險', values: { cat: { text: '人身・強制', tone: 'amber' }, target: '勞工人身健康安全（職傷含通勤・職業病）' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '四、企業最常見兩大責任險細節比較',
            badge: '理賠界線',
            tone: 'purple',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'prod', label: '產品責任險' },
                { id: 'pub', label: '公共意外責任險' }
              ],
              rows: [
                { label: '要保人', values: { prod: '製造・生產・分裝・裝配・加工廠商及進口商', pub: '公共場所業主・活動主辦單位' } },
                { label: '保險標的', values: { prod: '產品缺陷致第三人體傷或財損之賠償責任', pub: '營業處所／活動場地意外致第三人體傷或財損' } },
                { label: '理賠範圍', values: { prod: '設計錯誤、製造瑕疵、說明標示不當造成之體傷財損', pub: '員工執行業務時、建築物通道設備致第三人傷亡財損' } },
                { label: '常見誤區／注意', values: { prod: { text: '不含品質差、廣告不實或功效不如預期（未致傷損）', tone: 'red' }, pub: { text: '百貨、影城、大型餐廳等公共場所依法須強制投保', tone: 'amber' } } },
                { label: '舉例', values: { prod: '✓ 飲料未標示高溫燙傷・餐點中毒／✕ 護膚品效果不如廣告', pub: '✓ 地板濕滑未放警示牌滑倒・招牌鬆脫砸傷顧客' } }
              ],
              note: '賠償責任限額 4 層：① 每一人身體傷亡上限 ② 每一意外事故傷亡加總上限 ③ 每一意外事故財損上限 ④ 保險期間最高累計賠償金額。'
            }
          },
          {
            kind: 'cards',
            title: '五、企業保險兩大功能與法定常見險種',
            items: [
              { badge: '發生前', tone: 'blue', color: 'var(--link-0)', title: '風險移轉', desc: '在風險發生前，以可預期保費將重大損失風險轉嫁給保險人承擔。' },
              { badge: '發生後', tone: 'green', color: 'var(--success)', title: '風險融資', desc: '在事故發生後，取得保險理賠金彌補財務損失，維持營運不中斷。' },
              { badge: '依法應保', tone: 'amber', color: 'var(--warning)', title: '常見企業投保項目', desc: '勞工保險（含職災保險）、產品責任險、公共意外責任險，另視需求投保財產險或關鍵人員壽險。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '火災保險連工廠底下的「土地」也會一起理賠', right: '火災險只保動產與建築物等不動產，「不含土地」' },
        { wrong: '買了產品責任險，消費者抱怨「東西不好吃／沒瘦下來」也能賠', right: '須因產品缺陷造成第三人「體傷或財損」才理賠' },
        { wrong: '年金保險與死亡保險屬於財產保險', right: '兩者皆屬人身保險；財產保險包含火險、海上、陸空、保證、責任險' },
        { wrong: '職業災害保險的保險人是一般商業保險公司或主管機關', right: '職業災害保險的保險人是「勞工保險局」' }
      ],
      recap: [
        { q: '財產保險細分哪 5 大類？', a: '火災・海上・陸空・保證・責任保險' },
        { q: '人壽保險細分哪 3 種？', a: '死亡保險（定期／終身）・生存保險・生死合險' },
        { q: '風險移轉 vs 風險融資差別？', a: '發生前轉嫁給保險人 vs 發生後領保險金補損失' },
        { q: '負繳保費義務與具保費請求權的分別是？', a: '繳費義務＝要保人；保費請求權＝保險人' }
      ]
    },
    {
      id: 'crisis',
      shortTitle: '危機處理',
      title: '危機七大特性、六大處理原則與三階段流程',
      subtitle: '先認清危機特性與應變原則，再掌握發生前／發生時／發生後的關鍵行動',
      mnemonic: '六原則：積極・即時(48h)・真實・統一・責任・靈活｜三階段：潛伏→爆發處置→善後',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、危機的七大特性',
            table: {
              rowHead: '特性',
              cols: [
                { id: 'aka', label: '常見別稱' },
                { id: 'desc', label: '核心說明' }
              ],
              rows: [
                { label: '突發性', values: { aka: '不確定性・不可預測性', desc: '往往突然發生，難以事前精準預測時間點' } },
                { label: '急迫性', values: { aka: '—', desc: '必須立即採取行動，以免傷害範圍迅速擴大' } },
                { label: '嚴重性', values: { aka: '威脅性・毀滅性・連動性', desc: '常造成重大損害，並可能連帶引發後續連鎖問題' } },
                { label: '複雜性', values: { aka: '—', desc: '多由數種因素交互影響造成，衝擊程度難以單一評估' } },
                { label: '累積性', values: { aka: '階段性', desc: '部分危機是長期累積形成，愈早察覺愈能降低損害' } },
                { label: '衝突性', values: { aka: '—', desc: '事件走向常與企業既有目標或利益正面衝突' } },
                { label: '機會性', values: { aka: '雙面性・價值中立・轉機性', desc: '若應對妥善，危機也可能轉化為新商機或強化信任' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '二、危機處理的六大基本原則',
            table: {
              rowHead: '原則',
              cols: [
                { id: 'desc', label: '執行要點' }
              ],
              rows: [
                { label: '積極性原則', values: { desc: '勇於面對並主動尋求可行解方，避免消極逃避引發反感' } },
                { label: '即時性原則', values: { desc: '於危機發生後黃金時間（常以 48 小時內為準）迅速掌握、處理並對外說明' } },
                { label: '真實性原則', values: { desc: '誠實公開原因、影響範圍與處置進度，防止謠言擴散惡化' } },
                { label: '統一性原則', values: { desc: '由專責小組統一指揮調度並設置單一發言窗口，避免內部各說各話' } },
                { label: '責任性原則', values: { desc: '勇於承擔應負責任與補償，不找藉口推諉卸責' } },
                { label: '靈活性原則', values: { desc: '依現場狀況彈性調整處理方式，避免流程過度僵化' } }
              ]
            }
          },
          {
            kind: 'stepTimeline',
            title: '三、危機處理三階段重要工作',
            data: {
              stages: [
                {
                  step: '1',
                  title: '潛伏期',
                  time: '危機發生前',
                  goal: '預先防備',
                  tone: 'blue',
                  points: [
                    '預防危機發生：盤點自身弱點與外部威脅，提前補強。',
                    '研擬緊急應變計畫：建立危機處理 SOP、即時通報機制、應變小組並備齊資源。',
                    '進行危機處理演練：依 SOP 定期模擬演練並修正缺失。'
                  ],
                  example: '烘焙廠定期演練異物通報、批次封存與下架流程。'
                },
                {
                  step: '2',
                  title: '爆發期與處置期',
                  time: '危機發生時',
                  goal: '立即啟動應變',
                  tone: 'red',
                  groups: [
                    {
                      title: '爆發期（立即判斷與通報）',
                      points: [
                        '迅速啟動危機處理小組：掌握原因與現況、研判危害並擬定方案。',
                        '儘速確認危機所在：運用預警通報系統讓訊息暢通、完整傳達行動。'
                      ]
                    },
                    {
                      title: '處置期（控制損害・轉危為安關鍵）',
                      points: [
                        '避免危機擴大：跨部門支援分工，優先保護人員與消費者安全。',
                        '誠懇道歉與協商：坦誠面對責任並妥善協調補償，避免衝突升級。',
                        '迅速解除危機：掌握「時間最短、損失最低、資源最少」原則執行計畫。',
                        '統一對外發言：單一窗口與媒體溝通原因、進度與改善方向。'
                      ]
                    }
                  ],
                  example: '查明異常批次後立即停售退費，由發言人統一說明進度。'
                },
                {
                  step: '3',
                  title: '善後期',
                  time: '危機發生後',
                  goal: '記取教訓・重建信任',
                  tone: 'green',
                  points: [
                    '進行復原善後：安撫相關人員、恢復正常營運，重建形象與商譽。',
                    '評估危機處理績效：記錄成因與過程，檢討成效並訂定防再犯對策。'
                  ],
                  example: '升級檢驗設備並公開第三方複檢報告挽回信心。'
                }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '等退費賠償結束就算危機處理完畢', right: '善後期仍須檢討成因、改善制度防再犯並重建商譽' },
        { wrong: '越多人各自對外解釋越好', right: '應遵守「統一性原則」設單一發言窗口，避免訊息不一引發二次傷害' },
        { wrong: '「啟動危機處理小組」屬於處置期工作', right: '啟動小組與確認危機位置屬於「爆發期」；避免擴大、迅速解除與統一發言才屬「處置期」' }
      ],
      recap: [
        { q: '「處理得當可化危機為轉機」描述危機哪項特性？', a: '機會性（雙面性／轉機性）' },
        { q: '即時性原則通常要求在幾小時內掌握並說明？', a: '48 小時內' },
        { q: '「迅速解除危機」要掌握哪三個原則？', a: '時間最短、損失最低、資源最少' },
        { q: '啟動危機處理小組與設統一發言窗口各屬哪一期？', a: '啟動小組＝爆發期；統一發言窗口＝處置期' }
      ]
    },
    {
      id: 'swot',
      shortTitle: '願景與 SWOT',
      title: '企業願景與 SWOT 四象限交叉策略矩陣',
      subtitle: '願景發展三步驟與五大特質，搭配內部（S・W）× 外部（O・T）交叉策略',
      mnemonic: 'SO 增・WO 扭・ST 多・WT 防（內 S/W × 外 O/T）｜發展→瞄準→實現願景',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、企業願景：目的、內容、步驟與五大特質',
            items: [
              { badge: '目的', tone: 'blue', title: '核心價值與藍圖', desc: '檢視自身資源能力後提出的長期挑戰目標，用來堅定上下信念並彰顯核心價值。' },
              { badge: '內容 3 項', title: '涵蓋範圍', desc: '① 經營秉持的基本信念 ② 企業扮演的角色與責任 ③ 追求的目標（不含日常商品製作步驟）。' },
              { badge: '發展 3 步', tone: 'purple', title: '願景落地流程', desc: '發展願景 → 瞄準願景 → 實現願景。' },
              { badge: '5 大特質', tone: 'green', title: '好願景必備條件', desc: '穩定的（長遠不任意改）、具體的（能想像未來）、可行的（努力可達）、有重點（清楚好依循）、明瞭的（簡單易溝通）。' }
            ]
          },
          {
            kind: 'quadGrid',
            title: '二、SWOT 因素判斷（內／外 × 有利／不利）',
            data: {
              xLabels: ['有利條件', '不利條件'],
              yLabels: ['內部環境\n（企業自身）', '外部環境\n（市場大環境）'],
              cells: [
                { code: 'S 優勢', title: 'Strengths（內・利）', tone: 'green', items: ['成本具競爭性・資金充裕', '品牌形象佳・知名度高', '獨家專利技術・行銷強・管理健全'] },
                { code: 'W 劣勢', title: 'Weaknesses（內・弊）', tone: 'red', items: ['設備老舊・產能或資金不足', '缺乏專利保護・技術落後', '行銷通路弱・管理制度不健全'] },
                { code: 'O 機會', title: 'Opportunities（外・利）', tone: 'blue', items: ['景氣向好・市場需求快速成長', '政府政策支持・貿易障礙降低', '原物料成本下降・對手退出'] },
                { code: 'T 威脅', title: 'Threats（外・弊）', tone: 'amber', items: ['景氣衰退・市場成長趨緩', '新競爭者湧入・替代品出現', '不利法規・貿易障礙或供應商議價強'] }
              ]
            }
          },
          {
            kind: 'quadGrid',
            title: '三、四大交叉策略行動（TOWS 策略配對）',
            data: {
              xLabels: ['搭 O 機會（外・利）', '對 T 威脅（外・弊）'],
              yLabels: ['用 S 優勢\n（內・利）', '補 W 劣勢\n（內・弊）'],
              cells: [
                { code: 'SO 增長性', title: '優勢 ＋ 機會', tone: 'green', desc: '內外皆佳：擴大投資、增產研發或積極拓展新市場。', example: '研發強的運動品牌趁健康風潮推出智慧系列。' },
                { code: 'ST 多元化', title: '優勢 ＋ 威脅', tone: 'purple', desc: '自身強但外部險峻：善用核心優勢跨入新領域以分散風險、穩固地位。', example: '製造能力強的電腦廠跨足車用電子零件。' },
                { code: 'WO 扭轉性', title: '劣勢 ＋ 機會', tone: 'blue', desc: '外有機會但己有短板：透過策略聯盟、強化管理或調整模式補強弱點。', example: '缺實體通路的新創飲品與便利商店合作上架。' },
                { code: 'WT 防禦性', title: '劣勢 ＋ 威脅', tone: 'red', desc: '內外交迫：縮編降本、關閉虧損據點、守住市場以減少損失。', example: '客流下降且高租金分店先關閉以保存現金。' }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '政府補助或市場成長屬於企業的「S 優勢」', right: '外在大環境利多屬「O 機會」，S/W 僅限企業自身內部條件' },
        { wrong: '遇到 W＋T 就該砸重金擴張搶市', right: '內外交迫宜採 WT 防禦性策略，縮編止血保存現金' },
        { wrong: '企業願景越模糊越有想像空間', right: '企業願景應具備穩定、具體、可行、有重點與明瞭五大特質' }
      ],
      recap: [
        { q: '企業願景的發展三步驟？', a: '發展願景 → 瞄準願景 → 實現願景' },
        { q: '企業願景應具備哪五大特質？', a: '穩定的・具體的・可行的・有重點・明瞭的' },
        { q: 'WO 與 ST 分別叫什麼策略？', a: 'WO＝扭轉性策略；ST＝多元化策略' }
      ]
    }
  ],

  // 保留既有全部 pair IDs，僅補齊新重點（願景與危機特性/原則）
  pairs: [
    // u2-entrepreneur（只考企業家特質與角色）
    { id: 'c2-p01', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '自主性（特質）', b: '獨立決策・掌握主導權' },
    { id: 'c2-p02', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '預警性（前瞻性）', b: '提前察覺市場變化趨勢' },
    { id: 'c2-p03', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '資源整合者（角色）', b: '統籌資金、人力與技術' },
    { id: 'c2-p03b', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '決策者（仲裁者）', b: '拍板方向・化解歧見' },
    { id: 'c2-p03c', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '新產品（熊彼得創新）', b: '推出前所未見的新商品或服務' },
    { id: 'c2-p03d', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '新技術（熊彼得創新）', b: '導入新製程工法或數位科技' },
    { id: 'c2-p03e', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '新市場（熊彼得創新）', b: '開拓未開發的新客群或區域' },
    { id: 'c2-p03f', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '新原料（熊彼得創新）', b: '採用替代性原料或新能源' },
    { id: 'c2-p03g', topicId: 'entrepreneur', unit: 'u2-entrepreneur', unitName: '企業家特質與角色', a: '新產業組織（熊彼得創新）', b: '打造新營運架構或媒合平台' },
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
    // u2-insurance（關係人與險種）
    { id: 'c2-p14', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '要保人', b: '簽約投保並繳交保費者' },
    { id: 'c2-p15', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '受益人', b: '事故後有權領取保險金者' },
    { id: 'c2-p16', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '被保險人', b: '風險事故發生之受保障主體' },
    { id: 'c2-p16b', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '保險人', b: '承擔風險並負責理賠者' },
    { id: 'c2-p16c', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '火災保險（財產險）', b: '火災致動產與不動產損害（不含土地）' },
    { id: 'c2-p16d', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '海上保險（財產險）', b: '航行船舶與貨物之危險損害' },
    { id: 'c2-p16e', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '陸空保險（財產險）', b: '陸上・內河・航空運輸財產損害' },
    { id: 'c2-p16f', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '保證保險（財產險）', b: '員工不誠實或債務人不履約損失' },
    { id: 'c2-p16g', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '產品責任險', b: '產品瑕疵致第三人體傷或財損責任' },
    { id: 'c2-p16h', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '公共意外責任險', b: '營業場地意外致第三人體傷財損' },
    { id: 'c2-p16i', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '死亡保險（人壽險）', b: '保險期間身故給付（定期／終身）' },
    { id: 'c2-p16j', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '生存保險（人壽險）', b: '期滿被保險人仍生存始給付' },
    { id: 'c2-p16k', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '生死合險（人壽險）', b: '同時涵蓋死亡與生存兩種條件' },
    { id: 'c2-p16l', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '健康保險（人身險）', b: '疾病或分娩所致失能・死亡給付' },
    { id: 'c2-p16m', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '傷害保險（人身險）', b: '意外傷害所致失能・死亡給付' },
    { id: 'c2-p16n', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '年金保險（人身險）', b: '期間內一次或分期定額給付' },
    { id: 'c2-p16o', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '職業災害保險', b: '勞保局承保・15 歲以上勞工職傷病' },
    { id: 'c2-p16p', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '風險移轉（保險功能）', b: '事故前將損失風險移由保險人承擔' },
    { id: 'c2-p16q', topicId: 'insurance', unit: 'u2-insurance', unitName: '企業保險與險種', a: '風險融資（保險功能）', b: '發生後領取保險金彌補損失' },
    // u2-crisis（三階段＋七特性與六原則核心）
    { id: 'c2-p17', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機潛伏期（發生前）', b: '擬定 SOP・事先進行演練' },
    { id: 'c2-p18', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機爆發期（發生時）', b: '立即啟動應變小組通知' },
    { id: 'c2-p18b', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機處置期（發生時）', b: '誠實說明・控制損害擴大' },
    { id: 'c2-p19', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機善後期（發生後）', b: '檢討成因・重建品牌信譽' },
    { id: 'c2-p19b', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '危機機會性（雙面性）', b: '妥善因應可化危機為轉機' },
    { id: 'c2-p19c', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '即時性原則（48 小時）', b: '黃金時間內迅速掌握並說明' },
    { id: 'c2-p19d', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '統一性原則', b: '專責單位指揮・單一發言窗口' },
    { id: 'c2-p19e', topicId: 'crisis', unit: 'u2-crisis', unitName: '危機處理三階段', a: '責任性原則', b: '勇於擔責補償・絕不推諉' },
    // u2-swot（願景與 SWOT 策略）
    { id: 'c2-p20', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：SO 策略', b: '增長性（擴大優勢搶機會）' },
    { id: 'c2-p21', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：WO 策略', b: '扭轉性（補強短板搭機會）' },
    { id: 'c2-p22', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：ST 策略', b: '多元化（強項分散外在威脅）' },
    { id: 'c2-p23', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: 'SWOT：WT 策略', b: '防禦性（縮減規模度過危機）' },
    { id: 'c2-p24', topicId: 'swot', unit: 'u2-swot', unitName: 'SWOT 交叉策略', a: '企業願景發展三步驟', b: '發展 → 瞄準 → 實現願景' }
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

  // 既有 c2-s01～s07 原樣保留；新增 c2-s08～s11 強化多對一實戰判定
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
      id: 'c2-s11',
      topicId: 'swot',
      unit: 'u2-swot',
      unitName: 'SWOT 交叉策略',
      title: 'SWOT 四大交叉策略配對',
      buckets: ['SO 增長性', 'WO 扭轉性', 'ST 多元化', 'WT 防禦性'],
      items: [
        { text: '研發強＋健康潮，擴大投資新品', bucket: 'SO 增長性' },
        { text: '缺乏通路＋市場成長，異業結盟上架', bucket: 'WO 扭轉性' },
        { text: '技術強＋競品威脅，跨足新領域避險', bucket: 'ST 多元化' },
        { text: '高租金＋景氣衰退，關店縮編保現金', bucket: 'WT 防禦性' },
        { text: '產能不足＋政府補助，借力補強擴線', bucket: 'WO 扭轉性' }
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
      id: 'c2-s10',
      topicId: 'crisis',
      unit: 'u2-crisis',
      unitName: '危機處理三階段',
      title: '危機處理六大原則歸隊',
      buckets: ['即時性', '真實性', '統一性', '責任性'],
      items: [
        { text: '48 小時內迅速掌握並對外說明', bucket: '即時性' },
        { text: '公開真實原因與進度不隱瞞', bucket: '真實性' },
        { text: '指定單一發言人避免各說各話', bucket: '統一性' },
        { text: '主動退費補償且絕不推託卸責', bucket: '責任性' },
        { text: '專責單位統一指揮調度資源', bucket: '統一性' },
        { text: '停售並承認瑕疵不找藉口', bucket: '責任性' }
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
    },
    {
      id: 'c2-s08',
      topicId: 'startup-modes',
      unit: 'u2-startup',
      unitName: 'SOHO 與網路開業',
      title: '網路開業收入來源歸隊',
      buckets: ['廣告／手續費／刊登費（平台方）', '銷貨收入（賣家／遊戲）', '分潤／業配／抖內（創作者）'],
      items: [
        { text: '入口網站版位廣告', bucket: '廣告／手續費／刊登費（平台方）' },
        { text: '拍賣平台抽成與刊登費', bucket: '廣告／手續費／刊登費（平台方）' },
        { text: '自設網店賣商品', bucket: '銷貨收入（賣家／遊戲）' },
        { text: '線上遊戲販售虛擬寶物', bucket: '銷貨收入（賣家／遊戲）' },
        { text: 'YouTuber 工商置入推薦', bucket: '分潤／業配／抖內（創作者）' },
        { text: '觀眾觀看直播自願打賞', bucket: '分潤／業配／抖內（創作者）' }
      ]
    },
    {
      id: 'c2-s07',
      topicId: 'insurance',
      unit: 'u2-insurance',
      unitName: '企業保險與險種',
      title: '保險大類：財產保險 vs 人身保險',
      buckets: ['財產保險（產險）', '人身保險（壽／健／傷／職災）'],
      items: [
        { text: '火災保險（含地震・水災・颱風險）', bucket: '財產保險（產險）' },
        { text: '海上保險（船舶與貨物）', bucket: '財產保險（產險）' },
        { text: '陸空保險（陸路・內河・航空貨物）', bucket: '財產保險（產險）' },
        { text: '保證保險（員工不誠實・債務不履約）', bucket: '財產保險（產險）' },
        { text: '產品責任險・公共意外責任險', bucket: '財產保險（產險）' },
        { text: '人壽保險（死亡・生存・生死合險）', bucket: '人身保險（壽／健／傷／職災）' },
        { text: '健康保險・傷害保險', bucket: '人身保險（壽／健／傷／職災）' },
        { text: '年金保險・職業災害保險', bucket: '人身保險（壽／健／傷／職災）' }
      ]
    },
    {
      id: 'c2-s09',
      topicId: 'insurance',
      unit: 'u2-insurance',
      unitName: '企業保險與險種',
      title: '兩大責任險理賠範圍判定',
      buckets: ['產品責任險理賠', '公共意外責任險理賠', '不屬上述兩者理賠'],
      items: [
        { text: '熱飲杯未標燙口致顧客燙傷', bucket: '產品責任險理賠' },
        { text: '餐點受汙染造成顧客食物中毒', bucket: '產品責任險理賠' },
        { text: '賣場地濕未放警示牌顧客滑倒', bucket: '公共意外責任險理賠' },
        { text: '餐廳天花板剝落砸傷客人', bucket: '公共意外責任險理賠' },
        { text: '飲品口味偏淡不如預期', bucket: '不屬上述兩者理賠' },
        { text: '火災燒毀廠房下方之土地價值', bucket: '不屬上述兩者理賠' }
      ]
    }
  ]
});

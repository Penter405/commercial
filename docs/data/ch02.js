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
      title: '企業家精神：五大特質、五大角色、熊彼得創新說與社會貢獻',
      subtitle: '內在特質與組織角色各自獨立，並涵蓋創新五模式與三大社會貢獻',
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
                    { title: '決策者（仲裁者）', desc: '決定企業發展方向，並排解內部衝突與歧見。' },
                    { title: '資源整合者', desc: '有效統籌資金、人力、技術與資訊等各項資源。' },
                    { title: '資訊傳遞者', desc: '負責內外部情報交流，並與產業或政府溝通政策。' },
                    { title: '人際關係維繫者', desc: '擔任聯絡與協商窗口，維護客戶、供應商及夥伴關係。' },
                    { title: '公益者', desc: '落實社會責任，回饋社區與關注環境永續。' }
                  ]
                }
              ],
              note: '以上兩欄各自獨立，僅並列整理，非一對一對應關係。'
            }
          },
          {
            kind: 'cards',
            title: '二、熊彼得五種創新模式',
            badge: '知識延伸',
            tone: 'purple',
            items: [
              { badge: '1', tone: 'purple', color: 'var(--link-4)', title: '新產品', desc: '推出過去未曾出現的全新商品或服務。' },
              { badge: '2', tone: 'purple', color: 'var(--link-4)', title: '新技術', desc: '導入新的生產工法、製程或數位技術。' },
              { badge: '3', tone: 'purple', color: 'var(--link-4)', title: '新市場', desc: '開拓原本尚未開發的新客群或地區市場。' },
              { badge: '4', tone: 'purple', color: 'var(--link-4)', title: '新原料', desc: '採用替代性原料或新能源來投入生產。' },
              { badge: '5', tone: 'purple', color: 'var(--link-4)', title: '新產業組織', desc: '建立新的商業組織形式或平台媒合架構。' }
            ]
          },
          {
            kind: 'cards',
            title: '三、企業家對社會的三大貢獻',
            items: [
              { badge: '商品服務', title: '提升生活品質', desc: '生產優良產品、提供便利優質服務。' },
              { badge: '就業安定', title: '創造就業機會', desc: '提供工作崗位，促進社會穩定與家庭所得。' },
              { badge: '經濟發展', title: '貢獻稅收與競爭力', desc: '帶動產業創新並增加政府稅收。' }
            ]
          }
        ]
      },
      hook: '愛創新的老闆到底是「特質」還是「角色」？而開創共享平台又屬於哪一種創新？',
      goals: ['分清五大特質與五大角色', '辨識熊彼得五種創新模式', '掌握三大社會貢獻'],
      lab: {
        type: 'conditionJudge',
        title: '特質・角色・創新模式快判',
        options: ['人格特質', '組織角色', '熊彼得創新'],
        cases: [
          { q: '預警性（前瞻性）：提前洞察高齡化照護商機。', ans: '人格特質', why: '這是創業者本身的洞察力與前瞻傾向，屬於內在人格特質。' },
          { q: '資源整合者：統籌資金、人力與技術推動專案。', ans: '組織角色', why: '這是企業家對組織與業務所扮演的協調職責。' },
          { q: '採用全新的替代能源降低製造成本。', ans: '熊彼得創新', why: '符合熊彼得創新五模式中的「新原料的使用」。' },
          { q: '擔任內外部窗口並與政府溝通產業政策。', ans: '組織角色', why: '屬於組織角色中的「資訊傳遞者」。' }
        ]
      },
      misconceptions: [
        { wrong: '表列第 1 項特質一定對應第 1 項角色', right: '五大特質與五大角色是兩份各自獨立清單，沒有一對一對應' },
        { wrong: '創新只能靠發明前所未有的新產品', right: '熊彼得指出新技術、新市場、新原料、新產業組織都算創新' }
      ],
      recap: [
        { q: '負責拍板方向與化解歧見的角色？', a: '決策者（仲裁者）' },
        { q: '熊彼得五種創新包含哪五項？', a: '新產品・新技術・新市場・新原料・新產業組織' },
        { q: '企業家對社會的三項貢獻？', a: '優質商品服務・創造就業安定・稅收與經濟競爭力' }
      ]
    },
    {
      id: 'startup-modes',
      shortTitle: 'SOHO 與網路開業',
      title: 'SOHO 兩種分類方式 & 網路開業型態與收入來源',
      subtitle: '區分「工作性質」與「工作型態」兩組獨立分類，並完整比較網路開業平台方與經營者的收入模式',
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
              root: 'SOHO（家庭辦公室／小型居家辦公）',
              rootSub: '以下兩條分類軸彼此獨立，可交叉組合',
              branches: [
                {
                  title: '依「工作性質」分類',
                  badge: '4 種專長',
                  tone: 'blue',
                  sub: '看從事哪一類專業內容',
                  children: [
                    { title: '創意型 SOHO', desc: '運用設計美感、發想與創作能力執行企劃或產出作品', example: '品牌視覺設計・影音剪輯・商業插畫', tone: 'blue' },
                    { title: '資訊型 SOHO', desc: '具備程式撰寫、軟硬體整合與網路系統維運專長', example: '網站開發・App 製作・系統維護', tone: 'blue' },
                    { title: '諮詢型 SOHO', desc: '憑藉特定領域專業知識與經驗提供顧問建議或輔導', example: '財稅顧問・職涯諮詢・企業診斷', tone: 'blue' },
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
              note: 'SOHO 優缺點：優點＝工時地點彈性、省通勤成本、依專長發展；缺點＝收入較不穩定、缺乏企業福利與團隊支援、須高度自律。\n相似名詞：自由工作者（Freelancer，無長期固定雇主按件計酬）／斜槓族（Slasher，同時具備兩項以上專業身分）／宅經濟（居家工作與居家消費帶動之商機）。'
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
              note: '網路開業優勢：節省店面租金、水電與現場人力成本，突破地域與時間限制接觸更多客群。\n名詞辨析：網紅／網美（具網路知名度者）／KOL（關鍵意見領袖，能影響受眾消費決策者）／業配（廠商付費合作推廣）／抖內（Donate，觀眾自願贊助）／Podcast（線上音頻節目，製作者稱 Podcaster）。'
            }
          }
        ]
      },
      hook: '同樣是在家工作寫程式，為什麼有人算「自雇型」，有人卻算「在職型」？直播平台跟直播主賺的錢又差在哪？',
      goals: ['區分 SOHO 工作性質與工作型態兩條獨立軸', '比較平台方與賣家／創作者的收入來源', '分清業配・抖內・KOL・斜槓族'],
      lab: {
        type: 'conditionJudge',
        title: 'SOHO 與網路開業收入快判',
        options: ['銷貨收入', '廠商廣告費為主', '分潤／業配／抖內', '工作型態（非性質）'],
        cases: [
          { q: '白天在公司當會計，下班接案做記帳的「兼差型 SOHO」。', ans: '工作型態（非性質）', why: '兼差型看的是「有無正職與僱傭方式」，不是專業技能領域。' },
          { q: '個人賣家在拍賣網站販售二手相機賺取價差。', ans: '銷貨收入', why: '賣家直接出售商品取得貨款，與平台收刊登／手續費不同。' },
          { q: '經營 YouTube 頻道的創作者主要收入結構。', ans: '分潤／業配／抖內', why: '創作者與平台分潤廣告／訂閱，並搭配業配合作與觀眾抖內。' },
          { q: '提供搜尋與新聞資訊的入口網站主要收入來源。', ans: '廠商廣告費為主', why: '入口網站靠流量吸引廠商投放版位廣告。' }
        ]
      },
      misconceptions: [
        { wrong: '創意型 SOHO 就一定是創業型 SOHO', right: '工作性質（做什麼）與工作型態（僱傭關係）互相獨立，創意型也可以是自雇、兼差或遠端在職' },
        { wrong: '拍賣網站平台與拍賣賣家收入都靠賣貨', right: '平台方靠廣告／手續費／刊登費；賣家才靠銷貨收入' }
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
      subtitle: '外部環境風險（不可直控）與內部管理風險（可改善）',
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
              { title: '市場風險', badge: '不可直控', tone: 'red', desc: '景氣波動、消費需求改變或競爭者大量湧入致市場飽和。', example: '同業密集展店引發價格戰。' },
              { title: '法律風險', badge: '須合規', tone: 'amber', desc: '政府政策、稅制或產業法規突然修正提高遵循成本。', example: '環保新規要求全面改用可分解包材。' },
              { title: '災害風險', badge: '可投保', tone: 'amber', desc: '天災、疫病、火災或職災造成人員傷亡與營運中斷。', example: '強震與颱風導致倉儲與物流停擺。' }
            ]
          },
          {
            title: '內部風險（自身管理）',
            badge: '可控度高',
            tone: 'blue',
            sub: '可透過制度設計、財務控管與溝通協商加以改善',
            items: [
              { title: '經營風險', badge: '優化管理', tone: 'green', desc: '管理不善、技術能力不足、決策或行銷策略失誤。', example: '人員流動率過高使服務品質不穩。' },
              { title: '資金風險', badge: '強化財控', tone: 'green', desc: '現金周轉失靈、應收帳款收不回或財務槓桿過高。', example: '客戶拖欠貨款造成發薪困難。' },
              { title: '合夥風險', badge: '明定契約', tone: 'green', desc: '創辦團隊理念不合、權責與利潤分配不清。', example: '股東意見歧異導致中途拆夥。' }
            ]
          }
        ],
        note: '常見風險因應方式：風險規避（避開高風險業務）、風險降低／控制（加強預防與內控）、風險自留（小額損失自行承擔）、風險移轉（投保企業保險轉嫁給保險人）。'
      },
      hook: '為什麼「股東吵架拆夥」可以靠自己防範，但「颱風停班與景氣變差」卻得靠應變和保險？',
      goals: ['分清外部環境風險與內部管理風險', '體會風險降低與風險移轉（保險）的差異'],
      lab: { type: 'riskDial' },
      misconceptions: [
        { wrong: '資金周轉不靈屬於市場大環境，算外部風險', right: '現金控管屬企業自身財務管理，歸類為內部風險' },
        { wrong: '買了保險就代表風險完全不會發生', right: '保險是「風險移轉」，發生時由保險人承擔損失，並不會消除風險本身' }
      ],
      recap: [
        { q: '外部三大風險是？', a: '市場風險・法律風險・災害風險' },
        { q: '內部三大風險是？', a: '經營風險・資金風險・合夥風險' }
      ]
    },
    {
      id: 'insurance',
      shortTitle: '企業保險',
      title: '企業保險：四大關係人・財產與人身保險完整分類樹',
      subtitle: '涵蓋財產保險 5 大類、人身保險 4 大類＋職災保險、兩大責任險與賠償限額',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'flowBand',
            title: '一、保險契約四大關係人關係圖',
            badge: '得互為同一人',
            tone: 'blue',
            data: {
              lanes: [
                {
                  label: '契約與資金流',
                  tone: 'amber',
                  sub: '誰訂約繳錢 → 誰收錢理賠',
                  nodes: [
                    { title: '要保人', sub: '簽約・負交付保費義務', tone: 'amber', edge: '交付保費' },
                    { title: '保險人（承保人）', sub: '保險公司（職災險為勞保局）', tone: 'blue', edge: '支付保險金' },
                    { title: '受益人', sub: '依約享有賠償／給付請求權', tone: 'purple' }
                  ]
                },
                {
                  label: '保障標的',
                  tone: 'green',
                  sub: '誰承受風險損害',
                  nodes: [
                    { title: '被保險人', sub: '事故發生時遭受損害之主體・享有賠償請求權', tone: 'green', arrowDir: 'both', edge: '可約定同一人' },
                    { title: '要保人／受益人', sub: '實務上要保人、被保險人、受益人得為同一人', tone: 'gray' }
                  ]
                }
              ],
              note: '區辨重點：保險人有「保費請求權」，事故發生時負「理賠義務」；要保人負「繳費義務」；被保險人是「受保障主體」；受益人領取「保險金」。'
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
                    {
                      title: '火災保險',
                      desc: '保標的：火災造成損害之動產與不動產（不含土地）',
                      tags: ['延伸：颱風險', '延伸：地震險', '延伸：水災險'],
                      tone: 'blue'
                    },
                    {
                      title: '海上保險',
                      desc: '保標的：海上航行危險所致損害之財產（船舶、貨物）；依約可延展至內河、湖泊或內陸水道與陸上',
                      tone: 'blue'
                    },
                    {
                      title: '陸空保險',
                      desc: '保標的：陸上、內河及航空運輸過程中發生危險造成損害之財產',
                      tone: 'blue'
                    },
                    {
                      title: '保證保險',
                      desc: '保標的：員工不誠實行為或債務人不履行債務造成損失之賠償責任',
                      tone: 'blue'
                    },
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
                    {
                      title: '健康保險',
                      desc: '保標的：人身健康（疾病、分娩及其所致失能或死亡）',
                      tone: 'green'
                    },
                    {
                      title: '傷害保險',
                      desc: '保標的：人身安全（意外傷害及其所致失能或死亡）',
                      tone: 'green'
                    },
                    {
                      title: '年金保險',
                      desc: '保標的：於保險期間內依約一次或分期給付一定金額',
                      tone: 'green'
                    },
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
            title: '三、企業最常見兩大責任險細節比較',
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
              note: '賠償責任限額看 4 層：每人體傷上限／每意外事故體傷上限（所有受害者加總）／每意外事故財損上限／保險期間最高累計賠償上限。'
            }
          },
          {
            kind: 'cards',
            title: '四、企業保險兩大功能與法定常見險種',
            items: [
              { badge: '發生前', tone: 'blue', color: 'var(--link-0)', title: '風險移轉', desc: '在風險發生前，以可預期保費將重大損失風險轉嫁給保險人承擔。' },
              { badge: '發生後', tone: 'green', color: 'var(--success)', title: '風險融資', desc: '在事故發生後，取得保險理賠金彌補財務損失，維持營運不中斷。' },
              { badge: '依法應保', tone: 'amber', color: 'var(--warning)', title: '常見企業投保項目', desc: '勞工保險（含職災保險）、產品責任險、公共意外責任險，另視需求投保財產險或關鍵人員壽險。' }
            ]
          }
        ]
      },
      hook: '電影院買了「每人 100 萬、每事故 1,000 萬」的公共意外險，如果 12 位觀眾受傷各求償 120 萬，保險公司到底賠多少？',
      goals: ['辨識四大關係人權利義務', '熟記財產保險 5 大類與人身保險 4＋1 類', '搞懂責任險賠償上限與兩大功能'],
      lab: { type: 'insuranceSim' },
      examples: [
        { title: '職災保險的特殊保險人', desc: '與一般商業保險不同，職業災害保險的保險人是「勞工保險局」，強制保障年滿 15 歲以上勞工（含上下班通勤事故與職業病）。' },
        { title: '海上保險可延展範圍', desc: '主要保航行船舶與貨物；實務上依契約約定，也可延展至內河、湖泊、內陸水道與陸上段。' }
      ],
      misconceptions: [
        { wrong: '火災保險連工廠底下的「土地」也會一起理賠', right: '火災險只保動產與建築物等不動產，「不含土地」' },
        { wrong: '買了產品責任險，消費者抱怨「東西不好吃／沒瘦下來」也能賠', right: '須因產品缺陷造成第三人「體傷或財損」才理賠' },
        { wrong: '年金保險與死亡保險屬於財產保險', right: '兩者皆屬人身保險；財產保險包含火險、海上、陸空、保證、責任險' }
      ],
      recap: [
        { q: '財產保險細分哪 5 大類？', a: '火災・海上・陸空・保證・責任保險' },
        { q: '人壽保險細分哪 3 種？', a: '死亡保險（定期／終身）・生存保險・生死合險' },
        { q: '風險移轉 vs 風險融資差別？', a: '發生前轉嫁給保險人 vs 發生後領保險金補損失' },
        { q: '負繳保費義務的是哪位關係人？', a: '要保人' }
      ]
    },
    {
      id: 'crisis',
      shortTitle: '危機處理',
      title: '危機處理三階段流程與關鍵行動',
      subtitle: '發生前（潛伏期）→ 發生時（爆發期・處置期）→ 發生後（善後期）',
      hot: true,
      diagram: {
        type: 'stepTimeline',
        stages: [
          {
            step: '1',
            title: '潛伏期',
            time: '危機發生前',
            goal: '預先防備',
            tone: 'blue',
            points: [
              '預防危機發生：檢視自身弱點與外部威脅，提前採取補強措施',
              '研擬緊急應變計畫：建立危機處理 SOP、即時通報機制、設立應變小組並備齊應變資源',
              '進行危機處理演練：依 SOP 定期模擬演練，修正過程中發現的缺失'
            ],
            example: '食品廠定期模擬異物混入之通報、封存與回收演練。'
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
                  '迅速啟動危機處理小組：掌握原因與現況、研判危害程度並擬定解決方案',
                  '儘速確認危機所在：善用預警通報系統讓訊息暢通，即時傳達應變行動'
                ]
              },
              {
                title: '處置期（控制損害・轉危為安關鍵）',
                points: [
                  '避免危機擴大：跨部門協調支援與分工，優先保護人員與消費者安全',
                  '誠懇道歉與協商：坦誠面對責任並妥善與受害者談判協調，避免衝突升級',
                  '統一對外發言窗口：一致說明原因、進度與改善方向，降低不實揣測'
                ]
              }
            ],
            example: '檢出異常批次後立即全面停售退費，由單一發言人召開說明會。'
          },
          {
            step: '3',
            title: '善後期',
            time: '危機發生後',
            goal: '記取教訓・重建信任',
            tone: 'green',
            points: [
              '進行復原善後：安撫員工與利害關係人、恢復正常營運，重建企業形象與商譽',
              '評估危機處理績效：記錄成因與應變過程，檢討成效並訂定防再犯制度與精進應變能力'
            ],
            example: '升級檢驗流程、定期公開第三方法規稽核報告以挽回顧客信心。'
          }
        ]
      },
      hook: '出事後「裝死刪負評」和「第一時間公開道歉下架」，品牌信任指數會差多少？',
      goals: ['掌握潛伏期・爆發與處置期・善後期三階段工作', '體會誠懇溝通與單一窗口為何是轉危為安關鍵'],
      lab: { type: 'crisisSim' },
      misconceptions: [
        { wrong: '等退費賠償結束就算危機處理完畢', right: '善後期仍須檢討成因、改善制度防再犯並重建商譽' },
        { wrong: '越多人對外解釋越好', right: '應統一單一發言窗口，避免訊息不一造成揣測與二次傷害' }
      ],
      recap: [
        { q: 'SOP 與定期演練屬於哪個階段？', a: '潛伏期（發生前）' },
        { q: '誠懇道歉與統一窗口屬於哪個階段？', a: '處置期（發生時）' }
      ]
    },
    {
      id: 'swot',
      shortTitle: '願景與 SWOT',
      title: '企業願景與 SWOT 四象限交叉策略矩陣',
      subtitle: '內部（S・W）與外部（O・T）交叉策略',
      mnemonic: 'SO 增・WO 扭・ST 多・WT 防（內 S/W × 外 O/T）',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、企業願景的意義與特質',
            items: [
              { badge: '方向', tone: 'blue', title: '前瞻藍圖', desc: '描繪企業中長期希望達成的理想狀態，作為策略擬定依據。' },
              { badge: '共識', tone: 'green', title: '凝聚與激勵', desc: '具體明確且具挑戰性，能凝聚組織成員共識並指引資源配置。' }
            ]
          },
          {
            kind: 'quadGrid',
            title: '二、SWOT 因素判斷（內／外 × 有利／不利）',
            data: {
              xLabels: ['有利條件', '不利條件'],
              yLabels: ['內部環境\n（企業自身）', '外部環境\n（市場大環境）'],
              cells: [
                { code: 'S 優勢', title: 'Strengths（內・利）', tone: 'green', items: ['獨家專利或核心技術', '品牌形象佳、忠誠客群多', '資金充裕、人才素質高'] },
                { code: 'W 劣勢', title: 'Weaknesses（內・弊）', tone: 'red', items: ['設備老舊、產能不足', '行銷與通路能力薄弱', '資金短缺或流程效率低'] },
                { code: 'O 機會', title: 'Opportunities（外・利）', tone: 'blue', items: ['目標市場快速成長', '政府推動補助與利多政策', '競爭對手退出市場'] },
                { code: 'T 威脅', title: 'Threats（外・弊）', tone: 'amber', items: ['新競爭者湧入或價格戰', '替代品大量出現', '景氣衰退或法規趨嚴'] }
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
                { code: 'ST 多元化', title: '優勢 ＋ 威脅', tone: 'purple', desc: '自身強但外部險峻：善用核心優勢跨入新領域以分散風險。', example: '製造能力強的電腦廠跨足車用電子零件。' },
                { code: 'WO 扭轉性', title: '劣勢 ＋ 機會', tone: 'blue', desc: '外有機會但己有短板：透過策略聯盟或外部資源補強弱點。', example: '缺實體通路的新創飲品與便利商店合作上架。' },
                { code: 'WT 防禦性', title: '劣勢 ＋ 威脅', tone: 'red', desc: '內外交迫：縮編降本、關閉虧損據點或撤退止血。', example: '客流下降且高租金分店先關閉以保存現金。' }
              ]
            }
          }
        ]
      },
      hook: '自己有缺點（W），外部剛好又有大好機會（O），該咬牙硬衝還是找夥伴結盟？',
      goals: ['先分內／外再分利／弊判斷 SWOT', '熟練四組交叉策略配對（SO／WO／ST／WT）'],
      lab: { type: 'swotSandbox' },
      misconceptions: [
        { wrong: '政府補助或市場成長屬於企業的「S 優勢」', right: '外在大環境利多屬「O 機會」，S/W 僅限企業自身內部條件' },
        { wrong: '遇到 W＋T 就該砸重金擴張搶市', right: '內外交迫宜採 WT 防禦性策略，縮編止血保存現金' }
      ],
      recap: [
        { q: 'WO 叫什麼策略？', a: '扭轉性策略（補強短板搭機會）' },
        { q: 'ST 叫什麼策略？', a: '多元化策略（強項跨新領域避險）' }
      ]
    }
  ],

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
    // u2-insurance（只考保險關係人）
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
    }
  ]
});

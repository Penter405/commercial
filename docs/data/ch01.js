/* ============================================================================
   CH1 商業基本概念 — 100% 完整涵蓋重點整理（p.2～p.19）
   圖解：12 節互動視覺圖表｜測驗：12 個最小主題（全原創短詞，未複製 PDF 既有試題）
   ============================================================================ */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch01',
  shortTitle: 'CH1',
  title: '商業基本概念',
  icon: 'building',
  weight: '8%',
  color: 'var(--ch1)',
  softColor: 'var(--ch1-soft)',
  summary: '商業意義、四條件、五要素、生產效用、交易／貨幣／產銷演進、組織與資本貿易、現代特質、CSR／倫理／ESG／SDGs／社會企業。',
  highlights: ['四條件與五要素', '貨幣與產銷演進', '組織與 BOT/貿易', 'CSR/倫理/SDGs'],

  topics: [
    {
      id: 'conditions',
      shortTitle: '意義・條件・要素',
      title: '商業的意義、四項成立條件與五大要素',
      subtitle: '廣義商業＝固有（買賣）＋輔助（金融・仲介・運輸・倉儲）；成立缺一不可的四條件。',
      mnemonic: '四條件口訣：營（營利）・交（交易）・願（自願）・法（合法）',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '四項成立條件',
            summary: '必須「同時符合」四項，才能構成商業活動。',
            children: [
              { badge: '條件 1', title: '以營利為目的', sub: '追求合理利潤', desc: '排除純公益慈善或無償義賣（所得全捐）。', example: '咖啡廳賣飲品賺取利潤（✓）；義賣所得全數捐出（✕）。' },
              { badge: '條件 2', title: '發生交易行為', sub: '所有權／等價交換', desc: '必須牽涉買賣或勞務對價交換，單方贈與不算。', example: '向書店買漫畫（✓）；送朋友一本漫畫（✕）。' },
              { badge: '條件 3', title: '出於雙方自願', sub: '買賣合意', desc: '建立在雙方自由同意的基礎上，強迫推銷或掠奪不算。', example: '雙方議價成交（✓）；暴力脅迫低價讓售（✕）。' },
              { badge: '條件 4', title: '符合法律規範', sub: '合法交易', desc: '違禁品、詐欺、地下簽賭或違法轉售黃牛票皆不算。', example: '合法彩券行售券（✓）；私下販售非法改裝品（✕）。' }
            ]
          },
          {
            label: '狹義 vs 廣義商業',
            summary: '關鍵在於有沒有包含間接促成交易的「輔助商業」。',
            children: [
              { badge: '狹義（固有商業）', title: '直接買賣商品', sub: '批發業・零售業', desc: '直接從事商品買賣賺取價差的行業。' },
              { badge: '廣義商業', title: '固有 ＋ 輔助商業', sub: '間接促成交易完成', desc: '除買賣業外，還包含協助交易順利完成的金融、仲介、運輸、倉儲業。' }
            ]
          },
          {
            label: '五大經營要素',
            summary: '商業運作缺一不可的五項基礎元素。',
            children: [
              { badge: '要素 1', title: '商品', sub: '有形物品＋無形勞務', desc: '企業用來販售獲利的標的物（如手機、教學服務）。' },
              { badge: '要素 2', title: '勞力', sub: '體力＋腦力知識', desc: '經營者的經驗、技術證照與員工的心力付出。' },
              { badge: '要素 3', title: '資本', sub: '有形＋無形資本', desc: '有形（資金、機器、原料）與無形（商標、專利權）。' },
              { badge: '要素 4', title: '商業信用（商譽）', sub: '債權人信賴度', desc: '憑償債信譽取得的資金融通，如賒購或銀行融資。' },
              { badge: '要素 5', title: '商業組織', sub: '整合運用各要素', desc: '結合前四項要素並有效運作的營利團體。' }
            ]
          }
        ]
      }
    },
    {
      id: 'utilities',
      shortTitle: '生產與效用',
      title: '四種生產與六種效用轉換鏈',
      subtitle: '從天然資源一路到消費者手中；特別注意金融業與倉儲業皆創造「時間效用」。',
      mnemonic: '商業三效用：零售＝產權｜運輸＝地域（空間）｜倉儲與金融＝時間',
      hot: true,
      diagram: {
        type: 'flow',
        items: [
          { badge: '原始生產', title: '原始（本源）效用', sub: '農林漁牧礦', desc: '直接採集、開發自然資源的生產活動。', example: '果農採收梨子、漁民出海捕撈。', tags: ['原料生產', '自然資源'] },
          { badge: '形式生產', title: '形式效用', sub: '加工製造業', desc: '改變原料外型、性質或組合成為新商品。', example: '將生豆烘焙研磨成即溶咖啡粉。', tags: ['工業生產', '改變形態'] },
          { badge: '勞務生產', title: '勞務效用', sub: '服務業', desc: '提供無形專業技術或服務以獲取報酬。', example: '醫師看診、教師授課、剪髮造型。', tags: ['無形服務', '專業技術'] },
          { badge: '商業生產', title: '產權 / 地域 / 時間', sub: '零售・運輸・倉儲金融', desc: '連結生產與消費，包含所有權移轉（零售）、空間移動（運輸）、跨期保存或融資（倉儲・金融）。', example: '銀行提供貸款讓人提早買屋（時間效用）。', tags: ['所有權/占有效用', '空間/地方效用', '時間效用'] }
        ]
      }
    },
    {
      id: 'evolution-money',
      shortTitle: '交易與貨幣演進',
      title: '交易三時期 & 貨幣六時期（經濟學判別）',
      subtitle: '統測常考陷阱：經濟學上「支票不算貨幣，支票存款才算」；塑膠／虛擬貨幣也不算貨幣！',
      mnemonic: '不是貨幣三兄弟：支票（票據）・塑膠貨幣（卡）・虛擬貨幣（比特幣）',
      hot: true,
      diagram: {
        type: 'spectrum',
        leftEnd: '直接交換／實體貨幣',
        rightEnd: '信用延期／數位與虛擬',
        items: [
          { badge: '是貨幣', title: '商品貨幣', sub: '貝殼・皮革', desc: '物物交易後最早以實物兼作交易媒介，具自身價值。', tags: ['貨幣交易時期', '屬經濟學貨幣'] },
          { badge: '是貨幣', title: '金屬貨幣', sub: '金・銀・銅', desc: '方便分割與保存，具有共同價值計算標準。', tags: ['貨幣交易時期', '屬經濟學貨幣'] },
          { badge: '是貨幣', title: '信用貨幣', sub: '紙鈔・鑄幣・活存/支存', desc: '中國北宋「交子」為世界最早紙幣。注意：支票存款算貨幣，但單張「支票」不算！', tags: ['北宋交子', '支存 ✓／支票 ✕'] },
          { badge: '非貨幣！', title: '塑膠貨幣', sub: '信用卡・簽帳卡', desc: '屬信用交易時期的延遲支付工具，經濟學上不具價值儲藏功能，故不算貨幣。', tags: ['信用交易時期', '非經濟學貨幣'] },
          { badge: '是貨幣', title: '電子貨幣', sub: '儲值卡・電子錢包', desc: '將貨幣價值預先儲存在晶片卡或電子帳戶中。', tags: ['貨幣交易時期', '屬經濟學貨幣'] },
          { badge: '非貨幣！', title: '虛擬貨幣', sub: '比特幣・乙太幣', desc: '價格波動劇烈且缺乏穩定價值儲藏與法償力，經濟學上不屬於貨幣。', tags: ['加密資產', '非經濟學貨幣'] }
        ]
      }
    },
    {
      id: 'evolution-prod',
      shortTitle: '產銷與經濟演進',
      title: '產銷經營五時期 & 商業價值四時期',
      subtitle: '分辨「手工業＝產消分離」、「茅舍＝產銷分離」、「工廠＝複式簿記」。',
      mnemonic: '手工業分離「消」費・茅舍分離「銷」售・工廠誕生「複式簿記」',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '產銷經營五時期',
            summary: '依生產主體與管理制度演進區分。',
            children: [
              { badge: '自給自足', title: '家庭生產時期', sub: '產銷合一', desc: '以家庭成員與農產品為主，多餘才物物交換。' },
              { badge: '5～15 世紀', title: '手工業生產時期', sub: '產「消」分離・同業公會', desc: '專業工匠自備工具為客人訂製，出現類似同業公會組織。' },
              { badge: '16～17 世紀', title: '茅舍生產時期', sub: '產「銷」分離・代工包銷', desc: '商人給原料負責賣，工人僅加工，會計與管理萌芽（工廠前身）。' },
              { badge: '18 世紀', title: '工廠生產時期', sub: '機器分工・複式簿記', desc: '機器取代人力、重視成本效益，誕生借貸平衡的「複式簿記」制度。' },
              { badge: '19 世紀後', title: '現代化生產時期', sub: '公司組織・多角化', desc: '資本大眾化、國際化、自動化、網路化與商品客製化。' }
            ]
          },
          {
            label: '商業價值四時期',
            summary: '從第一級到第四級產業，附加價值由低到高。',
            children: [
              { badge: '第一級・低價值', title: '農業經濟', sub: '原始生產', desc: '初級產品、純粹自給自足（如農夫種稻自食）。' },
              { badge: '第二級', title: '工業經濟', sub: '形式生產', desc: '標準化量產、重視產品實用功能（如成衣廠量產服飾）。' },
              { badge: '第三級', title: '服務業經濟', sub: '勞務生產', desc: '客製化產品、重視服務品質（如量身訂做西裝）。' },
              { badge: '第四級・高價值', title: '體驗經濟', sub: '豐富顧客感受', desc: '個性化與情感體驗訴求（如觀光工廠 DIY 體驗）。' }
            ]
          }
        ]
      }
    },
    {
      id: 'orgs',
      shortTitle: '商業組織與法人',
      title: '商號、有限合夥、五種公司與法人二分',
      subtitle: '掌握法人資格、出資人數、清償責任、股權轉讓與表決權五大考點。',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '獨資・合夥・有限合夥',
            summary: '特別注意：獨資、合夥「無法人資格」，有限合夥是「社團法人」。',
            children: [
              { badge: '非法人・1 人', title: '獨資', sub: '無限清償責任', desc: '依商業登記法設立，個人獨資自負盈虧，股權可自由轉讓。' },
              { badge: '非法人・2 人+', title: '合夥', sub: '連帶無限責任', desc: '依商業登記法設立，任一人無力償還他人須扛全責；轉讓須全體同意。' },
              { badge: '社團法人', title: '有限合夥', sub: '普通無限＋有限', desc: '依有限合夥法設立，至少 1 名普通合夥人（無限）＋ 1 名有限合夥人（出資額為限）。' }
            ]
          },
          {
            label: '五種公司（公司法）',
            summary: '全具「社團法人」資格；股份轉讓與表決權（1人1權 vs 1股1權）常考！',
            children: [
              { badge: '2 人+・1人1權', title: '無限公司', sub: '連帶無限・全體同意轉讓', desc: '全部股東負連帶無限責任，高度重視彼此信任。' },
              { badge: '1 人+・1人1權', title: '有限公司', sub: '出資額為限・過半數同意', desc: '我國中小企業主流，最低只需 1 人股東即可設立。' },
              { badge: '1無限+1有限', title: '兩合公司', sub: '混合責任', desc: '由無限責任股東與有限責任股東共同組成。' },
              { badge: '1 人+・1股1權', title: '股份有限公司', sub: '自由轉讓・可公開發行', desc: '公開發行助於資本大眾化、所有權與經營權分離。' },
              { badge: '股東 ≤ 50 人', title: '閉鎖性股份有限公司', sub: '不公開・轉讓受限', desc: '可於章程訂定 1 股多權，適合新創團隊與家族企業。' }
            ]
          },
          {
            label: '社團 vs 財團法人',
            summary: '看成立基礎是「社員（人）」還是「財產」。',
            children: [
              { badge: '以人為基礎', title: '社團法人', sub: '營利或公益皆可', desc: '例：公司、有限合夥、政黨、工會。' },
              { badge: '以財產為基礎', title: '財團法人', sub: '僅限非營利公益', desc: '例：文教基金會、慈善基金會。' }
            ]
          }
        ]
      }
    },
    {
      id: 'capital-trade',
      shortTitle: '資本・貿易・經營',
      title: '資本來源（BOT）、通商區域（過境 vs 轉口）與五種經營商',
      subtitle: '補齊原本遺漏的重要範圍分類！區分「借道」與「加工包裝」。',
      mnemonic: '過境＝借道不加工｜轉口＝加工再改裝｜BOT＝興建→營運→移轉',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '依資本來源（含 BOT）',
            summary: '以政府持股比例是否超過 50% 作為公營／民營分界。',
            children: [
              { badge: '政府持股＞50%', title: '公營企業', sub: '如台電、中油', desc: '由政府出資且掌握過半股權經營之商業組織。' },
              { badge: '私人出資', title: '民營企業', sub: '如一般零售公司', desc: '由私人出資並承擔風險之獨資、合夥或公司。' },
              { badge: '政府＋民間', title: '公私合營 & BOT', sub: 'Build・Operate・Transfer', desc: 'BOT＝民間興建（Build）→特許營運（Operate）→期滿移轉政府（Transfer）。例：101 大樓、ETC、YouBike。' }
            ]
          },
          {
            label: '依通商區域',
            summary: '過境與轉口貿易都是經由「第三國」，差異在於有無加工改包裝！',
            children: [
              { badge: '同一國家', title: '國內交易', sub: '境內買賣', desc: '買賣雙方皆在同一個國家境內完成交易。' },
              { badge: '不同國家', title: '國際貿易', sub: '進口與出口', desc: '買賣雙方分處不同國家進行跨境商品交易。' },
              { badge: '純借道轉運', title: '過境貿易', sub: '不加工不改包', desc: '賣方借道第三國轉運至買方國，對第三國而言即過境貿易。' },
              { badge: '加工或改包裝', title: '轉口貿易', sub: '有加工再出口', desc: '商品先運往第三國加工或重新包裝後，再轉售至買方國。' }
            ]
          },
          {
            label: '依經營方式（五商）',
            summary: '先看「有無商品所有權」，再看「以誰的名義」經營。',
            children: [
              { badge: '有所有權', title: '自營商', sub: '自己買斷經營', desc: '擁有商品所有權、自負盈虧（例：傳統雜貨店）。' },
              { badge: '無所有權', title: '代理商（代辦商）', sub: '以委託人名義', desc: '代委託人交易賺佣金（例：廣告代理商）。' },
              { badge: '無所有權', title: '行紀商（牙行）', sub: '以自己名義買賣', desc: '受委託以自己名義從事動產買賣（例：報關行）。' },
              { badge: '無所有權', title: '居間商（掮客）', sub: '居間撮合介紹', desc: '協調買賣雙方成交賺介紹費（例：房仲）。' },
              { badge: '無所有權', title: '承攬商', sub: '以己名義承攬運送', desc: '接受委託負責商品運送業務（例：快遞公司）。' }
            ]
          }
        ]
      }
    },
    {
      id: 'traits',
      shortTitle: '現代特質與科技',
      title: '現代商業九大特質 & 七大科技創新心智圖',
      subtitle: '以「現代商業」為核心向外展開九大特質與最新數位概念（含共享經濟、無人商店）。',
      mnemonic: '專標大國業・人客多數（分工・標準・大眾・國際・業際・人性・客製・多角・數位）',
      hot: true,
      diagram: {
        type: 'radial',
        centerTitle: '現代商業',
        centerSub: '九大特質',
        items: [
          { badge: '特質 1', short: '分工專業化', title: '分工專業化', desc: '將複雜流程拆解由專人負責，提高效率與品質。' },
          { badge: '特質 2', short: '生產標準化', title: '生產標準化', desc: '依統一規格製造作業，確保品質穩定且便於量產。' },
          { badge: '特質 3', short: '資本大眾化', title: '資本大眾化', desc: '股票公開發行向大眾募資，促成所有權與經營權分離。' },
          { badge: '特質 4', short: '經營國際化', title: '經營國際化', desc: '突破國界進行跨國採購、設廠與行銷。' },
          { badge: '特質 5', short: '業際整合化', title: '業際整合化', desc: '不同產業彼此跨業合作互補資源。' },
          { badge: '特質 6', short: '管理人性化', title: '管理人性化', desc: '兼顧員工工作與家庭需求，如彈性上下班。' },
          { badge: '特質 7', short: '商品客製化', title: '商品客製化', desc: '採小量多樣生產，替顧客量身訂做。' },
          { badge: '特質 8', short: '經營多角化', title: '經營多角化', desc: '跨足多元跨領域事業以分散風險、擴大版圖。' },
          { badge: '特質 9＋科技', short: '資訊數位化', title: '資訊數位化＆七大科技', desc: '大數據、FinTech、IoT 物聯網、AI 人工智慧、共享經濟（如共享住宿/車）、工業 4.0、無人商店。', tags: ['大數據', 'FinTech', 'IoT', 'AI', '共享經濟', '工業 4.0', '無人商店'] }
        ]
      }
    },
    {
      id: 'social-csr-dev',
      shortTitle: '社會角色・CSR演進',
      title: '商業四大社會角色 VS CSR 三大發展時期',
      subtitle: '先分辨商業對「個人/社會/國家/世界」的影響，再看 CSR 如何從「只顧老闆」演進到「顧全社會」。',
      hot: true,
      diagram: {
        type: 'versus',
        left: {
          title: '商業四大社會角色',
          badge: '影響層面',
          items: [
            { label: '對個人', value: '滿足慾望、增加選擇、賺取所得' },
            { label: '對社會', value: '促進分工、創造就業、調節供需平衡物價' },
            { label: '對國家', value: '拓展貿易累積外匯、提高國民所得繁榮經濟' },
            { label: '對世界', value: '協助國際分工提升生活水準、促進文化交流' }
          ]
        },
        right: {
          title: 'CSR 觀念三大時期',
          badge: '演進順序',
          tone: 'good',
          items: [
            { label: '1. 個人責任（商人時期）', value: '只對「企業主」負責・目標：最大利潤' },
            { label: '2. 管理者責任（商業／信託管理）', value: '對「顧客/員工/老闆」負責（1930 年代）' },
            { label: '3. 廠商責任（企業／生活品質）', value: '對「整個社會」負責・改善問題（1960 年代）' }
          ]
        }
      }
    },
    {
      id: 'csr',
      shortTitle: 'CSR 四層金字塔',
      title: '企業社會責任金字塔與判斷原則',
      subtitle: '最常混淆「倫理」vs「自由裁量」：沒做到會被罵→倫理；沒做到不會被罵→自由裁量！',
      mnemonic: '經濟（錢）・法律（法）・倫理（社會期待・被動）・自由裁量（自願利他）',
      hot: true,
      diagram: {
        type: 'pyramid',
        layers: [
          { badge: '自願責任', short: '自由裁量責任', side: '主動利他・沒做不挨罵', title: '自由裁量責任（慈善責任）', desc: '企業自願捐助公益或投入環保志工，增進整體社會福祉。', tags: ['自願性', '公益捐贈'] },
          { badge: '道德責任', short: '倫理責任', side: '社會期待・沒做易被譴責', title: '倫理責任', desc: '雖未違法但應符合道德期待，如公平待客、誠實標示成分。', tags: ['無觸法', '社會期待'] },
          { badge: '義務責任', short: '法律責任', side: '守法底線', title: '法律責任', desc: '遵守勞基法、環保、食安、商品標示與智慧財產權法規。', tags: ['強制義務', '不可違法'] },
          { badge: '基礎責任', short: '經濟責任', side: '涉及金錢與報酬', title: '經濟責任（最基本）', desc: '提供合理價格產品、合理員工報酬並賺取利潤回饋股東。', tags: ['營利基礎', '最基本責任'] }
        ]
      }
    },
    {
      id: 'ethics',
      shortTitle: '企業倫理',
      title: '企業倫理對象（內／外）與五大不道德行為',
      subtitle: '注意：外包代工廠若剝削勞工，委託公司仍可能面臨企業倫理爭議。',
      diagram: {
        type: 'rings',
        outerLabel: '外部倫理對象（5 類）',
        innerLabel: '內部倫理對象（2 類）',
        outerItems: [
          { title: '消費者', sub: '誠信品質・重視回饋', desc: '提供安全優質產品，避免誇大不實廣告欺騙。' },
          { title: '供應商', sub: '守契約重信諾', desc: '與善盡社會責任之協力廠商公平往來。' },
          { title: '競爭者', sub: '良性競爭・尊重智財', desc: '不惡意詆毀、不侵權盜用專利商標。' },
          { title: '政府', sub: '守法配合政策', desc: '不透過賄賂官員換取不當利益。' },
          { title: '社會', sub: '環保永續・參與公益', desc: '不囤積哄抬物價、不破壞生態汙染環境。' }
        ],
        innerItems: [
          { title: '員工', sub: '合理薪資・安全福利', desc: '提供良好環境、升遷機會並重視勞工權益。' },
          { title: '股東', sub: '透明資訊・善盡管理', desc: '忠實經營謀取合理報酬並保障投資人權益。' }
        ]
      }
    },
    {
      id: 'esg-sdgs',
      shortTitle: 'ESG 與 SDGs',
      title: 'ESG 三支柱 & 聯合國 2015 SDGs 17 項目標',
      subtitle: 'ESG 是企業衡量指標；SDGs 是聯合國 2015 年提出的全球 17 項核心永續目標。',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: 'ESG 三大支柱',
            summary: '企業落實永續經營的三個核心面向。',
            children: [
              { badge: 'Environmental', title: 'E 環境保護', sub: '碳足跡・包材・綠能', desc: '涵蓋產品包裝減量、水資源利用、廢棄物管理與減碳。' },
              { badge: 'Social', title: 'S 社會責任', sub: '勞權・多元・參與', desc: '涵蓋勞工權益、多元友善職場、客戶關係與社區回饋。' },
              { badge: 'Governance', title: 'G 公司治理', sub: '透明・內控・供應鏈', desc: '涵蓋財務透明、內部稽核控管、股東權益與風險評估。' }
            ]
          },
          {
            label: '常見 SDGs 編號速記',
            summary: '2015 年聯合國提出，共 17 項核心目標、169 細項、230 指標。',
            children: [
              { badge: 'SDG 1 / 2', title: '消除貧窮・終結飢餓', sub: '日常：捐贈物資', desc: '確保基本溫飽與減輕弱勢經濟負擔。' },
              { badge: 'SDG 4 / 8', title: '優質教育・就業成長', sub: '企業：產學建教合作', desc: '提供學習培訓與合理安全之就業機會。' },
              { badge: 'SDG 6 / 7', title: '淨水衛生・永續能源', sub: '日常：隨手關燈', desc: '水資源回收再利用與推展再生綠能。' },
              { badge: 'SDG 12', title: '責任消費與生產', sub: '日常：自備環保杯袋', desc: '減少浪費與循環經濟包材設計。' },
              { badge: 'SDG 13', title: '氣候行動', sub: '企業：減少碳排放', desc: '採取具體減碳行動減緩全球暖化。' }
            ]
          }
        ]
      }
    },
    {
      id: 'social-ent',
      shortTitle: '社區・公益・社會企業',
      title: 'CSR 企業 vs 社會企業 vs 非營利組織三方比較',
      subtitle: '社會企業核心＝「改善社會問題（公益目標）」＋「透過營運自給自足（商業手段）」。',
      hot: true,
      diagram: {
        type: 'compare',
        rows: [
          { key: 'goal', label: '營運目標' },
          { key: 'method', label: '資金／經營方式' },
          { key: 'profit', label: '利潤用途' },
          { key: 'example', label: '原創舉例' }
        ],
        entities: [
          {
            id: 'csr-co',
            name: '承擔 CSR 的企業',
            values: {
              goal: '賺取利潤＋兼顧改善社會',
              method: '一般商業營運獲利',
              profit: '分配股東＋提撥部分做公益',
              example: '獲利後提撥營收贊助偏鄉體育'
            }
          },
          {
            id: 'soc-ent',
            name: '社會企業',
            values: {
              goal: '以改善社會問題為核心目標',
              method: '透過商業營運自給自足',
              profit: '多用於維持營運與擴大公益',
              example: '聘用弱勢者經營餐飲並循環培訓'
            }
          },
          {
            id: 'npo',
            name: '非營利組織（NPO）',
            values: {
              goal: '以改善社會問題為核心目標',
              method: '仰賴捐款、補助與募款',
              profit: '不得分配盈餘・全投入使命',
              example: '兒少關懷與慈善救助基金會'
            }
          }
        ],
        note: {
          badge: '社區任務與公益動機',
          title: '社區三大任務：環境保護・社會參與・教育文化',
          desc: '公益動機含利他（回饋社會）與利己（塑造形象）；方式分「資金贊助」與「親身投入志工」。'
        }
      }
    }
  ],

  // 100% 原創短詞配對 — 12 個純淨小主題完整涵蓋 CH1 PDF 全部重點（未複製任何 PDF 試題）
  pairs: [
    // u1-meaning: 商業意義、四條件與五要素 (10)
    { id: 'c1-m01', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '狹義商業（固有商業）', b: '直接買賣商品的批發零售業' },
    { id: 'c1-m02', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '廣義商業', b: '固有商業＋金融仲介運輸倉儲' },
    { id: 'c1-m03', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '以營利為目的（條件）', b: '排除純慈善與無償捐贈義賣' },
    { id: 'c1-m04', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '發生交易行為（條件）', b: '須有所有權移轉或等價交換' },
    { id: 'c1-m05', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '出於雙方自願（條件）', b: '建立在合意・排除強迫推銷' },
    { id: 'c1-m06', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '符合法律規範（條件）', b: '排除詐欺、簽賭與違法黃牛' },
    { id: 'c1-m07', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '商品（經營要素）', b: '供販售獲利的有形物與勞務' },
    { id: 'c1-m08', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '勞力（經營要素）', b: '體力勞動與經驗知識證照' },
    { id: 'c1-m09', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '資本（經營要素）', b: '資金設備原料＋商標專利權' },
    { id: 'c1-m10', topicId: 'conditions', unit: 'u1-meaning', unitName: '意義・四條件・五要素', a: '商業信用（商譽要素）', b: '憑償債信賴取得賒購或借貸' },

    // u1-utilities: 生產種類與六種效用 (7)
    { id: 'c1-u01', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '原始生產（原始效用）', b: '農林漁牧礦直接採集自然資源' },
    { id: 'c1-u02', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '形式生產（形式效用）', b: '加工製造改變原料外觀性質' },
    { id: 'c1-u03', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '勞務生產（勞務效用）', b: '服務業提供專業勞務換報酬' },
    { id: 'c1-u04', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '所有權（產權）效用', b: '零售批發買賣移轉商品擁有權' },
    { id: 'c1-u05', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '地域（空間／地方）效用', b: '運輸業把貨物從產地運往都會' },
    { id: 'c1-u06', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '時間效用（倉儲業）', b: '產季冷凍保存留待非產季販售' },
    { id: 'c1-u07', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '時間效用（金融業）', b: '透過借貸融資提前實現購買力' },

    // u1-money: 交易與貨幣演進 (8)
    { id: 'c1-mn01', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '物物交易時期', b: '直接交換・無共同價值標準' },
    { id: 'c1-mn02', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '北宋「交子」', b: '世界最早使用的紙幣（信用貨幣）' },
    { id: 'c1-mn03', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '商品貨幣', b: '貝殼皮革（屬於經濟學貨幣）' },
    { id: 'c1-mn04', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '金屬貨幣', b: '金銀銅鑄幣（屬於經濟學貨幣）' },
    { id: 'c1-mn05', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '電子貨幣', b: '儲值卡・電子錢包（屬貨幣）' },
    { id: 'c1-mn06', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '支票 vs 支票存款', b: '支票不算貨幣・支存才算貨幣' },
    { id: 'c1-mn07', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '塑膠貨幣（信用交易）', b: '信用卡簽帳卡（非經濟學貨幣）' },
    { id: 'c1-mn08', topicId: 'evolution-money', unit: 'u1-money', unitName: '交易方式與貨幣演進', a: '虛擬貨幣（比特幣等）', b: '無穩定價值儲藏（非貨幣）' },

    // u1-prod-evo: 產銷經營與商業價值演進 (9)
    { id: 'c1-ev01', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '家庭生產時期', b: '自給自足・生產與消費合一' },
    { id: 'c1-ev02', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '手工業生產時期', b: '產「消」分離・出現同業公會' },
    { id: 'c1-ev03', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '茅舍生產時期（前身）', b: '產「銷」分離・商人代產包銷' },
    { id: 'c1-ev04', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '工廠生產時期', b: '機器分工・誕生複式簿記制度' },
    { id: 'c1-ev05', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '現代化生產時期', b: '公司大量出現・多角化客製化' },
    { id: 'c1-ev06', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '農業經濟（一級）', b: '初級產品・附加價值最低' },
    { id: 'c1-ev07', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '工業經濟（二級）', b: '標準化量產・重視實用功能' },
    { id: 'c1-ev08', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '服務業經濟（三級）', b: '客製化・重視無形服務品質' },
    { id: 'c1-ev09', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '體驗經濟（四級）', b: '個性感受・如觀光工廠 DIY' },

    // u1-orgs: 商號・有限合夥・五種公司・法人 (10)
    { id: 'c1-o01', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '獨資（商業登記法）', b: '非法人・1 人・無限清償責任' },
    { id: 'c1-o02', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '合夥（商業登記法）', b: '非法人・2 人+・連帶無限責任' },
    { id: 'c1-o03', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '有限合夥', b: '社團法人・普通無限＋有限合夥' },
    { id: 'c1-o04', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '無限公司', b: '2 人+・全體連帶無限・全同意轉' },
    { id: 'c1-o05', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '有限公司', b: '1 人+・出資額為限・過半同意轉' },
    { id: 'c1-o06', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '兩合公司', b: '無限股東＋有限股東混合組成' },
    { id: 'c1-o07', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '股份有限公司', b: '1 股 1 權・可自由轉讓公開發行' },
    { id: 'c1-o08', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '閉鎖性股份有限公司', b: '≤ 50 人・不可公開・轉讓受限' },
    { id: 'c1-o09', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '社團法人', b: '以社員為基礎・如公司與政黨' },
    { id: 'c1-o10', topicId: 'orgs', unit: 'u1-orgs', unitName: '商業組織與法人', a: '財團法人', b: '以財產為基礎・限非營利公益' },

    // u1-capital-trade: 資本來源・BOT・貿易・五商 (10)
    { id: 'c1-ct01', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '公營企業', b: '政府持股比例＞50%' },
    { id: 'c1-ct02', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '民營企業', b: '私人出資經營並自負風險' },
    { id: 'c1-ct03', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: 'BOT 模式', b: '興建→特許營運→期滿移轉政府' },
    { id: 'c1-ct04', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '過境貿易', b: '借道第三國轉運・不加工不改包' },
    { id: 'c1-ct05', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '轉口貿易', b: '經第三國加工或改包裝後再轉售' },
    { id: 'c1-ct06', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '自營商', b: '擁有商品所有權・自行承擔盈虧' },
    { id: 'c1-ct07', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '代理商（代辦商）', b: '無所有權・以委託人名義賺佣金' },
    { id: 'c1-ct08', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '行紀商（牙行）', b: '無所有權・以己名義經營動產買賣' },
    { id: 'c1-ct09', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '居間商（掮客）', b: '無所有權・撮合買賣雙方賺介紹費' },
    { id: 'c1-ct10', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '承攬商', b: '無所有權・以己名義承攬運送' },

    // u1-traits: 現代商業九大特質與科技創新 (14)
    { id: 'c1-t01', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '分工專業化', b: '拆解流程各司其職提效率' },
    { id: 'c1-t02', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '生產標準化', b: '統一規格・品質穩定便量產' },
    { id: 'c1-t03', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '資本大眾化', b: '股票公開發行・兩權分離' },
    { id: 'c1-t04', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '經營國際化', b: '跨國採購設廠與全球行銷' },
    { id: 'c1-t05', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '業際整合化', b: '跨產業合作互補資源' },
    { id: 'c1-t06', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '管理人性化', b: '重視員工需求與彈性工時' },
    { id: 'c1-t07', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '商品客製化', b: '小量多樣為個別顧客訂製' },
    { id: 'c1-t08', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '經營多角化', b: '跨足多元事業以分散風險' },
    { id: 'c1-t09', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '大數據（Big Data）', b: '分析海量資訊挖掘商業價值' },
    { id: 'c1-t10', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '金融科技（FinTech）', b: '結合科技創新之金融服務' },
    { id: 'c1-t11', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '物聯網（IoT）', b: '物品透過網路連結自動控管' },
    { id: 'c1-t12', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '共享經濟', b: '閒置資源分享給需求者換報酬' },
    { id: 'c1-t13', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '工業 4.0', b: '機器間自動傳輸進行智慧製造' },
    { id: 'c1-t14', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質與科技', a: '無人商店', b: 'AI 與 IoT 讓顧客自助結帳' },

    // u1-social-dev: 四大社會角色與 CSR 三發展時期 (7)
    { id: 'c1-sd01', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對個人', b: '滿足慾望・增加選擇・賺所得' },
    { id: 'c1-sd02', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對社會', b: '促進分工就業・調節供需平衡物價' },
    { id: 'c1-sd03', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對國家', b: '拓展貿易累積外匯・繁榮經濟' },
    { id: 'c1-sd04', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '商業角色：對世界', b: '國際分工提升生活・文化交流' },
    { id: 'c1-sd05', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '個人責任時期（商人）', b: '只對企業主負責・追求最大利潤' },
    { id: 'c1-sd06', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '管理者責任（商業時期）', b: '兼顧老闆員工顧客（信託管理）' },
    { id: 'c1-sd07', topicId: 'social-csr-dev', unit: 'u1-social-dev', unitName: '社會角色與 CSR 演進', a: '廠商責任（企業時期）', b: '對整個社會負責（生活品質階段）' },

    // u1-csr: CSR 四層責任 (4)
    { id: 'c1-c01', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '經濟責任（最基本）', b: '涉及金錢報酬・合理利潤回饋' },
    { id: 'c1-c02', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '法律責任（義務性）', b: '必須守法・不得違法標示欺瞞' },
    { id: 'c1-c03', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '倫理責任（道德性）', b: '社會期待・無違法但未做易挨罵' },
    { id: 'c1-c04', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任判斷', a: '自由裁量責任（自願）', b: '主動利他行善・未做不致被譴責' },

    // u1-ethics: 企業倫理對象與不道德行為 (7)
    { id: 'c1-et01', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '內部倫理：員工', b: '合理報酬福利・安全友善環境' },
    { id: 'c1-et02', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '內部倫理：股東', b: '善盡管理謀利・公開營運資訊' },
    { id: 'c1-et03', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '欺騙（不道德）', b: '誇大不實廣告欺瞞消費者' },
    { id: 'c1-et04', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '賄賂（不道德）', b: '利誘廠商或官員圖利自己' },
    { id: 'c1-et05', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '侵權（不道德）', b: '非法盜用他人智慧財產權' },
    { id: 'c1-et06', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '囤積貨品（不道德）', b: '缺貨時囤積哄抬物價牟暴利' },
    { id: 'c1-et07', topicId: 'ethics', unit: 'u1-ethics', unitName: '企業倫理與不道德行為', a: '汙染環境（不道德）', b: '製程破壞生態造成環境公害' },

    // u1-esg-sdg: ESG 與聯合國 SDGs (8)
    { id: 'c1-e01', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：E（環境保護）', b: '碳足跡・減塑包材・綠能廢棄物' },
    { id: 'c1-e02', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：S（社會責任）', b: '勞工權益・多元職場・社區參與' },
    { id: 'c1-e03', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：G（公司治理）', b: '財務透明・內部管控・供應鏈' },
    { id: 'c1-e04', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 1 消除貧窮', b: '將完好舊衣捐給弱勢家庭' },
    { id: 'c1-e05', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 6 淨水與衛生', b: '工廠回收再利用製程水資源' },
    { id: 'c1-e06', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 7 永續能源', b: '隨手關燈並改用省電綠能' },
    { id: 'c1-e07', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 12 責任消費生產', b: '外出自備購物袋與環保隨行杯' },
    { id: 'c1-e08', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'SDGs 13 氣候行動', b: '企業設定減碳目標因應暖化' },

    // u1-soc-ent: 社區・公益・社會企業 (5)
    { id: 'c1-se01', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '承擔 CSR 的企業', b: '獲利為主・提撥部分改善社會' },
    { id: 'c1-se02', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '社會企業', b: '改善社會為目標・營運自給自足' },
    { id: 'c1-se03', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '非營利組織（NPO）', b: '改善社會為目標・仰賴捐款補助' },
    { id: 'c1-se04', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '公益活動利己動機', b: '塑造企業形象・擴大品牌影響力' },
    { id: 'c1-se05', topicId: 'social-ent', unit: 'u1-soc-ent', unitName: '社區・公益・社會企業', a: '社區三大任務', b: '環境保護・社會參與・教育文化' }
  ],

  chains: [
    { id: 'c1-ch01', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '農林漁牧礦', b: '原始生產', c: '原始（本源）效用' },
    { id: 'c1-ch02', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '烘焙加工廠', b: '形式生產', c: '形式效用' },
    { id: 'c1-ch03', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '冷鏈運輸車', b: '空間移動', c: '地域（地方）效用' },
    { id: 'c1-ch04', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '倉儲與金融', b: '跨期保存／融資', c: '時間效用' },
    { id: 'c1-ch05', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產種類與效用', a: '零售商賣出', b: '移轉擁有權', c: '產權（占有）效用' },
    { id: 'c1-ch06', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '手工業時期', b: '5～15 世紀', c: '產「消」分離' },
    { id: 'c1-ch07', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '茅舍生產時期', b: '16～17 世紀', c: '產「銷」分離' },
    { id: 'c1-ch08', topicId: 'evolution-prod', unit: 'u1-prod-evo', unitName: '產銷與經濟價值演進', a: '工廠生產時期', b: '18 世紀', c: '複式簿記誕生' },
    { id: 'c1-ch09', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '過境貿易', b: '第三國純借道', c: '不加工不改包' },
    { id: 'c1-ch10', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: '轉口貿易', b: '第三國再處理', c: '加工或改包裝' },
    { id: 'c1-ch11', topicId: 'capital-trade', unit: 'u1-capital-trade', unitName: '資本・BOT・貿易・五商', a: 'Build→Operate', b: '期滿 Transfer', c: 'BOT 公私合營' },
    { id: 'c1-ch12', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：E（環境）', b: '減碳循環包材', c: 'SDGs 12/13' },
    { id: 'c1-ch13', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：S（社會）', b: '勞權與建教合作', c: 'SDGs 4/8' },
    { id: 'c1-ch14', topicId: 'esg-sdgs', unit: 'u1-esg-sdg', unitName: 'ESG 與 SDGs 永續', a: 'ESG：G（治理）', b: '財務透明內控', c: '強化股東信任' }
  ],

  sorts: [
    {
      id: 'c1-s01',
      topicId: 'conditions',
      unit: 'u1-meaning',
      unitName: '意義・四條件・五要素',
      title: '判斷是否成立商業活動',
      buckets: ['成立商業活動', '不成立（欠缺條件）'],
      items: [
        { text: '付費訂閱合法影音平台', bucket: '成立商業活動' },
        { text: '超商銷售鮮奶賺合理利潤', bucket: '成立商業活動' },
        { text: '捐款贊助大學設實驗室', bucket: '不成立（欠缺條件）' },
        { text: '私下高價兜售違法黃牛票', bucket: '不成立（欠缺條件）' },
        { text: '贈送親友全新吉他無對價', bucket: '不成立（欠缺條件）' },
        { text: '強迫對方低價讓出收藏品', bucket: '不成立（欠缺條件）' }
      ]
    },
    {
      id: 'c1-s02',
      topicId: 'utilities',
      unit: 'u1-utilities',
      unitName: '生產種類與效用',
      title: '生產種類歸隊（原始 / 形式 / 商業）',
      buckets: ['原始生產', '形式生產', '商業生產'],
      items: [
        { text: '茶農採收茶葉', bucket: '原始生產' },
        { text: '礦場開採煤礦', bucket: '原始生產' },
        { text: '鮮果加工製成水果乾', bucket: '形式生產' },
        { text: '棉布縫製成襯衫', bucket: '形式生產' },
        { text: '低溫車隊跨縣市配送', bucket: '商業生產' },
        { text: '超市結帳移轉所有權', bucket: '商業生產' }
      ]
    },
    {
      id: 'c1-s03',
      topicId: 'evolution-money',
      unit: 'u1-money',
      unitName: '交易方式與貨幣演進',
      title: '經濟學判別：屬於貨幣 vs 不屬於貨幣',
      buckets: ['屬於經濟學貨幣', '不屬於經濟學貨幣'],
      items: [
        { text: '商品貨幣（貝殼・皮革）', bucket: '屬於經濟學貨幣' },
        { text: '金屬貨幣（金・銀・銅）', bucket: '屬於經濟學貨幣' },
        { text: '紙鈔與支票存款', bucket: '屬於經濟學貨幣' },
        { text: '電子貨幣（儲值卡）', bucket: '屬於經濟學貨幣' },
        { text: '支票（單張票據）', bucket: '不屬於經濟學貨幣' },
        { text: '信用卡／簽帳卡（塑膠）', bucket: '不屬於經濟學貨幣' },
        { text: '比特幣（虛擬貨幣）', bucket: '不屬於經濟學貨幣' }
      ]
    },
    {
      id: 'c1-s04',
      topicId: 'orgs',
      unit: 'u1-orgs',
      unitName: '商業組織與法人',
      title: '清償責任與法人資格歸隊',
      buckets: ['有限責任（出資額為限）', '無限／連帶無限責任'],
      items: [
        { text: '獨資商號', bucket: '無限／連帶無限責任' },
        { text: '合夥商號', bucket: '無限／連帶無限責任' },
        { text: '無限公司', bucket: '無限／連帶無限責任' },
        { text: '有限公司', bucket: '有限責任（出資額為限）' },
        { text: '股份有限公司', bucket: '有限責任（出資額為限）' },
        { text: '閉鎖性股份有限公司', bucket: '有限責任（出資額為限）' }
      ]
    },
    {
      id: 'c1-s05',
      topicId: 'capital-trade',
      unit: 'u1-capital-trade',
      unitName: '資本・BOT・貿易・五商',
      title: '經營方式五商：有無商品所有權',
      buckets: ['擁有商品所有權', '無商品所有權'],
      items: [
        { text: '自營商（雜貨店）', bucket: '擁有商品所有權' },
        { text: '代理商（廣告代理）', bucket: '無商品所有權' },
        { text: '行紀商（報關行）', bucket: '無商品所有權' },
        { text: '居間商（房屋仲介）', bucket: '無商品所有權' },
        { text: '承攬商（快遞公司）', bucket: '無商品所有權' }
      ]
    },
    {
      id: 'c1-s06',
      topicId: 'traits',
      unit: 'u1-traits',
      unitName: '現代商業特質與科技',
      title: '經營管理特質 vs 數位科技創新',
      buckets: ['經營管理特質', '數位科技創新'],
      items: [
        { text: '管理人性化（彈性工時）', bucket: '經營管理特質' },
        { text: '資本大眾化（公開發行）', bucket: '經營管理特質' },
        { text: '經營多角化（分散風險）', bucket: '經營管理特質' },
        { text: '物聯網（IoT）', bucket: '數位科技創新' },
        { text: '金融科技（FinTech）', bucket: '數位科技創新' },
        { text: '共享經濟與無人商店', bucket: '數位科技創新' }
      ]
    },
    {
      id: 'c1-s07',
      topicId: 'csr',
      unit: 'u1-csr',
      unitName: 'CSR 四層責任判斷',
      title: 'CSR 四層責任情境歸隊',
      buckets: ['經濟責任', '法律責任', '倫理責任', '自由裁量責任'],
      items: [
        { text: '賺取合理利潤發放薪資', bucket: '經濟責任' },
        { text: '遵守勞基法與標示法規', bucket: '法律責任' },
        { text: '不以合法色素冒充純天然', bucket: '倫理責任' },
        { text: '捐款贊助偏鄉數位教室', bucket: '自由裁量責任' },
        { text: '派員工擔任社區淨灘志工', bucket: '自由裁量責任' }
      ]
    },
    {
      id: 'c1-s08',
      topicId: 'ethics',
      unit: 'u1-ethics',
      unitName: '企業倫理與不道德行為',
      title: '企業倫理對象：內部 vs 外部',
      buckets: ['內部倫理對象', '外部倫理對象'],
      items: [
        { text: '員工（合理薪資與升遷）', bucket: '內部倫理對象' },
        { text: '股東（公開資訊謀利）', bucket: '內部倫理對象' },
        { text: '消費者（誠信良好品質）', bucket: '外部倫理對象' },
        { text: '供應商（守約重信用）', bucket: '外部倫理對象' },
        { text: '競爭者（尊重智財權）', bucket: '外部倫理對象' },
        { text: '政府與社會（環保守法）', bucket: '外部倫理對象' }
      ]
    },
    {
      id: 'c1-s09',
      topicId: 'esg-sdgs',
      unit: 'u1-esg-sdg',
      unitName: 'ESG 與 SDGs 永續',
      title: 'ESG 三支柱歸隊',
      buckets: ['E 環境保護', 'S 社會責任', 'G 公司治理'],
      items: [
        { text: '碳足跡管理與減碳', bucket: 'E 環境保護' },
        { text: '再生水與減塑包材', bucket: 'E 環境保護' },
        { text: '勞工權益與多元職場', bucket: 'S 社會責任' },
        { text: '社區參與與教育扶助', bucket: 'S 社會責任' },
        { text: '財務報表透明公開', bucket: 'G 公司治理' },
        { text: '內部稽核與風險管控', bucket: 'G 公司治理' }
      ]
    },
    {
      id: 'c1-s10',
      topicId: 'social-ent',
      unit: 'u1-soc-ent',
      unitName: '社區・公益・社會企業',
      title: 'CSR 企業 vs 社會企業 vs 非營利組織',
      buckets: ['承擔 CSR 的企業', '社會企業', '非營利組織'],
      items: [
        { text: '以獲利為主並提撥公益', bucket: '承擔 CSR 的企業' },
        { text: '賺取利潤分配給股東', bucket: '承擔 CSR 的企業' },
        { text: '目標改善社會・營運自給', bucket: '社會企業' },
        { text: '聘弱勢賣產品盈餘再投入', bucket: '社會企業' },
        { text: '仰賴捐款補助改善社會', bucket: '非營利組織' }
      ]
    }
  ]
});

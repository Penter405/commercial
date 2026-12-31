/* CH1 商業基本概念 — 圖解資料 + 原創短詞配對池（無閱讀題、無複製 PDF 試題） */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch01',
  shortTitle: 'CH1',
  title: '商業基本概念',
  icon: 'building',
  weight: '8%',
  color: 'var(--ch1)',
  softColor: 'var(--ch1-soft)',
  summary: '成立條件、生產效用、商業組織、現代特質與企業永續責任。',
  highlights: ['生產效用', '商業組織', '現代特質', 'CSR 與 ESG'],

  topics: [
    {
      id: 'conditions',
      shortTitle: '成立條件',
      title: '商業活動的成立條件與要素',
      subtitle: '三個核心條件缺一不可，並搭配五項基本經營要素。',
      diagram: {
        type: 'triangle',
        center: '商業活動',
        edges: ['合法營利', '交易對價', '市場交換'],
        items: [
          {
            short: '以營利為目的',
            title: '以營利為目的',
            badge: '條件 1',
            desc: '商業行為必須追求合理利潤，非以公益或純粹慈善為目的。',
            tags: ['賺取價差', '永續營運', '區別慈善']
          },
          {
            short: '合法的行為',
            title: '合法的交易行為',
            badge: '條件 2',
            desc: '須符合國家法令規範，走私、販毒或偽冒品交易不屬於商業活動。',
            tags: ['守法經營', '正當管道', '拒絕黑市']
          },
          {
            short: '有買賣交換',
            title: '發生交易行為',
            badge: '條件 3',
            desc: '透過商品或勞務的所有權／使用權交換滿足雙方需求，自產自用不算。',
            tags: ['買賣雙方', '有對價關係', '基本要素：商品/勞力/資本/信用/組織']
          }
        ]
      }
    },
    {
      id: 'utilities',
      shortTitle: '生產與效用',
      title: '四種生產與六種效用轉換鏈',
      subtitle: '從天然資源一路到消費者手中，每個階段都創增不同效用。',
      hot: true,
      diagram: {
        type: 'flow',
        items: [
          {
            badge: '原始生產',
            title: '原始效用',
            sub: '農林漁牧礦',
            desc: '直接採集、開發自然資源，又稱本源效用。',
            example: '茶農採收茶葉、漁船出海捕魚。',
            tags: ['自然資源', '本源效用']
          },
          {
            badge: '形式生產',
            title: '形式效用',
            sub: '加工製造業',
            desc: '改變原料外型、性質或組合，製成新產品。',
            example: '將茶葉烘焙加工成包裝茶包。',
            tags: ['工業生產', '改變形態']
          },
          {
            badge: '勞務生產',
            title: '勞務效用',
            sub: '服務業',
            desc: '提供無形專業服務或技術以取得報酬。',
            example: '律師提供諮詢、理髮師剪髮。',
            tags: ['無形服務', '專業技術']
          },
          {
            badge: '商業生產',
            title: '地方 / 時間 / 產權',
            sub: '運輸・倉儲・買賣',
            desc: '連結產地與消費者，創增空間移動、季節保存與所有權移轉三種效用。',
            example: '冷藏物流把產季水梨留到冬季跨縣市賣給顧客。',
            tags: ['地域效用（運輸）', '時間效用（倉儲/金融）', '產權效用（零售）']
          }
        ]
      }
    },
    {
      id: 'evolution',
      shortTitle: '交易演進',
      title: '商業交易方式的演進時間軸',
      subtitle: '從直接以物易物，演進到現代數位無現金支付。',
      diagram: {
        type: 'timeline',
        items: [
          {
            step: '1',
            title: '物物交換',
            sub: '無交易媒介',
            desc: '直接以物品換物品，須符合「需求雙重巧合」，效率較低。',
            example: '用兩袋米換一隻羊。',
            tags: ['直接交易', '無貨幣']
          },
          {
            step: '2',
            title: '貨幣交易',
            sub: '商品→紙幣',
            desc: '以貝殼、金屬鑄幣乃至紙幣作為媒介。中國北宋「交子」為世界最早紙幣。',
            example: '使用硬幣或紙鈔購買文具。',
            tags: ['間接交易', '北宋交子', '價值尺度']
          },
          {
            step: '3',
            title: '信用交易',
            sub: '先享後付',
            desc: '憑個人或企業信用延後付款，代表工具包含支票與塑膠貨幣（信用卡）。',
            example: '刷卡購物下個月統一結清。',
            tags: ['支票', '信用卡', '延遲付款']
          },
          {
            step: '4',
            title: '數位交易',
            sub: '無現金化',
            desc: '透過行動裝置、電子錢包與即時轉帳完成交易，突破時空限制。',
            example: '手機感應付款或掃碼轉帳。',
            tags: ['行動支付', '電子錢包', 'FinTech']
          }
        ]
      }
    },
    {
      id: 'orgs',
      shortTitle: '商業組織',
      title: '商業組織型態與清償責任',
      subtitle: '點選不同分類分支，對照法人資格、出資人數與債務責任。',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '商號與有限合夥',
            summary: '依「商業登記法」或「有限合夥法」設立的基礎型態。',
            children: [
              { badge: '非法人・1 人', title: '獨資', sub: '無限清償責任', desc: '個人出資並自負盈虧，債務須以個人全部財產負責。', tags: ['商業登記法', '決策彈性高'] },
              { badge: '非法人・2 人+', title: '合夥', sub: '連帶無限清償責任', desc: '二人以上共同出資，任一人無力償還時其他人須共同承擔。', tags: ['商業登記法', '連帶無限責任'] },
              { badge: '社團法人', title: '有限合夥', sub: '普通無限＋有限', desc: '由至少 1 名普通合夥人（無限）與 1 名有限合夥人（出資額為限）組成。', tags: ['有限合夥法', '彈性適合專案/創投'] }
            ]
          },
          {
            label: '公司型態（依公司法）',
            summary: '皆具「社團法人」資格，關鍵差異在於責任與股權轉讓彈性。',
            children: [
              { badge: '2 人+', title: '無限公司', sub: '全體連帶無限責任', desc: '重視股東間信任，股權轉讓需全體股東同意。', tags: ['1人1權', '全體同意轉讓'] },
              { badge: '1 人+', title: '有限公司', sub: '出資額為限', desc: '我國中小企業常見型態，股東轉讓須其他股東過半數同意。', tags: ['1人1權', '風險可控'] },
              { badge: '1無限+1有限', title: '兩合公司', sub: '混合清償責任', desc: '無限責任股東經營決策，有限責任股東僅負出資額責任。', tags: ['兩類股東', '少見型態'] },
              { badge: '1 人+ / 可公開發行', title: '股份有限公司', sub: '1股1權・可自由轉讓', desc: '股份公開發行有助資本大眾化，實現所有權與經營權分離。', tags: ['資本大眾化', '股權自由轉讓'] },
              { badge: '股東 ≤ 50 人', title: '閉鎖性股份有限公司', sub: '不公開・轉讓受限', desc: '章程限制股份轉讓，適合新創團隊或家族企業維持單純股東結構。', tags: ['不得公開發行', '可設1股多權'] }
            ]
          },
          {
            label: '法人基礎二分',
            summary: '判斷組織是以「人」還是「財產」為成立基礎。',
            children: [
              { badge: '以人為基礎', title: '社團法人', sub: '可營利或公益', desc: '以社員為組成核心，例如各類公司、公會或政黨。', tags: ['社員基礎', '例：公司'] },
              { badge: '以財產為基礎', title: '財團法人', sub: '僅限公益目的', desc: '捐助一定財產設立，專注非營利公益事業，例如文教基金會。', tags: ['財產基礎', '例：基金會'] }
            ]
          }
        ]
      }
    },
    {
      id: 'traits',
      shortTitle: '現代特質',
      title: '現代商業九大特質心智圖',
      subtitle: '以「現代商業」為核心向外展開九大特質，點選外圍節點看短詞關鍵。',
      mnemonic: '專標大國業・人客多數（分工專業・標準化・資本大眾・國際・業際・人性・客製・多角・數位）',
      hot: true,
      diagram: {
        type: 'radial',
        centerTitle: '現代商業',
        centerSub: '九大特質',
        items: [
          { badge: '特質 1', short: '分工專業化', title: '分工專業化', desc: '將複雜流程拆解由專人負責，提高效率與品質。', tags: ['技術專業化', '例：產線分站'] },
          { badge: '特質 2', short: '生產標準化', title: '生產標準化', desc: '依共同標準製造與作業，確保品質穩定且便於量產。', tags: ['統一規格', '品質一致'] },
          { badge: '特質 3', short: '資本大眾化', title: '資本大眾化', desc: '透過股票公開發行向大眾募資，促成所有與經營分離。', tags: ['上市上櫃', '小額投資'] },
          { badge: '特質 4', short: '經營國際化', title: '經營國際化', desc: '突破國界限制進行跨國採購、設廠與行銷。', tags: ['跨國企業', '全球供應鏈'] },
          { badge: '特質 5', short: '業際整合化', title: '業際整合化', desc: '不同產業彼此合作或整合資源，創造更佳綜效。', tags: ['異業結合', '一站服務'] },
          { badge: '特質 6', short: '管理人性化', title: '管理人性化', desc: '重視員工心理需求、自主參與與友善職場。', tags: ['彈性工時', '員工關懷'] },
          { badge: '特質 7', short: '商品客製化', title: '商品客製化', desc: '依個別消費者偏好設計專屬規格與內容。', tags: ['少量多樣', '差異需求'] },
          { badge: '特質 8', short: '經營多角化', title: '經營多角化', desc: '同時跨足多項產品線或事業領域以分散風險。', tags: ['分散風險', '新成長點'] },
          { badge: '數位關鍵', short: '資訊數位化', title: '資訊數位化', desc: '結合大數據、物聯網、人工智慧、金融科技與工業 4.0 提升決策與自動化。', tags: ['大數據', 'IoT', 'FinTech', '工業 4.0', '無人商店'] }
        ]
      }
    },
    {
      id: 'csr',
      shortTitle: 'CSR 與 ESG',
      title: '企業社會責任金字塔',
      subtitle: '由下而上累積：先站穩經濟基礎，再守法、重倫理，最後自願回饋社會。',
      mnemonic: '由底向上：經（基本）→ 法（義務）→ 倫（期待）→ 自（自願公益）',
      hot: true,
      diagram: {
        type: 'pyramid',
        layers: [
          { badge: '自願層', short: '自由裁量責任', side: '非強制・公益回饋', title: '自由裁量責任（公益責任）', desc: '出於自願回饋社會，如贊助偏鄉教育、文化展演或擔任志工。', tags: ['公益捐贈', '非強制性'] },
          { badge: '期待層', short: '倫理責任', side: '道德標準', title: '倫理責任', desc: '法律未明文規定但社會期待的道德標準，如不使用廉價劣質原料欺瞞。', tags: ['商業道德', '誠信正直'] },
          { badge: '義務層', short: '法律責任', side: '必須守法', title: '法律責任', desc: '必須遵守環保、勞基法、食安與標示等法令規範。', tags: ['守法前提', '不得侵權'] },
          { badge: '基礎層', short: '經濟責任', side: '最基本生存', title: '經濟責任', desc: '提供合理價格商品、合理薪資並賺取利潤回饋股東，是企業存活根本。', tags: ['最基本責任', '合理利潤'] }
        ]
      }
    },
    {
      id: 'esg-social',
      shortTitle: '社會企業',
      title: '社會企業交集圖與 ESG 三支柱',
      subtitle: '社會企業同時具備「營利手段」與「解決社會問題」雙重目標。',
      diagram: {
        type: 'venn',
        items: [
          { short: '一般企業', title: '商業運作模式', desc: '透過市場機制銷售商品與服務以創造穩定營收，維持組織自立。', tags: ['自給自足', 'ESG：E環境／S社會／G治理'] },
          { short: '非營利組織', title: '改善社會問題', desc: '以公益關懷、環保減碳或弱勢扶助為出發點。', tags: ['公益核心', '解決社會痛點'] },
          { short: '社會企業', title: '社會企業（交集）', desc: '用商業模式解決社會問題，不以股東獲利極大化為唯一目標。', example: '僱用弱勢族群經營烘焙坊並將盈餘再投入培訓。', tags: ['商業手段', '公益目標', 'ESG 永續'] }
        ]
      }
    }
  ],

  // 100% 原創短詞配對 — 依「最小原子主題 unit」嚴格切分，測驗絕不混雜其他主題！
  pairs: [
    // unit: utilities（只考生產與效用）
    { id: 'c1-p01', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '原始生產', b: '採集自然資源・本源效用' },
    { id: 'c1-p02', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '形式生產', b: '原料加工・改變外觀性質' },
    { id: 'c1-p03', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '勞務生產', b: '提供專業服務・勞務效用' },
    { id: 'c1-p04', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '地方（地域）效用', b: '產地運往都會門市' },
    { id: 'c1-p05', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '時間效用', b: '冷凍倉儲跨季銷售' },
    { id: 'c1-p06', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '產權（所有權）效用', b: '買賣成交・移轉擁有權' },
    // unit: orgs（只考商號與公司型態）
    { id: 'c1-p07', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '獨資', b: '1 人出資・無限清償責任' },
    { id: 'c1-p08', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '合夥', b: '2 人+・連帶無限責任' },
    { id: 'c1-p08b', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '有限合夥', b: '普通無限＋有限合夥人' },
    { id: 'c1-p08c', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '無限公司', b: '全體連帶無限・全體同意轉讓' },
    { id: 'c1-p09', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '有限公司', b: '出資額為限・過半同意轉讓' },
    { id: 'c1-p09b', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '兩合公司', b: '無限責任＋有限責任兩類股東' },
    { id: 'c1-p10', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '股份有限公司', b: '1 股 1 權・可自由轉讓' },
    { id: 'c1-p11', topicId: 'orgs', unit: 'u1-orgs', unitName: '商號與公司組織', a: '閉鎖性股份有限公司', b: '股東 ≤ 50 人・不可公開發行' },
    // unit: juridical（只考法人二分）
    { id: 'c1-p12', topicId: 'orgs', unit: 'u1-juridical', unitName: '社團 vs 財團法人', a: '社團法人', b: '以社員（人）為基礎' },
    { id: 'c1-p13', topicId: 'orgs', unit: 'u1-juridical', unitName: '社團 vs 財團法人', a: '財團法人', b: '以財產為基礎・公益目的' },
    { id: 'c1-p14', topicId: 'orgs', unit: 'u1-juridical', unitName: '社團 vs 財團法人', a: '營利社團法人代表', b: '各類公司組織' },
    { id: 'c1-p15', topicId: 'orgs', unit: 'u1-juridical', unitName: '社團 vs 財團法人', a: '財團法人代表', b: '文教公益基金會' },
    // unit: traits（只考現代商業特質與數位科技）
    { id: 'c1-p16a', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '分工專業化', b: '拆分流程各司其職提效率' },
    { id: 'c1-p16b', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '生產標準化', b: '統一規格・品質穩定便量產' },
    { id: 'c1-p16', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '資本大眾化', b: '股票公開發行・兩權分離' },
    { id: 'c1-p16c', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '經營國際化', b: '跨國採購設廠與全球行銷' },
    { id: 'c1-p17', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '業際整合化', b: '跨產業合作互補資源' },
    { id: 'c1-p17b', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '管理人性化', b: '重視員工需求與彈性工時' },
    { id: 'c1-p18', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '商品客製化', b: '依個別喜好打造專屬品' },
    { id: 'c1-p18b', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '經營多角化', b: '跨足多元事業以分散風險' },
    { id: 'c1-p19', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '大數據（Big Data）', b: '分析海量資料挖出商機' },
    { id: 'c1-p19b', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '金融科技（FinTech）', b: '數位金融與行動支付創新' },
    { id: 'c1-p20', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '物聯網（IoT）', b: '裝置聯網・自動控管互動' },
    { id: 'c1-p20b', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '工業 4.0', b: '機器間自動通訊智慧製造' },
    { id: 'c1-p20c', topicId: 'traits', unit: 'u1-traits', unitName: '現代商業特質', a: '共享經濟', b: '閒置資源分享給需求者換報酬' },
    // unit: csr（只考 CSR 四層責任）
    { id: 'c1-p21', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任', a: '經濟責任', b: '最基本生存・合理利潤' },
    { id: 'c1-p22', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任', a: '法律責任', b: '義務層・遵守法令規範' },
    { id: 'c1-p23', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任', a: '倫理責任', b: '期待層・誠信商業道德' },
    { id: 'c1-p24', topicId: 'csr', unit: 'u1-csr', unitName: 'CSR 四層責任', a: '自由裁量責任', b: '自願層・公益慈善回饋' },
    // unit: esg（只考 ESG 與社會企業）
    { id: 'c1-p25', topicId: 'esg-social', unit: 'u1-esg', unitName: 'ESG 與社會企業', a: 'ESG 的 E（環境）', b: '碳足跡・包材減量・綠能' },
    { id: 'c1-p26', topicId: 'esg-social', unit: 'u1-esg', unitName: 'ESG 與社會企業', a: 'ESG 的 S（社會）', b: '多元職場・勞權・社區關懷' },
    { id: 'c1-p27', topicId: 'esg-social', unit: 'u1-esg', unitName: 'ESG 與社會企業', a: 'ESG 的 G（治理）', b: '財務透明・內部稽核治理' },
    { id: 'c1-p28', topicId: 'esg-social', unit: 'u1-esg', unitName: 'ESG 與社會企業', a: '社會企業', b: '營利手段・解決社會問題' }
  ],

  chains: [
    { id: 'c1-ch01', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '農林漁牧礦', b: '原始生產', c: '原始（本源）效用' },
    { id: 'c1-ch02', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '烘焙加工廠', b: '形式生產', c: '形式效用' },
    { id: 'c1-ch03', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '冷鏈運輸車', b: '空間移轉', c: '地域（地方）效用' },
    { id: 'c1-ch04', topicId: 'utilities', unit: 'u1-utilities', unitName: '生產與效用', a: '大型冷藏庫', b: '跨期保存', c: '時間效用' },
    { id: 'c1-ch05', topicId: 'esg-social', unit: 'u1-esg', unitName: 'ESG 與社會企業', a: 'ESG：E（環境）', b: '環境保護指標', c: '減碳與循環包裝' },
    { id: 'c1-ch06', topicId: 'esg-social', unit: 'u1-esg', unitName: 'ESG 與社會企業', a: 'ESG：S（社會）', b: '社會責任指標', c: '多元職場與勞權' },
    { id: 'c1-ch07', topicId: 'esg-social', unit: 'u1-esg', unitName: 'ESG 與社會企業', a: 'ESG：G（治理）', b: '公司治理指標', c: '財務透明與稽核' }
  ],

  sorts: [
    {
      id: 'c1-s00',
      topicId: 'utilities',
      unit: 'u1-utilities',
      unitName: '生產與效用',
      title: '生產種類歸隊（原始 / 形式 / 商業）',
      buckets: ['原始生產', '形式生產', '商業生產'],
      items: [
        { text: '茶農採收茶葉', bucket: '原始生產' },
        { text: '漁船出海捕魚', bucket: '原始生產' },
        { text: '芒果加工製成果乾', bucket: '形式生產' },
        { text: '布料車縫成外套', bucket: '形式生產' },
        { text: '冷藏物流跨縣市配送', bucket: '商業生產' },
        { text: '超市將商品賣給顧客', bucket: '商業生產' }
      ]
    },
    {
      id: 'c1-s01',
      topicId: 'orgs',
      unit: 'u1-orgs',
      unitName: '商號與公司組織',
      title: '清償責任歸隊',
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
      id: 'c1-s02',
      topicId: 'esg-social',
      unit: 'u1-esg',
      unitName: 'ESG 與社會企業',
      title: 'ESG 三支柱歸類',
      buckets: ['E 環境保護', 'S 社會責任', 'G 公司治理'],
      items: [
        { text: '碳足跡管理', bucket: 'E 環境保護' },
        { text: '綠色能源與減塑包裝', bucket: 'E 環境保護' },
        { text: '員工多元職場與勞權', bucket: 'S 社會責任' },
        { text: '社區關懷與公益贊助', bucket: 'S 社會責任' },
        { text: '財務報表透明公開', bucket: 'G 公司治理' },
        { text: '內部稽核與反貪腐', bucket: 'G 公司治理' }
      ]
    },
    {
      id: 'c1-s03',
      topicId: 'orgs',
      unit: 'u1-juridical',
      unitName: '社團 vs 財團法人',
      title: '社團法人 vs 財團法人歸隊',
      buckets: ['社團法人（以人為基礎）', '財團法人（以財產為基礎）'],
      items: [
        { text: '股份有限公司', bucket: '社團法人（以人為基礎）' },
        { text: '有限公司', bucket: '社團法人（以人為基礎）' },
        { text: '政黨與職業公會', bucket: '社團法人（以人為基礎）' },
        { text: '文教公益基金會', bucket: '財團法人（以財產為基礎）' },
        { text: '環保慈善基金會', bucket: '財團法人（以財產為基礎）' },
        { text: '私立醫院法人', bucket: '財團法人（以財產為基礎）' }
      ]
    },
    {
      id: 'c1-s04',
      topicId: 'csr',
      unit: 'u1-csr',
      unitName: 'CSR 四層責任',
      title: 'CSR 四層責任歸隊',
      buckets: ['經濟責任', '法律責任', '倫理責任', '自由裁量責任'],
      items: [
        { text: '賺取合理利潤發薪', bucket: '經濟責任' },
        { text: '遵守勞基法與食安法', bucket: '法律責任' },
        { text: '不使用劣質原料欺客', bucket: '倫理責任' },
        { text: '捐款贊助偏鄉圖書館', bucket: '自由裁量責任' },
        { text: '員工假日投入淨灘志工', bucket: '自由裁量責任' }
      ]
    },
    {
      id: 'c1-s05',
      topicId: 'traits',
      unit: 'u1-traits',
      unitName: '現代商業特質',
      title: '商業現代特質 vs 科技創新歸隊',
      buckets: ['經營管理特質', '數位科技創新'],
      items: [
        { text: '管理人性化（彈性工時）', bucket: '經營管理特質' },
        { text: '資本大眾化（公開發行）', bucket: '經營管理特質' },
        { text: '經營多角化（分散風險）', bucket: '經營管理特質' },
        { text: '物聯網（IoT）', bucket: '數位科技創新' },
        { text: '金融科技（FinTech）', bucket: '數位科技創新' },
        { text: '工業 4.0（智慧製造）', bucket: '數位科技創新' }
      ]
    }
  ]
});

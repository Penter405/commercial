/* CH6 行銷管理 — 圖解資料 + 原創短詞配對池 */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch06',
  shortTitle: 'CH6',
  title: '行銷管理',
  icon: 'target',
  weight: '15%',
  color: 'var(--ch6)',
  softColor: 'var(--ch6-soft)',
  summary: '行銷觀念演進、STP 策略圖、產品五層次、PLC 雙曲線、訂價／通路／推廣與 4C。',
  highlights: ['STP 策略', '產品五層次', 'PLC 曲線', '4P 訂價通路'],

  topics: [
    {
      id: 'stp',
      shortTitle: 'STP 與目標市場',
      title: 'STP 目標行銷與三種目標市場策略',
      subtitle: '直接看圖辨別：P（產品）如何連向 S（次級市場區塊）。',
      hot: true,
      diagram: {
        type: 'stp',
        strategies: [
          {
            svgType: 'undiff',
            alias: '大眾行銷',
            title: '無差異行銷',
            desc: '以同一款產品與單一行銷方案面對整個市場，享受規模經濟但較難滿足特殊偏好。',
            example: '基礎款白糖、大眾鹽品全面供應所有人。',
            tags: ['1 種產品 → 全部市場', '成本低']
          },
          {
            svgType: 'diff',
            alias: '分眾行銷',
            title: '差異化行銷',
            desc: '針對兩個以上次級市場分別設計不同產品與推廣方式，銷售額較高但成本也增加。',
            example: '運動鞋品牌分別為慢跑、籃球與童鞋設計專屬線。',
            tags: ['多產品 → 多區隔', '覆蓋面廣']
          },
          {
            svgType: 'conc',
            alias: '利基行銷／重點式',
            title: '集中式行銷',
            desc: '把有限資源集中火力攻占「單一或極少數」利基市場，適合資源較少的小企業深耕。',
            example: '專為左手寫作者打造的人體工學文具品牌。',
            tags: ['1 種主力 → 單一區隔', '風險較集中']
          }
        ]
      }
    },
    {
      id: 'segmentation',
      shortTitle: '市場區隔變數',
      title: '市場區隔四大變數象限圖',
      subtitle: '看座標分清：「外在客觀條件 vs 內在想法」與「個人環境 vs 購買反應」。',
      mnemonic: '有效五條件：可衡量・可接近・足量・可行動・可差異',
      hot: true,
      diagram: {
        type: 'quadrant',
        topLabel: '個人背景與環境特徵',
        bottomLabel: '內在態度與消費行為',
        leftLabel: '外部／環境面',
        rightLabel: '個人／反應面',
        items: [
          { title: '地理環境變數', sub: '區域・氣候・都市規模', desc: '依自然或人文地理差異區隔市場，如北中南或熱帶／寒帶。', tags: ['氣候差異', '行政區'] },
          { title: '人口統計變數', sub: '年齡・性別・所得・階層', desc: '最容易衡量的變數，包含教育程度、家庭生命週期與社會階層。', tags: ['銀髮族', '家庭型態', '社會階層'] },
          { title: '心理變數', sub: '個性・價值觀・生活型態', desc: '依消費者內在想法與生活風格切分，如極簡主義、愛露營族群。', tags: ['生活型態', '人格特質'] },
          { title: '行為變數', sub: '頻率・利益・忠誠度', desc: '依消費時機、追求利益、使用量與品牌忠誠度分群。', tags: ['追求低卡', '鐵粉回購', '節慶送禮'] }
        ]
      }
    },
    {
      id: 'product-levels',
      shortTitle: '產品五層次',
      title: '產品五層次互動同心圓',
      subtitle: '年年必考！由內而外點選圓環：核心 → 基本 → 期望 → 附加 → 潛在。',
      hot: true,
      diagram: {
        type: 'concentric',
        layers: [
          { badge: '①', short: '核心產品', title: '核心產品（核心利益）', sub: '根本需求', desc: '消費者購買產品真正想滿足的抽象需求或解決的問題。', example: '買空氣清淨機的核心利益是「呼吸乾淨空氣」。', tags: ['最內層', '抽象效益'] },
          { badge: '②', short: '基本產品', title: '基本產品（實際產品）', sub: '基本功能外型', desc: '把核心利益具象化的最低實體條件，含品牌、包裝、品質與基本功能。', example: '一台裝有濾網、能運轉抽氣的機體。', tags: ['有形產品', '無此功能就不算該品'] },
          { badge: '③', short: '期望產品', title: '期望產品', sub: '合理期待水準', desc: '顧客購買時自然期望附帶的基本以上品質與體驗。', example: '運轉安靜、耗電量低、操作介面直覺。', tags: ['顧客期待', '品質標準'] },
          { badge: '④', short: '附加產品', title: '附加產品（延伸產品）', sub: '額外服務優勢', desc: '超越期待的額外服務與保障，是企業打造差異化的主戰場。', example: '免費到府清潔、三年延長保固、分期零利率。', tags: ['額外服務', '競爭優勢來源'] },
          { badge: '⑤', short: '潛在產品', title: '潛在產品', sub: '未來進化可能', desc: '目前尚未提供，但未來可能加入的創新功能或演變。', example: '未來自動預測過敏原並提前淨化空氣的 AI 模組。', tags: ['未來可能', '創新方向'] }
        ]
      }
    },
    {
      id: 'plc',
      shortTitle: '產品生命週期',
      title: '互動式產品生命週期（PLC）雙曲線圖',
      subtitle: '圖上直接標出虧損區、利潤高峰與銷量高峰；點擊階段切換指標！',
      mnemonic: '廣告順序：導入「告知」→ 成長「說服」→ 成熟「提醒」→ 衰退「減少」',
      hot: true,
      diagram: {
        type: 'plc',
        stages: [
          {
            title: '導入期',
            badge: '上市初登場',
            desc: '新產品剛上市，消費者較觀望，推廣費用高因此常處於虧損。適合「告知性廣告」建立知名度。',
            tags: ['告知性廣告', '創造需求'],
            stats: [
              { k: '銷售量', v: '低（緩慢起步）' },
              { k: '利潤', v: '經常虧損' },
              { k: '競爭者數量', v: '少或無' },
              { k: '產品價格', v: '最高' },
              { k: '廣告類型', v: '告知性廣告' }
            ]
          },
          {
            title: '成長期',
            badge: '快速攀升',
            desc: '產品被市場接受並開始獲利，競爭者紛紛加入。應以「說服性廣告」塑造品牌偏好、擴大市占率。',
            tags: ['說服性廣告', '建立偏好'],
            stats: [
              { k: '銷售量', v: '快速成長' },
              { k: '利潤', v: '快速上升至最高點' },
              { k: '競爭者數量', v: '開始增多' },
              { k: '產品價格', v: '不變或略降' },
              { k: '廣告類型', v: '說服性廣告' }
            ]
          },
          {
            title: '成熟期',
            badge: '競爭最激烈',
            desc: '產量供過於求，銷售量達最高點後趨緩，利潤開始下滑。須採「提醒性廣告」維繫忠誠度與開發新用途。',
            tags: ['提醒性廣告', '維持市占'],
            stats: [
              { k: '銷售量', v: '達高峰後緩降' },
              { k: '利潤', v: '開始下降' },
              { k: '競爭者數量', v: '最多' },
              { k: '產品價格', v: '降至最低' },
              { k: '廣告類型', v: '提醒性廣告' }
            ]
          },
          {
            title: '衰退期',
            badge: '逐步退場',
            desc: '銷量與利潤持續下滑，原有廠商逐漸退出。應減少廣告投入、降低成本並適時規劃停產。',
            tags: ['減少廣告', '吸取剩餘利潤'],
            stats: [
              { k: '銷售量', v: '持續下降' },
              { k: '利潤', v: '極低或無' },
              { k: '競爭者數量', v: '減少' },
              { k: '產品價格', v: '維持低價' },
              { k: '廣告類型', v: '減少廣告' }
            ]
          }
        ]
      }
    },
    {
      id: 'pricing',
      shortTitle: '訂價策略',
      title: '常見訂價策略與核心公式小卡',
      subtitle: '依「成本／顧客／競爭／新產品／促銷」五大角度快速分類。',
      hot: true,
      diagram: {
        type: 'tree',
        branches: [
          {
            label: '新產品訂價',
            summary: '新產品剛上市時的兩大相反路線。',
            children: [
              { badge: '高價法', title: '吸脂訂價法（高價榨取）', sub: '先高價・後降價', desc: '上市初期訂高價快速回收研發成本，待競爭者進入再逐步調降。', tags: ['創新科技品', '短期高利'] },
              { badge: '低價法', title: '滲透訂價法（低價滲透）', sub: '先低價・搶市占', desc: '以低價薄利多銷迅速占領市場、阻嚇對手，穩固後再推高階版。', tags: ['日用品/平台', '快速擴張'] }
            ]
          },
          {
            label: '成本／顧客／競爭',
            summary: '判斷訂價基準是看自己成本、顧客價值還是對手行情。',
            children: [
              { badge: '成本導向', title: '成本加成訂價', sub: '成本 × (1 + 加成率)', desc: '單位成本穩定時最常採用，直接加上目標利潤率。', tags: ['公式簡單'] },
              { badge: '成本導向', title: '目標報酬訂價', sub: '回收預期報酬率', desc: '考量投資金額、預期報酬率與預估銷售量來反推單價。', tags: ['錯估銷量易虧'] },
              { badge: '顧客導向', title: '認知價值訂價', sub: '依顧客心中價值', desc: '根據品牌塑造出的價值感決定價格，而非只看製造成本。', tags: ['品牌溢價'] },
              { badge: '競爭導向', title: '現行價格 / 追隨領袖', sub: '參考同業或龍頭', desc: '與市場均價相近，或直接跟隨產業領導品牌調整價格。', tags: ['手搖飲行情', '民營油站跟中油'] }
            ],
            formulas: [
              { name: '成本加成訂價法', eq: '訂價 = 單位成本 × (1 + 加成百分比)', note: '適用成本與銷量穩定之產品' },
              { name: '目標報酬訂價法', eq: '訂價 = 單位成本 + (預期報酬率 × 投資額) ÷ 預期銷量', note: '若實際銷量低於預期會影響利潤' }
            ]
          },
          {
            label: '促銷與組合訂價',
            summary: '用來刺激即時購買與帶動周邊品銷售。',
            children: [
              { badge: '吸客利器', title: '犧牲打訂價法', sub: '貼近或低於成本', desc: '將特定商品壓到極低價吸引人潮入店，再靠其他商品賺回。', tags: ['帶路雞商品'] },
              { badge: '搭配銷售', title: '產品組合訂價法', sub: '整套買更划算', desc: '將多款相關商品綁在一起提供優惠套餐價。', tags: ['速食套餐'] },
              { badge: '主副綁定', title: '專用／附屬產品訂價', sub: '主機平價・耗材獲利', desc: '考量主產品與專屬耗材搭配後的整體收益。', tags: ['印表機與墨水匣'] },
              { badge: '三大折扣', title: '現金／數量／季節折扣', sub: '早付・多買・換季', desc: '現金鼓勵快付、數量鼓勵多買、季節鼓勵淡季出清。', tags: ['換季特賣'] }
            ]
          }
        ]
      }
    },
    {
      id: 'channel-promo',
      shortTitle: '通路・推廣・4C',
      title: '通路長度/密度點陣圖',
      subtitle: '上方看「經過幾層中間商（長度）」，下方圓點看「鋪貨有多密（密度）」。',
      mnemonic: '4P → 4C：產品→需求・價格→成本・通路→便利・推廣→溝通',
      hot: true,
      diagram: {
        type: 'channelMap',
        densities: [
          { badge: '最多中間商', title: '密集性（一般性）配銷', sub: '全面鋪貨・覆蓋最大', dots: 12, desc: '追求最大市場覆蓋率，適合低單價、常買的便利品。', tags: ['日用品', '飲料', '超商超市全面鋪'] },
          { badge: '挑選合適', title: '選擇性配銷', sub: '精選門市・重質配合', dots: 6, desc: '篩選部分配合度高的門市銷售，適合需比較的選購品。', tags: ['家電', '運動品牌服飾'] },
          { badge: '極少／唯一', title: '獨家（專賣性）配銷', sub: '高度控管品牌形象', dots: 2, desc: '僅授權單一或極少數經銷商，維持高形象與強控管力。', tags: ['限量精品', '名車旗艦店'] }
        ]
      }
    },
    {
      id: 'promo-4c',
      shortTitle: '推廣與 4C',
      title: '促銷組合五工具 VS 4P ↔ 4C 顧客視角',
      subtitle: '左看企業溝通工具，右看顧客角度的 4C 轉換。',
      diagram: {
        type: 'versus',
        left: {
          title: '促銷組合五大工具',
          badge: '溝通武器',
          items: [
            { label: '廣告', value: '付費大眾媒體・非人員單向' },
            { label: '人員銷售（直銷）', value: '面對面解說・即時互動回應' },
            { label: '直效行銷', value: '簡訊/型錄/EDM 精準回應' },
            { label: '銷售推廣', value: '短期贈品・折價券・抽獎' },
            { label: '公共關係（公關）', value: '新聞曝光・塑造長期好感' }
          ]
        },
        right: {
          title: '4P → 4C 顧客轉換',
          badge: '顧客導向',
          tone: 'good',
          items: [
            { label: 'Product 產品', value: 'Customer needs 顧客需求' },
            { label: 'Price 價格', value: 'Cost 顧客願付成本' },
            { label: 'Place 通路', value: 'Convenience 購買便利性' },
            { label: 'Promotion 推廣', value: 'Communication 雙向溝通' }
          ]
        }
      }
    }
  ],

  pairs: [
    // u6-stp（只考 STP 與目標市場選擇）
    { id: 'c6-p01', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '無差異行銷', b: '大眾行銷・單一品打全市場' },
    { id: 'c6-p02', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '差異化行銷', b: '分眾行銷・多品對多區隔' },
    { id: 'c6-p03', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '集中式行銷', b: '利基行銷・聚焦單一區隔' },
    { id: 'c6-p03b', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '市場定位（P）', b: '在顧客心中塑造獨特形象' },
    // u6-seg（只考市場區隔四大變數與五個有效條件）
    { id: 'c6-p04', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '地理環境變數', b: '氣候・區域・都市規模' },
    { id: 'c6-p05', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '人口統計變數', b: '年齡・所得・社會階層' },
    { id: 'c6-p06', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '心理變數', b: '價值觀・生活型態・個性' },
    { id: 'c6-p07', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '行為變數', b: '購買頻率・追求利益・忠誠' },
    { id: 'c6-p07a', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '可衡量性（有效條件）', b: '區隔規模與購買力可計算' },
    { id: 'c6-p07b', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '可接近性（有效條件）', b: '透過媒體通路觸及到客群' },
    { id: 'c6-p07c', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '足量性（有效條件）', b: '市場規模夠大・具利潤空間' },
    { id: 'c6-p07d', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '可行動性（有效條件）', b: '資源足以推出行銷計畫' },
    { id: 'c6-p07e', topicId: 'segmentation', unit: 'u6-seg', unitName: '市場區隔四變數', a: '可差異性（有效條件）', b: '對行銷策略反應明顯有別' },
    // u6-levels（只考產品五層次）
    { id: 'c6-p08', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '核心產品', b: '滿足最根本的抽象需求' },
    { id: 'c6-p09', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '基本產品', b: '具象外觀・包裝・基本功能' },
    { id: 'c6-p09b', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '期望產品', b: '顧客合理期待的品質水準' },
    { id: 'c6-p10', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '附加產品', b: '保固・免費安裝等額外服務' },
    { id: 'c6-p11', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '潛在產品', b: '目前未有・未來可能創新' },
    // u6-plc（只考產品生命週期 PLC）
    { id: 'c6-p12', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 導入期', b: '告知性廣告・經常虧損' },
    { id: 'c6-p13', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 成長期', b: '說服性廣告・利潤衝高點' },
    { id: 'c6-p14', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 成熟期', b: '提醒性廣告・競爭者最多' },
    { id: 'c6-p15', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 衰退期', b: '減少廣告・規劃逐步停產' },
    // u6-pricing（完整涵蓋成本／顧客／競爭／新產品／促銷訂價）
    { id: 'c6-p18b', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '成本加成訂價', b: '單位成本 × (1 + 加成率)' },
    { id: 'c6-p18d', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '損益平衡點訂價', b: '總收入等於總成本（不賺不賠）' },
    { id: 'c6-p18e', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '目標報酬訂價', b: '反推預期投資報酬率之單價' },
    { id: 'c6-p18c', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '認知價值訂價', b: '依顧客心中價值決定價格' },
    { id: 'c6-p18f', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '差別訂價法', b: '依時段座位地點訂不同價' },
    { id: 'c6-p18g', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '奇數（畸零）訂價', b: '如 499 元營造較便宜心理' },
    { id: 'c6-p18h', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '炫耀（名望）訂價', b: '高價塑造尊貴身分地位感' },
    { id: 'c6-p18i', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '現行價格訂價法', b: '參考同業平均行情訂價' },
    { id: 'c6-p18j', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '追隨領袖訂價法', b: '跟隨市場龍頭品牌調價' },
    { id: 'c6-p18k', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '競標訂價法', b: '公開招標・最低價者得標' },
    { id: 'c6-p16', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '吸脂（高價榨取）訂價', b: '先高價回本・再慢慢降價' },
    { id: 'c6-p17', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '滲透（低價）訂價', b: '先低價薄利・快速搶市占' },
    { id: 'c6-p18', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '犧牲打訂價法', b: '低於或近成本吸客進店' },
    { id: 'c6-p18l', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '專用（附屬）產品訂價', b: '主產品搭專屬配件合算' },
    { id: 'c6-p18m', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '後續產品訂價法', b: '主機平價甚至免費靠耗材賺' },
    { id: 'c6-p18n', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '數量折扣', b: '鼓勵大量購買之降價優惠' },
    // u6-channel（只考通路長度與密度）
    { id: 'c6-p19', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '密集性配銷', b: '全面鋪貨・適合日用品' },
    { id: 'c6-p19b', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '選擇性配銷', b: '精選門市・適合選購家電' },
    { id: 'c6-p20', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '獨家（專賣性）配銷', b: '單一或極少通路・高控管' },
    { id: 'c6-p20b', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '短通路適用商品', b: '體積重・易腐生鮮蔬果' },
    // u6-promo（只考促銷組合五工具）
    { id: 'c6-p23', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '廣告', b: '付費大眾媒體・廣泛宣傳' },
    { id: 'c6-p23b', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '人員銷售（直銷）', b: '面對面解說示範與互動' },
    { id: 'c6-p23c', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '直效行銷', b: 'EDM/簡訊/型錄精準溝通' },
    { id: 'c6-p23d', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '銷售推廣', b: '短期折價券・贈品・抽獎' },
    { id: 'c6-p24', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '公共關係', b: '新聞曝光・塑造正面形象' },
    // u6-4c（只考 4P ↔ 4C）
    { id: 'c6-p21a', topicId: 'promo-4c', unit: 'u6-4c', unitName: '4P ↔ 4C 對應', a: '4P 的 Product（產品）', b: '4C 的顧客需求（Needs）' },
    { id: 'c6-p21b', topicId: 'promo-4c', unit: 'u6-4c', unitName: '4P ↔ 4C 對應', a: '4P 的 Price（價格）', b: '4C 的顧客成本（Cost）' },
    { id: 'c6-p21', topicId: 'promo-4c', unit: 'u6-4c', unitName: '4P ↔ 4C 對應', a: '4P 的 Place（通路）', b: '4C 的便利性（Convenience）' },
    { id: 'c6-p22', topicId: 'promo-4c', unit: 'u6-4c', unitName: '4P ↔ 4C 對應', a: '4P 的 Promotion（推廣）', b: '4C 的溝通（Communication）' }
  ],

  chains: [
    { id: 'c6-ch01', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: '導入期', b: '消費者剛認識', c: '告知性廣告' },
    { id: 'c6-ch02', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: '成長期', b: '利潤攀至最高', c: '說服性廣告' },
    { id: 'c6-ch03', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: '成熟期', b: '競爭者數量最多', c: '提醒性廣告' },
    { id: 'c6-ch04', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: '衰退期', b: '銷量與利潤續降', c: '減少廣告與成本' },
    { id: 'c6-ch07', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '生鮮蔬果', b: '易腐敗特性', c: '適合短通路' },
    { id: 'c6-ch08', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '低價日用品', b: '密集性配銷', c: '全面鋪貨廣覆蓋' },
    { id: 'c6-ch09', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '限量精品', b: '獨家配銷', c: '單一門市高控管' }
  ],

  sorts: [
    {
      id: 'c6-s01',
      topicId: 'segmentation',
      unit: 'u6-seg',
      unitName: '市場區隔四變數',
      title: '市場區隔四大變數歸隊',
      buckets: ['地理變數', '人口統計變數', '心理變數', '行為變數'],
      items: [
        { text: '南部熱帶氣候區', bucket: '地理變數' },
        { text: '年齡 65 歲以上', bucket: '人口統計變數' },
        { text: '社會階層與所得', bucket: '人口統計變數' },
        { text: '熱愛戶外露營生活型態', bucket: '心理變數' },
        { text: '追求低糖健康利益', bucket: '行為變數' },
        { text: '高回購品牌忠誠度', bucket: '行為變數' }
      ]
    },
    {
      id: 'c6-s02',
      topicId: 'product-levels',
      unit: 'u6-levels',
      unitName: '產品五層次',
      title: '產品五層次標籤歸隊（以冷氣機為例）',
      buckets: ['核心產品', '基本／期望', '附加產品', '潛在產品'],
      items: [
        { text: '涼爽舒適的室內感受', bucket: '核心產品' },
        { text: '壓縮機與製冷功能', bucket: '基本／期望' },
        { text: '運轉安靜且省電', bucket: '基本／期望' },
        { text: '免費到府安裝與三年保固', bucket: '附加產品' },
        { text: '未來自動依情緒調溫 AI', bucket: '潛在產品' }
      ]
    },
    {
      id: 'c6-s03',
      topicId: 'plc',
      unit: 'u6-plc',
      unitName: '產品生命週期 PLC',
      title: 'PLC 四階段特徵與廣告歸隊',
      buckets: ['導入期', '成長期', '成熟期', '衰退期'],
      items: [
        { text: '告知性廣告・經常虧損', bucket: '導入期' },
        { text: '說服性廣告・利潤攀高', bucket: '成長期' },
        { text: '提醒性廣告・競爭最多', bucket: '成熟期' },
        { text: '減少廣告・規劃停產', bucket: '衰退期' },
        { text: '新上市・價格通常最高', bucket: '導入期' },
        { text: '價格降至最低・供過於求', bucket: '成熟期' }
      ]
    },
    {
      id: 'c6-s04',
      topicId: 'pricing',
      unit: 'u6-pricing',
      unitName: '訂價策略',
      title: '訂價策略導向歸隊',
      buckets: ['成本導向', '顧客導向', '競爭導向', '新產品訂價'],
      items: [
        { text: '成本加成訂價法', bucket: '成本導向' },
        { text: '目標報酬訂價法', bucket: '成本導向' },
        { text: '認知價值訂價法', bucket: '顧客導向' },
        { text: '追隨領袖 / 現行價格法', bucket: '競爭導向' },
        { text: '吸脂（高價榨取）訂價', bucket: '新產品訂價' },
        { text: '滲透（低價）訂價', bucket: '新產品訂價' }
      ]
    }
  ]
});

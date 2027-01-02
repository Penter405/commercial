/* CH6 行銷管理 — 圖解資料 + 原創短詞配對池 */
window.COMMERCIAL_CHAPTERS.push({
  id: 'ch06',
  shortTitle: 'CH6',
  title: '行銷管理',
  icon: 'target',
  weight: '15%',
  color: 'var(--ch6)',
  softColor: 'var(--ch6-soft)',
  summary: '行銷觀念演進、STP 與五力、產品組合與五層次、PLC 雙曲線、訂價／通路／推廣與 4C。',
  highlights: ['行銷觀念與 STP', '產品組合與五層次', 'PLC 雙曲線', '4P 訂價通路推廣'],

  topics: [
    {
      id: 'stp',
      shortTitle: '觀念演進與 STP',
      title: '行銷觀念演進、STP 流程 & 目標市場選擇策略',
      subtitle: '行銷定義・五大觀念・波特五力・無差異／差異化／集中式與定位',
      mnemonic: '觀念演進：生產 → 產品 → 銷售 → 行銷 → 社會行銷（三贏）；STP → 4P',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、行銷與行銷管理基本概念',
            items: [
              { badge: 'AMA', title: '行銷定義（美國行銷協會）', desc: '創造、溝通、交付與交換對顧客、客戶、夥伴及社會具價值之活動與制度。' },
              { badge: 'Kotler', title: '行銷核心（柯特勒）', desc: '鎖定目標顧客並滿足其需求與欲望，同時替企業創造獲利。' },
              { badge: '管理', title: '行銷管理流程', desc: '針對行銷方案進行「規劃 → 執行 → 控制」，促成雙方有利的交換。' },
              { badge: '市場', title: '市場成立三要素', desc: '潛在買家必須同時具備「需求＋購買意願＋購買力」。' }
            ]
          },
          {
            kind: 'table',
            title: '二、行銷觀念演進五大時期',
            table: {
              rowHead: '演進時期',
              cols: [
                { id: 'bg', label: '市場背景' },
                { id: 'focus', label: '核心理念與手段' },
                { id: 'trap', label: '限制／關鍵盲點' }
              ],
              rows: [
                { label: '1. 生產導向', values: { bg: '供不應求', focus: '擴大產量、壓低成本、提升鋪貨效率', trap: '忽略品質差異與個別偏好' } },
                { label: '2. 產品導向', values: { bg: '重視性能', focus: '持續精進技術、品質與規格（好貨自賣）', trap: { text: '易患「行銷近視症」（Levitt）：只盯產品忽略需求', tone: 'red' } } },
                { label: '3. 銷售導向', values: { bg: '產能過剩', focus: '積極推銷、密集廣告與促銷衝刺成交', trap: { text: '易生「顧客認知失調」（Festinger）：買後懊悔', tone: 'amber' } } },
                { label: '4. 行銷導向', values: { bg: '買方市場', focus: { text: '先調查需求再整合 4P，靠顧客滿意獲利', tone: 'blue' }, trap: '須持續傾聽市場變化' } },
                { label: '5. 社會行銷導向', values: { bg: '永續意識', focus: { text: '三贏：企業利潤＋顧客需求＋社會長期利益', tone: 'green' }, trap: '延伸綠色／生態／公益行銷；忌空洞口號' } }
              ]
            },
            callout: '核心辨析：行銷近視症（Levitt）是「產品導向」忽略市場需求；認知失調（Festinger）常由「銷售導向」過度推銷導致期待落差。'
          },
          {
            kind: 'table',
            title: '三、銷售導向 vs 行銷導向比較',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'sales', label: '銷售導向' },
                { id: 'mkt', label: '行銷導向' }
              ],
              rows: [
                { label: '出發點', values: { sales: '工廠／既有產品（由內而外）', mkt: { text: '目標市場與顧客需求（由外而內）', tone: 'blue' } } },
                { label: '關注重點', values: { sales: '賣出已生產的商品', mkt: '了解並解決顧客問題' } },
                { label: '主要手段', values: { sales: '人員推銷與強力促銷', mkt: '整合行銷組合（4P）' } },
                { label: '獲利來源', values: { sales: '透過衝高銷售量', mkt: { text: '透過顧客滿意與回購', tone: 'green' } } },
                { label: '時間視野', values: { sales: '偏短期（成交即結束）', mkt: '長期（交易後持續維繫關係）' } }
              ]
            }
          },
          {
            kind: 'routes',
            title: '四、STP 目標行銷三步驟',
            routeData: {
              routes: [
                {
                  title: '精準找出行銷對象的標準流程',
                  badge: 'STP → 4P',
                  tone: 'blue',
                  color: 'var(--ch6)',
                  steps: [
                    { text: 'S 市場區隔' },
                    { text: 'T 目標市場選擇' },
                    { text: 'P 市場定位', key: true },
                    { text: '擬定 4P 行銷組合' }
                  ],
                  note: '切分異質市場為相近需求群（S）→ 評估並挑選目標區隔（T）→ 塑造差異化與鮮明形象、拉開與對手距離（P）。'
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '五、目標市場評估與波特五力分析（Porter）',
            sub: '評估目標市場看三項：① 規模與成長性 ② 結構吸引力（五力） ③ 企業目標與資源配合度',
            table: {
              rowHead: '五力項目',
              cols: [
                { id: 'meaning', label: '評估重點' },
                { id: 'good', label: '市場吸引力較大情境' }
              ],
              rows: [
                { label: '現有競爭者威脅', values: { meaning: '產業內既有同業的數量、成長率與削價激烈度', good: { text: '同業少・差異度高', tone: 'green' } } },
                { label: '潛在競爭者威脅', values: { meaning: '新廠商跨入市場的難度（資金、技術、通路門檻）', good: { text: '進入障礙高・難跨入', tone: 'green' } } },
                { label: '替代品威脅', values: { meaning: '能滿足同一需求的不同類商品（非直接同業）', good: { text: '替代方案少且轉換難', tone: 'green' } } },
                { label: '購買者議價能力', values: { meaning: '顧客要求降價、比價或轉單的籌碼強弱', good: '客戶分散・轉換成本高' } },
                { label: '供應商議價能力', values: { meaning: '上游原料與設備商調漲價格或斷貨的影響力', good: '供應商多・替代來源廣' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '六、三種目標市場選擇策略 PK 表',
            table: {
              rowHead: '策略名稱',
              cols: [
                { id: 'alias', label: '別稱' },
                { id: 'mode', label: '產品 → 市場' },
                { id: 'fit', label: '適用條件（資源／需求／競爭）' },
                { id: 'pros', label: '優點' },
                { id: 'cons', label: '限制／風險' }
              ],
              rows: [
                { label: '無差異行銷', values: { alias: '大眾行銷', mode: { text: '1 產品 → 全市場', tone: 'blue' }, fit: '資源有限・需求同質・競爭少', pros: '享規模經濟・單位成本低', cons: '難滿足特殊個別偏好' } },
                { label: '差異化行銷', values: { alias: '分眾行銷', mode: { text: '多產品 → 多區隔', tone: 'purple' }, fit: '資源雄厚・需求異質・競爭多', pros: '總銷售額高・覆蓋面廣', cons: '研發與促銷成本較高' } },
                { label: '集中式行銷', values: { alias: '利基／密集式行銷', mode: { text: '1 主力 → 單一區隔', tone: 'green' }, fit: '中小企業資源有限・需專精深耕', pros: '形象鮮明・容易建立優勢', cons: '市場窄・風險高度集中' } }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '「行銷近視症」是指推銷員賣不出去', right: '行銷近視症是「產品導向」的盲點：過度執著自家產品與技術改良，忽略顧客真正需求及新興替代方案' },
        { wrong: '可樂與氣泡水屬於「現有競爭者」', right: '不同類但滿足同一需求的商品（如咖啡、氣泡水對可樂）屬於「替代品」；兩家可樂廠彼此才是現有競爭者' }
      ],
      recap: [
        { q: '行銷觀念演進五個時期順序？', a: '生產 → 產品 → 銷售 → 行銷 → 社會行銷導向' },
        { q: '「行銷近視症」與「認知失調」各屬哪一時期陷阱？', a: '行銷近視症：產品導向；認知失調：銷售導向' },
        { q: '社會行銷導向追求哪「三贏」？', a: '企業利潤 ＋ 顧客需求滿足 ＋ 社會長期利益' },
        { q: '波特五力中，威脅或議價能力越大，市場吸引力如何？', a: '越低（五股壓力越小，市場越具吸引力）' }
      ]
    },
    {
      id: 'segmentation',
      shortTitle: '市場區隔變數',
      title: '市場區隔四大變數 & 五大有效條件對照表',
      subtitle: '地理・人口統計（人文）・心理・行為四類區隔變數',
      mnemonic: '有效五條件：可衡量・可接近・足量・可行動・可差異；原則＝內同質、間異質',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'cards',
            title: '一、市場區隔的意義與原則',
            items: [
              { badge: '定義', title: '切分次級市場', desc: '依需求與行為差異，將原本龐大且異質的整體市場細分為數個子市場。' },
              { badge: '原則', title: '區隔內同質・區隔間異質', desc: '同一區隔內買家反應越相似越好；不同區隔之間需求差異越明顯越好。' },
              { badge: '目的', title: '精準配置有限資源', desc: '找出企業最能服務好的客群，提升行銷預算效率並強化競爭優勢。' }
            ]
          },
          {
            kind: 'mindTree',
            title: '二、四大市場區隔變數分類樹',
            data: {
              root: '市場區隔四大變數',
              branches: [
                {
                  title: '地理環境與人口統計',
                  tone: 'blue',
                  children: [
                    { title: '地理環境變數', desc: '依自然條件與所在區域劃分', tags: ['區域', '都市規模', '人口密度', '氣候', '地形'], example: '多雨潮濕地區擴大防潑水鞋款供貨', tone: 'blue' },
                    { title: '人口統計變數（人文變數）', desc: '依外在客觀特徵劃分；Kotler 將社會階層歸於此', tags: ['年齡', '性別', '國籍／種族／宗教', '所得', '教育／職業', '家庭人數與型態', '家庭生命週期', '社會階層'], example: '依新婚→滿巢→空巢設計家具組合', tone: 'blue' }
                  ]
                },
                {
                  title: '心理與行為變數',
                  tone: 'purple',
                  children: [
                    { title: '心理變數', desc: '依內在態度與生活態度劃分', tags: ['個性', '人格特質', '價值觀', '生活型態'], example: '主打減塑與極簡生活風格品牌', tone: 'purple' },
                    { title: '行為變數', desc: '依實際消費反應與態度劃分', tags: ['購買時機', '購買動機', '追求利益', '購買頻率／量', '品牌忠誠度', '對產品／價格感受'], example: '對高頻回購會員推出專屬續購折扣', tone: 'purple' }
                  ]
                }
              ]
            }
          },
          {
            kind: 'cards',
            title: '三、有效市場區隔的五個條件',
            items: [
              { badge: '1', title: '可衡量性', desc: '區隔的規模、購買力與客群特徵能具體統計與估算。' },
              { badge: '2', title: '可接近性', desc: '企業可透過廣告媒體與銷售通路順利觸及該客群。' },
              { badge: '3', title: '足量性', desc: '市場夠大且具獲利潛力（能算出人數不代表值得投入）。' },
              { badge: '4', title: '可行動性（可執行性）', desc: '企業具備足夠資源與能力，規劃並執行對應方案。' },
              { badge: '5', title: '可差異性（異質／可區別性）', desc: '不同區隔面對相同行銷方案時，反應明顯有所區隔。' }
            ]
          }
        ]
      },
      hook: '同樣都買咖啡，有人看「住哪個城市」、有人看「年齡所得」、有人看「是否極簡控」、有人看「每天喝兩杯」——這四把尺分別屬於哪一類區隔變數？',
      goals: ['熟練區分四大市場區隔變數', '掌握有效市場區隔五個條件'],
      lab: {
        type: 'conditionJudge',
        title: '市場區隔四變數快判',
        options: ['地理環境變數', '人口統計變數', '心理變數', '行為變數'],
        cases: [
          { q: '針對熱愛登山露營與慢活生活型態的族群推出機能外套。', ans: '心理變數', why: '依據「生活型態與價值觀」屬於內在心理變數。' },
          { q: '對每月回購超過 5 次的忠誠會員提供專屬續購折扣。', ans: '行為變數', why: '依據「購買頻率與品牌忠誠度」屬於實際購買行為變數。' },
          { q: '針對 65 歲以上與退休所得族群設計低糖營養品。', ans: '人口統計變數', why: '依據「年齡與所得」屬於外在客觀人口統計變數。' },
          { q: '依北部多雨潮濕氣候加大防潑水鞋款鋪貨比例。', ans: '地理環境變數', why: '依據「區域與氣候」屬於地理環境變數。' }
        ]
      },
      misconceptions: [
        { wrong: '生活型態與價值觀屬於人口統計變數', right: '生活型態、個性與價值觀屬於「心理變數」；年齡、性別、所得、家庭生命週期才是人口統計變數' },
        { wrong: '只要符合「可衡量性」就一定值得經營', right: '可衡量只代表「算得出來」；如果規模太小無利可圖，仍不符合「足量性」條件' }
      ],
      recap: [
        { q: '市場區隔的核心原則是什麼？', a: '區隔內同質、區隔間異質' },
        { q: '家庭生命週期（新婚→滿巢→空巢）屬哪類變數？', a: '人口統計變數（人文變數）' },
        { q: '有效市場區隔五個條件與別稱？', a: '可衡量・可接近・足量・可行動（可執行）・可差異（異質／可區別）' },
        { q: '購買動機、購買量與品牌忠誠度屬哪種變數？', a: '行為變數' }
      ]
    },
    {
      id: 'product-levels',
      shortTitle: '產品分類與五層次',
      title: '產品分類、五層次、產品組合與品牌包裝策略',
      subtitle: '工業品／消費品・五層次同心圓・組合四維度・產品線・品牌與包裝',
      mnemonic: '五層次由內向外：核心 → 基本 → 期望 → 附加 → 潛在；組合四維：廣度・長度・深度・一致性',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'mindTree',
            title: '一、產品分類樹（依使用目的）',
            data: {
              root: '產品分類',
              branches: [
                {
                  title: '工業品（生產活動使用）',
                  badge: 'B2B',
                  tone: 'amber',
                  children: [
                    { title: '原料與零組件', desc: '投入製造加工之基礎材料與組裝零件', tone: 'amber' },
                    { title: '資本設備與耗材', desc: '廠房機具及維持生產運作之消耗品', tone: 'amber' }
                  ]
                },
                {
                  title: '消費品（最終直接消費）',
                  badge: '4 大類',
                  tone: 'green',
                  children: [
                    { title: '便利品', desc: '經常購買、價格低、不太花時間比較', tags: ['例行日用品', '緊急購買品', '衝動購買品'], example: '衛生紙、雨傘（突雨）、結帳櫃檯糖果', tone: 'green' },
                    { title: '選購品', desc: '較不常買、單價較高，願意貨比三家', example: '家電、家具、服飾、筆電', tone: 'blue' },
                    { title: '特殊品', desc: '具獨特性與高知名度、價格昂貴，願花心力尋找', example: '名錶、珠寶、限量超跑', tone: 'purple' },
                    { title: '冷門品（非尋求品／忽略品）', desc: '平時沒聽過或聽過但通常無主動購買意願', example: '生前契約、靈骨塔', tone: 'gray' }
                  ]
                }
              ]
            }
          },
          {
            kind: 'layerStack',
            title: '二、產品五層次同心圓（由核心往外擴張）',
            data: {
              shape: 'concentric',
              layers: [
                { short: '①核心', badge: '最內層', tone: 'red', hex: '#be123c', title: '核心產品（抽象利益）', desc: '顧客真正想滿足的根本需求或解決的問題。', example: '呼吸乾淨安心的空氣' },
                { short: '②基本', badge: '最低條件', tone: 'amber', hex: '#d97706', title: '基本產品（實際／正規／有形產品）', desc: '品牌、包裝、品質與核心功能，缺此即不成該商品。', example: '含濾網與風扇的清淨機本體' },
                { short: '③期望', badge: '合理期待', tone: 'blue', hex: '#2563eb', title: '期望產品（預期規格）', desc: '顧客購買時自然期待具備的水準與體驗。', example: '運轉安靜・省電・操作直覺' },
                { short: '④附加', badge: '差異優勢', tone: 'green', hex: '#059669', title: '附加產品（引伸／擴大／增益產品）', desc: '超越期待的保固、安裝、售後或彈性付款方案。', example: '免費到府清潔・三年延長保固' },
                { short: '⑤潛在', badge: '未來創新', tone: 'purple', hex: '#7c3aed', title: '潛在產品（突破可能）', desc: '目前尚未出現、未來可能發展出的新功能與型態。', example: '自動感測過敏原並預先啟動 AI' }
              ]
            }
          },
          {
            kind: 'table',
            title: '三、產品組合層級與四維度對照',
            sub: '層級範例：飲品線（產品線）→ 無糖綠茶（產品項目）→ 500ml／1000ml 瓶裝（產品樣式）',
            table: {
              rowHead: '產品組合維度',
              cols: [
                { id: 'def', label: '定義' },
                { id: 'ex', label: '判斷示例（假設 2 條線共 6 項）' }
              ],
              rows: [
                { label: '廣度（寬度）', values: { def: '企業擁有的「產品線」總數', ex: { text: '茶飲線＋咖啡線 → 廣度為 2', tone: 'blue' } } },
                { label: '長度', values: { def: '所有產品線底下的「產品項目」加總', ex: { text: '茶飲 4 項＋咖啡 2 項 → 長度為 6', tone: 'green' } } },
                { label: '深度', values: { def: '單一產品項目提供的樣式／規格／口味數', ex: '綠茶有 3 種容量 → 深度為 3' } },
                { label: '一致性', values: { def: '各產品線在用途、製造或通路上的關聯程度', ex: '茶飲與咖啡皆走超商冷鏈 → 一致性高' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '四、產品線策略總表',
            table: {
              rowHead: '產品線策略',
              cols: [
                { id: 'dir', label: '操作方向' },
                { id: 'note', label: '目的／風險提示' }
              ],
              rows: [
                { label: '向下延伸', values: { dir: { text: '高階高價線 → 增設低階平價款', tone: 'amber' }, note: '擴大客群，但須慎防稀釋高階品牌形象' } },
                { label: '向上延伸', values: { dir: { text: '低階平價線 → 切入高階高價市場', tone: 'purple' }, note: '追求高毛利與形象升級，須克服既有平價印象' } },
                { label: '雙向延伸', values: { dir: '中階品牌同時向高價與平價兩端展開', note: '穩固中階主力並涵蓋上下客群' } },
                { label: '填補策略', values: { dir: '在既有價格帶與品項空隙補齊新品', note: '阻塞對手切入縫隙，提升貨架完整度' } },
                { label: '刪減策略', values: { dir: '淘汰低毛利、老化或滯銷的產品項目', note: '集中資源經營高獲利品項' } },
                { label: '更新策略', values: { dir: '翻新既有產品的外觀、包裝或功能規格', note: '延長生命週期並維持市場新鮮感' } },
                { label: '特色策略', values: { dir: '挑選少數代表性品項集中宣傳', note: '以明星商品帶動整體產品線知名度' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '五、品牌命名與歸屬策略',
            table: {
              rowHead: '策略類型',
              cols: [
                { id: 'cat', label: '分類' },
                { id: 'desc', label: '作法說明' },
                { id: 'pros', label: '優點／考量' }
              ],
              rows: [
                { label: '個別品牌策略', values: { cat: '命名策略', desc: '每樣產品各自取不同品牌名稱', pros: '風險隔離（單一負評不牽連他品）' } },
                { label: '單一（全家族）品牌', values: { cat: '命名策略', desc: '公司所有產品線共用同一個品牌名', pros: { text: '省廣告費・新上市易獲既有信任', tone: 'blue' } } },
                { label: '產品線家族品牌', values: { cat: '命名策略', desc: '每一條產品線各自使用一個家族名稱', pros: '兼顧同線綜效與跨線區隔' } },
                { label: '混合品牌策略', values: { cat: '命名策略', desc: '結合母公司名與產品專屬名稱', pros: '既借母品牌信譽又突顯個別特色' } },
                { label: '多品牌決策', values: { cat: '命名策略', desc: '在同一品類推出兩個以上品牌競爭', pros: '多占貨架空間、涵蓋不同偏好' } },
                { label: '製造商品牌', values: { cat: '歸屬策略', desc: '由生產廠商擁有（又稱全國性品牌）', pros: '掌握研發定價與品牌主導權' } },
                { label: '中間商品牌', values: { cat: '歸屬策略', desc: '通路商自有（私人／自有品牌）', pros: { text: '省中盤費用・毛利與忠誠度較高', tone: 'green' } } },
                { label: '授權品牌', values: { cat: '歸屬策略', desc: '付費取得知名品牌或角色 IP 使用權', pros: '縮短知名度培養期，須付權利金' } }
              ]
            }
          },
          {
            kind: 'cards',
            title: '六、包裝策略三層次（無聲的推銷員／第 5 個 P）',
            items: [
              { badge: '1', title: '基本包裝（內層包裝）', desc: '直接接觸並盛裝產品本體的容器，例如飲料瓶身、牙膏軟管、餅乾內袋。' },
              { badge: '2', title: '次級包裝（外層包裝）', desc: '用來保護基本包裝與傳遞資訊的外盒，使用前可丟棄或回收，如牙膏紙盒。' },
              { badge: '3', title: '裝運包裝（運輸包裝）', desc: '便於倉儲堆疊與物流配送的大型保護箱，例如瓦楞紙箱、棧板收縮膜。' }
            ]
          }
        ]
      },
      misconceptions: [
        { wrong: '產品組合「長度」指的是單一產品的口味數', right: '單一產品項目的口味／容量／顏色數是「深度」；所有產品線底下項目總數才是「長度」' },
        { wrong: '高階品牌向下延伸推平價款穩賺不賠', right: '向下延伸可能稀釋原本高階形象，甚至讓既有願意買高價的顧客轉購平價款' }
      ],
      recap: [
        { q: '產品組合四維度分別看什麼？', a: '廣度＝線數；長度＝總項目數；深度＝樣式規格數；一致性＝關聯程度' },
        { q: '「基本產品」與「附加產品」常見別稱？', a: '基本＝實際／正規／有形產品；附加＝引伸／擴大／增益產品' },
        { q: '單一負評不牽連他品的是哪種品牌策略？', a: '個別品牌策略（各品獨立命名以隔離風險）' },
        { q: '包裝的三層次依序為何？', a: '基本（內層）包裝 → 次級包裝 → 裝運包裝' }
      ]
    },
    {
      id: 'plc',
      shortTitle: '產品生命週期',
      title: '產品生命週期（PLC）雙曲線 & 四階段全表',
      subtitle: '導入（上市／介紹／引介）・成長・成熟・衰退四階段銷售與行銷重點',
      mnemonic: '廣告順序：導入「告知」→ 成長「說服」→ 成熟「提醒」→ 衰退「減少」',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'plc',
            title: '四階段指標對照（點階段查看）',
            plcData: {
              stages: [
                { title: '導入期', badge: '上市／介紹期', desc: '知名度低、推廣費高，常見虧損。', stats: [{ k: '銷量', v: '低' }, { k: '利潤', v: '經常虧損' }, { k: '廣告', v: '告知性' }] },
                { title: '成長期', badge: '利潤高峰', desc: '成長率最高並達利潤高峰，吸引對手加入。', stats: [{ k: '銷量', v: '快速上升' }, { k: '利潤', v: '攀至最高' }, { k: '廣告', v: '說服性' }] },
                { title: '成熟期', badge: '競爭最激烈', desc: '銷量達高峰後趨緩，價格戰導致利潤下滑。', stats: [{ k: '銷量', v: '高峰趨緩' }, { k: '利潤', v: '開始下降' }, { k: '廣告', v: '提醒性' }] },
                { title: '衰退期', badge: '逐步退場', desc: '需求下滑、廠商退出，宜減廣降低成本。', stats: [{ k: '銷量', v: '持續下降' }, { k: '利潤', v: '極低或無' }, { k: '廣告', v: '減少廣告' }] }
              ]
            }
          },
          {
            kind: 'table',
            title: 'PLC 四階段全指標對照表',
            badge: '必考總表',
            table: {
              rowHead: '比較指標',
              cols: [
                { id: 'intro', label: '1. 導入期（上市／介紹／引介）' },
                { id: 'grow', label: '2. 成長期' },
                { id: 'mat', label: '3. 成熟期' },
                { id: 'dec', label: '4. 衰退期' }
              ],
              rows: [
                { label: '銷售量', values: { intro: '低（緩慢起步）', grow: { text: '快速成長', tone: 'blue' }, mat: { text: '達高峰後趨緩', tone: 'green' }, dec: '持續下降' } },
                { label: '銷售成長率', values: { intro: '緩慢上升', grow: { text: '最高（斜率最陡）', tone: 'blue' }, mat: '趨緩至零成長', dec: { text: '負成長', tone: 'red' } } },
                { label: '利潤', values: { intro: { text: '經常虧損', tone: 'red' }, grow: { text: '快速上升至高峰', tone: 'green' }, mat: '開始下滑', dec: '極低或無' } },
                { label: '競爭者數量', values: { intro: '少或無', grow: '逐漸增多', mat: { text: '最多（最激烈）', tone: 'red' }, dec: '逐漸退出減少' } },
                { label: '產品價格', values: { intro: { text: '最高', tone: 'amber' }, grow: '不變或略降', mat: { text: '降至最低', tone: 'blue' }, dec: '維持低價' } },
                { label: '消費者類型', values: { intro: '創新者為主', grow: '早期與大眾迅速加入', mat: '新客有限・以回購為主', dec: '忠實與落後採用者' } },
                { label: '行銷目標', values: { intro: '打開知名度、創造需求', grow: '建立品牌偏好、擴市占', mat: '守市占・開發新客／新用途', dec: '降成本、收割餘利或停產' } },
                { label: '目標市場策略', values: { intro: '無差異或集中式', grow: '差異化行銷', mat: '差異化或集中式', dec: '無差異或集中式' } },
                { label: '適合廣告類型', values: { intro: { text: '告知性（告示性）', tone: 'blue' }, grow: { text: '說服性（含比較性廣告）', tone: 'purple' }, mat: { text: '提醒性廣告', tone: 'green' }, dec: { text: '減少廣告', tone: 'gray' } } }
              ]
            },
            callout: '高頻陷阱：「利潤高峰」先於「銷量高峰」出現（利潤在成長期後期達頂點，成熟期下滑；銷量在成熟期達最高）。且「比較性廣告」屬說服性廣告，多用於成長期。'
          }
        ]
      },
      hook: '為什麼某款爆紅商品「賣得最多」的那一年，公司反而沒賺最多？拖動滑桿找找兩條高峰的錯位！',
      goals: ['掌握四階段廣告策略順序', '分清利潤高峰與銷量高峰出現時機'],
      lab: { type: 'plcExplorer' },
      misconceptions: [
        { wrong: '銷售量最高的成熟期，也是公司賺最多錢的時期', right: '利潤高峰在「成長期後期」先出現；進入成熟期後因對手湧入削價競爭，利潤反而開始下滑' },
        { wrong: '銷售成長率最高的階段等於銷售量最高的階段', right: '成長率（增速）最高在成長期；累積銷售量總額最高則在成熟期' }
      ],
      recap: [
        { q: '四階段廣告目標順序？', a: '告知 → 說服（含比較性）→ 提醒 → 減少' },
        { q: '哪一條曲線先達到高峰？', a: '利潤高峰（成長期後期）先於銷量高峰（成熟期）' },
        { q: '銷售成長率最高的階段是？', a: '成長期（成熟期轉為趨緩、衰退期負成長）' },
        { q: '成熟期的重點行銷目標？', a: '維持忠誠度與市占率，並尋找新客群或新用途' }
      ]
    },
    {
      id: 'pricing',
      shortTitle: '訂價策略',
      title: '五大訂價策略分類樹、成本公式與新品訂價條件',
      subtitle: '成本・顧客與心理・競爭・新產品・促銷與組合五大分支',
      mnemonic: '三大基礎看「成本・顧客・競爭」；新產品高價回本＝吸脂、低價搶市＝滲透',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'mindTree',
            title: '一、五大訂價策略完整分類樹',
            data: {
              root: '常見訂價策略五大導向',
              branches: [
                {
                  title: '成本導向（看成本）',
                  tone: 'blue',
                  children: [
                    { title: '成本加成訂價', desc: '單位成本 × (1 ＋ 加成百分比)，亦稱平均成本訂價', example: '成本穩定商品加固定毛利率', tone: 'blue' },
                    { title: '邊際成本訂價法', desc: '依多生產 1 單位增加之總成本定下限，售價須 ≥ 邊際成本', tone: 'blue' },
                    { title: '損益平衡點訂價', desc: '總收入 ＝ 總成本（不賺不賠），反推保本價與量', tone: 'blue' },
                    { title: '目標報酬訂價', desc: '單位成本 ＋ (投資額 × 目標報酬率 ÷ 預估銷量)', tone: 'blue' }
                  ]
                },
                {
                  title: '顧客導向（看感受與心理）',
                  tone: 'green',
                  children: [
                    { title: '認知價值訂價', desc: '依顧客心中感受之商品價值決定價格', example: '景觀咖啡廳飲品單價較高', tone: 'green' },
                    { title: '差別訂價法', desc: '依時段、地點、座位或客群訂出不同價格', example: '早場電影優惠・搖滾區較貴', tone: 'green' },
                    {
                      title: '心理訂價法',
                      tone: 'green',
                      children: [
                        { title: '奇數（畸零）訂價', desc: '以 9 或非整數結尾營造便宜感（如 499 元）', tone: 'green' },
                        { title: '炫耀（名望）訂價', desc: '維持高價塑造尊貴與高品質形象', tone: 'green' }
                      ]
                    }
                  ]
                },
                {
                  title: '競爭導向（看同業）',
                  tone: 'amber',
                  children: [
                    { title: '現行價格訂價法', desc: '貼近同業行情（亦稱模仿／流行水準／一般行情／市場競爭）', tone: 'amber' },
                    { title: '追隨領袖訂價法', desc: '跟隨產業龍頭品牌之調價步調', tone: 'amber' },
                    { title: '競標訂價法（屬拍賣訂價）', desc: '公開招標常採合理最低價得標；英式拍賣則最高價得標', tone: 'amber' },
                    { title: '習慣性訂價法（便利訂價）', desc: '沿襲長期約定俗成之熟悉價格，避免隨意調動', tone: 'amber' }
                  ]
                },
                {
                  title: '新產品訂價',
                  tone: 'purple',
                  children: [
                    { title: '高價榨取法（吸脂訂價）', desc: '上市初期訂高價回收研發成本，後期再逐步降價', tone: 'purple' },
                    { title: '低價滲透法', desc: '初期訂低價薄利多銷，快速搶占市占率並築起門檻', tone: 'purple' }
                  ]
                },
                {
                  title: '促銷與組合訂價',
                  tone: 'red',
                  children: [
                    { title: '促銷折扣 4 類', tags: ['現金折扣（提早付）', '數量折扣（多買省）', '季節折扣（換季清）', '特賣價格法'], tone: 'red' },
                    { title: '犧牲打訂價法', desc: '以低於或貼近成本價的商品吸引人流帶動其他消費', tone: 'red' },
                    { title: '專用／後續產品訂價', desc: '主機平價或低利，靠高毛利專屬耗材獲利', example: '平價淨水器搭專用濾芯', tone: 'red' },
                    { title: '產品線（價格線）訂價', desc: '依產品線不同規格與定位拉開數個價格階梯', example: '同一系列分入門／標準／旗艦款', tone: 'red' },
                    { title: '產品組合訂價法', desc: '將數種相關商品搭配為整組優惠價銷售', example: '主餐＋飲品＋點心套餐價', tone: 'red' }
                  ]
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '二、成本導向訂價公式速查',
            table: {
              rowHead: '訂價法',
              cols: [
                { id: 'formula', label: '計算公式' },
                { id: 'point', label: '決策重點' }
              ],
              rows: [
                { label: '成本加成訂價', values: { formula: '單位成本 × (1 ＋ 加成率)', point: '計算簡單，批發零售最常用' } },
                { label: '邊際成本訂價', values: { formula: '售價 ≥ 邊際成本（Δ總成本 ÷ Δ產量）', point: '評估短期額外訂單能否攤提變動成本' } },
                { label: '損益平衡點訂價', values: { formula: '損益兩平量＝固定成本 ÷ (單價 − 單位變動成本)', point: '總收入 TR ＝ 總成本 TC（不賺不賠門檻）' } },
                { label: '目標報酬訂價', values: { formula: '單位成本 ＋ (投資額 × 報酬率) ÷ 預估銷量', point: '確保資本投入達成預設報酬率' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '三、新產品兩大訂價策略適用條件',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'skim', label: '高價榨取（吸脂訂價）' },
                { id: 'pen', label: '低價滲透訂價' }
              ],
              rows: [
                { label: '初期價格與走向', values: { skim: { text: '高價切入 → 後期漸降', tone: 'purple' }, pen: { text: '低價切入 → 擴大銷量', tone: 'green' } } },
                { label: '適合產品特徵', values: { skim: '具專利創新、市場尚無同類替代品', pen: '標準化易量產、具規模降本空間' } },
                { label: '價格敏感度', values: { skim: '顧客對價格較不敏感（願付溢價）', pen: '顧客對價格敏感（低價能誘發需求）' } },
                { label: '生命週期／競爭', values: { skim: 'PLC 較短・短期對手難進入', pen: '競爭激烈・藉低價築起進入門檻' } }
              ]
            }
          }
        ]
      },
      hook: '調整售價或原料成本，要賣幾件才不會虧錢？拖動三條滑桿直接看總收入（TR）與總成本（TC）交點怎麼跑！',
      goals: ['熟悉五大訂價分支與心理訂價', '直觀理解損益兩平公式 TR = TC'],
      lab: { type: 'breakEvenLab' },
      misconceptions: [
        { wrong: '吸脂訂價就是低價薄利搶市占', right: '先高價回收研發成本才是吸脂（高價榨取）；先低價搶市占是滲透訂價' },
        { wrong: '公開招標與英式拍賣都是最高價者得標', right: '採購「競標／招標」常以合理最低價得標；一般「英式拍賣」才是出價最高者得標' }
      ],
      recap: [
        { q: '499 元比 500 元顯得划算屬於？', a: '奇數（畸零）訂價法（心理訂價）' },
        { q: '邊際成本訂價的短期售價底線？', a: '至少不低於邊際成本（多產 1 單位增加的總成本）' },
        { q: '主機平價靠專屬耗材賺錢是？', a: '專用／後續產品訂價' },
        { q: '具備專利創新且顧客對價不敏感，適合哪種新品訂價？', a: '高價榨取法（吸脂訂價）' }
      ]
    },
    {
      id: 'channel-promo',
      shortTitle: '通路策略',
      title: '通路長度階層圖、長短考量與密度策略比較',
      subtitle: '中間商階數・四大長度因素・密集／選擇／獨家配銷與易混淆辨析',
      mnemonic: '通路階數只算「中間商」；密集＝便利品、選擇＝選購品、獨家＝特殊品',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'flowBand',
            title: '一、常見行銷通路長度（零階～三階）',
            sub: '中間商：取得產品所有權或協助移轉所有權的機構；通路階數＝中間商層數',
            data: {
              lanes: [
                { label: '零階（直接通路）', tone: 'green', nodes: [{ title: '製造商', edge: '直售' }, { title: '最終消費者', sub: '官網直購・工廠直營' }] },
                { label: '一階通路', tone: 'blue', nodes: [{ title: '製造商' }, { title: '零售商' }, { title: '最終消費者' }] },
                { label: '二階通路', tone: 'purple', nodes: [{ title: '製造商' }, { title: '批發商' }, { title: '零售商' }, { title: '最終消費者' }] },
                { label: '三階通路', tone: 'amber', nodes: [{ title: '製造商' }, { title: '代理商' }, { title: '批發商' }, { title: '零售商' }, { title: '最終消費者' }] }
              ]
            }
          },
          {
            kind: 'table',
            title: '二、通路長度四大考量因素（短通路 vs 長通路）',
            table: {
              rowHead: '考量構面與因素',
              cols: [
                { id: 'short', label: '適合短通路（零／一階）' },
                { id: 'long', label: '適合長通路（二階以上）' }
              ],
              rows: [
                { label: '產品｜體積重量／單價', values: { short: '體積大且重・單價偏高', long: '體積小且輕・單價偏低' } },
                { label: '產品｜易腐敗性', values: { short: { text: '高（生鮮蔬果、鮮乳）', tone: 'amber' }, long: '低（罐頭、日用乾貨）' } },
                { label: '產品｜專業性／標準化', values: { short: '專業性高・客製化程度高', long: '專業性低・高度標準化' } },
                { label: '產品｜流行性', values: { short: '流行變化快・易過季', long: '常青基本款・不易退流行' } },
                { label: '市場｜潛在買家數與分布', values: { short: '買家數少・地理分布集中', long: '買家眾多・地理分布廣' } },
                { label: '市場｜購買量與頻率', values: { short: '單次購買量大・頻率較低', long: '單次零星小量・頻率高' } },
                { label: '企業｜財力與經營能力', values: { short: '財力雄厚・自建通路能力強', long: '規模小・資源有限須借力' } },
                { label: '中間商｜形象與配合度', values: { short: '缺合適據點或配合意願低', long: '專業度佳・意願高且網絡健全' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '三、通路密度策略三種配銷比較',
            table: {
              rowHead: '比較項目',
              cols: [
                { id: 'int', label: '密集性（一般性）配銷' },
                { id: 'sel', label: '選擇性配銷' },
                { id: 'exc', label: '獨家（專賣性）配銷' }
              ],
              rows: [
                { label: '中間商數量', values: { int: { text: '盡量最多（全面鋪貨）', tone: 'green' }, sel: { text: '挑選合適之部分商家', tone: 'blue' }, exc: { text: '僅 1 個或極少數', tone: 'purple' } } },
                { label: '配銷成本', values: { int: { text: '高（據點多管理廣）', tone: 'red' }, sel: '中等', exc: { text: '低（集中少數據點）', tone: 'green' } } },
                { label: '控管力與形象', values: { int: '控管力較低・重覆蓋率', sel: '中等・重配合度', exc: { text: '控管力最高・形象強', tone: 'amber' } } },
                { label: '適合產品', values: { int: '日用品・瓶裝飲料（便利品）', sel: '家電・品牌服飾（選購品）', exc: '限量精品・頂級名車（特殊品）' } }
              ]
            }
          },
          {
            kind: 'versus',
            title: '四、易混淆辨析：密集性配銷 vs 密集式行銷',
            left: {
              title: '密集性配銷',
              badge: '4P 通路密度策略',
              tone: 'good',
              items: [
                { label: '決定什麼', value: '鋪貨據點與中間商要放多少' },
                { label: '作法特徵', value: '盡可能透過最多商家全面鋪貨' },
                { label: '代表商品', value: '瓶裝水、衛生紙等日常便利品' }
              ]
            },
            right: {
              title: '密集式行銷（集中式行銷）',
              badge: 'STP 目標市場策略',
              tone: 'bad',
              items: [
                { label: '決定什麼', value: '資源要鎖定服務哪一個客群' },
                { label: '作法特徵', value: '單一主力產品深耕單一小眾利基' },
                { label: '適用對象', value: '資源有限、主打專精的中小企業' }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '「密集性配銷」就是「密集式行銷」', right: '密集性配銷是 4P「通路密度」盡量廣鋪貨；密集式行銷是 STP「集中式目標市場」聚焦單一客群' },
        { wrong: '製造商直接賣給消費者算「一階通路」', right: '通路階數只計算「中間商」個數；無中間商直售屬於「零階通路（直接通路）」' }
      ],
      recap: [
        { q: '計算通路階數時要算哪些角色？', a: '只算「中間商」個數（不含製造商與最終消費者）' },
        { q: '高易腐性、流行變化快的商品適合長或短通路？', a: '短通路（零階或一階），減少搬運延誤' },
        { q: '哪種配銷策略的「配銷成本」最高？', a: '密集性配銷（全面鋪貨據點最多，管理成本高）' },
        { q: '密集性配銷與密集式行銷分別屬於哪個架構？', a: '密集性配銷＝4P 通路；密集式行銷＝STP 目標市場' }
      ]
    },
    {
      id: 'promo-4c',
      shortTitle: '推廣與 4C',
      title: '促銷組合五工具、易混淆名詞 & 4P ↔ 4C 對應表',
      subtitle: '人員銷售・廣告・公關・銷售推廣・直效行銷・效果排序與勞特朋 4C',
      mnemonic: '4P → 4C：產品→需求・價格→成本・通路→便利・推廣→溝通',
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、促銷組合五大工具對照',
            table: {
              rowHead: '推廣工具',
              cols: [
                { id: 'type', label: '互動與付費' },
                { id: 'detail', label: '重要子類型／別稱' },
                { id: 'ex', label: '主要用途／短例' }
              ],
              rows: [
                { label: '廣告', values: { type: '非人員・付費大眾媒體', detail: '告知性／說服性（含比較性廣告）／提醒性；另有置入性行銷', ex: '電視、社群廣告、節目業配與冠名贊助' } },
                { label: '人員銷售', values: { type: { text: '面對面雙向互動・人力薪獎', tone: 'green' }, detail: '別稱：人員推廣／直接銷售／直銷（4 方式：訪問／展示／聚會示範／多層次傳銷）', ex: '單價高、市場集中、需現場解說示範之商品' } },
                { label: '直效行銷', values: { type: '非面對面精準觸及・直接投放', detail: '屬通訊交易模式，可直接促成回應訂購', ex: 'EDM、簡訊、郵寄型錄、電話／網路訂購' } },
                { label: '銷售推廣', values: { type: '短期刺激交易・優惠成本', detail: '針對消費者或中間商之短期誘因', ex: '折價券、買一送一、免費試吃、抽獎贈品' } },
                { label: '公共關係（公關）', values: { type: { text: '間接塑造信賴・非直接買廣告', tone: 'blue' }, detail: '別稱：公共宣傳／公共報導；含事件行銷（搭口碑與互動行銷擴散）', ex: '新聞專題、公益活動、記者會建立好感' } }
              ]
            }
          },
          {
            kind: 'flowBand',
            title: '二、推廣策略模式：推式策略 vs 拉式策略',
            data: {
              lanes: [
                {
                  label: '推式策略（Push）',
                  tone: 'amber',
                  sub: '對象＝中間商｜常用＝人員銷售｜適用＝工業品',
                  nodes: [
                    { title: '製造商', edge: '人員銷售推銷', tone: 'amber' },
                    { title: '中間商', edge: '鋪貨推給買家', tone: 'amber' },
                    { title: '消費者', sub: '被動接觸商品', tone: 'amber' }
                  ]
                },
                {
                  label: '拉式策略（Pull）',
                  tone: 'blue',
                  sub: '對象＝最終消費者｜常用＝廣告／銷售推廣｜適用＝消費品',
                  nodes: [
                    { title: '製造商', edge: '廣告促銷吸引', tone: 'blue' },
                    { title: '消費者', edge: '主動要求購買', tone: 'blue' },
                    { title: '中間商', sub: '受需求帶動進貨', tone: 'blue' }
                  ]
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '三、易混淆三名詞：直接通路 vs 直接銷售 vs 直效行銷',
            table: {
              rowHead: '名詞',
              cols: [
                { id: 'scope', label: '所屬構面' },
                { id: 'face', label: '是否面對面' },
                { id: 'ex', label: '核心特徵與短例' }
              ],
              rows: [
                { label: '直接通路', values: { scope: '4P 通路（Place）', face: '視方式而定', ex: { text: '無中間商（零階通路），例如官網直售、工廠直營', tone: 'green' } } },
                { label: '直接銷售（人員銷售）', values: { scope: '4P 推廣（Promotion）', face: { text: '是（面對面）', tone: 'blue' }, ex: '銷售員親自拜訪、展示說明、聚會示範與成交' } },
                { label: '直效行銷', values: { scope: '4P 推廣（Promotion）', face: { text: '否（非面對面）', tone: 'amber' }, ex: '透過型錄、簡訊、EDM、電話進行通訊交易' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '四、不同產品的促銷工具效果排序',
            table: {
              rowHead: '產品類型',
              cols: [
                { id: 'r1', label: '第 1 名' },
                { id: 'r2', label: '第 2 名' },
                { id: 'r3', label: '第 3 名' },
                { id: 'r4', label: '第 4 名' }
              ],
              rows: [
                { label: '消費品', values: { r1: { text: '廣告', tone: 'blue' }, r2: '銷售推廣', r3: '人員銷售', r4: '公共關係' } },
                { label: '工業品', values: { r1: { text: '人員銷售', tone: 'green' }, r2: '銷售推廣', r3: '廣告', r4: '公共關係' } }
              ]
            }
          },
          {
            kind: 'table',
            title: '五、4P（企業視角）↔ 4C（顧客視角）對應',
            sub: '由 Robert Lauterborn（羅伯特・勞特朋）提出，強調行銷思維由企業轉向顧客',
            table: {
              rowHead: '4P（企業）',
              cols: [
                { id: 'c', label: '4C（顧客）' },
                { id: 'shift', label: '思考角度轉換' }
              ],
              rows: [
                { label: 'Product 產品', values: { c: { text: 'Customer needs 顧客需求', tone: 'blue' }, shift: '從賣我想做的 → 解決顧客需要' } },
                { label: 'Price 價格', values: { c: { text: 'Cost 顧客成本', tone: 'amber' }, shift: '從我定多少價 → 顧客願付多少代價' } },
                { label: 'Place 通路', values: { c: { text: 'Convenience 便利性', tone: 'green' }, shift: '從擺在哪裏賣 → 讓顧客多容易買到' } },
                { label: 'Promotion 推廣', values: { c: { text: 'Communication 溝通', tone: 'purple' }, shift: '從單向推銷 → 建立雙向對話共鳴' } }
              ]
            }
          }
        ]
      },
      misconceptions: [
        { wrong: '直接通路、直接銷售、直效行銷是同一件事', right: '直接通路＝無中間商的零階通路；直接銷售＝人員面對面銷售；直效行銷＝非面對面精準觸達促成訂購' },
        { wrong: '比較性廣告屬於告知性廣告', right: '比較自家與競爭品牌優劣意在說服消費者轉換選擇，屬於「說服性（勸購性）廣告」' }
      ],
      recap: [
        { q: '消費品與工業品效果排第 1 的促銷工具各為何？', a: '消費品：廣告；工業品：人員銷售' },
        { q: '直接銷售與直效行銷最大差別？', a: '直接銷售（人員銷售）面對面；直效行銷非面對面通訊交易' },
        { q: '將商品自然融入戲劇或冠名贊助稱為？', a: '置入性行銷（廣告延伸手法）' },
        { q: '4C 行銷觀點由誰提出？內容對應 4P 為何？', a: '勞特朋（Robert Lauterborn）：需求・成本・便利・溝通' }
      ]
    }
  ],

  pairs: [
    // u6-stp（觀念演進、波特五力與 STP 目標市場選擇）
    { id: 'c6-p01', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '無差異行銷', b: '大眾行銷・單一品打全市場' },
    { id: 'c6-p02', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '差異化行銷', b: '分眾行銷・多品對多區隔' },
    { id: 'c6-p03', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '集中式行銷', b: '利基行銷・聚焦單一區隔' },
    { id: 'c6-p03b', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '市場定位（P）', b: '在顧客心中塑造獨特形象' },
    { id: 'c6-m01', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '生產導向', b: '擴大產量・降成本廣鋪貨' },
    { id: 'c6-m02', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '產品導向', b: '重技術品質・易患行銷近視症' },
    { id: 'c6-m03', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '銷售導向', b: '強力推銷・易生顧客認知失調' },
    { id: 'c6-m04', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '行銷導向', b: '先查需求・靠顧客滿意獲利' },
    { id: 'c6-m05', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '社會行銷導向', b: '企業利潤・顧客與社會三贏' },
    { id: 'c6-m06', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '行銷近視症（Levitt）', b: '只顧自家產品而忽略需求變化' },
    { id: 'c6-m07', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '認知失調（Festinger）', b: '購後期待落差引發後悔心理' },
    { id: 'c6-m08', topicId: 'stp', unit: 'u6-stp', unitName: 'STP 目標市場策略', a: '替代品威脅（五力）', b: '不同類但滿足同一需求之商品' },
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
    // u6-levels（產品五層次、產品分類、產品組合、品牌與包裝）
    { id: 'c6-p08', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '核心產品', b: '滿足最根本的抽象需求' },
    { id: 'c6-p09', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '基本產品', b: '具象外觀・包裝・基本功能' },
    { id: 'c6-p09b', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '期望產品', b: '顧客合理期待的品質水準' },
    { id: 'c6-p10', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '附加產品', b: '保固・免費安裝等額外服務' },
    { id: 'c6-p11', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '潛在產品', b: '目前未有・未來可能創新' },
    { id: 'c6-p11a', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '工業品', b: '投入生產製造活動之設備原料' },
    { id: 'c6-p11b', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '便利品（消費品）', b: '常買低價・含例行／緊急／衝動品' },
    { id: 'c6-p11c', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '選購品（消費品）', b: '單價較高・顧客會貨比三家' },
    { id: 'c6-p11d', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '特殊品（消費品）', b: '具獨特性且昂貴・願專程尋找' },
    { id: 'c6-p11e', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '冷門品（非尋求品）', b: '平常無主動購買意願之產品' },
    { id: 'c6-lv01', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '產品組合廣度（寬度）', b: '企業擁有的產品線總數' },
    { id: 'c6-lv02', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '產品組合長度', b: '所有產品項目加總數量' },
    { id: 'c6-lv03', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '產品組合深度', b: '單一產品項目的樣式規格數' },
    { id: 'c6-lv04', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '產品組合一致性', b: '各產品線用途通路之關聯度' },
    { id: 'c6-lv05', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '個別品牌策略', b: '各品獨立命名以隔離風險' },
    { id: 'c6-lv06', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '單一（全家族）品牌', b: '全線共用品牌・省推廣費' },
    { id: 'c6-lv07', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '混合品牌策略', b: '母品牌搭配產品專屬名稱' },
    { id: 'c6-lv08', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '裝運包裝（運輸包裝）', b: '倉儲搬運用之保護外箱' },
    // u6-plc（只考產品生命週期 PLC）
    { id: 'c6-p12', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 導入期', b: '告知性廣告・經常虧損' },
    { id: 'c6-p13', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 成長期', b: '說服性廣告・利潤衝高點' },
    { id: 'c6-p14', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 成熟期', b: '提醒性廣告・競爭者最多' },
    { id: 'c6-p15', topicId: 'plc', unit: 'u6-plc', unitName: '產品生命週期 PLC', a: 'PLC 衰退期', b: '減少廣告・規劃逐步停產' },
    // u6-pricing（完整涵蓋成本／顧客／競爭／新產品／促銷與組合訂價）
    { id: 'c6-p18b', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '成本加成訂價', b: '單位成本 × (1 + 加成率)' },
    { id: 'c6-pr01', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '邊際成本訂價法', b: '售價至少涵蓋增產 1 單位成本' },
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
    { id: 'c6-p18o', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '習慣性訂價法', b: '維持長期約定俗成之熟悉價' },
    { id: 'c6-pr02', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '產品線（價格線）訂價', b: '依規格定位拉開價格階梯' },
    { id: 'c6-pr03', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '產品組合訂價法', b: '相關品項整組包裹優惠價' },
    // u6-channel（通路長度與密度）
    { id: 'c6-p19', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '密集性配銷', b: '全面鋪貨・適合日用品' },
    { id: 'c6-p19b', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '選擇性配銷', b: '精選門市・適合選購家電' },
    { id: 'c6-p20', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '獨家（專賣性）配銷', b: '單一或極少通路・高控管' },
    { id: 'c6-p20b', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '短通路適用商品', b: '體積重・易腐生鮮蔬果' },
    { id: 'c6-chx01', topicId: 'channel-promo', unit: 'u6-channel', unitName: '通路長度與密度', a: '密集式行銷（易混淆）', b: 'STP 集中聚焦單一利基客群' },
    // u6-promo（促銷組合五工具與延伸手法）
    { id: 'c6-p23', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '廣告', b: '付費大眾媒體・廣泛宣傳' },
    { id: 'c6-p23b', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '人員銷售（直銷）', b: '面對面解說示範與互動' },
    { id: 'c6-p23c', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '直效行銷', b: 'EDM/簡訊/型錄精準溝通' },
    { id: 'c6-p23d', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '銷售推廣', b: '短期折價券・贈品・抽獎' },
    { id: 'c6-p24', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '公共關係', b: '新聞曝光・塑造正面形象' },
    { id: 'c6-p23e', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '推式策略（Push）', b: '對中間商人員銷售・適用工業品' },
    { id: 'c6-p23f', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '拉式策略（Pull）', b: '對消費者打廣告促銷・適用消費品' },
    { id: 'c6-pm01', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '置入性行銷', b: '業配或冠名贊助融入節目內容' },
    { id: 'c6-pm02', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '比較性廣告', b: '屬說服性廣告・對比他牌優劣' },
    { id: 'c6-pm03', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '事件行銷', b: '藉議題活動製造話題與好感' },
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
        { text: '社會階層與家庭生命週期', bucket: '人口統計變數' },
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
        { text: '成本加成／邊際成本訂價', bucket: '成本導向' },
        { text: '目標報酬訂價法', bucket: '成本導向' },
        { text: '認知價值訂價法', bucket: '顧客導向' },
        { text: '追隨領袖 / 現行價格法', bucket: '競爭導向' },
        { text: '吸脂（高價榨取）訂價', bucket: '新產品訂價' },
        { text: '滲透（低價）訂價', bucket: '新產品訂價' }
      ]
    },
    {
      id: 'c6-s05',
      topicId: 'stp',
      unit: 'u6-stp',
      unitName: 'STP 目標市場策略',
      title: '行銷五大觀念歸隊',
      buckets: ['生產導向', '產品導向', '銷售導向', '行銷導向', '社會行銷'],
      items: [
        { text: '擴大產線壓低單價・供不應求', bucket: '生產導向' },
        { text: '專注改良性能・易陷行銷近視症', bucket: '產品導向' },
        { text: '密集推銷衝量・易致認知失調', bucket: '銷售導向' },
        { text: '先調查顧客需求再整合 4P', bucket: '行銷導向' },
        { text: '兼顧利潤・顧客與環境永續三贏', bucket: '社會行銷' },
        { text: '推行綠色行銷與公益形象方案', bucket: '社會行銷' }
      ]
    },
    {
      id: 'c6-s06',
      topicId: 'stp',
      unit: 'u6-stp',
      unitName: 'STP 目標市場策略',
      title: '目標市場選擇策略歸隊',
      buckets: ['無差異行銷', '差異化行銷', '集中式行銷'],
      items: [
        { text: '單一標準產品供給全體市場', bucket: '無差異行銷' },
        { text: '發揮規模經濟、成本壓到最低', bucket: '無差異行銷' },
        { text: '資源雄厚・推多種產品攻多區隔', bucket: '差異化行銷' },
        { text: '總銷售額高但促銷成本同步上升', bucket: '差異化行銷' },
        { text: '資源有限中小企・深耕單一利基', bucket: '集中式行銷' },
        { text: '市場較窄・營運風險高度集中', bucket: '集中式行銷' }
      ]
    },
    {
      id: 'c6-s07',
      topicId: 'product-levels',
      unit: 'u6-levels',
      unitName: '產品五層次',
      title: '品牌命名策略歸隊',
      buckets: ['個別品牌', '單一全家族', '產品線家族', '混合品牌'],
      items: [
        { text: '每款洗髮精獨立取名以隔離負評', bucket: '個別品牌' },
        { text: '全公司家電與周邊共用同一母名', bucket: '單一全家族' },
        { text: '新商品上市可立即借用既有名氣', bucket: '單一全家族' },
        { text: '茶飲線與零食線各用一個專屬名', bucket: '產品線家族' },
        { text: '母公司名＋新產品專屬代號並用', bucket: '混合品牌' }
      ]
    },
    {
      id: 'c6-s08',
      topicId: 'pricing',
      unit: 'u6-pricing',
      unitName: '訂價策略',
      title: '促銷折扣與組合訂價歸隊',
      buckets: ['促銷折扣', '犧牲打', '後續產品', '產品線／組合'],
      items: [
        { text: '提早付款減價與換季清倉價', bucket: '促銷折扣' },
        { text: '大量採購享單價折讓', bucket: '促銷折扣' },
        { text: '低於成本吸人流進店再買他品', bucket: '犧牲打' },
        { text: '平價印表機搭配高價專用墨水', bucket: '後續產品' },
        { text: '入門／標準／旗艦拉開價格階梯', bucket: '產品線／組合' },
        { text: '主餐＋飲品＋點心套餐優惠價', bucket: '產品線／組合' }
      ]
    },
    {
      id: 'c6-s09',
      topicId: 'channel-promo',
      unit: 'u6-channel',
      unitName: '通路長度與密度',
      title: '通路長度與密度策略歸隊',
      buckets: ['短通路', '長通路', '密集配銷', '選擇配銷', '獨家配銷'],
      items: [
        { text: '大型重型鋼琴與易腐鮮乳', bucket: '短通路' },
        { text: '買家分散且常零星小量購買', bucket: '長通路' },
        { text: '日用品全面鋪貨・配銷成本高', bucket: '密集配銷' },
        { text: '品牌家電精選適合門市經銷', bucket: '選擇配銷' },
        { text: '頂級名車單一經銷・控管力強', bucket: '獨家配銷' }
      ]
    },
    {
      id: 'c6-s10',
      topicId: 'promo-4c',
      unit: 'u6-promo',
      unitName: '促銷組合五工具',
      title: '促銷組合五工具歸隊',
      buckets: ['廣告', '人員銷售', '直效行銷', '銷售推廣', '公共關係'],
      items: [
        { text: '電視放送與節目置入性行銷', bucket: '廣告' },
        { text: '工業品首選・現場解說與示範', bucket: '人員銷售' },
        { text: '簡訊 EDM 型錄非面對面訂購', bucket: '直效行銷' },
        { text: '限時買一送一與免費試吃抽獎', bucket: '銷售推廣' },
        { text: '舉辦公益事件行銷與新聞報導', bucket: '公共關係' }
      ]
    }
  ]
});

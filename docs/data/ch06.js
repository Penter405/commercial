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
      title: 'STP 流程 & 三種目標市場選擇策略對照',
      subtitle: '無差異・差異化・集中式目標市場策略',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'routes',
            title: 'STP 目標行銷三步驟',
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
                  note: '將異質市場切分成類似需求群（S）→ 評估挑選（T）→ 在顧客心中塑造獨特形象（P）。'
                }
              ]
            }
          },
          {
            kind: 'table',
            title: '三種目標市場選擇策略 PK 表',
            table: {
              rowHead: '策略名稱',
              cols: [
                { id: 'alias', label: '別稱' },
                { id: 'mode', label: '產品 → 市場配置' },
                { id: 'pros', label: '優點' },
                { id: 'cons', label: '限制／風險' }
              ],
              rows: [
                { label: '無差異行銷', values: { alias: '大眾行銷', mode: { text: '1 產品 → 全市場', tone: 'blue' }, pros: '享規模經濟・成本最低', cons: '難滿足特殊個別偏好' } },
                { label: '差異化行銷', values: { alias: '分眾行銷', mode: { text: '多產品 → 多區隔', tone: 'purple' }, pros: '總銷售額高・覆蓋廣', cons: '研發與促銷成本較高' } },
                { label: '集中式行銷', values: { alias: '利基／重點式', mode: { text: '1 主力 → 單一區隔', tone: 'green' }, pros: '適合小企業・深耕專精', cons: '市場窄・風險較集中' } }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'segmentation',
      shortTitle: '市場區隔變數',
      title: '市場區隔四大變數 & 五大有效條件對照表',
      subtitle: '地理・人口統計・心理・行為四類市場區隔變數',
      mnemonic: '有效五條件：可衡量・可接近・足量・可行動・可差異',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'mindTree',
            title: '一、四大市場區隔變數分類樹',
            data: {
              root: '市場區隔四大變數',
              branches: [
                {
                  title: '地理環境與人口統計',
                  tone: 'blue',
                  children: [
                    { title: '地理環境變數', desc: '依自然與人文環境區分', tags: ['區域', '都市規模', '氣候', '地形'], example: '寒帶國家熱賣厚羽絨外套', tone: 'blue' },
                    { title: '人口統計變數', desc: '依外在客觀人口特徵區分', tags: ['年齡', '性別', '所得', '教育', '社會階層', '家庭生命週期'], example: '銀髮族專屬低負擔護具', tone: 'blue' }
                  ]
                },
                {
                  title: '心理與行為變數',
                  tone: 'purple',
                  children: [
                    { title: '心理變數', desc: '依內在心理特質區分', tags: ['個性', '價值觀', '生活型態', '人格特質'], example: '極簡生活風格家具品牌', tone: 'purple' },
                    { title: '行為變數', desc: '依實際購買與使用反應區分', tags: ['購買頻率', '時機', '追求利益', '品牌忠誠度'], example: '針對高頻會員推續購優惠', tone: 'purple' }
                  ]
                }
              ]
            }
          },
          {
            kind: 'cards',
            title: '二、有效市場區隔的五個條件',
            items: [
              { badge: '1', title: '可衡量性', desc: '規模、購買力與特徵能具體量化評估。' },
              { badge: '2', title: '可接近性', desc: '企業可透過媒體與通路有效觸及該客群。' },
              { badge: '3', title: '足量性', desc: '市場規模夠大且具備獲利潛力。' },
              { badge: '4', title: '可行動性', desc: '企業有足夠資源規劃並執行對應方案。' },
              { badge: '5', title: '可差異性', desc: '不同區隔對行銷方案的反應明顯不同。' }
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
        { wrong: '生活型態與價值觀屬於人口統計變數', right: '生活型態、個性與價值觀屬於「心理變數」；年齡、性別、所得才是人口統計變數' }
      ],
      recap: [
        { q: '有效市場區隔五個條件？', a: '可衡量・可接近・足量・可行動・可差異' },
        { q: '品牌忠誠度與追求利益屬哪種變數？', a: '行為變數' }
      ]
    },
    {
      id: 'product-levels',
      shortTitle: '產品分類與五層次',
      title: '產品分類樹（工業品／消費品）& 產品五層次同心圓',
      subtitle: '依使用目的區分工業品與四大消費品，以及由內而外五層產品結構',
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
                    { title: '便利品', desc: '經常購買、價格低、不太花時間比較', tags: ['例行日用品', '緊急購買品', '衝動購買品'], example: '衛生紙、鹽巴、結帳櫃檯零食', tone: 'green' },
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
                { short: '②基本', badge: '最低條件', tone: 'amber', hex: '#d97706', title: '基本產品（有形功能）', desc: '品牌、包裝、品質與核心功能，缺此即不成該商品。', example: '含濾網與風扇的清淨機本體' },
                { short: '③期望', badge: '合理期待', tone: 'blue', hex: '#2563eb', title: '期望產品（預期規格）', desc: '顧客購買時自然期待具備的水準與體驗。', example: '運轉安靜・省電・操作直覺' },
                { short: '④附加', badge: '差異優勢', tone: 'green', hex: '#059669', title: '附加產品（超值服務）', desc: '超越期待的保固、安裝、售後或彈性付款方案。', example: '免費到府清潔・三年延長保固' },
                { short: '⑤潛在', badge: '未來創新', tone: 'purple', hex: '#7c3aed', title: '潛在產品（突破可能）', desc: '目前尚未出現、未來可能發展出的新功能與型態。', example: '自動感測過敏原並預先啟動 AI' }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'plc',
      shortTitle: '產品生命週期',
      title: '產品生命週期（PLC）雙曲線 & 四階段全表',
      subtitle: '導入・成長・成熟・衰退四階段銷售與行銷重點',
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
                { title: '導入期', badge: '上市起步', desc: '知名度低、推廣費高，常見虧損。', stats: [{ k: '銷量', v: '低' }, { k: '利潤', v: '經常虧損' }, { k: '廣告', v: '告知性' }] },
                { title: '成長期', badge: '利潤高峰', desc: '快速成長並達利潤高峰，吸引對手加入。', stats: [{ k: '銷量', v: '快速上升' }, { k: '利潤', v: '攀至最高' }, { k: '廣告', v: '說服性' }] },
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
                { id: 'intro', label: '1. 導入期' },
                { id: 'grow', label: '2. 成長期' },
                { id: 'mat', label: '3. 成熟期' },
                { id: 'dec', label: '4. 衰退期' }
              ],
              rows: [
                { label: '銷售量', values: { intro: '低（緩慢起步）', grow: { text: '快速成長', tone: 'blue' }, mat: { text: '達高峰後趨緩', tone: 'green' }, dec: '持續下降' } },
                { label: '利潤', values: { intro: { text: '經常虧損', tone: 'red' }, grow: { text: '快速上升至高峰', tone: 'green' }, mat: '開始下滑', dec: '極低或無' } },
                { label: '競爭者數量', values: { intro: '少或無', grow: '逐漸增多', mat: { text: '最多（最激烈）', tone: 'red' }, dec: '逐漸退出減少' } },
                { label: '產品價格', values: { intro: { text: '最高', tone: 'amber' }, grow: '不變或略降', mat: { text: '降至最低', tone: 'blue' }, dec: '維持低價' } },
                { label: '適合廣告類型', values: { intro: { text: '告知性廣告', tone: 'blue' }, grow: { text: '說服性廣告', tone: 'purple' }, mat: { text: '提醒性廣告', tone: 'green' }, dec: { text: '減少廣告', tone: 'gray' } } }
              ]
            },
            callout: '高頻陷阱：「利潤高峰」先於「銷量高峰」出現（利潤通常在成長期後期達頂點，成熟期開始下滑；銷量則在成熟期達最高點）。'
          }
        ]
      },
      hook: '為什麼某款爆紅商品「賣得最多」的那一年，公司反而沒賺最多？拖動滑桿找找兩條高峰的錯位！',
      goals: ['掌握四階段廣告策略順序', '分清利潤高峰與銷量高峰出現時機'],
      lab: { type: 'plcExplorer' },
      recap: [
        { q: '四階段廣告目標順序？', a: '告知 → 說服 → 提醒 → 減少' },
        { q: '哪條線先達到最高點？', a: '利潤（成長期後期）先於銷量（成熟期）' }
      ]
    },
    {
      id: 'pricing',
      shortTitle: '訂價策略',
      title: '五大訂價策略完整分類樹',
      subtitle: '成本・顧客與心理・競爭・新產品・促銷五大分支',
      hot: true,
      diagram: {
        type: 'mindTree',
        root: '常見訂價策略五大導向',
        branches: [
          {
            title: '成本導向（看成本）',
            tone: 'blue',
            children: [
              { title: '成本加成訂價', desc: '單位成本 × (1 ＋ 加成百分比)', example: '成本穩定商品加固定毛利率', tone: 'blue' },
              { title: '損益平衡點訂價', desc: '總收入 ＝ 總成本（不賺不賠），反推保本價與量', tone: 'blue' },
              { title: '目標報酬訂價', desc: '成本 ＋ (報酬率 × 投資額 ÷ 預估銷量)', tone: 'blue' }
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
              { title: '現行價格訂價法', desc: '貼近市場同業平均行情', tone: 'amber' },
              { title: '追隨領袖訂價法', desc: '跟隨產業龍頭品牌之調價步調', tone: 'amber' },
              { title: '競標訂價法', desc: '公開招標，常以合理最低價者得標', tone: 'amber' },
              { title: '習慣性訂價法', desc: '沿襲長期約定俗成之價格，避免輕易更動引發反感', tone: 'amber' }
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
              { title: '專用／後續產品訂價', desc: '主機平價或低利，靠高毛利專屬耗材獲利', example: '平價淨水器搭專用濾芯', tone: 'red' }
            ]
          }
        ]
      },
      hook: '調整售價或原料成本，要賣幾件才不會虧錢？拖動三條滑桿直接看總收入（TR）與總成本（TC）交點怎麼跑！',
      goals: ['熟悉五大訂價分支與心理訂價', '直觀理解損益兩平公式 TR = TC'],
      lab: { type: 'breakEvenLab' },
      misconceptions: [
        { wrong: '吸脂訂價就是低價薄利搶市占', right: '先高價回收研發成本才是吸脂（高價榨取）；先低價搶市占是滲透訂價' }
      ],
      recap: [
        { q: '499 元比 500 元顯得划算屬於？', a: '奇數（畸零）訂價法（心理訂價）' },
        { q: '主機平價靠專屬耗材賺錢是？', a: '專用／後續產品訂價' }
      ]
    },
    {
      id: 'channel-promo',
      shortTitle: '通路策略',
      title: '通路長度階層圖 & 長短與密度策略比較',
      subtitle: '通路長度考量因素與密集・選擇・獨家配銷策略',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'flowBand',
            title: '一、常見行銷通路長度（零階～三階）',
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
            title: '二、通路長度考量因素（短通路 vs 長通路）',
            table: {
              rowHead: '產品特性',
              cols: [
                { id: 'short', label: '適合短通路（零／一階）' },
                { id: 'long', label: '適合長通路（二階以上）' }
              ],
              rows: [
                { label: '體積與重量', values: { short: '大且重（如鋼琴、大型家電）', long: '小且輕（如原子筆、零食）' } },
                { label: '易腐敗性', values: { short: { text: '高（如生鮮蔬果、鮮乳）', tone: 'amber' }, long: '低（如罐頭、乾貨日用品）' } },
                { label: '專業性程度', values: { short: '高（須專人解說安裝）', long: '低（顧客可自行選購）' } },
                { label: '單價水準', values: { short: '偏高', long: '偏低' } }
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
                { label: '控管力與形象', values: { int: '控管力較低・重覆蓋率', sel: '中等・重配合度', exc: { text: '控管力最高・形象強', tone: 'amber' } } },
                { label: '適合產品', values: { int: '日用品・瓶裝飲料（便利品）', sel: '家電・品牌服飾（選購品）', exc: '限量精品・頂級名車（特殊品）' } }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'promo-4c',
      shortTitle: '推廣與 4C',
      title: '促銷組合五工具比較 & 4P ↔ 4C 對應表',
      subtitle: '人員銷售・廣告・公共關係・銷售促進・直效行銷比較',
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
                { id: 'type', label: '互動方式' },
                { id: 'pay', label: '付費屬性' },
                { id: 'ex', label: '主要用途／短例' }
              ],
              rows: [
                { label: '廣告', values: { type: '非人員大眾傳播', pay: '付費媒體', ex: '電視、社群廣告、看板擴大觸及' } },
                { label: '人員銷售（直銷）', values: { type: { text: '面對面雙向互動', tone: 'green' }, pay: '人力薪獎', ex: '現場示範解說・即時處理疑慮' } },
                { label: '直效行銷', values: { type: '非面對面精準觸及', pay: '直接投放', ex: 'EDM、簡訊、型錄直接促成訂購' } },
                { label: '銷售推廣', values: { type: '短期刺激交易', pay: '優惠成本', ex: '折價券、買一送一、抽獎贈品' } },
                { label: '公共關係（公關）', values: { type: '間接塑造信賴', pay: { text: '非直接買廣告', tone: 'blue' }, ex: '新聞報導、公益活動建立好感' } }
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
            title: '三、4P（企業視角）↔ 4C（顧客視角）對應',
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
    { id: 'c6-p11a', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '工業品', b: '投入生產製造活動之設備原料' },
    { id: 'c6-p11b', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '便利品（消費品）', b: '常買低價・含例行／緊急／衝動品' },
    { id: 'c6-p11c', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '選購品（消費品）', b: '單價較高・顧客會貨比三家' },
    { id: 'c6-p11d', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '特殊品（消費品）', b: '具獨特性且昂貴・願專程尋找' },
    { id: 'c6-p11e', topicId: 'product-levels', unit: 'u6-levels', unitName: '產品五層次', a: '冷門品（非尋求品）', b: '平常無主動購買意願之產品' },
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
    { id: 'c6-p18o', topicId: 'pricing', unit: 'u6-pricing', unitName: '訂價策略', a: '習慣性訂價法', b: '維持長期約定俗成之熟悉價' },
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
    { id: 'c6-p23e', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '推式策略（Push）', b: '對中間商人員銷售・適用工業品' },
    { id: 'c6-p23f', topicId: 'promo-4c', unit: 'u6-promo', unitName: '促銷組合五工具', a: '拉式策略（Pull）', b: '對消費者打廣告促銷・適用消費品' },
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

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
      subtitle: '直接並列比較「無差異（大眾）／差異化（分眾）／集中式（利基）」的產品與市場配置！',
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
      subtitle: '一眼分辨地理、人口統計、心理與行為變數，不用逐一展開。',
      mnemonic: '有效五條件：可衡量・可接近・足量・可行動・可差異',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'table',
            title: '一、四大市場區隔變數比較',
            table: {
              rowHead: '區隔變數',
              cols: [
                { id: 'basis', label: '判斷基準' },
                { id: 'items', label: '常見項目' },
                { id: 'ex', label: '原創短例' }
              ],
              rows: [
                { label: '地理環境變數', values: { basis: '自然與人文環境', items: '區域・都市規模・氣候・地形', ex: '寒帶國家熱賣厚羽絨外套' } },
                { label: '人口統計變數', values: { basis: '外在客觀特徵', items: '年齡・性別・所得・教育・社會階層・家庭生命週期', ex: '銀髮族專屬低負擔護具' } },
                { label: '心理變數', values: { basis: '內在心理特質', items: '個性・價值觀・生活型態・人格特質', ex: '極簡生活風格家具品牌' } },
                { label: '行為變數', values: { basis: '實際購買反應', items: '購買頻率・時機・追求利益・品牌忠誠度', ex: '針對鐵粉會員提供續購優惠' } }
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
      }
    },
    {
      id: 'product-levels',
      shortTitle: '產品五層次',
      title: '產品五層次全覽（核心 → 潛在）',
      subtitle: '由內而外五層一次看清「抽象需求・實體功能・顧客期待・額外優勢・未來創新」。',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '產品層次',
            cols: [
              { id: 'nature', label: '定位重點' },
              { id: 'desc', label: '關鍵定義' },
              { id: 'ex', label: '原創舉例（空氣清淨機）' }
            ],
            rows: [
              { label: '① 核心產品', values: { nature: { text: '最內層・抽象利益', tone: 'red' }, desc: '顧客真正想滿足的根本需求或解決的問題', ex: '呼吸乾淨安心的空氣' } },
              { label: '② 基本產品', values: { nature: { text: '有形最低條件', tone: 'amber' }, desc: '品牌、包裝、品質與核心基本功能（缺此不成該品）', ex: '含濾網與風扇的清淨機本體' } },
              { label: '③ 期望產品', values: { nature: { text: '合理預期水準', tone: 'blue' }, desc: '顧客購買時自然期待具備的規格與體驗', ex: '運轉安靜・省電・操作直覺' } },
              { label: '④ 附加產品', values: { nature: { text: '競爭差異優勢', tone: 'green' }, desc: '超越期待的額外服務、保固、安裝或分期方案', ex: '免費到府清潔・三年延長保固' } },
              { label: '⑤ 潛在產品', values: { nature: { text: '未來創新可能', tone: 'purple' }, desc: '目前尚未推出但未來可能發展的突破功能', ex: '自動偵測過敏原並預先啟動 AI' } }
            ]
          }
        ]
      }
    },
    {
      id: 'plc',
      shortTitle: '產品生命週期',
      title: '產品生命週期（PLC）雙曲線 & 四階段全表',
      subtitle: '上方圖解看虧損區與雙高峰，下方總表一次比較四階段所有指標！',
      mnemonic: '廣告順序：導入「告知」→ 成長「說服」→ 成熟「提醒」→ 衰退「減少」',
      hot: true,
      diagram: {
        type: 'sheet',
        blocks: [
          {
            kind: 'plc',
            title: '互動雙曲線圖（點階段高亮）',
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
      }
    },
    {
      id: 'pricing',
      shortTitle: '訂價策略',
      title: '五大訂價策略全景分類表 & 公式',
      subtitle: '一次看清成本・顧客・競爭・新產品・促銷五大類，直接按下「遮字背誦」驗收！',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            rowHead: '訂價方法',
            cols: [
              { id: 'cat', label: '所屬導向' },
              { id: 'rule', label: '核心邏輯／公式' },
              { id: 'ex', label: '原創短例' }
            ],
            rows: [
              { label: '成本加成訂價', values: { cat: { text: '成本導向', tone: 'blue' }, rule: '單位成本 × (1 ＋ 加成百分比)', ex: '成本穩定商品直接加固定毛利率' } },
              { label: '損益平衡點訂價', values: { cat: { text: '成本導向', tone: 'blue' }, rule: '總收入 ＝ 總成本（不賺不賠）', ex: '先算出保本銷售量反推最低單價' } },
              { label: '目標報酬訂價', values: { cat: { text: '成本導向', tone: 'blue' }, rule: '成本 ＋ (報酬率 × 投資額 ÷ 預估銷量)', ex: '需預估銷量，估錯易虧損' } },
              { label: '認知價值訂價', values: { cat: { text: '顧客導向', tone: 'green' }, rule: '依顧客心中感受之價值訂價', ex: '景觀咖啡廳飲品比一般外帶高價' } },
              { label: '差別訂價法', values: { cat: { text: '顧客導向', tone: 'green' }, rule: '依時段・地點・座位・客群訂異價', ex: '早場電影較便宜・搖滾區票價較高' } },
              { label: '奇數（畸零）訂價', values: { cat: { text: '顧客／心理', tone: 'green' }, rule: '用 9 結尾營造便宜錯覺', ex: '標價 499 元比 500 元顯得划算' } },
              { label: '炫耀（名望）訂價', values: { cat: { text: '顧客／心理', tone: 'green' }, rule: '高價塑造尊貴與品質形象', ex: '限量奢華腕錶維持高門檻定價' } },
              { label: '現行價格／追隨領袖', values: { cat: { text: '競爭導向', tone: 'amber' }, rule: '貼近同業行情或跟隨市場龍頭', ex: '參考鄰近飲料店定價／跟龍頭調價' } },
              { label: '競標訂價法', values: { cat: { text: '競爭導向', tone: 'amber' }, rule: '公開招標・最低價者得標', ex: '機關或大企業批量採購招標' } },
              { label: '吸脂（高價榨取）', values: { cat: { text: '新產品', tone: 'purple' }, rule: { text: '先高價回本 → 後期降價', tone: 'purple' }, ex: '創新高階科技新品剛上市訂高價' } },
              { label: '滲透（低價）訂價', values: { cat: { text: '新產品', tone: 'purple' }, rule: { text: '先低價薄利 → 快速搶市占', tone: 'purple' }, ex: '新上市民生消費品以優惠價普及' } },
              { label: '犧牲打訂價法', values: { cat: { text: '促銷／組合', tone: 'red' }, rule: '貼近或低於成本吸客進店', ex: '超低價生鮮吸客再帶動其他消費' } },
              { label: '專用／後續產品訂價', values: { cat: { text: '促銷／組合', tone: 'red' }, rule: '主機平價或免費・靠專屬耗材賺', ex: '低價主機搭配高毛利專用濾芯' } },
              { label: '現金／數量／季節折扣', values: { cat: { text: '促銷／組合', tone: 'red' }, rule: '早付・多買・換季出清優惠', ex: '任買 3 件 8 折・換季出清特賣' } }
            ]
          }
        ]
      }
    },
    {
      id: 'channel-promo',
      shortTitle: '通路策略',
      title: '通路長度（短 vs 長）& 通路密度（三種配銷）比較',
      subtitle: '上面比「經過幾層中間商」，下面比「同一區域開幾間點」！',
      hot: true,
      diagram: {
        type: 'diffTable',
        tables: [
          {
            title: '一、通路長度考量因素（短通路 vs 長通路）',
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
          },
          {
            title: '二、通路密度策略三種配銷 PK',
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
        ]
      }
    },
    {
      id: 'promo-4c',
      shortTitle: '推廣與 4C',
      title: '促銷組合五工具比較 & 4P ↔ 4C 對應表',
      subtitle: '直接看「面對面 vs 非面對面」與「付費 vs 非付費」，秒分五種促銷工具！',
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
            kind: 'table',
            title: '二、4P（企業視角）↔ 4C（顧客視角）對應',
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

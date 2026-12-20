/**
 * US-L3-8 墨西哥葡萄酒概覽（北美補充）
 * 事實來源：International Wine Challenge「Wine in Mexico: A Mosaic of Five Centuries of Resilience and Reinvention」、Wine Folly「An Overview of Mexican Wine Country」、Secretaría de Economía（NOM-199-SCFI-2017，DOF 2017-10-30）。
 * 規模數字各來源不一，不進測驗；產區制度與法規細節未能以官方來源核實，不寫；CMS 大綱的簡略描述（如「No laws」）不照抄。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "墨西哥葡萄酒概覽",
    subtitle: "美洲最古老的葡萄酒傳統，與 Baja California 的現代崛起",
    icon: "🇲🇽",
    background: 'linear-gradient(135deg, #1F4E79 0%, #12304D 100%)'
  },
  {
    title: "歷史：征服、教會與禁令",
    highlights: [
      { id: 1, icon: "📜", title: "1521 年之後", content: "Cortés 在征服後命令移民種植葡萄園，供日常與宗教儀式用酒；西班牙國王 Philip II 其後禁止在新西班牙新植葡萄園（教會用途除外），以保護西班牙的貿易壟斷" },
      { id: 2, icon: "⛪", title: "1597 Casa Madero", content: "1597 年 Don Lorenzo García 在 Coahuila 的 Parras de la Fuente 創立 Hacienda de San Lorenzo，即今日的 Casa Madero，常被稱為美洲最古老的酒廠" },
      { id: 3, icon: "🏺", title: "傳教士與 Baja", content: "耶穌會的 Eusebio Kino 與道明會的 José Llorente 把葡萄園帶到 Baja California 與 Santo Tomás；最早的品種是 Misión 與 Criolla" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">興衰的主軸是「教會需要酒」與「王室保護本國貿易」；現代產業要到 20 世紀後半才真正成形。</p></div>"
  },
  {
    title: "主要產區",
    highlights: [
      { id: 1, icon: "🌊", title: "Baja California", content: "現代墨西哥葡萄酒的中心，約占全國產量 85%（WineFolly，未標年份）；子產區含 Valle de Guadalupe、Valle de Calafia、Valle de San Vicente、Valle de Santo Tomás；Guadalupe 距美國邊境（聖地牙哥）約一小時車程" },
      { id: 2, icon: "⛰️", title: "Coahuila 與中部高地", content: "Valle de Parras 海拔近 5,000 英尺；Querétaro 葡萄園約 1,500–2,000 公尺，以氣泡酒與白酒聞名；Zacatecas、Aguascalientes、Guanajuato 亦有產區" },
      { id: 3, icon: "🥃", title: "葡萄不一定變成酒", content: "Sonora 的葡萄多用於白蘭地或葡萄乾（Caborca 為葡萄乾）；La Laguna 的 Durango 葡萄主要用於白蘭地" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">規模數字各來源不一（例：葡萄園面積 9,400 公頃以上或約 7,700 英畝），本課不列入測驗。</p></div>"
  },
  {
    title: "品種與代表生產者",
    highlights: [
      { id: 1, icon: "🍇", title: "早期品種", content: "Misión（歐洲的 Listán Prieto）與 Criolla（歐洲的 Muscat of Alexandria）是最早引入的品種" },
      { id: 2, icon: "🏭", title: "現代種植", content: "種植最多的是 Cabernet Sauvignon、Chardonnay 與 Tempranillo（WineFolly）；另有 Merlot、Grenache、Syrah、Nebbiolo、Chenin Blanc 等" },
      { id: 3, icon: "🍷", title: "代表生產者", content: "Casa Madero（Parras，1597）；L.A. Cetto（常被稱為全國最大酒廠）；Monte Xanic（1987 年創立、以品質為導向）；約 1904 年前後有近百戶俄羅斯家庭落腳 Guadalupe 谷" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">生產者歸屬與年份來自 IWC 與 WineFolly 的介紹文章，非官方登記；考試前請再與酒廠官網核對。</p></div>"
  },
  {
    title: "法規與查證邊界",
    highlights: [
      { id: 1, icon: "⚖️", title: "NOM-199-SCFI-2017", content: "經濟部（Secretaría de Economía）的官方標準，規範酒精飲料的名稱、理化規格、商業資訊與測試方法；2017 年 10 月 30 日公告於 DOF，同年 12 月 29 日生效" },
      { id: 2, icon: "🔎", title: "未核對", content: "墨西哥是否有等同 AOC／AVA 的葡萄酒產區制度，以及品種、最低含量的細則，本課未能以官方來源核實，故不寫" },
      { id: 3, icon: "🚫", title: "為何不照抄大綱", content: "CMS 大綱對墨西哥法規只有極簡短的描述（如「沒有法律」），過於籠統，無法當作事實教學" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">查不到可靠來源的內容，寧可不寫；待取得官方文件後再補。</p></div>"
  },
  {
    component: 'QuizSlide',
    componentProps: {
      slide: {
        title: "🧠 知識檢測",
        isFinalExam: false,
        passScore: 60,
        questions: [
          {
            type: 'single',
            question: "Casa Madero 的前身 Hacienda de San Lorenzo 創立於哪一年？",
            options: ["A. 1521","B. 1597","C. 1888","D. 1987"],
            correct: 1,
            explanation: "1597 年，位於 Coahuila 的 Parras de la Fuente。"
          },
          {
            type: 'single',
            question: "墨西哥最早引入的葡萄品種是？",
            options: ["A. Cabernet Sauvignon 與 Chardonnay","B. Tempranillo 與 Nebbiolo","C. Misión 與 Criolla","D. Syrah 與 Grenache"],
            correct: 2,
            explanation: "Misión 即歐洲的 Listán Prieto，Criolla 即 Muscat of Alexandria。"
          },
          {
            type: 'single',
            question: "現代墨西哥葡萄酒產量最集中的產區是？",
            options: ["A. Baja California（Valle de Guadalupe 等）","B. Querétaro","C. Sonora","D. Durango"],
            correct: 0,
            explanation: "約 85% 的產量在 Baja California；Querétaro 以氣泡酒聞名，Sonora 與 Durango 的葡萄多用於白蘭地或葡萄乾。"
          },
          {
            type: 'single',
            question: "Sonora 的葡萄主要用途是？",
            options: ["A. 氣泡酒","B. 甜酒與冰酒","C. 加烈酒","D. 白蘭地或葡萄乾"],
            correct: 3,
            explanation: "Hermosillo 一帶多做白蘭地，Caborca 多做葡萄乾。"
          },
          {
            type: 'single',
            question: "NOM-199-SCFI-2017 規範的是什麼？",
            options: ["A. 僅限葡萄園面積","B. 酒精飲料的名稱、理化規格、商業資訊與測試方法","C. 產區分級與最低產量","D. 進口關稅稅率"],
            correct: 1,
            explanation: "它是一般酒精飲料標準，不是產區命名制度。"
          }
        ]
      }
    }
  }
]

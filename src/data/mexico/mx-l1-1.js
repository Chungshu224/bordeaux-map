/**
 * MX-L1-1 歷史：從征服到現代
 * 事實來源：IWC「Wine in Mexico: A Mosaic of Five Centuries of Resilience and Reinvention」；Casa Madero 官網「Nuestra historia」；英文維基百科「Baja California wine industry」（僅作二手補充，已標明）。王室禁令年份各來源不一，不進測驗。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "歷史：從征服到現代",
    subtitle: "美洲最早的葡萄園之一，四百多年的起落",
    icon: "🌵",
    background: "linear-gradient(135deg, #0E6B47 0%, #08311F 100%)"
  },
  {
    title: "殖民與教會",
    highlights: [
      { id: 1, icon: "📜", title: "1521 年之後", content: "Cortés 征服後命令移民種植葡萄園，供日常飲用與宗教儀式（IWC）" },
      { id: 2, icon: "🍇", title: "最早的品種", content: "Misión 與 Criolla，在歐洲分別稱為 Listán Prieto 與 Muscat of Alexandria" },
      { id: 3, icon: "🚫", title: "王室的限制", content: "西班牙王室其後禁止在新西班牙新植葡萄園，教會用途例外，以保護本國的葡萄酒貿易。IWC 把禁令歸於 Philip II，Casa Madero 官網記為 1699 年，年份說法不一，不進測驗" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">教會需要酒、王室保護本國貿易，這兩股力量決定了殖民時期的葡萄園。</p></div>"
  },
  {
    title: "Parras 與 Casa Madero",
    highlights: [
      { id: 1, icon: "📜", title: "1597 年的土地特許", content: "1597 年 8 月 19 日，總督 Diego Fernández de Velasco 授予 Lorenzo García 土地特許（merced），准許種葡萄、釀葡萄酒，這是 Hacienda de San Lorenzo 的起點（Casa Madero 官網）" },
      { id: 2, icon: "🏛️", title: "從 San Lorenzo 到 Madero", content: "1893 年 Evaristo Madero 買下 Hacienda de San Lorenzo；1946 年以 Casa Madero 之名成立現代公司" },
      { id: 3, icon: "🥃", title: "先白蘭地，後葡萄酒", content: "1950 到 1965 年白蘭地在墨西哥非常流行，Casa Madero 是主要生產者之一；1974 年起轉向以葡萄酒為主" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">Casa Madero 常被稱為美洲最古老的酒廠；它的歷史也說明墨西哥葡萄長期大量用來做白蘭地。</p></div>"
  },
  {
    title: "Baja California 與現代",
    highlights: [
      { id: 1, icon: "⛪", title: "傳教士北上", content: "耶穌會的 Eusebio Kino 與道明會的 José Llorente 把葡萄園帶到 Baja California 與 Santo Tomás（IWC）" },
      { id: 2, icon: "🧑‍🌾", title: "俄羅斯移民", content: "約 1904 年前後，約一百戶俄羅斯家庭落腳 Guadalupe 谷（IWC）；英文維基百科說他們是 Molokan 教派的移民（二手資料）" },
      { id: 3, icon: "🍷", title: "品質轉向", content: "Monte Xanic 在 1987 年創立，以高品質酒為目標；2000 年後，Hugo D'Acosta、Víctor Torres Alegre 與 Camillo Magoni 被視為新一代的代表（IWC）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">20 世紀後半，產業重心移到 Baja California，目標也從量轉向質。</p></div>"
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
            question: "Hacienda de San Lorenzo 的土地特許在哪一年授予？",
            options: ["A. 1521","B. 1597","C. 1893","D. 1987"],
            correct: 1,
            explanation: "1597 年 8 月 19 日；1893 年是 Evaristo Madero 買下莊園的年份。"
          },
          {
            type: 'single',
            question: "Misión 在歐洲的名稱是？",
            options: ["A. Muscat of Alexandria","B. Tempranillo","C. Listán Prieto","D. Garnacha"],
            correct: 2,
            explanation: "Criolla 則是 Muscat of Alexandria。"
          },
          {
            type: 'single',
            question: "約 1904 年落腳 Guadalupe 谷的是哪一群移民？",
            options: ["A. 約一百戶俄羅斯家庭","B. 義大利的修道會","C. 法國的酒商","D. 德國的合作社"],
            correct: 0,
            explanation: "IWC 的數字是約一百戶。"
          },
          {
            type: 'single',
            question: "1987 年創立、以高品質酒為目標的酒廠是？",
            options: ["A. Casa Madero","B. Bodegas Ferriño","C. L.A. Cetto","D. Monte Xanic"],
            correct: 3,
            explanation: "Casa Madero 起源於 1597 年；L.A. Cetto 常被稱為全國最大的酒廠。"
          }
        ]
      }
    }
  }
]

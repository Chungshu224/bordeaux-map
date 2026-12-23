/**
 * MX-L1-3 品種與風格
 * 事實來源：Wine Folly 同上；IWC 同上；Casa Madero 官網；《Ley de Fomento a la Industria Vitivinícola》（DOF 2018-05-23）。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "品種與風格",
    subtitle: "從 Misión 到不照規矩的混釀",
    icon: "🌵",
    background: "linear-gradient(135deg, #0E6B47 0%, #08311F 100%)"
  },
  {
    title: "傳統品種",
    highlights: [
      { id: 1, icon: "🍇", title: "Misión", content: "即歐洲的 Listán Prieto，西班牙人最早帶來的品種之一" },
      { id: 2, icon: "🌼", title: "Criolla", content: "即歐洲的 Muscat of Alexandria" },
      { id: 3, icon: "🥃", title: "長期拿去蒸餾", content: "大量葡萄長期用來做白蘭地；Casa Madero 到 1974 年前都以白蘭地為主" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">傳統品種的故事，和教會用酒與白蘭地分不開。</p></div>"
  },
  {
    title: "現代品種",
    highlights: [
      { id: 1, icon: "📈", title: "種植最多", content: "Wine Folly 引述的資料：Cabernet Sauvignon、Chardonnay 與 Tempranillo" },
      { id: 2, icon: "🇮🇹", title: "義大利品種也不少", content: "Nebbiolo、Barbera、Dolcetto 與 Petite Sirah 都在 Wine Folly 的紅葡萄清單裡" },
      { id: 3, icon: "🔀", title: "不照歐洲規矩的混釀", content: "例如 Cabernet Sauvignon 混 Grenache 與 Barbera（Wine Folly）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">本課程讀到的聯邦葡萄酒法沒有規定允許品種或品種比例，酒廠的選擇很自由。</p></div>"
  },
  {
    title: "風格",
    highlights: [
      { id: 1, icon: "🌞", title: "Baja 的紅酒", content: "通常飽滿、成熟、酒精較高（Wine Folly）" },
      { id: 2, icon: "🧂", title: "鹹味從哪裡來？", content: "Wine Folly 把一些 Baja 酒的鹹味或礦石感歸因於地下水灌溉與靠海；這是風味描述，不是定論" },
      { id: 3, icon: "🥂", title: "中北部", content: "Querétaro 做氣泡酒與白酒（Chardonnay、Sauvignon Blanc、Viognier）；Coahuila 做結構感強的 Cabernet Sauvignon、Shiraz 與 Semillon（IWC）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">先看產地：Baja 偏成熟飽滿，Querétaro 以氣泡酒與白酒為主。</p></div>"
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
            question: "Criolla 在歐洲的名稱是？",
            options: ["A. Muscat of Alexandria","B. Listán Prieto","C. Palomino","D. Chenin Blanc"],
            correct: 0,
            explanation: "Misión 才是 Listán Prieto。"
          },
          {
            type: 'single',
            question: "Wine Folly 列為種植最多的三個品種，不包括哪一個？",
            options: ["A. Cabernet Sauvignon","B. Chardonnay","C. Tempranillo","D. Nebbiolo"],
            correct: 3,
            explanation: "Nebbiolo 有種植，但不在前三名。"
          },
          {
            type: 'single',
            question: "Wine Folly 舉的混釀例子是 Cabernet Sauvignon 混哪兩個品種？",
            options: ["A. Merlot 與 Cabernet Franc","B. Grenache 與 Barbera","C. Syrah 與 Viognier","D. Tempranillo 與 Graciano"],
            correct: 1,
            explanation: "這種組合不照歐洲的傳統。"
          },
          {
            type: 'single',
            question: "IWC 提到 Querétaro 白酒用的品種包括？",
            options: ["A. Riesling 與 Gewürztraminer","B. Albariño 與 Godello","C. Chardonnay、Sauvignon Blanc 與 Viognier","D. Pinot Grigio 與 Garganega"],
            correct: 2,
            explanation: "Querétaro 也以氣泡酒聞名。"
          }
        ]
      }
    }
  }
]

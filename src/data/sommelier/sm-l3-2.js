/**
 * SM-L3-2 清酒的分級、風格與侍飲
 * 內容取材：一般教科書知識與課內已查證的事實；有出入或易變動的數字不進測驗。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "清酒的分級、風格與侍飲",
    subtitle: "分級說的是米磨了多少、有沒有加酒精",
    icon: "🍷",
    background: "linear-gradient(135deg, #6B2D3C 0%, #3E1520 100%)"
  },
  {
    title: "分級",
    highlights: [
      { id: 1, icon: "🍚", title: "純米與非純米", content: "純米只用米、麴與水；本釀造、吟釀、大吟釀可加入少量釀造酒精，用來提香與讓口感更輕快，不代表品質較低" },
      { id: 2, icon: "📏", title: "精米步合門檻", content: "本釀造 70% 以下、吟釀 60% 以下、大吟釀 50% 以下（純米吟釀、純米大吟釀同樣門檻）；純米本身目前沒有精米步合門檻" },
      { id: 3, icon: "🍶", title: "普通酒", content: "不符合特定名稱條件的清酒，產量最大、價格親民；並非全部都差，日常飲用的好酒也很多" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">口訣：本釀造 70、吟釀 60、大吟釀 50；「純米」只代表沒有加酒精。</p></div>"
  },
  {
    title: "風格與侍飲",
    highlights: [
      { id: 1, icon: "🌫️", title: "常見風格", content: "濁酒（nigori，粗濾、帶酒粕）、原酒（genshu，不加水）、生酒（namazake，不殺菌）、古酒（koshu，長期熟成，帶焦糖與堅果香）" },
      { id: 2, icon: "🌡️", title: "溫度", content: "吟釀與大吟釀多冰涼飲用，保留華麗香氣；純米、本釀造與生酛、山廢可溫熱（燗酒），讓米的旨味與酸更圓潤" },
      { id: 3, icon: "🍣", title: "日本酒度與搭配", content: "日本酒度（SMV）正值偏辛口、負值偏甘口，但酸度也會影響感受；清酒的鮮味與低酸適合海鮮、壽司與鮮味重的料理" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">侍酒師推薦清酒的順序：風格（吟釀或純米）→ 溫度 → 搭配理由。</p></div>"
  },
  {
    title: "特定名稱與精米步合補充",
    highlights: [
      { id: 1, icon: "⭐", title: "特別純米與特別本釀造", content: "「特別」（Tokubetsu）是特定名稱的一種：特別純米酒、特別本釀造酒的條件是精米步合 60% 以下，或採用特別的製造方法（須在標示上說明）；風味與色澤須「特別良好」（日本國稅廳〈清酒的製法品質標示基準〉）" },
      { id: 2, icon: "📏", title: "精米步合對照", content: "大吟釀 50% 以下、吟釀 60% 以下、本釀造 70% 以下；純米吟釀、純米大吟釀沿用吟釀、大吟釀的門檻；各特定名稱酒的麴米使用比例都須在 15% 以上" },
      { id: 3, icon: "🧭", title: "快速判讀酒標", content: "先看有沒有「純米」（沒加釀造酒精），再看吟釀系或本釀造（精米步合），最後看有沒有「特別」；「特別」不等於更高級的另一級，而是說明該酒有特別之處" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">酒標順序：純米與否 → 精米步合等級 → 是否「特別」。</p></div>"
  },
  {
    title: "日本酒度、瓶型與餐搭補充",
    highlights: [
      { id: 1, icon: "⚖️", title: "日本酒度（SMV）的範圍", content: "SMV 以比重計量測，純水（4°C）為 0；比水輕為正值、比水重為負值。CMS 大綱所列範圍約為 −15 到 +15（實際酒款可能超出，此範圍未另查官方出處）。數值越正，通常糖分被發酵得越多、越偏辛口；酸度高的酒喝起來會比數字更辛" },
      { id: 2, icon: "🍾", title: "常見瓶型", content: "日本市面常見 300 ml、720 ml 與 1.8 L（一升瓶）；這是業界慣用規格，點酒與估量時可直接換算杯數" },
      { id: 3, icon: "🥩", title: "生酛、山廢與餐搭", content: "生酛、山廢以天然乳酸菌製作酒母，旨味與酸度偏高、風味較濃郁，較能撐住味道濃郁的肉類料理與燉煮，也適合溫熱；清爽的吟釀則留給海鮮與生食" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">SMV 看甜辛的方向，酸度修正實際感受；酒的濃度要和菜的濃度相配。</p></div>"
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
            question: "大吟釀的精米步合門檻是？",
            options: ["A. 沒有門檻","B. 50% 以下","C. 60% 以下","D. 70% 以下"],
            correct: 1,
            explanation: "吟釀 60%、本釀造 70%。"
          },
          {
            type: 'single',
            question: "「純米」代表什麼？",
            options: ["A. 未殺菌","B. 長期熟成","C. 只用米、麴與水，沒有加釀造酒精","D. 精米步合 50% 以下"],
            correct: 2,
            explanation: "純米目前沒有精米步合門檻。"
          },
          {
            type: 'single',
            question: "哪種清酒最常冰涼飲用以保留香氣？",
            options: ["A. 山廢純米","B. 古酒","C. 普通酒的燗酒","D. 大吟釀"],
            correct: 3,
            explanation: "生酛、山廢與純米常適合溫熱。"
          },
          {
            type: 'single',
            question: "日本酒度（SMV）為正值通常表示？",
            options: ["A. 偏辛口","B. 偏甘口","C. 酒精較低","D. 未殺菌"],
            correct: 0,
            explanation: "酸度也會影響實際感受。"
          },
          {
            type: 'single',
            question: "特別純米酒（Tokubetsu Junmai）的精米步合條件是？",
            options: ["A. 50% 以下","B. 60% 以下，或採用特別的製造方法並於標示說明","C. 70% 以下","D. 沒有任何條件"],
            correct: 1,
            explanation: "特別純米、特別本釀造：60% 以下或特別製造方法（須說明）。"
          },
          {
            type: 'single',
            question: "日本酒度（SMV）是以什麼為基準量測的？",
            options: ["A. 糖度直接換算","B. 酸度","C. 酒精度","D. 比重，以 4°C 純水為 0"],
            correct: 3,
            explanation: "比水輕為正值、比水重為負值，並非直接量糖。"
          },
          {
            type: 'single',
            question: "山廢純米旨味與酸度偏高，較適合搭配哪類料理？",
            options: ["A. 味道濃郁的肉類或燉煮料理","B. 極清淡的生蠔","C. 甜點","D. 任何料理都不適合"],
            correct: 0,
            explanation: "酒的濃度要與菜的濃度相配；清淡海鮮留給吟釀。"
          },
          {
            type: 'single',
            question: "下列哪一組是日本清酒常見的瓶型？",
            options: ["A. 187 ml、375 ml、750 ml","B. 500 ml、1 L","C. 300 ml、720 ml、1.8 L","D. 330 ml、660 ml"],
            correct: 2,
            explanation: "300 ml、720 ml、1.8 L（一升瓶）為常見規格。"
          }
        ]
      }
    }
  }
]

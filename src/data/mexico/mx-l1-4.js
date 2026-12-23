/**
 * MX-L1-4 法規與產業
 * 事實來源：《Ley de Fomento a la Industria Vitivinícola》（DOF 2018-05-23）第 1、3、9、20 條；Secretaría de Economía NOM-199-SCFI-2017（DOF 2017-10-30）；IWC 與 Wine Folly 的規模數字（不進測驗）。墨西哥是否另有葡萄酒原產地制度，本課程未核對。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "法規與產業",
    subtitle: "讀得到的法律，與查不到的部分",
    icon: "🌵",
    background: "linear-gradient(135deg, #0E6B47 0%, #08311F 100%)"
  },
  {
    title: "葡萄酒業促進法",
    highlights: [
      { id: 1, icon: "⚖️", title: "2018 年公布", content: "《Ley de Fomento a la Industria Vitivinícola》2018 年 5 月 23 日公布於聯邦公報（DOF）；第 1 條說目的是推動、促進與宣傳葡萄酒業的相關活動" },
      { id: 2, icon: "🍷", title: "什麼是葡萄酒", content: "第 3 條：只用新鮮葡萄汁發酵（可含皮渣），或用濃縮葡萄汁與水的混合液發酵；酒精度 8% 到 16%" },
      { id: 3, icon: "🇲🇽", title: "什麼是墨西哥葡萄酒", content: "第 3 條：100% 使用墨西哥產的葡萄，而且全部在國內發酵與裝瓶" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">這是一部促進產業的法律，不是產區分級法。</p></div>"
  },
  {
    title: "機構與標準",
    highlights: [
      { id: 1, icon: "🏛️", title: "跨部會委員會", content: "第 9 條設立葡萄酒業促進跨部會委員會（Comisión Intersecretarial），作為諮詢與協調機構" },
      { id: 2, icon: "📋", title: "全國登記", content: "法律設立全國葡萄酒生產者登記（Registro Nacional de Productores Vitivinícolas），對象包括葡萄農、裝瓶、經銷、進口與出口業者" },
      { id: 3, icon: "📏", title: "NOM-199-SCFI-2017", content: "經濟部（Secretaría de Economía）的官方標準，規範酒精飲料的名稱、理化規格、商業資訊與檢驗方法；2017 年 10 月 30 日公告於 DOF" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">這部法律沒有原產地名稱或地理標示的條文；墨西哥是否另有葡萄酒產區制度，本課程未核對。</p></div>"
  },
  {
    title: "產業規模（數字不進測驗）",
    highlights: [
      { id: 1, icon: "📊", title: "IWC 的數字", content: "17 個州產酒、400 多家酒廠、葡萄園 9,400 公頃以上、年產約 1,500 萬箱" },
      { id: 2, icon: "📏", title: "Wine Folly 的數字", content: "葡萄園約 7,700 英畝（約 3,100 公頃），出口到 38 個國家" },
      { id: 3, icon: "🍷", title: "國內消費", content: "IWC 說國內消費十年來翻倍，2025 年人均約 1.5 公升" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">同一件事，兩個來源的面積差了約三倍，這正是規模數字不進測驗的原因。</p></div>"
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
            question: "《Ley de Fomento a la Industria Vitivinícola》在哪一年公布？",
            options: ["A. 1597","B. 1987","C. 2018","D. 2023"],
            correct: 2,
            explanation: "2018 年 5 月 23 日公布於 DOF。"
          },
          {
            type: 'single',
            question: "依這部法律，「墨西哥葡萄酒」必須？",
            options: ["A. 100% 使用墨西哥葡萄，並在國內完成發酵與裝瓶","B. 至少 85% 使用墨西哥葡萄","C. 只要在國內裝瓶","D. 標示 Baja California 產區"],
            correct: 0,
            explanation: "第 3 條的定義。"
          },
          {
            type: 'single',
            question: "這部法律定義的葡萄酒酒精度範圍是？",
            options: ["A. 5% 到 12%","B. 7% 到 14%","C. 9% 到 18%","D. 8% 到 16%"],
            correct: 3,
            explanation: "第 3 條：8% Alc. Vol. 到 16% Alc. Vol."
          },
          {
            type: 'single',
            question: "NOM-199-SCFI-2017 規範的是什麼？",
            options: ["A. 產區分級與最低產量","B. 酒精飲料的名稱、理化規格、商業資訊與檢驗方法","C. 進口關稅","D. 葡萄園面積上限"],
            correct: 1,
            explanation: "它是一般酒精飲料的標準，不是產區制度。"
          }
        ]
      }
    }
  }
]

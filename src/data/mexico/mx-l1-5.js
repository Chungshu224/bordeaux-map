/**
 * MX-L1-5 綜合複習
 * 事實來源：題目全部取自 mx-l1-1 到 mx-l1-4 已標明來源的內容。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "綜合複習",
    subtitle: "四個問題串起墨西哥",
    icon: "🌵",
    background: "linear-gradient(135deg, #0E6B47 0%, #08311F 100%)"
  },
  {
    title: "用四個問題複習",
    highlights: [
      { id: 1, icon: "📜", title: "從哪裡開始？", content: "殖民時期為教會種葡萄；1597 年 Parras 的 Hacienda de San Lorenzo，就是今天的 Casa Madero" },
      { id: 2, icon: "🗺️", title: "在哪裡？", content: "Baja California 是產量中心，靠太平洋降溫；Coahuila 與 Querétaro 等中北部產區靠海拔" },
      { id: 3, icon: "🍇", title: "喝到什麼？", content: "種植最多的是 Cabernet Sauvignon、Chardonnay 與 Tempranillo；Querétaro 做氣泡酒與白酒" },
      { id: 4, icon: "⚖️", title: "法律怎麼說？", content: "2018 年的促進法定義葡萄酒與「墨西哥葡萄酒」，但沒有原產地名稱的條文" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">能用自己的話回答這四題，就完成了這門課的重點。</p></div>"
  },
  {
    component: 'QuizSlide',
    componentProps: {
      slide: {
        title: "📋 綜合評量",
        isFinalExam: true,
        passScore: 60,
        questions: [
          {
            type: 'single',
            question: "現代墨西哥葡萄酒產量最集中的州是？",
            options: ["A. Coahuila","B. Baja California","C. Querétaro","D. Sonora"],
            correct: 1,
            explanation: "占比的數字各來源不同，但都指向 Baja California。"
          },
          {
            type: 'single',
            question: "Casa Madero 位於哪裡？",
            options: ["A. Valle de Guadalupe","B. Querétaro","C. Coahuila 的 Parras de la Fuente","D. Sonora 的 Hermosillo"],
            correct: 2,
            explanation: "Valle de Parras，海拔近 5,000 英尺。"
          },
          {
            type: 'single',
            question: "IWC 說把葡萄園帶到 Baja California 的傳教士是？",
            options: ["A. Eusebio Kino 與 José Llorente","B. Hernán Cortés 與 Lorenzo García","C. Evaristo Madero 與 Diego Fernández de Velasco","D. Hugo D'Acosta 與 Camillo Magoni"],
            correct: 0,
            explanation: "Kino 是耶穌會士，Llorente 是道明會士。"
          },
          {
            type: 'single',
            question: "Misión 與 Criolla 對應的歐洲品種是？",
            options: ["A. Garnacha 與 Macabeo","B. Tempranillo 與 Airén","C. Pinot Noir 與 Chardonnay","D. Listán Prieto 與 Muscat of Alexandria"],
            correct: 3,
            explanation: "兩者是最早引入的品種。"
          },
          {
            type: 'single',
            question: "IWC 給 Querétaro 葡萄園的海拔是？",
            options: ["A. 約 200 到 400 公尺","B. 約 1,500 到 2,000 公尺","C. 約 3,000 到 3,500 公尺","D. 接近海平面"],
            correct: 1,
            explanation: "高海拔帶來涼爽與日夜溫差。"
          },
          {
            type: 'single',
            question: "Hermosillo 一帶的葡萄主要用來做什麼？",
            options: ["A. 白蘭地","B. 氣泡酒","C. 葡萄乾","D. 冰酒"],
            correct: 0,
            explanation: "同在 Sonora 的 Caborca 則做葡萄乾。"
          },
          {
            type: 'single',
            question: "Casa Madero 從白蘭地轉向以葡萄酒為主是哪一年？",
            options: ["A. 1893","B. 1946","C. 1974","D. 2018"],
            correct: 2,
            explanation: "1893 年是買下莊園，1946 年是成立現代公司。"
          },
          {
            type: 'single',
            question: "2018 年的促進法設立了哪個協調機構？",
            options: ["A. 全國原產地名稱委員會","B. 葡萄酒業促進跨部會委員會","C. 墨西哥葡萄酒交易所","D. 州立品酒委員會"],
            correct: 1,
            explanation: "第 9 條：Comisión Intersecretarial，屬諮詢與協調性質。"
          },
          {
            type: 'single',
            question: "關於 2018 年的促進法，哪一項正確？",
            options: ["A. 沒有原產地名稱或地理標示的條文","B. 設立了 DO 分級","C. 規定各品種的最低比例","D. 只適用於 Baja California"],
            correct: 0,
            explanation: "它是促進產業的法律，不是產區分級法。"
          },
          {
            type: 'single',
            question: "一些 Baja 酒的鹹味，Wine Folly 歸因於？",
            options: ["A. 橡木桶","B. 火山土","C. 釀造時加鹽","D. 地下水灌溉與靠海"],
            correct: 3,
            explanation: "這是風味描述，不是定論。"
          }
        ]
      }
    }
  }
]

/**
 * MX-L1-2 地理與產區
 * 事實來源：Wine Folly「An Overview of Mexican Wine Country」；IWC 同上；英文維基百科「Baja California wine industry」（二手補充，已標明）。產量占比與面積各來源不一，不進測驗。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "地理與產區",
    subtitle: "緯度偏南，靠海風與海拔補救",
    icon: "🌵",
    background: "linear-gradient(135deg, #0E6B47 0%, #08311F 100%)"
  },
  {
    title: "為什麼能種葡萄",
    highlights: [
      { id: 1, icon: "🧭", title: "北緯 30 度", content: "一般把北緯 30 度附近視為葡萄種植的理論邊界；Baja California 的產區就在這條線以北一點（Wine Folly）" },
      { id: 2, icon: "⛰️", title: "海風與海拔", content: "Baja 靠太平洋的海風與晨霧降溫；中部的產區則靠海拔換取涼爽與日夜溫差" },
      { id: 3, icon: "💧", title: "幾乎都要灌溉", content: "氣候乾燥，Wine Folly 說灌溉「幾乎總是必要」" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">記住兩種降溫方式：北邊靠海，中部靠山。</p></div>"
  },
  {
    title: "Baja California",
    highlights: [
      { id: 1, icon: "🌊", title: "產量中心", content: "Wine Folly 寫約占全國產量 85%，英文維基百科寫約 90%；兩者都是二手數字，不進測驗" },
      { id: 2, icon: "🗺️", title: "子產區", content: "Valle de Guadalupe、Valle de Calafia、Valle de San Vicente 與 Valle de Santo Tomás；IWC 稱 Guadalupe 谷為現代墨西哥葡萄酒的中心" },
      { id: 3, icon: "💧", title: "水的問題", content: "雨量少，靠泉水與地下水灌溉；英文維基百科引述，2010 到 2015 年的乾旱使井水下降、鹽分升高（二手資料）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">地中海型氣候、花崗岩質的沖積土（Wine Folly）、海風與帶鹹味的灌溉水，是 Baja 的關鍵詞。</p></div>"
  },
  {
    title: "中北部的產區",
    highlights: [
      { id: 1, icon: "⛰️", title: "Coahuila 的 Parras", content: "葡萄園海拔近 5,000 英尺（約 1,500 公尺，Wine Folly）；IWC 稱 Coahuila 為墨西哥葡萄種植的歷史搖籃" },
      { id: 2, icon: "🥂", title: "Querétaro", content: "葡萄園海拔約 1,500 到 2,000 公尺，以氣泡酒與白酒聞名（IWC）；Wine Folly 說西班牙資本的 Cavas Freixenet 是中部最大的生產者，專做氣泡酒" },
      { id: 3, icon: "🥃", title: "葡萄不一定變成酒", content: "Sonora 的 Hermosillo 一帶葡萄多做白蘭地，Caborca 做葡萄乾；Durango 的葡萄也主要做白蘭地（Wine Folly）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">Aguascalientes、Zacatecas 與 Guanajuato 也有葡萄園；IWC 說全國有 17 個州產酒。</p></div>"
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
            question: "下列哪一個不是 Baja California 的子產區？",
            options: ["A. Valle de Guadalupe","B. Valle de Santo Tomás","C. Valle de San Vicente","D. Valle de Parras"],
            correct: 3,
            explanation: "Valle de Parras 在 Coahuila。"
          },
          {
            type: 'single',
            question: "Baja 的葡萄園主要靠什麼降溫？",
            options: ["A. 太平洋的海風與晨霧","B. 2,000 公尺以上的海拔","C. 冬季降雪","D. 大河的調節"],
            correct: 0,
            explanation: "中部高地的產區才是靠海拔。"
          },
          {
            type: 'single',
            question: "Querétaro 以哪類酒聞名？",
            options: ["A. 加烈酒","B. 甜白酒","C. 氣泡酒與白酒","D. 粉紅酒"],
            correct: 2,
            explanation: "葡萄園約在 1,500 到 2,000 公尺。"
          },
          {
            type: 'single',
            question: "Sonora 的 Caborca 葡萄主要用來做什麼？",
            options: ["A. 白蘭地","B. 葡萄乾","C. 氣泡酒","D. 晚收甜酒"],
            correct: 1,
            explanation: "Hermosillo 一帶的葡萄多做白蘭地。"
          }
        ]
      }
    }
  }
]

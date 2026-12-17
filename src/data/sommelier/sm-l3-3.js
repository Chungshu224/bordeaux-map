/**
 * SM-L3-3 啤酒
 * 內容取材：一般教科書知識與課內已查證的事實；有出入或易變動的數字不進測驗。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "啤酒",
    subtitle: "麥芽、啤酒花、酵母與水：四種原料，無數風格",
    icon: "🍷",
    background: "linear-gradient(135deg, #6B2D3C 0%, #3E1520 100%)"
  },
  {
    title: "原料與發酵",
    highlights: [
      { id: 1, icon: "🌾", title: "麥芽", content: "發芽後烘乾的大麥（或小麥）提供可發酵的糖；烘焙程度決定顏色與風味，從淡色的餅乾香到深色的咖啡、巧克力香" },
      { id: 2, icon: "🌿", title: "啤酒花", content: "帶來苦味、香氣（柑橘、松木、花香、熱帶水果）並有防腐作用；苦度常以 IBU 表示" },
      { id: 3, icon: "🧫", title: "Ale 與 Lager", content: "Ale 用上層發酵酵母、較溫暖發酵，果香與酯類較多；Lager 用下層發酵酵母、低溫發酵並低溫儲存，風格乾淨清爽。歷史上 1516 年巴伐利亞純釀法規定只用水、大麥與啤酒花" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">先分 Ale 或 Lager，再看麥芽烘焙與啤酒花：這就是啤酒的風格地圖。</p></div>"
  },
  {
    title: "主要風格與侍飲",
    highlights: [
      { id: 1, icon: "🍺", title: "Lager 家族", content: "Pilsner 源自 1842 年捷克 Plzeň，淡金色、啤酒花香明顯、清爽；德國、捷克還有 Helles、Bock 等不同強度與顏色的拉格" },
      { id: 2, icon: "🍻", title: "Ale 家族", content: "IPA 啤酒花香與苦味強；Stout 與 Porter 以烘焙大麥或深色麥芽帶來咖啡、巧克力香；德國小麥啤酒（Hefeweizen）以酵母帶來香蕉與丁香香；比利時 Trappist 由修道院釀造" },
      { id: 3, icon: "🍒", title: "自然發酵與侍飲", content: "比利時 Lambic 以空氣中的野生酵母與細菌自然發酵，酸而複雜；Gueuze 混合新舊 Lambic，Kriek 加入櫻桃。侍飲上 Lager 較冰（約 3–7°C），風味強的 Ale 稍高（約 7–13°C）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">酒單上的啤酒也需要描述與搭配：風格、苦度、酒精與溫度。</p></div>"
  },
  {
    title: "製程、酵母與啤酒花",
    highlights: [
      { id: 1, icon: "🏭", title: "從麥芽到成品", content: "製麥（大麥發芽、再烘焙乾燥）→糖化（麥芽加熱水，把澱粉轉成糖）→煮沸（加入啤酒花）→發酵（酵母把糖變成酒精與二氧化碳）→低溫熟成。Ale 熟成較短，Lager 以低溫長時間熟成（lagering）" },
      { id: 2, icon: "🧫", title: "兩大類酵母", content: "Ale：Saccharomyces cerevisiae，較溫暖發酵（CMS 大綱約 20–22°C），果香與酯類較多。Lager：Saccharomyces pastorianus，低溫發酵（約 9–13°C），風格乾淨。溫度數字為 CMS 課綱所列，實務上因風格而異" },
      { id: 3, icon: "🌿", title: "代表啤酒花品種", content: "美國：Cascade、Centennial、Citra（柑橘、葡萄柚、熱帶水果香）。歐洲：Hallertau、Tettnang（德國）、Saaz（捷克，經典 Pilsner 用）。啤酒花帶來苦味、香氣與防腐，苦度以 IBU 表示、酒精濃度以 ABV 表示" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">原料、製程、酵母、啤酒花：四個口試切入點。</p></div>"
  },
  {
    title: "風格與代表生產者（一）：Lager 家族",
    highlights: [
      { id: 1, icon: "🍺", title: "American Lager、European Lager", content: "American Lager：淡色、輕盈、低苦度（如 Budweiser、Coors）。European Lager：以德國、荷蘭等地的淡色拉格為代表，麥芽與啤酒花較均衡（如 Heineken、Beck’s）" },
      { id: 2, icon: "🍻", title: "Pilsner 與 Bock 系", content: "Pilsner：1842 年起源於捷克 Plzeň，淡金色、Saaz 啤酒花香（如 Pilsner Urquell、Budweiser Budvar；德國有 Bitburger）。Bock：較濃的德式拉格，麥芽感明顯（如 Einbecker）。Doppelbock：更濃烈、麥芽甜（如 Paulaner Salvator、Ayinger Celebrator）。Oktoberfest：慕尼黑啤酒節的秋季 Märzen 風格拉格（如 Paulaner、Hofbräu）" },
      { id: 3, icon: "📝", title: "生產者的用法", content: "口試要求「風格＋至少兩個生產者」。同一生產者常有多種風格；本課只挑選該風格公認的代表作。生產者名單為教學代表，並非完整或排名" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">先說風格特徵，再說兩個生產者。</p></div>"
  },
  {
    title: "風格與代表生產者（二）：Ale 家族與酸啤",
    highlights: [
      { id: 1, icon: "🍊", title: "美式與英式 Ale", content: "American Pale Ale：柑橘、松木啤酒花香、中等苦度（如 Sierra Nevada Pale Ale）。American IPA：啤酒花更強、更苦（如 Lagunitas IPA、Stone IPA）。Porter（英式／美式）：烘焙麥芽的咖啡、巧克力香（如 Fuller’s London Porter、Anchor Porter）。Irish Dry Stout：深色、烘焙大麥、乾而苦（如 Guinness、Murphy’s）" },
      { id: 2, icon: "🌾", title: "小麥啤酒", content: "Hefeweizen：德國、未過濾，酵母帶來香蕉與丁香香（如 Weihenstephaner、Franziskaner）。Witbier：比利時白啤，小麥、香菜籽與橙皮調味（如 Hoegaarden；美國有 Blue Moon）" },
      { id: 3, icon: "🍒", title: "Lambic 與酸啤", content: "Lambic：比利時 Pajottenland 與 Brussels 一帶，以野生酵母與細菌自然發酵（如 Cantillon、Boon）。Sour Beer：酸味由乳酸菌或野生酵母而來，如法蘭德斯紅啤（如 Rodenbach）與 Duchesse de Bourgogne（Verhaeghe）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">ale 的風格靠麥芽烘焙與啤酒花量來區分。</p></div>"
  },
  {
    title: "杯型、餐搭與歷史",
    highlights: [
      { id: 1, icon: "🥛", title: "五種杯型", content: "Pint（直筒大杯，Ale、Stout 常用）、Mug（有把手的厚杯，常見於 Lager 與德式啤酒）、Tulip（鬱金香形，聚香，適合香氣強烈的啤酒如 IPA 與比利時啤酒）、Pilsner（細長錐形，展現色澤與泡沫）、Weizen（高而彎曲，容納小麥啤酒的豐厚泡沫）" },
      { id: 2, icon: "🍽️", title: "餐搭原則", content: "四個特性：麥芽的甜、啤酒花的苦、較低的酒精、氣泡。氣泡與苦味能清洗油脂；麥芽甜與烘焙香可呼應烤肉、焦糖化風味；低酒精讓辛辣料理較不被酒精放大；啤酒花苦會放大辣味，要斟酌" },
      { id: 3, icon: "🏺", title: "歷史", content: "啤酒是最古老的酒精飲料之一，美索不達米亞（今伊拉克一帶）的蘇美人已經釀造。1516 年的巴伐利亞純釀法（Reinheitsgebot）限制原料為水、大麥與啤酒花；酵母當時尚未被認識，後來才被列入" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">風格、杯型、餐搭、歷史：酒單上的四個說明角度。</p></div>"
  },
  {
    title: "容器、先進先出與成本估算",
    highlights: [
      { id: 1, icon: "🛢️", title: "瓶、罐、桶", content: "瓶、罐與桶（keg）。常見的 Quarter Barrel 為 7.75 美制加侖＝約 29.3 L＝992 oz（約 62 個 16 oz 品脫，實際會因泡沫與損耗略少）。桶裝生啤酒要保持冷藏並避免過度暴露於光與熱" },
      { id: 2, icon: "🔄", title: "先進先出（FIFO）", content: "啤酒新鮮度很重要：先收進的先賣出。收貨時標示日期，把新貨放在後面或下方；過期或走味的啤酒不應上桌" },
      { id: 3, icon: "🧮", title: "桶數估算範例", content: "200 位賓客，40% 各點 1 品脫（16 oz）：200 × 0.4 = 80 杯；80 × 16 oz = 1,280 oz；1,280 ÷ 992 ≈ 1.29，所以至少需要 2 桶 Quarter Barrel（無條件進位，另需考慮泡沫與損耗）" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">桶數＝總盎司數 ÷ 992，再進位。</p></div>"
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
            question: "Ale 與 Lager 最主要的差別是？",
            options: ["A. 酵母類型與發酵溫度","B. 是否使用麥芽","C. 顏色","D. 產地"],
            correct: 0,
            explanation: "Ale 上層發酵較溫暖，Lager 下層發酵較低溫。"
          },
          {
            type: 'single',
            question: "Pilsner 的發源地是？",
            options: ["A. 英國 London","B. 捷克 Plzeň","C. 德國 Munich","D. 比利時 Brussels"],
            correct: 1,
            explanation: "1842 年。"
          },
          {
            type: 'single',
            question: "Hefeweizen 的香蕉與丁香香來自？",
            options: ["A. 加入水果","B. 橡木桶","C. 酵母","D. 啤酒花"],
            correct: 2,
            explanation: "是小麥啤酒的酵母特徵。"
          },
          {
            type: 'single',
            question: "Lambic 的特色是？",
            options: ["A. 下層發酵、低溫儲存","B. 只用小麥麥芽","C. 一定加入咖啡","D. 以野生酵母與細菌自然發酵"],
            correct: 3,
            explanation: "Gueuze 混合新舊 Lambic。"
          },
          {
            type: 'single',
            question: "Lager 使用的酵母與大致發酵溫度是？",
            options: ["A. S. cerevisiae，約 20–22°C","B. S. pastorianus，約 9–13°C","C. 野生酵母，約 30°C","D. 不使用酵母"],
            correct: 1,
            explanation: "Ale 用 S. cerevisiae（較溫暖）、Lager 用 S. pastorianus（低溫）；數字依 CMS 課綱。"
          },
          {
            type: 'single',
            question: "下列哪一個是捷克的經典啤酒花品種？",
            options: ["A. Cascade","B. Citra","C. Centennial","D. Saaz"],
            correct: 3,
            explanation: "Cascade、Centennial、Citra 屬於美國；Saaz 是 Pilsner 的經典品種。"
          },
          {
            type: 'single',
            question: "200 位賓客，40% 各點 1 品脫（16 oz）生啤酒，一個 Quarter Barrel 為 992 oz，至少需要幾桶？",
            options: ["A. 2 桶","B. 1 桶","C. 4 桶","D. 8 桶"],
            correct: 0,
            explanation: "80 杯 × 16 oz = 1,280 oz；1,280 ÷ 992 ≈ 1.29，進位為 2 桶。"
          },
          {
            type: 'single',
            question: "啤酒庫存管理的 FIFO 是指？",
            options: ["A. 最貴的先賣","B. 最後收進的先賣","C. 先收進的先賣出","D. 只賣桶裝"],
            correct: 2,
            explanation: "先進先出可確保新鮮度。"
          },
          {
            type: 'single',
            question: "Irish Dry Stout 的典型代表是？",
            options: ["A. Guinness","B. Pilsner Urquell","C. Hoegaarden","D. Cantillon"],
            correct: 0,
            explanation: "Pilsner Urquell 是 Pilsner、Hoegaarden 是 Witbier、Cantillon 是 Lambic。"
          },
          {
            type: 'single',
            question: "哪一種杯型常用來聚集 IPA 與比利時啤酒的香氣？",
            options: ["A. Pint","B. Weizen","C. Pilsner 杯","D. Tulip"],
            correct: 3,
            explanation: "鬱金香形杯口收窄，有助聚香。"
          },
          {
            type: 'single',
            question: "下列配對何者正確？",
            options: ["A. Hefeweizen — Rodenbach","B. Doppelbock — Paulaner Salvator","C. Lambic — Guinness","D. American IPA — Hoegaarden"],
            correct: 1,
            explanation: "Rodenbach 是法蘭德斯紅啤、Guinness 是 Stout、Hoegaarden 是 Witbier。"
          },
          {
            type: 'single',
            question: "Witbier 通常以什麼調味？",
            options: ["A. 櫻桃與糖","B. 咖啡與可可","C. 香菜籽與橙皮","D. 煙燻泥煤"],
            correct: 2,
            explanation: "比利時白啤以小麥為主，加入香菜籽與橙皮；櫻桃是 Kriek。"
          }
        ]
      }
    }
  }
]

/**
 * SM-L2-6 雞尾酒
 * 內容取材：IBA（International Bartenders Association）官網 iba-world.com 的官方配方（2026-12 核對）。
 * 標 * 的酒款（Gimlet、Gibson、Greyhound、Kamikaze、Pimm's Cup、White Russian、Tom Collins）不在 IBA 現行名單，
 * 採通行版本並標示未核對；各地做法差異於課文註明。
 */

export const lessonContent = [
  {
    type: "cover",
    title: "雞尾酒",
    subtitle: "基酒、調味、裝飾：33 款 Certified 考生必須熟悉的經典雞尾酒",
    icon: "🍸",
    background: "linear-gradient(135deg, #6B2D3C 0%, #3E1520 100%)"
  },
  {
    title: "怎麼學這 33 款雞尾酒",
    highlights: [
      {
        id: 1,
        icon: "📚",
        title: "配方依據",
        content: "以國際調酒師協會（IBA）官網 iba-world.com 的官方配方為準；各地與各酒吧的做法常有差異，這裡只收標準版本"
      },
      {
        id: 2,
        icon: "🧭",
        title: "三步記憶法",
        content: "先記基酒（琴酒、伏特加、威士忌、白蘭地、蘭姆、龍舌蘭等），再記調味（柑橘汁、糖漿、香艾酒、利口酒、蘇打），最後記裝飾（柑橘片或皮、櫻桃、薄荷）"
      },
      {
        id: 3,
        icon: "⚠️",
        title: "標 * 的酒款",
        content: "Gimlet、Gibson、Greyhound、Kamikaze、Pimm's Cup、White Russian、Tom Collins 不在 IBA 現行名單（或僅見於舊版）；本課採通行版本，標 * 並請以考試教材或酒吧標準為準"
      }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">每款只要答出三件事：基酒、調味材料（mixer）、裝飾（garnish）。</p></div>"
  },
  {
    title: "琴酒系（一）",
    highlights: [
      {
        id: 1,
        icon: "🍊",
        title: "Negroni",
        content: "基酒：琴酒｜調味：Campari、甜紅香艾酒（各 30 ml，三者等量）｜裝飾：半片柳橙；古典杯加冰"
      },
      {
        id: 2,
        icon: "✈️",
        title: "Aviation",
        content: "基酒：琴酒｜調味：Maraschino 櫻桃酒、檸檬汁、紫羅蘭香甜酒（crème de violette）｜裝飾：可選 Maraschino 櫻桃；搖盪後濾入雞尾酒杯"
      },
      {
        id: 3,
        icon: "🍈",
        title: "Gimlet *",
        content: "基酒：琴酒｜調味：萊姆（萊姆糖漿 cordial 或鮮榨萊姆汁加糖，各家做法不同）｜裝飾：萊姆片或萊姆角（未核對）"
      },
      {
        id: 4,
        icon: "🧅",
        title: "Gibson *",
        content: "基酒：琴酒｜調味：不甜（Dry）香艾酒｜裝飾：雞尾酒小洋蔥（與 Dry Martini 的差別所在，通常以橄欖或檸檬皮裝飾）"
      },
      {
        id: 5,
        icon: "🕴️",
        title: "Vesper",
        content: "基酒：琴酒 45 ml 加伏特加 15 ml（兩種基酒）｜調味：Lillet Blanc 7.5 ml｜裝飾：檸檬皮；搖盪後濾入冰鎮雞尾酒杯"
      }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">琴酒是最多雞尾酒的基酒；Negroni 三種材料等量。</p></div>"
  },
  {
    title: "琴酒系（二）、氣泡與開胃",
    highlights: [
      {
        id: 1,
        icon: "🥂",
        title: "John Collins",
        content: "基酒：琴酒 45 ml｜調味：檸檬汁 30 ml、糖漿 15 ml、蘇打水 60 ml｜裝飾：檸檬片與 Maraschino 櫻桃；高球杯加冰"
      },
      {
        id: 2,
        icon: "🍋",
        title: "Tom Collins *",
        content: "結構同 John Collins；IBA 註明 Tom Collins 是改用 Old Tom 琴酒（偏甜的琴酒類型）。現行 IBA 名單只列 John Collins"
      },
      {
        id: 3,
        icon: "🇫🇷",
        title: "French 75",
        content: "基酒：琴酒 30 ml｜調味：檸檬汁 15 ml、糖漿 15 ml、香檳 60 ml｜裝飾：無；香檳杯（flute）"
      },
      {
        id: 4,
        icon: "🥂",
        title: "Champagne Cocktail",
        content: "基酒：干邑 10 ml（以香檳為主體）｜調味：方糖 1 顆、Angostura 苦精 2 dashes、香檳 90 ml（可選數滴 Grand Marnier）｜裝飾：橙皮與 Maraschino 櫻桃"
      },
      {
        id: 5,
        icon: "🍷",
        title: "Kir Royale",
        content: "IBA 的 Kir 是不甜白酒 90 ml 加黑醋栗香甜酒（crème de cassis）10 ml，無裝飾；Kir Royale 把白酒換成香檳"
      },
      {
        id: 6,
        icon: "🍹",
        title: "Americano",
        content: "基酒：Campari 30 ml（苦味利口酒，無蒸餾烈酒基酒）｜調味：甜紅香艾酒 30 ml、少量蘇打水｜裝飾：半片柳橙與檸檬皮"
      },
      {
        id: 7,
        icon: "🥒",
        title: "Pimm's Cup *",
        content: "基酒：Pimm's No.1（以琴酒為底的利口酒）｜調味：檸檬汽水或薑汁汽水（各地不同）｜裝飾：小黃瓜、薄荷與柑橘、草莓等水果（未核對配比）"
      }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">Collins 家族是琴酒加檸檬、糖與蘇打；氣泡與開胃系酒精較低。</p></div>"
  },
  {
    title: "伏特加系",
    highlights: [
      {
        id: 1,
        icon: "🫚",
        title: "Moscow Mule",
        content: "基酒：伏特加 45 ml｜調味：薑汁啤酒 120 ml、萊姆汁 10 ml｜裝飾：萊姆片；銅杯（Mule Cup）或古典杯"
      },
      {
        id: 2,
        icon: "🍸",
        title: "Cosmopolitan",
        content: "基酒：檸檬風味伏特加（Vodka Citron）40 ml｜調味：Cointreau 15 ml、萊姆汁 15 ml、蔓越莓汁 30 ml｜裝飾：檸檬皮"
      },
      {
        id: 3,
        icon: "🍍",
        title: "French Martini",
        content: "基酒：伏特加 45 ml｜調味：覆盆子香甜酒 15 ml、鳳梨汁 15 ml｜裝飾：擠壓檸檬皮取其精油"
      },
      {
        id: 4,
        icon: "🌊",
        title: "Sea Breeze",
        content: "基酒：伏特加 40 ml｜調味：蔓越莓汁 120 ml、葡萄柚汁 30 ml｜裝飾：橙皮與櫻桃；高球杯直接注入"
      },
      {
        id: 5,
        icon: "🍊",
        title: "Greyhound *",
        content: "基酒：伏特加（亦有以琴酒製作）｜調味：葡萄柚汁；Sea Breeze 即再加蔓越莓汁｜裝飾：葡萄柚片（未核對）"
      },
      {
        id: 6,
        icon: "🥛",
        title: "White Russian *",
        content: "基酒：伏特加｜調味：咖啡香甜酒（如 Kahlúa）與鮮奶油；現行 IBA 名單列的是不加奶油的 Black Russian｜裝飾：通常無（未核對）"
      },
      {
        id: 7,
        icon: "🪂",
        title: "Kamikaze *",
        content: "基酒：伏特加｜調味：橙皮酒（Triple Sec）與萊姆汁，等量為常見版本｜裝飾：萊姆角（IBA 已於 2020 年自官方名單移除；比例未核對）"
      }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">伏特加風味中性，酒的個性來自果汁與利口酒。</p></div>"
  },
  {
    title: "威士忌系",
    highlights: [
      {
        id: 1,
        icon: "🗽",
        title: "Manhattan",
        content: "基酒：黑麥威士忌 50 ml（IBA；許多地方改用波本）｜調味：甜紅香艾酒 20 ml、Angostura 苦精 1 dash｜裝飾：雞尾酒櫻桃；攪拌後濾入冰鎮雞尾酒杯"
      },
      {
        id: 2,
        icon: "🥃",
        title: "Old Fashioned",
        content: "基酒：波本或黑麥威士忌 45 ml｜調味：方糖 1 顆、Angostura 苦精數 dash、少量水（先在杯中搗溶）｜裝飾：柳橙片或橙皮，加雞尾酒櫻桃"
      },
      {
        id: 3,
        icon: "🍋",
        title: "Whiskey Sour",
        content: "基酒：波本 45 ml｜調味：檸檬汁 25 ml、糖漿 20 ml、可選少量蛋白｜裝飾：半片柳橙與 Maraschino 櫻桃"
      },
      {
        id: 4,
        icon: "🌿",
        title: "Mint Julep",
        content: "基酒：波本 60 ml｜調味：薄荷 4 枝、糖粉 1 茶匙、水 2 茶匙（輕壓薄荷）｜裝飾：薄荷枝；碎冰、Julep 杯"
      },
      {
        id: 5,
        icon: "🔩",
        title: "Rusty Nail",
        content: "基酒：蘇格蘭威士忌 45 ml｜調味：Drambuie（蘇格蘭威士忌與蜂蜜、香草的利口酒）25 ml｜裝飾：檸檬皮；古典杯加冰"
      }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">攪拌的烈性酒（Manhattan、Old Fashioned）與酸味酒（Whiskey Sour）是威士忌雞尾酒的兩大類。</p></div>"
  },
  {
    title: "干邑與皮斯可系",
    highlights: [
      {
        id: 1,
        icon: "🛵",
        title: "Sidecar",
        content: "基酒：干邑 50 ml｜調味：Triple Sec 20 ml、檸檬汁 20 ml｜裝飾：IBA 未列；搖盪後濾入冰鎮雞尾酒杯"
      },
      {
        id: 2,
        icon: "⚜️",
        title: "Sazerac",
        content: "基酒：干邑 50 ml（IBA 版；南北戰爭後黑麥威士忌取代干邑，新奧爾良現行常見黑麥版）｜調味：苦艾酒 10 ml 洗杯、方糖 1 顆、Peychaud's 苦精 2 dashes｜裝飾：檸檬皮"
      },
      {
        id: 3,
        icon: "🎷",
        title: "Vieux Carré",
        content: "基酒：黑麥威士忌與干邑各 30 ml（兩種基酒）｜調味：甜紅香艾酒 30 ml、Bénédictine 1 bar spoon、Peychaud's 苦精 2 dashes｜裝飾：橙皮與 Maraschino 櫻桃"
      },
      {
        id: 4,
        icon: "🇵🇪",
        title: "Pisco Sour",
        content: "基酒：皮斯可 60 ml｜調味：檸檬汁 30 ml、糖漿 20 ml、蛋白 1 顆｜裝飾：表面滴 Amargo 苦精；冰鎮高腳杯。秘魯傳統版常用當地小青檸（limón），各地差異"
      }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">Sazerac 與 Vieux Carré 都出自新奧爾良；Sidecar 是干邑酸味酒。</p></div>"
  },
  {
    title: "蘭姆、卡夏夏與龍舌蘭系",
    highlights: [
      {
        id: 1,
        icon: "🌿",
        title: "Mojito",
        content: "基酒：古巴白蘭姆 45 ml｜調味：萊姆汁 20 ml、薄荷 6 枝、白蔗糖 2 茶匙、蘇打水｜裝飾：薄荷枝與萊姆片"
      },
      {
        id: 2,
        icon: "🍋",
        title: "Daiquiri",
        content: "基酒：古巴白蘭姆 60 ml｜調味：萊姆汁 20 ml、細砂糖 2 bar spoons｜裝飾：IBA 未列；搖盪後濾入冰鎮雞尾酒杯"
      },
      {
        id: 3,
        icon: "🌺",
        title: "Mai Tai",
        content: "基酒：牙買加琥珀蘭姆與馬丁尼克蘭姆各 30 ml｜調味：橙皮酒（orange curaçao）15 ml、杏仁糖漿（orgeat）15 ml、萊姆汁 30 ml、糖漿 7.5 ml｜裝飾：鳳梨角、薄荷、萊姆皮"
      },
      {
        id: 4,
        icon: "🇧🇷",
        title: "Caipirinha",
        content: "基酒：卡夏夏（cachaça，巴西甘蔗蒸餾酒）60 ml｜調味：萊姆切塊 1 顆、白蔗糖 4 茶匙（與萊姆輕壓）｜裝飾：IBA 未列；雙份古典杯加碎冰"
      },
      {
        id: 5,
        icon: "🧂",
        title: "Margarita",
        content: "基酒：100% 龍舌蘭 50 ml｜調味：Triple Sec 20 ml、萊姆汁 15 ml｜裝飾：半邊鹽口（可選）；搖盪後濾入冰鎮雞尾酒杯"
      }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">甘蔗與龍舌蘭系：萊姆是共同的調味主角。</p></div>"
  },
  {
    component: "QuizSlide",
    componentProps: {
      slide: {
        title: "🧠 知識檢測",
        isFinalExam: false,
        passScore: 60,
        questions: [
          {
            type: "single",
            question: "Negroni 的標準材料是？",
            options: [
              "A. 琴酒、Aperol、不甜香艾酒",
              "B. 伏特加、Campari、甜紅香艾酒",
              "C. 琴酒、Campari、甜紅香艾酒",
              "D. 蘭姆、Campari、甜紅香艾酒"
            ],
            correct: 2,
            explanation: "三者等量（IBA 各 30 ml），以半片柳橙裝飾。"
          },
          {
            type: "single",
            question: "Americano 的組成是？",
            options: [
              "A. Campari、甜紅香艾酒與蘇打水",
              "B. 琴酒、Campari 與甜紅香艾酒",
              "C. Aperol、氣泡酒與蘇打水",
              "D. Campari、柳橙汁與蘇打水"
            ],
            correct: 0,
            explanation: "沒有蒸餾烈酒基酒；加琴酒就成了 Negroni。"
          },
          {
            type: "single",
            question: "Mojito 以哪一種酒為基酒？",
            options: [
              "A. 深色蘭姆",
              "B. 卡夏夏",
              "C. 皮斯可",
              "D. 白蘭姆"
            ],
            correct: 3,
            explanation: "IBA 使用古巴白蘭姆，搭配萊姆、薄荷、糖與蘇打水。"
          },
          {
            type: "single",
            question: "Caipirinha 的基酒是？",
            options: [
              "A. 龍舌蘭",
              "B. 卡夏夏",
              "C. 白蘭姆",
              "D. 皮斯可"
            ],
            correct: 1,
            explanation: "Cachaça 是巴西的甘蔗蒸餾酒；與萊姆、糖在古典杯中輕壓。"
          },
          {
            type: "single",
            question: "Margarita 的標準調味材料是？",
            options: [
              "A. 檸檬汁與糖漿",
              "B. 蔓越莓汁與柑橘香甜酒",
              "C. 萊姆汁與 Triple Sec",
              "D. 鳳梨汁與覆盆子香甜酒"
            ],
            correct: 2,
            explanation: "100% 龍舌蘭 50 ml、Triple Sec 20 ml、萊姆汁 15 ml，可選半邊鹽口。"
          },
          {
            type: "single",
            question: "Whiskey Sour 在 IBA 配方中的組成是？",
            options: [
              "A. 波本、檸檬汁、糖漿，可選少量蛋白",
              "B. 蘇格蘭威士忌、萊姆汁、蘇打水",
              "C. 黑麥威士忌、甜紅香艾酒、苦精",
              "D. 波本、薄荷、糖與水"
            ],
            correct: 0,
            explanation: "第三個是 Manhattan，第四個是 Mint Julep。"
          },
          {
            type: "single",
            question: "下列哪一款以干邑為基酒（IBA 配方）？",
            options: [
              "A. Manhattan",
              "B. Sidecar",
              "C. Daiquiri",
              "D. Moscow Mule"
            ],
            correct: 1,
            explanation: "Sidecar 是干邑、Triple Sec 與檸檬汁。"
          },
          {
            type: "single",
            question: "Pisco Sour 的組成是？",
            options: [
              "A. 琴酒、檸檬汁、糖漿、蛋白",
              "B. 皮斯可、蘇打水、薄荷",
              "C. 白蘭姆、萊姆汁、薄荷",
              "D. 皮斯可、檸檬汁、糖漿、蛋白"
            ],
            correct: 3,
            explanation: "表面滴 Amargo 苦精；秘魯傳統版常用當地小青檸而非檸檬。"
          },
          {
            type: "single",
            question: "Moscow Mule 的主要調味材料是？",
            options: [
              "A. 蘇打水",
              "B. 通寧水",
              "C. 薑汁啤酒",
              "D. 可樂"
            ],
            correct: 2,
            explanation: "伏特加 45 ml、薑汁啤酒 120 ml、萊姆汁 10 ml，以萊姆片裝飾。"
          },
          {
            type: "single",
            question: "Kir Royale 與 Kir 的差別是？",
            options: [
              "A. 以蘇打水取代白酒",
              "B. 以香檳取代白酒",
              "C. 把黑醋栗香甜酒換成柳橙香甜酒",
              "D. 加入琴酒"
            ],
            correct: 1,
            explanation: "Kir 是不甜白酒加黑醋栗香甜酒（crème de cassis）。"
          },
          {
            type: "single",
            question: "Mai Tai 配方中的杏仁糖漿叫什麼？",
            options: [
              "A. Orgeat",
              "B. Grenadine",
              "C. 簡易糖漿",
              "D. 蜂蜜糖漿"
            ],
            correct: 0,
            explanation: "IBA 配方另含橙皮酒、萊姆汁與兩種蘭姆。"
          },
          {
            type: "single",
            question: "IBA 的 Old Fashioned 做法是？",
            options: [
              "A. 雪克杯搖盪後濾入雞尾酒杯",
              "B. 加入蘇打水並以薄荷搗壓",
              "C. 以蛋白搖盪成泡沫",
              "D. 方糖加苦精與少量水搗溶，加冰與波本或黑麥威士忌後輕攪"
            ],
            correct: 3,
            explanation: "裝飾為柳橙片或橙皮，加雞尾酒櫻桃。"
          }
        ]
      }
    }
  }
]

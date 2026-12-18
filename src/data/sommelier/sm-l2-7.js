/**
 * SM-L2-7 烈酒代表品牌
 * 內容取材：CMS Introductory Sommelier Course 大綱的品牌清單；規定性內容（加拿大威士忌的熟成要求）依加拿大《食品與藥品法規》B.02.020、B.02.023、B.02.002（Justice Laws 網站，2026-12 查核）。
 * 品牌產地取自品牌／酒廠官網、Diageo Bar Academy、Difford's Guide 等；母公司與配方易變動，未逐項核對者在課文標「未核對」，且不進測驗。
 * 大綱已知筆誤：Hennessey → Hennessy、Laphroig → Laphroaig；Proper No. Twelve 為愛爾蘭威士忌，非加拿大。
 */

export const lessonContent = [
  {
    "type": "cover",
    "title": "烈酒代表品牌",
    "subtitle": "從品牌聯想到類別、產地與風格",
    "icon": "🥃",
    "background": "linear-gradient(135deg, #6B2D3C 0%, #3E1520 100%)"
  },
  {
    "title": "怎麼用品牌回答",
    "highlights": [
      {
        "id": 1,
        "icon": "🧭",
        "title": "三句話",
        "content": "說出品牌 → 類別（例如 Blended Scotch）→ 產地與一個風格特徵。CMS 大綱列出大量品牌，目標是看到名字就能歸類。"
      },
      {
        "id": 2,
        "icon": "✍️",
        "title": "拼寫",
        "content": "Hennessy（不是 Hennessey）、Laphroaig（不是 Laphroig）、Bacardi、Cîroc、Bénédictine、Kahlúa。"
      },
      {
        "id": 3,
        "icon": "⚠️",
        "title": "本課的範圍與限制",
        "content": "品牌的母公司與產地常變動，本課只寫類別、產地與風格。CMS 大綱把 Proper No. Twelve 列在加拿大威士忌一欄，但商品資料顯示它是愛爾蘭威士忌（三次蒸餾），本課歸入愛爾蘭。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">看到品牌，先想類別，再想產地。</p></div>"
  },
  {
    "title": "蘇格蘭單一麥芽：Speyside、Highland、Lowland",
    "highlights": [
      {
        "id": 1,
        "icon": "🥃",
        "title": "Speyside",
        "content": "Glenlivet、Macallan：Speyside 的代表單一麥芽品牌。The Singleton 是 Diageo 旗下的單一麥芽品牌，使用 Dufftown、Glendullan、Glen Ord 三家酒廠（Diageo 官方教育資料將其歸在 Highland，產區歸屬以官方標示為準）。"
      },
      {
        "id": 2,
        "icon": "🏔️",
        "title": "Highland",
        "content": "Glenmorangie：Highland 的代表品牌之一（酒廠在 Tain）。"
      },
      {
        "id": 3,
        "icon": "🌾",
        "title": "Lowland",
        "content": "Glenkinchie 與 Auchentoshan 是 Lowland 的代表；Auchentoshan 以三次蒸餾聞名。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">先記產區，再記酒廠。</p></div>"
  },
  {
    "title": "Islay 與調和式蘇格蘭威士忌",
    "highlights": [
      {
        "id": 1,
        "icon": "🔥",
        "title": "Islay",
        "content": "Lagavulin、Laphroaig、Ardbeg、Bowmore、Caol Ila 都在 Islay，以泥煤煙燻風格為代表（各家煙燻強度不同）。"
      },
      {
        "id": 2,
        "icon": "🧪",
        "title": "調和式（Blended）",
        "content": "Johnnie Walker、Ballantine’s、Chivas、Grant’s、The Famous Grouse、J&B、Dewar’s 都是調和式蘇格蘭威士忌，由麥芽威士忌與穀物威士忌調和而成。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">Islay＝泥煤；Blended＝麥芽加穀物。</p></div>"
  },
  {
    "title": "美國：Bourbon 與 Tennessee",
    "highlights": [
      {
        "id": 1,
        "icon": "🇺🇸",
        "title": "Bourbon",
        "content": "Jim Beam、Maker’s Mark、Wild Turkey、Bulleit、Buffalo Trace、Woodford Reserve 皆為肯塔基州的 Bourbon 品牌。"
      },
      {
        "id": 2,
        "icon": "🌳",
        "title": "Tennessee",
        "content": "Jack Daniel’s（Lynchburg）與 George Dickel 是 Tennessee whiskey；入桶前經楓木炭過濾（Lincoln County Process）。George Dickel 的品牌拼寫為 whisky（無 e）。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">Bourbon 的法規在 Level 2 的威士忌課；這裡只記品牌。</p></div>"
  },
  {
    "title": "加拿大威士忌",
    "highlights": [
      {
        "id": 1,
        "icon": "📜",
        "title": "法規重點",
        "content": "依加拿大《食品與藥品法規》，在加拿大銷售的威士忌（Bourbon 與 Tennessee 除外）須在容量不超過 700 公升的小木桶中熟成至少 3 年；年份標示只能計算小木桶的時間（整體 3 年以上者，其他容器最多可併計 6 個月）。"
      },
      {
        "id": 2,
        "icon": "🍁",
        "title": "品牌",
        "content": "Crown Royal（曼尼托巴省 Gimli）、Canadian Club（安大略省 Windsor 的 Hiram Walker 酒廠）、Pike Creek（同在 Hiram Walker 酒廠製造，以波特桶收尾；另有蘭姆桶收尾版本）。"
      },
      {
        "id": 3,
        "icon": "🌾",
        "title": "「rye」的說法",
        "content": "加拿大人常把加拿大威士忌通稱為 rye，即使穀物配方不一定以黑麥為主；Lot 40 則是 100% 黑麥配方。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">加拿大：3 年、小木桶（≤700 L）。</p></div>"
  },
  {
    "title": "愛爾蘭威士忌",
    "highlights": [
      {
        "id": 1,
        "icon": "☘️",
        "title": "品牌",
        "content": "Jameson（都柏林起家，今日主要在 Midleton 生產）、Tullamore D.E.W.（源自 Offaly 郡 Tullamore）、Bushmills（北愛爾蘭 Antrim；品牌稱 1608 年取得許可）、Proper No. Twelve（三次蒸餾）。"
      },
      {
        "id": 2,
        "icon": "🗺️",
        "title": "提醒",
        "content": "愛爾蘭威士忌的範圍是整個愛爾蘭島，含北愛爾蘭；Bushmills 因此也是愛爾蘭威士忌。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">愛爾蘭島＝南北都算。</p></div>"
  },
  {
    "title": "伏特加",
    "highlights": [
      {
        "id": 1,
        "icon": "🌽",
        "title": "美國與北歐",
        "content": "Tito’s：美國德州，以玉米為原料。Absolut：瑞典 Åhus，冬小麥。Ketel One：荷蘭 Schiedam，Nolet 家族。"
      },
      {
        "id": 2,
        "icon": "🇫🇷",
        "title": "法國與波蘭",
        "content": "Grey Goose：法國，小麥。Cîroc：法國，以葡萄為原料。Belvedere：波蘭，黑麥。"
      },
      {
        "id": 3,
        "icon": "🇷🇺",
        "title": "俄羅斯風格品牌",
        "content": "Smirnoff 與 Stolichnaya 都源自俄羅斯的品牌傳統；現今的生產地與品牌歸屬有變動，本課未逐項核對，只當作品牌辨識。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">伏特加的原料不限穀物：葡萄也可以。</p></div>"
  },
  {
    "title": "蘭姆與琴酒",
    "highlights": [
      {
        "id": 1,
        "icon": "🏝️",
        "title": "蘭姆",
        "content": "Bacardi：古巴創立，今日以波多黎各為主要產地的白蘭姆。Captain Morgan：調味（香料）蘭姆。Mount Gay：巴貝多。Myers’s：牙買加深色蘭姆。Diplomático：委內瑞拉。Gosling’s：百慕達。Havana Club：古巴。"
      },
      {
        "id": 2,
        "icon": "🌿",
        "title": "琴酒",
        "content": "Tanqueray、Beefeater：London Dry 風格代表。Bombay（Sapphire）：以蒸氣萃取植物。Hendrick’s：蘇格蘭，黃瓜與玫瑰花瓣風味。Nolet’s：荷蘭 Schiedam。Sipsmith：倫敦的小型銅壺蒸餾廠。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">蘭姆看島嶼，琴酒看植物。</p></div>"
  },
  {
    "title": "龍舌蘭與梅斯卡爾",
    "highlights": [
      {
        "id": 1,
        "icon": "🌵",
        "title": "龍舌蘭品牌",
        "content": "Don Julio、Jose Cuervo、Patrón、Herradura、Sauza 是主要品牌。系列對應：El Jimador 屬 Herradura 系、1800 屬 Cuervo 系、Hornitos 屬 Sauza 系。"
      },
      {
        "id": 2,
        "icon": "🔥",
        "title": "梅斯卡爾品牌",
        "content": "Del Maguey：Oaxaca 的 Single Village 梅斯卡爾。Wahaka：Oaxaca 梅斯卡爾。El Bozal：小型生產者的梅斯卡爾（產地細節未核對）。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">龍舌蘭看品牌系列，梅斯卡爾看村莊。</p></div>"
  },
  {
    "title": "白蘭地：Cognac 與 Armagnac",
    "highlights": [
      {
        "id": 1,
        "icon": "🍇",
        "title": "Cognac",
        "content": "Hennessy、Rémy Martin、Courvoisier、Martell 是四大 Cognac 品牌。細節見「白蘭地」課程。"
      },
      {
        "id": 2,
        "icon": "🏡",
        "title": "Armagnac",
        "content": "Larressingle：Condom 附近，酒款調和 Ténarèze 與 Bas-Armagnac 的原酒。Delord、Montal：也是 Armagnac 生產者（產地細節未核對）。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">Cognac 四大，Armagnac 三名。</p></div>"
  },
  {
    "title": "利口酒（一）：草本、堅果、水果",
    "highlights": [
      {
        "id": 1,
        "icon": "🌿",
        "title": "草本與堅果",
        "content": "Bénédictine：法國 Fécamp 的草本利口酒；B&B 是 Bénédictine 加白蘭地。Chartreuse：法國修士釀造的草本利口酒（綠色約 55%、黃色約 40%）。Drambuie、Glayva：蘇格蘭威士忌加蜂蜜與香草。Irish Mist：愛爾蘭威士忌加蜂蜜與香草。Frangelico：義大利榛果利口酒。"
      },
      {
        "id": 2,
        "icon": "🍊",
        "title": "水果",
        "content": "Triple Sec 是橙皮風味利口酒的類別名；Cointreau（法國 Angers）與 Grand Marnier（Cognac 基底加苦橙）為代表品牌。St-Germain：接骨木花。Amaretto：義大利杏仁（杏核）風味。Canton：薑味利口酒。Pimm’s：英國，以琴酒為基底。Southern Comfort：美國 New Orleans 起源的水果香料利口酒（基酒與配方歷來有變動，未核對）。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">先說基酒，再說風味。</p></div>"
  },
  {
    "title": "利口酒（二）：奶油、咖啡、茴香",
    "highlights": [
      {
        "id": 1,
        "icon": "☕",
        "title": "奶油與咖啡",
        "content": "Baileys：愛爾蘭威士忌加奶油。Kahlúa：墨西哥咖啡利口酒。Tia Maria：牙買加起源的咖啡利口酒。"
      },
      {
        "id": 2,
        "icon": "⭐",
        "title": "茴香",
        "content": "Anisette：茴芹風味利口酒的類別名。Ouzo：希臘。Sambuca：義大利。Galliano：義大利（Chieri 附近釀製），香草與茴香風味，瓶身細長。"
      }
    ],
    "content": "<div class=\"content-overview\"><p class=\"lead-text\">利口酒的三個描述點：基酒、風味、產地。</p></div>"
  },
  {
    "component": "QuizSlide",
    "componentProps": {
      "slide": {
        "title": "🧠 知識檢測",
        "isFinalExam": false,
        "passScore": 60,
        "questions": [
          {
            "type": "single",
            "question": "Laphroaig 屬於哪個蘇格蘭產區？",
            "options": [
              "A. Speyside",
              "B. Lowland",
              "C. Islay",
              "D. Campbeltown"
            ],
            "correct": 2,
            "explanation": "與 Lagavulin、Ardbeg 同在 Islay。"
          },
          {
            "type": "single",
            "question": "以三次蒸餾聞名的 Lowland 單一麥芽是？",
            "options": [
              "A. Auchentoshan",
              "B. Glenmorangie",
              "C. Macallan",
              "D. Caol Ila"
            ],
            "correct": 0,
            "explanation": "Glenkinchie 與 Auchentoshan 是 Lowland 代表。"
          },
          {
            "type": "single",
            "question": "Proper No. Twelve 是哪一類威士忌？",
            "options": [
              "A. 加拿大威士忌",
              "B. Bourbon",
              "C. 日本威士忌",
              "D. 愛爾蘭威士忌"
            ],
            "correct": 3,
            "explanation": "商品資料顯示為三次蒸餾的愛爾蘭威士忌；大綱將它列在加拿大一欄，疑為筆誤。"
          },
          {
            "type": "single",
            "question": "Jack Daniel’s 與 George Dickel 同屬哪一類？",
            "options": [
              "A. Blended Scotch",
              "B. Tennessee whiskey",
              "C. Canadian whisky",
              "D. Irish whiskey"
            ],
            "correct": 1,
            "explanation": "入桶前以楓木炭過濾。"
          },
          {
            "type": "single",
            "question": "下列哪一款伏特加以葡萄為原料？",
            "options": [
              "A. Tito’s",
              "B. Absolut",
              "C. Belvedere",
              "D. Cîroc"
            ],
            "correct": 3,
            "explanation": "Tito’s 用玉米、Absolut 用冬小麥、Belvedere 用黑麥。"
          },
          {
            "type": "single",
            "question": "Hendrick’s 琴酒以哪兩種風味聞名？",
            "options": [
              "A. 柑橘與薑",
              "B. 黃瓜與玫瑰",
              "C. 薰衣草與蜂蜜",
              "D. 杜松與肉桂"
            ],
            "correct": 1,
            "explanation": "蘇格蘭琴酒，黃瓜與玫瑰花瓣。"
          },
          {
            "type": "single",
            "question": "Ouzo 的產地是？",
            "options": [
              "A. 義大利",
              "B. 法國",
              "C. 希臘",
              "D. 西班牙"
            ],
            "correct": 2,
            "explanation": "Sambuca 與 Galliano 才是義大利。"
          },
          {
            "type": "single",
            "question": "在加拿大銷售的威士忌（Bourbon、Tennessee 除外），法規要求在小木桶（≤700 L）至少熟成多久？",
            "options": [
              "A. 3 年",
              "B. 1 年",
              "C. 5 年",
              "D. 沒有規定"
            ],
            "correct": 0,
            "explanation": "依加拿大《食品與藥品法規》B.02.023 與 B.02.002。"
          }
        ]
      }
    }
  }
]

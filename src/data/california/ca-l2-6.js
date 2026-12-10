/**
 * CA-L2-6 Capstone California Level 2 講義補充：歷史人物、山脈與河流、氣候與土壤、各品種標竿產區
 * 資料來源：Capstone California Level 2（Ch1–Ch4，© California Wine Institute）講義與學員整理的章節測驗解析。
 * 查證原則：講義內互相矛盾或與本課程其他課不一致的年份與數字（根瘤蚜在 Napa 被發現的年份 1872／1892、Mission San Gabriel 的年份 1771／1775、
 *   「1986 年約 90% 北加州葡萄園受感染」、Russian River「加州第二長河」等）在投影片註明，不出題；
 *   學員整理中標示「把握度低」或「未顯示正解」的題目（例如 Paso Robles 與 Napa 的面積倍數）不收錄。
 */

export const lessonContent = [
  {
    type: "intro",
    title: "課程導讀",
    content: "<div class=\"intro-content\"><p>這一課整理 Capstone California Level 2 講義（Ch1–Ch4）：歷史時間軸與五位重要人物、山脈與河流、氣候與土壤，以及各主要品種的標竿產區與酒廠；並加入章節測驗中出現、前面各課尚未提到的產區事實。</p><p class=\"source-note\">📌 來源：Capstone California Level 2 講義（Wine Institute 版權）。講義內年份或數字互相矛盾處，以及本課程其他課不同之處，會在投影片註明，不出題。</p></div>",
  },

  {
    title: "歷史時間軸與五位重要人物",
    content: "<div class=\"ca-l26\"><table class=\"compare-table\"><thead><tr><th>年代</th><th>事件</th></tr></thead><tbody><tr><td>1769–1826</td><td>傳教士時代：方濟會修士沿海岸建立 26 座傳教站；1769 年 Mission San Diego 種下第一座葡萄園</td></tr><tr><td>1848</td><td>Sutter’s Mill 發現黃金，引發淘金熱；Charles Krug、Jacob Schram、Jacob Beringer 等未來釀酒人隨之而來</td></tr><tr><td>1889</td><td>Cresta Blanca（1884 年份）Sauvignon Blanc 在巴黎萬國博覽會獲 Grand Prix</td></tr><tr><td>1919–1933</td><td>禁酒令（Volstead Act，第 18 修正案）；宗教與醫療用途的漏洞讓少數酒廠存活；廢止後戰後最流行的是甜型加烈酒與大瓶裝 jug wine</td></tr><tr><td>1960s–70s</td><td>新酒廠湧現，採用控溫不銹鋼槽發酵與較小的法國橡木桶；1967 年乾型酒首度在國內消費超越甜酒</td></tr><tr><td>1976</td><td>巴黎審判：Steven Spurrier 的盲飲中，法國評審選出 1973 Chateau Montelena Chardonnay 與 1973 Stag’s Leap Wine Cellars S.L.V. Cabernet Sauvignon 為最佳</td></tr><tr><td>1990s</td><td>許多舊園改種 Cabernet Sauvignon、Chardonnay、Merlot；年底 Cabernet Sauvignon 成為最廣泛種植的紅葡萄（逾 48,000 英畝）；cult wine 興起；Wine Advocate（1978）與 Wine Spectator（1979）的 100 分制影響市場</td></tr></tbody></table><p class=\"source-note\">📌 存疑不出題：講義寫根瘤蚜 1892 年在 Napa 被發現，California 101 簡報寫 1872 年；寫 1986 年新型根瘤蚜使北加州約 90% 葡萄園受感染，其他資料的說法差異很大；Mission San Gabriel 的年份也有 1771 與 1775 兩種寫法。</p><table class=\"compare-table\"><thead><tr><th>人物</th><th>生平</th><th>對加州酒業的貢獻</th></tr></thead><tbody><tr><td>George Calvert Yount（1794–1865）</td><td>1831 年來加州，後成為 Napa Valley 第一位永久定居者；Yountville 以他命名</td><td>約 1838/1839 年種下一小塊 Mission 葡萄，被視為 Napa Valley 第一座葡萄園</td></tr><tr><td>George Husmann（1827–1902）</td><td>德國移民，1850 年代定居密蘇里；1880 年代遷居加州，顧問多家 Napa 酒廠</td><td>數百萬根美洲砧木插條輸往法國，拯救法國酒業；1888 年出版 Grape Culture and Wine-Making in California；被視為當時全美葡萄栽培的首席權威</td></tr><tr><td>Charles Krug（1825–1892）</td><td>1847 年從普魯士來美；曾受 Haraszthy 與 John Patchett 的指導；1861 年在 St. Helena 北方創立酒廠</td><td>釀酒先驅，引進蘋果榨汁機用於釀酒；1882 年開設加州第一間酒廠品飲室（講義說法）</td></tr><tr><td>Charles Wetmore（1847–1927）</td><td>被稱為「加州葡萄酒產業之父」（講義說法）；1880 年促成州葡萄栽培委員會，擔任首任主席；1882 年在 Livermore Valley 創立 Cresta Blanca</td><td>赴歐洲取得 Semillon、Sauvignon Blanc 插條與來自 Chateau d’Yquem 的 Muscadelle 供酒農使用；首創葡萄進廠的三道分選</td></tr><tr><td>Isabelle Simi（1886–1981）</td><td>1904 年父親與叔叔相繼過世，18 歲接掌家族酒廠；禁酒令期間靠生產聖餐酒存活</td><td>1934 年酒廠開設品飲室並出售庫存；1950s 起轉向單一品種裝瓶；1979 年 Zelma Long 成為首席釀酒師</td></tr></tbody></table><p class=\"source-note\">📌 「第一間品飲室」有兩種說法：講義寫 Charles Krug 1882 年開設加州第一間酒廠品飲室，學員題目則以 Simi 在禁酒令廢止後（1934 年）率先開設為正解，兩者並存，本課只考 Simi 在禁酒令廢止後開設品飲室這一點。</p></div>",
  },

  {
    title: "山脈與河流",
    content: "<div class=\"ca-l26\"><ul><li>山脈對葡萄栽培有四種影響：雨影效應；山與河共同形成理想谷地；高海拔、坡地或山麓可抑制高溫；海拔每上升 100 公尺氣溫約降 0.6°C。</li></ul><table class=\"compare-table\"><thead><tr><th>山脈</th><th>位置與規模</th><th>與葡萄酒的關係</th></tr></thead><tbody><tr><td>Coast Ranges</td><td>約 644 公里，從 Humboldt County 到 Santa Barbara County；分 Northern 與 Southern</td><td>Northern 涵蓋 Mendocino、Lake、Sonoma、Napa、Solano；Southern 含 Santa Cruz Mountains 與 Santa Lucia Range</td></tr><tr><td>Mayacamas</td><td>Inner Coast Ranges 的一部，從 Clear Lake 西側往南約 80 公里</td><td>Napa Valley 的西側邊界；山區 AVA：Mount Veeder、Spring Mountain District、Diamond Mountain District</td></tr><tr><td>Vaca Mountains</td><td>位於 Napa 與 Solano County，Inner Coast Ranges 最東端</td><td>Napa Valley 的東側邊界；山區 AVA：Howell Mountain、Atlas Peak</td></tr><tr><td>Santa Cruz Mountains</td><td>舊金山半島的山脊，隔開舊金山灣與 Santa Clara Valley 同太平洋</td><td>1981 年成為 AVA</td></tr><tr><td>Sierra Nevada</td><td>南北約 640 公里；最高峰 Mount Whitney 4,421 公尺</td><td>西側是 Central Valley（占加州酒產量超過 75%）；山麓是 Sierra Foothills</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>河流</th><th>長度與路徑</th><th>與產區的關係</th></tr></thead><tbody><tr><td>Napa River</td><td>約 88 公里，發源於 Mt. St. Helena 附近，往東南流入 San Pablo Bay</td><td>提供灌溉水並降低夏季溫度；自有紀錄以來約每七年一次大洪水</td></tr><tr><td>Russian River</td><td>主段約 180 公里，源頭在 Mendocino County，往南流經 Lake Mendocino 進入 Sonoma</td><td>流經 Alexander Valley、Chalk Hill、Russian River Valley、Sonoma Coast；帶來海洋冷氣與霧，但重大冬雨年易淹水</td></tr><tr><td>Salinas River</td><td>約 282 公里，Central Coast 最長的河，往北流入 Monterey Bay</td><td>灌溉 Salinas Valley；流經 Monterey County AVA 與 San Lucas、San Antonio Valley、Arroyo Seco 等子 AVA</td></tr></tbody></table><p class=\"source-note\">📌 講義稱 Russian River 是「加州第二長河」，這個說法未經其他來源確認，本課不出題。</p></div>",
  },

  {
    title: "氣候層級與葡萄的需求",
    content: "<div class=\"ca-l26\"><table class=\"compare-table\"><thead><tr><th>層級</th><th>範圍</th></tr></thead><tbody><tr><td>Macroclimate</td><td>整個區域；加州沿海大部分地區是地中海氣候</td></tr><tr><td>Mesoclimate</td><td>特定地點，如某塊葡萄園</td></tr><tr><td>Microclimate</td><td>葡萄園內較小的區塊甚至幾行葡萄樹；海拔、地形、坡向差異可使同一塊園出現多種 microclimate</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>因素</th><th>葡萄樹的需求</th></tr></thead><tbody><tr><td>日照</td><td>生長季平均約 1,300 小時</td></tr><tr><td>土溫</td><td>至少 10°C（50°F），才能把礦物質與水分送到全株</td></tr><tr><td>氣溫</td><td>10°C–20°C；黑葡萄成熟較需溫暖（約 21°C）</td></tr><tr><td>降雨</td><td>每年 25–75 公分；加州雨量多集中在冬季，許多地區必須灌溉</td></tr><tr><td>風</td><td>持續強風會拖慢或阻礙光合作用並損傷葉片</td></tr></tbody></table><ul><li>冷涼區葡萄成熟慢，採收時糖低、酸高，成品酒精低、酸度高；暖區成熟快，糖高、酸低，酒精高、天然酸度低，補酸（酒石酸）往往是補救手段。Pinot Noir 較適合涼區；Cabernet Sauvignon 與 Merlot 在較暖產區表現最佳。</li><li>太平洋高壓：夏季北移並阻擋風暴，帶來乾燥的生長季；冬季南移，讓風暴帶來降雨。</li></ul></div>",
  },

  {
    title: "葡萄園土壤：四種成因",
    content: "<div class=\"ca-l26\"><table class=\"compare-table\"><thead><tr><th>土壤</th><th>特性</th><th>代表產區與品種</th></tr></thead><tbody><tr><td>石灰岩 Limestone</td><td>至少 50% 方解石（碳酸鈣）；偏鹼性（pH > 7）；鈣促進土壤團粒與孔隙、有助礦物質吸收；可能使酒酸度較高</td><td>加州較罕見：Mt. Harlan、Chalone（海相 Franciscan Formation）；Paso Robles 西側的 Adelaida、Willow Creek、Templeton Gap；適合 Syrah、Viognier、Marsanne、Roussanne、Grenache</td></tr><tr><td>花崗岩 Granite</td><td>侵入型火成岩，粗粒、有可見結晶；主要為石英、長石、雲母（方解石不是）；風化後氮與磷低，抑制生長、果實較小</td><td>Sierra Foothills（Amador、El Dorado；Fiddletown、Fairplay、Shenandoah Valley of California）、Temecula Valley；許多著名 Zinfandel</td></tr><tr><td>沖積土 Alluvial</td><td>由水搬運、沿水道沉積；變化大，適合多種品種</td><td>Cabernet Sauvignon、Merlot、Pinot Noir、Chardonnay</td></tr><tr><td>火山土 Volcanic</td><td>火山岩與火山灰所成；顏色多變；保水差、有機質低、肥力低</td><td>Napa、Sonoma、Lake County；適合 Cabernet Sauvignon、Merlot、Syrah、Zinfandel、Cabernet Franc</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>沖積土型態</th><th>成因與特性</th><th>代表 AVA</th></tr></thead><tbody><tr><td>沖積扇 Alluvial fan</td><td>山區溪流進入較平坦谷地時坡度改變、水流變緩，沉積物散開成扇形；分選差、排水佳，是良好園址；部分最好的 Napa Cabernet 來自沖積扇</td><td>Rutherford、Oakville、St. Helena、Arroyo Seco、Russian River Valley、Alexander Valley</td></tr><tr><td>河階 River terrace</td><td>地殼持續抬升、河流下切，舊河岸部分侵蝕而成；高於現代河道，兼具沖積土多樣性、較高海拔與較佳排水</td><td>Monterey、Santa Barbara、Sonoma County 常見</td></tr><tr><td>河床土</td><td>河川平原底層，黏土與水分較多，支持旺盛生長與高產量</td><td>—</td></tr></tbody></table><ul><li>火山岩分類：玄武岩（深色、含鐵、二氧化矽約 50%，風化成深褐色土壤；與熔岩流有關，屬細粒）、安山岩（約 60%）、流紋岩（淺色，約 75%，三者中矽含量最高）、黑曜岩（熔岩急速冷卻的火山玻璃，如 Napa 的 Glass Mountain、Lake County 的 Obsidian Ridge）、火山灰（顆粒 < 2 mm，固結後稱 tuff，如 Chalk Hill、Diamond Mountain）。</li><li>受火山土影響的 Napa Valley AVA 包括 Coombsville、Atlas Peak、Stags Leap District、Howell Mountain、Spring Mountain District、Diamond Mountain District。</li></ul></div>",
  },

  {
    title: "Chardonnay 與 Sauvignon Blanc 的標竿產區",
    content: "<div class=\"ca-l26\"><table class=\"compare-table\"><thead><tr><th>Chardonnay 產區</th><th>風格與特色</th><th>標竿酒廠</th></tr></thead><tbody><tr><td>Napa（Los Carneros、Oak Knoll、Yountville）</td><td>Los Carneros 由 Napa（40%）與 Sonoma（60%）分享，是最涼的 AVA，大量用於起泡酒；靜態酒精準、清新、柑類</td><td>Chateau Montelena、Pahlmeyer、Hyde Estate、Trefethen、Mayacamas、Stony Hill</td></tr><tr><td>Sonoma（Russian River Valley、Sonoma Coast）</td><td>Sonoma 種植最多的白葡萄；Russian River Valley 從奶油感、樹果香到 Green Valley 的較涼表現；Fort Ross-Seaview 與 Petaluma Gap 酸度活潑、有礦物感</td><td>Iron Horse、Dutton Estate、Freeman、Keller Estate、Martinelli、Hirsch</td></tr><tr><td>Monterey（含 Santa Lucia Highlands）</td><td>以鳳梨、哈密瓜為主的熱帶感；Santa Lucia Highlands 面積小但重要，仍保有鮮度</td><td>Testarossa、Mount Eden、Talbott 等（Central Coast）</td></tr><tr><td>Santa Barbara</td><td>最廣泛種植的葡萄；Sta. Rita Hills 涼爽，帶海水氣息與近乎鹹感；Santa Maria Valley 是加州最涼的產區之一（Winkler Region 1），以 Bien Nacido 為代表</td><td>Au Bon Climat、Brewer-Clifton、Dierberg、Chanin</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>Sauvignon Blanc 產區</th><th>風格與特色</th><th>標竿酒廠</th></tr></thead><tbody><tr><td>Napa</td><td>占加州 Sauvignon Blanc 的 18%；Yountville、Rutherford、Oakville、St. Helena 中南部與谷底表現最佳；白桃、葡萄柚與蜜瓜</td><td>Heitz Cellar、Spottswoode、Lail、Honig</td></tr><tr><td>Sonoma</td><td>Dry Creek Valley 是全州標竿；Alexander Valley 常用橡木陳年而更豐厚；Russian River Valley 越往 Healdsburg 越豐厚</td><td>Merry Edwards、Ferrari-Carano、Dry Creek Vineyards、Peter Michael</td></tr><tr><td>Lake County</td><td>果味明顯、柑類風味較大膽；超過 800 公頃種植多集中在 Kelseyville 附近的 Big Valley</td><td>—</td></tr><tr><td>Monterey County</td><td>1970 年代初 Doug Meador 在 Arroyo Seco 的 Ventana Vineyards 種下 Sauvignon Blanc；Arroyo Seco 有香氣特別濃的 Sauvignon Musqué 選殖系</td><td>Morgan、Brander 等（Central Coast）</td></tr><tr><td>Santa Barbara</td><td>具紐西蘭式的熱帶感但青草感較不極端；Happy Canyon 較內陸、晝夜溫差大，熱帶果香豐富並有礦物感</td><td>—</td></tr></tbody></table></div>",
  },

  {
    title: "Cabernet Sauvignon 與 Pinot Noir 的標竿產區",
    content: "<div class=\"ca-l26\"><table class=\"compare-table\"><thead><tr><th>Cabernet 產區</th><th>風格與特色</th></tr></thead><tbody><tr><td>Napa 谷底（Yountville、Oakville、Rutherford、Calistoga、Stags Leap、Coombsville）</td><td>只占全州產量約 4%，卻撐起加州的品質聲譽；酒體相對豐滿、精緻；黑莓、藍莓、熟李、甘草、薄荷；單寧不如山區濃烈</td></tr><tr><td>Napa 山區（Mount Veeder、Spring Mountain、Diamond Mountain、Howell Mountain、Chiles Valley、Atlas Peak）</td><td>山坡崩積土使酒更瘦、酸度如細劍；單寧有力、需費心馴服；濃縮、果味爆發，偏粗獷且礦物感更強</td></tr><tr><td>Sonoma 谷底與山區</td><td>谷底（Sonoma Valley、Alexander Valley、Dry Creek Valley）豐厚優雅、單寧較柔，草本帶歐洲色彩；山區（Sonoma Mountain、Moon Mountain、Rockpile、Knights Valley）果粒小、皮厚、偏嚴謹，帶鹹香與草本</td></tr><tr><td>Paso Robles</td><td>約一半種 Cabernet Sauvignon；明亮、天然酸度較高、單寧較馴順；黑醋栗、茶葉、深色香料與雪松</td></tr><tr><td>Lodi</td><td>種植面積次於 Napa Valley 與 Paso Robles 居第三，壓磨量居第一；內陸較暖而更圓潤、果味更重；Borden Ranch AVA 最佳</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>Pinot Noir 產區</th><th>風格與特色</th></tr></thead><tbody><tr><td>Sonoma：Russian River Valley</td><td>Sonoma 最主要的黑葡萄，種植超過 5,260 公頃；較涼區有茶、深色黑果、香料、結構；較暖區豐厚大膽，有可樂櫻桃與森林地面</td></tr><tr><td>Sonoma：Fort Ross-Seaview、Petaluma Gap</td><td>Fort Ross-Seaview 礦物感始終突出、單寧聚焦；Petaluma Gap 風大、酸度保持高，深沉、結構密，仍有細致花香</td></tr><tr><td>Monterey 與 Santa Lucia Highlands</td><td>Monterey：黑櫻桃、大黃、深色荊棘果；Santa Lucia Highlands 北端更明亮、紅果高，往南轉深</td></tr><tr><td>Mount Harlan 與 Chalone</td><td>Mount Harlan 位於 San Benito County，僅有 Calera 一家酒廠，土壤含石灰岩；Chalone 的石灰與花崗岩土壤限制產量</td></tr><tr><td>Santa Barbara County</td><td>種植面積加州第三（次於 Sonoma 與 Monterey）；Sta. Rita Hills 優雅、結構感強，有紅櫻桃、礦物感與鹹感；Santa Maria Valley 較辣，有紅黑覆盆莓與大地</td></tr></tbody></table></div>",
  },

  {
    title: "Zinfandel、Merlot、Syrah 的標竿產區",
    content: "<div class=\"ca-l26\"><table class=\"compare-table\"><thead><tr><th>Zinfandel</th><th>特色</th></tr></thead><tbody><tr><td>Napa 谷底／山區</td><td>谷底：深色漿果與胡椒辣香、酸度平衡；山區：結構強、單寧粗糙、強度高，Howell Mountain 豐厚濃縮</td></tr><tr><td>Sonoma</td><td>Alexander Valley 占加州 Zinfandel 的 12%，Geyserville 是著名老園（Ridge）；Dry Creek Valley 多塊老藤；Rockpile 優雅、紅果與高酸；Moon Mountain 有 1880 年代種下的 Monte Rosso</td></tr><tr><td>Sierra Foothills、Lodi、Paso Robles、Mendocino</td><td>Sierra Foothills 的藤齡可追溯到淘金熱；Lodi 多為 19 世紀末起的自根藤；Paso Robles 有大量老藤（如 Dusi Vineyard）；Potter Valley（Mendocino）有加州最古老的一些 Zinfandel 藤</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>品種／產區</th><th>特色</th></tr></thead><tbody><tr><td>Merlot：Napa 谷底</td><td>年輕時比 Cabernet 更易親近；黑莓、藍莓、熟李、薄荷；結構紮實但單寧不如山區濃烈；標竿：Duckhorn、Swanson、Pride、Newton</td></tr><tr><td>Merlot：Sonoma、Paso Robles、Carmel Valley</td><td>Sonoma 是種植第三多的黑葡萄；Paso Robles 的 Merlot 是種植第二多的品種；Carmel Valley 不受 Monterey 冷洋霧影響，適合波爾多式紅酒</td></tr><tr><td>Syrah：Sonoma、Santa Cruz Mountains、Monterey</td><td>Sonoma 的 Fort Ross-Seaview 與 West Sonoma Coast 為涼氣候，果粒小、單寧強，有 Kalamata 橄欖與黑胡椒；Santa Cruz Mountains 高海拔、結構如雕刻；Monterey 海拔越低越豐滿，Santa Lucia Highlands 有研磨黑胡椒與煙熏肉</td></tr><tr><td>Syrah：Paso Robles 與 Santa Barbara</td><td>Gary Eberle 在 1970 年代中期於 Paso Robles 引進 Chapoutier 插條；Paso Robles 的 Syrah 色澤深紫；Ballard Canyon 晝夜溫差大、較明亮；Happy Canyon 是 Santa Barbara 最暖的子產區；Santa Maria Valley 是最涼之一，呈北隆河式胡椒調</td></tr></tbody></table><h3>章節測驗中的其他產區事實</h3><ul><li>Lodi：葡萄種植可追溯到 1850 年代；Delta Breeze（冷涼海風穿過 Sacramento–San Joaquin 三角洲）使氣候類似 Napa 北端；Lodi Rules 是美國第一個第三方永續葡萄種植認證（2005）；標示 Lodi 次產區時酒標上須同時標示 “Lodi”。Clarksburg 以 Chenin Blanc 聞名。</li><li>Monterey：Gabilan 與 Santa Lucia 山脈夾出 Salinas Valley；Santa Lucia Highlands 俯瞰 Salinas River Valley；Arroyo Seco 是西班牙語「乾涸的河床」，圓形河卵石被稱為 “Greenfield Potatoes”。Carmel Valley 因 Santa Lucia 山脈的海拔而較涼。</li><li>其他：Dry Creek Valley 是 Sonoma 的 Sauvignon Blanc 標竿；Red Hills of Lake County 是火山土（含黑曜岩）Cabernet 產區；Fiddletown 屬 Sierra Foothills；Temecula Valley 以花崗岩砂質土聞名；Adelaida District 以石灰岩土聞名；Livermore Valley 屬 Central Coast AVA；Anderson Valley 以氣泡酒與 Pinot Noir 聞名。</li><li>酒廠與選殖系：Wente Vineyards（1883）是美國持續經營最久的家族酒廠，Wente Clone 是 Chardonnay；Calera Clone 是 Pinot Noir；Kendall-Jackson Vintner’s Reserve Chardonnay 1982 年首批酒的果實來自 Lake County；Duckhorn 以 Merlot 為旗艦，Three Palms Vineyard 以 Merlot 聞名；Ridge 的 Monte Bello 在 Santa Cruz Mountains。</li></ul></div>",
  },

  {
    component: 'QuizSlide',
    componentProps: {
      slide: {
        title: "🧠 知識檢測",
        isFinalExam: false,
        passScore: 70,
        questions: [
          {
            type: "single",
            question: "誰被視為當時全美葡萄栽培的首席權威，並提出把歐洲種嫁接在美洲砧木上？",
            options: ["A. Agoston Haraszthy", "B. George Husmann", "C. Charles Krug", "D. Charles Wetmore"],
            correct: 1,
            explanation: "Husmann 的美洲砧木插條輸往法國，拯救了法國酒業。Haraszthy 是引進歐洲品種的「加州葡萄酒之父」。",
          },
          {
            type: "single",
            question: "禁酒令廢止後，Simi 率先在加州做了什麼？",
            options: ["A. 聘請顧問釀酒師", "B. 開設酒廠品飲室對外銷售", "C. 建立郵寄名單", "D. 在酒廠外開設零售店"],
            correct: 1,
            explanation: "Simi 在 1934 年開設品飲室；Isabelle Simi 在禁酒令期間靠聖餐酒讓酒廠存活。",
          },
          {
            type: "single",
            question: "Napa Valley 的西側與東側邊界山脈分別是？",
            options: ["A. Vaca（西）與 Mayacamas（東）", "B. Santa Lucia（西）與 Gabilan（東）", "C. Mayacamas（西）與 Vaca（東）", "D. Sierra Nevada（東）與 Coast Ranges（西）"],
            correct: 2,
            explanation: "Mayacamas 有 Mount Veeder 等山區 AVA；Vaca 有 Howell Mountain 與 Atlas Peak。",
          },
          {
            type: "single",
            question: "海拔每上升 100 公尺，氣溫大約下降多少？",
            options: ["A. 約 0.6°C", "B. 約 3°C", "C. 約 6°C", "D. 幾乎不變"],
            correct: 0,
            explanation: "每 1,000 英尺約 3.6°F；這是高海拔能減緩成熟、保存酸度的原因之一。",
          },
          {
            type: "single",
            question: "土壤約需達到多少溫度，葡萄樹才能把礦物質與水分送到全株？",
            options: ["A. 5°C（40°F）", "B. 7°C（45°F）", "C. 12°C（55°F）", "D. 10°C（50°F）"],
            correct: 3,
            explanation: "這是春季萌芽前後的重要門檻。",
          },
          {
            type: "single",
            question: "涼區與暖區的葡萄相比，暖區通常會？",
            options: ["A. 糖低、酸高、酒精低", "B. 糖高、天然酸度低、酒精高", "C. 糖高、酸度高", "D. 單寧消失"],
            correct: 1,
            explanation: "暖區補酸（酒石酸）是常見的補救手段。",
          },
          {
            type: "single",
            question: "下列哪一種礦物「不是」花崗岩的主要成分？",
            options: ["A. 石英", "B. 方解石", "C. 長石", "D. 雲母"],
            correct: 1,
            explanation: "方解石（碳酸鈣）是石灰岩的主要成分。",
          },
          {
            type: "single",
            question: "Alluvial fan（沖積扇）通常出現在哪裡？",
            options: ["A. 河口處", "B. 河階之下", "C. 山區溪流進入較平坦谷地之處", "D. 河川的氾濫平原內"],
            correct: 2,
            explanation: "水流變緩、沉積物散開成扇形；Napa 的 Rutherford、Oakville 一帶有許多沖積扇。",
          },
          {
            type: "single",
            question: "下列三種火成岩中，二氧化矽含量最高的是？",
            options: ["A. 玄武岩", "B. 流紋岩", "C. 安山岩", "D. 以上相同"],
            correct: 1,
            explanation: "玄武岩約 50%、安山岩約 60%、流紋岩約 75%。",
          },
          {
            type: "single",
            question: "哪一個 AVA 分別以 Calera 為唯一酒廠、並含有石灰岩土壤？",
            options: ["A. Chalone", "B. Arroyo Seco", "C. Mount Harlan", "D. Santa Lucia Highlands"],
            correct: 2,
            explanation: "Mount Harlan 位於 San Benito County；Chalone 的土壤是石灰岩與花崗岩。",
          },
          {
            type: "single",
            question: "Los Carneros 的葡萄由哪兩郡分享，並且是 Napa 最涼的 AVA？",
            options: ["A. Napa 與 Sonoma", "B. Napa 與 Lake", "C. Sonoma 與 Marin", "D. Napa 與 Solano"],
            correct: 0,
            explanation: "占比約 Napa 40%、Sonoma 60%；緊鄰 San Pablo Bay，大量用於起泡酒。",
          },
          {
            type: "single",
            question: "Sierra Foothills 的 Zinfandel 老藤與哪段歷史最相關？",
            options: ["A. 1976 年巴黎審判", "B. 1848 年淘金熱", "C. 1919 年禁酒令", "D. 2004 年電影 Sideways"],
            correct: 1,
            explanation: "Amador、El Dorado 一帶的藤齡可追溯到淘金熱。",
          },
          {
            type: "single",
            question: "Lodi 的 Delta Breeze 指的是什麼？",
            options: ["A. 穿過 Sacramento–San Joaquin 三角洲吹來的冷涼海風", "B. 從 Sierra Nevada 吹下的熱風", "C. 冬季的暴雨", "D. Napa 的晨霧"],
            correct: 0,
            explanation: "使夜間降溫、氣候類似 Napa 北端，有利保留酸度。",
          },
          {
            type: "single",
            question: "Doug Meador 在 1970 年代初於哪個郡的 Arroyo Seco 種下 Sauvignon Blanc？",
            options: ["A. Santa Barbara", "B. Mendocino", "C. Monterey", "D. Solano"],
            correct: 2,
            explanation: "Arroyo Seco 以香氣濃郁的 Sauvignon Musqué 選殖系聞名。",
          },
        ]
      }
    }
  }
]

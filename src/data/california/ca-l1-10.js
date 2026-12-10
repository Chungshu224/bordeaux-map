/**
 * CA-L1-10 Capstone California Level 1 講義補充：栽培、釀造、陳年、法規與酒標、歷史酒廠、年份與關鍵統計
 * 資料來源：Capstone California Introductory Level 1（Ch5–Ch11，© California Wine Institute）講義與學員整理的期末題目解析。
 * 查證原則：講義內互相矛盾、與本課程其他課不一致、或明顯有誤的數字／年份（AVA 總數、各酒廠的面積換算、Mondavi Fumé Blanc 年份、
 *   「最老營運酒廠」的說法、根瘤蚜年份）一律在投影片註明，不出題。聯邦稅率金額、土壤團粒尺寸等僅見於學員整理筆記、講義未列者不收錄。
 */

export const lessonContent = [
  {
    type: "intro",
    title: "課程導讀",
    content: "<div class=\"intro-content\"><p>這一課整理 Capstone California Level 1 講義（Ch5–Ch11）中，前面各課尚未涵蓋的內容：葡萄栽培與成熟條件、釀造流程、橡木與陳年、聯邦與州的法規和酒標用語、五家歷史酒廠、年份概念與產業統計。</p><h3>學習重點</h3><ul><li>風土的三個基本需求：日照、熱量、水</li><li>紅酒帶皮發酵、白酒先壓榨；容器決定二、三級風味</li><li>TTB 管定義與生產，各州管銷售；AVA 只劃地理界線</li><li>加州占美國 80% 以上的產量，但只出口約 1.4%</li></ul><p class=\"source-note\">📌 來源：Capstone California Level 1 講義（Wine Institute 版權）。講義之間數字不一致處會在投影片中並列說明。</p></div>",
  },

  {
    title: "葡萄栽培：緯度、品種類型與成熟條件",
    content: "<div class=\"ca-l110\"><h3>緯度與三大類葡萄</h3><p>全球多數葡萄栽培集中在南北半球緯度 30°–50° 之間；加州位於北緯 32°–42°，是栽培歐洲品種的理想範圍。</p><table class=\"compare-table\"><thead><tr><th>類型</th><th>說明</th><th>例子</th></tr></thead><tbody><tr><td>Vitis vinifera 歐洲種</td><td>起源於地中海盆地，全球栽種最廣；加州絕大多數葡萄屬此類</td><td>Chardonnay、Sauvignon Blanc、Cabernet Sauvignon、Zinfandel</td></tr><tr><td>北美原生種</td><td>主要作為砧木，嫁接歐洲種；對根瘤蚜有抗性</td><td>Vitis riparia、Vitis rupestris、Vitis labrusca</td></tr><tr><td>雜交種</td><td>歐洲種與北美原生種雜交；加州多用於鮮食，少用於釀酒</td><td>—</td></tr></tbody></table><h3>根瘤蚜與葡萄樹構造</h3><ul><li>根瘤蚜是微小蚜蟲，從根部侵入吸食汁液並在葉背孵育；原產北美，所以北美原生種演化出抗性。1800 年代後期橫掃歐洲葡萄園。</li><li>解法是把歐洲種嫁接在抗性砧木上；嫁接點（graft union）是樹幹上砧木與歐洲種接合的膨大處。雜交種原本為對抗它而培育，事實證明並不成功。</li><li>根：吸水吸肥、固定樹體；樹幹：支撐；主蔓（cordon）：每季新梢由此生長；樹冠（canopy）：行光合作用，葡萄串在此結成。</li></ul><h3>成熟三要素與風土</h3><table class=\"compare-table\"><thead><tr><th>要素</th><th>重點</th></tr></thead><tbody><tr><td>日照 Sunlight</td><td>以生長季日照時數衡量；越靠近兩極日照越長，對冷涼產區的成熟很關鍵</td></tr><tr><td>熱量 Heat</td><td>以積溫（degree days）衡量；受海拔、緯度、坡向、土壤、水體、風、霧與雲量影響</td></tr><tr><td>水 Water</td><td>過多使果粒膨大、酒被稀釋；過少使葡萄樹停止運作（shutdown）</td></tr></tbody></table><ul><li>冷涼產區（如 Carneros）偏早熟品種：Pinot Noir、Chardonnay、Syrah；溫暖產區（如 Temecula）偏晚熟品種：Zinfandel、Cabernet Sauvignon。</li><li>土壤：多石土壤反射陽光；顆粒越大越溫暖；黏土保水較多；土溫至少約 10°C（50°F），葡萄樹才能把礦物質與水分送到全株。</li><li>產量：低產量傾向產出更濃縮、耐陳年的酒；貧瘠淺薄的土壤產量低，肥沃土壤產量高、酒通常較清淡。</li></ul><table class=\"compare-table\"><thead><tr><th>地形與氣象</th><th>重點</th></tr></thead><tbody><tr><td>坡度 Slope</td><td>越陡排水越好；坡頂土薄貧瘠，坡底較肥沃</td></tr><tr><td>坡向 Aspect</td><td>朝向赤道的斜坡捕捉更多陽光；較溫暖的地區，背向赤道的北向坡可能較有利</td></tr><tr><td>海拔 Elevation</td><td>使整體溫度降低並加大日夜溫差，高海拔可減緩成熟、保存酸度</td></tr><tr><td>雨與霧 Rain and fog</td><td>雨太多造成高產量、稀釋與黴病；太少則產量極低、樹體停擺；晨霧在炎熱氣候中減緩成熟</td></tr><tr><td>水體 Bodies of water</td><td>調節溫度、帶來冷卻、促成晨霧；海岸山脈的缺口與靠海都帶來直接降溫</td></tr><tr><td>風 Wind</td><td>多半有益：雨後吹乾葡萄園、生長季降溫（如 Delta Breeze）、防止冷空氣沉積成夜間霜害</td></tr></tbody></table></div>",
  },

  {
    title: "釀造流程與葡萄樹的一年",
    content: "<div class=\"ca-l110\"><p>Viticulture 是種葡萄，viniculture 是把葡萄做成酒；葡萄一抵達酒廠，控制權就從種植者交給釀酒師。</p><table class=\"compare-table\"><thead><tr><th>順序</th><th>白酒</th><th>紅酒</th></tr></thead><tbody><tr><td>1</td><td>採收</td><td>採收</td></tr><tr><td>2</td><td>破碎</td><td>破碎</td></tr><tr><td>3</td><td>壓榨</td><td>發酵</td></tr><tr><td>4</td><td>發酵</td><td>壓榨</td></tr><tr><td>5</td><td>熟成</td><td>熟成</td></tr><tr><td>6</td><td>裝瓶</td><td>裝瓶</td></tr></tbody></table><ul><li>葡萄組成：種子與梗含單寧；果皮含色素與單寧；果肉是汁液。</li><li>破碎用去梗破碎機輕輕壓破，或整串直接進壓榨機；壓榨最常用籃式壓榨機或氣壓式壓榨機。</li><li>紅酒必須帶皮發酵（浸皮 maceration）以萃取顏色與單寧；白酒不需要，所以發酵前先壓榨。</li><li>裝瓶是釀酒流程的完成，可能包括澄清（fining）與過濾（filtering）。</li></ul><h3>葡萄樹的一年與年份風險</h3><table class=\"compare-table\"><thead><tr><th>階段</th><th>發生什麼事</th><th>風險</th></tr></thead><tbody><tr><td>萌芽 Budbreak</td><td>初春葡萄芽發育（加州約 3–4 月）</td><td>脆弱，霜害可造成大傷害</td></tr><tr><td>開花 Flowering</td><td>萌芽後數週到約三個月；花帽脫落、授粉</td><td>冰雹、大雨、風會毀掉果實或使成熟不均；濕氣多易發霉</td></tr><tr><td>著色 Veraison</td><td>果粒變軟、轉色，糖分累積；是採收將近的第一個訊號</td><td>極端高溫造成樹體壓力與果實萎縮；極端降雨稀釋糖分與風味</td></tr><tr><td>採收 Harvest</td><td>加州在夏末到初秋；時機取決於風味成熟、糖酸度與枝梢木質化（lignification）</td><td>薄皮品種（如 Pinot Noir）更受惡劣天氣影響；野火與煙害日益成為風險</td></tr></tbody></table><p class=\"source-note\">📌 開花時間：講義寫萌芽後約 6–13 週，不同整理筆記寫 6–12 週，本課不出題。</p></div>",
  },

  {
    title: "陳年容器、橡木與風味",
    content: "<div class=\"ca-l110\"><table class=\"compare-table\"><thead><tr><th>容器</th><th>對風味的影響</th><th>常見用途</th></tr></thead><tbody><tr><td>不銹鋼槽</td><td>中性、不影響風味；無氧氣交換</td><td>花香型白酒（Moscato）、粉紅酒、清新果香的平價 Merlot；容易清潔、溫控有效率</td></tr><tr><td>水泥槽／水泥蛋</td><td>相對中性；天然保持恆溫</td><td>不要橡木風味或重視保留香氣的酒</td></tr><tr><td>橡木桶</td><td>增添複雜橡木風味；促進氧化</td><td>目的：緩慢氧化（柔和、整合）與增添風味；成本高、壽命有限</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>橡木桶規格</th><th>容量</th><th>備註</th></tr></thead><tbody><tr><td>Bordelaise</td><td>225 公升</td><td>最常見規格</td></tr><tr><td>Burgundian</td><td>228 公升</td><td>最常見規格</td></tr><tr><td>Puncheon</td><td>500 公升</td><td>大型規格，減少橡木風味、減緩氧化</td></tr><tr><td>Foudre</td><td>2,000–12,000 公升</td><td>大型規格，減少橡木風味、減緩氧化</td></tr></tbody></table><ul><li>橡木主要來自美國與法國：美國用白橡（Quercus alba），產地包括 Missouri；法國與歐洲用 Quercus robur 與 Quercus petraea。法國橡木紋理較細密、影響較細膩；香草與椰子較屬美國橡木特徵。加州生產者並非只用美國橡木。</li><li>新桶貢獻最多風味：奶油糖、丁香與豆蔻等烘焙香料、烘烤（toast）、椰子、咖啡、香草；輕烘烤帶較細膩的烘焙與堅果味，重烘烤帶咖啡、丁香與較強烈風味。</li><li>橡木桶的部位包括桶板（stave）、桶底（head）、桶口（bung hole）、桶沿（chime）；成本較低的做法有橡木板、橡木片、橡木粉或精華。</li></ul><h3>為何陳年：一、二、三級風味</h3><table class=\"compare-table\"><thead><tr><th>類別</th><th>來源</th><th>例子</th></tr></thead><tbody><tr><td>一級</td><td>葡萄本身</td><td>水果、草本、蔬菜、花香</td></tr><tr><td>二級</td><td>釀酒技術或陳年容器</td><td>香草、奶油、烘烤</td></tr><tr><td>三級</td><td>瓶中陳年的時間</td><td>果乾、堅果、蜜</td></tr></tbody></table><ul><li>單寧只存在於紅酒（來自果皮、種子與梗）；酸度在紅白酒都有。氧氣能柔和粗糙的單寧與緊縮的酸度，過多則可能像醋。</li><li>三種陳年場域：中性槽（保留一級香氣）、橡木桶（二級風味與氧化風味）、瓶中（上市前，三級風味浮現）。釀酒師常混用不同桶齡、木材或容器，例如 50% 新桶＋50% 兩年舊桶，或 60% 不銹鋼＋40% 大型 foudre。</li><li>顏色：白酒由透明或淡黃轉金黃、琥珀；紅酒由紫色或寶石紅轉石榴紅，再轉茶褐（tawny）。</li></ul></div>",
  },

  {
    title: "加州葡萄酒法規與酒標",
    content: "<div class=\"ca-l110\"><table class=\"compare-table\"><thead><tr><th>層級</th><th>規範內容</th></tr></thead><tbody><tr><td>聯邦</td><td>主管機關為 TTB（Alcohol and Tobacco Tax and Trade Bureau）；管轄葡萄酒的定義與生產，決定哪些產品算是葡萄酒；並依酒精度與是否起泡課徵聯邦消費稅</td></tr><tr><td>州</td><td>各州規範境內的銷售與分銷（1933 年廢除禁酒令後如此），包括核發執照；州政府不能作為葡萄酒的生產商</td></tr></tbody></table><ul><li>法定定義：葡萄酒是 100% 葡萄汁發酵的酒精飲料，不得混入其他水果汁；可用烈酒強化或加入草藥等調香（如苦艾酒），但基底必須是發酵葡萄汁。其他水果發酵汁必須在 wine 前加水果名（如 mulberry wine）。</li><li>酒精度必須標示，範圍 7–24%，寫成 “Alcohol by Volume” 或使用 “alc.” 與 “vol.”；7–14% 可用 “table wine” 取代數字，14% 以下也可標示範圍；誤差容許：14% 以下 ±1.5%，14% 以上 ±1%。學員筆記指出縮寫 “ABV” 不在核准寫法內。</li><li>聯邦消費稅依酒精度（佐餐酒 14% 以下 → 甘酒 14% 以上）與是否起泡計算，起泡酒稅率最高；與酒的價格無關。</li><li>銷售系統：三層制（生產者／供應商 → 批發分銷商 → 零售商或餐廳 → 消費者；消費者不屬於三層之一）；直銷消費者 DTC（Direct To Consumer）繞過第二、三層，近年越來越普及；17 個「管制州」由州政府擔任唯一分銷者，其中 13 個還擁有自己的酒類商店。</li></ul><h3>酒標上的比例與用語</h3><table class=\"compare-table\"><thead><tr><th>標示</th><th>規則</th></tr></thead><tbody><tr><td>品種</td><td>至少 75% 為該品種</td></tr><tr><td>產地</td><td>California = 100%；County = 75%；AVA = 85%</td></tr><tr><td>葡萄園</td><td>95% 來自該葡萄園</td></tr><tr><td>年份</td><td>州或郡：至少 85% 為該年份；AVA：95%</td></tr></tbody></table><table class=\"compare-table\"><thead><tr><th>標籤用語</th><th>意義</th></tr></thead><tbody><tr><td>Estate Bottled</td><td>生產者擁有葡萄園，且葡萄園位於特定 AVA 內；在酒廠內連續完成破碎、發酵、陳年與裝瓶</td></tr><tr><td>Grown, Produced and Bottled By</td><td>生產者自己種了全部葡萄，但葡萄園可能位於酒廠以外的另一個 AVA</td></tr><tr><td>Produced and Bottled By</td><td>生產者自己發酵了 75% 以上的葡萄</td></tr><tr><td>Made and Bottled By</td><td>生產者至少發酵了 10%</td></tr><tr><td>Cellared／Selected and Bottled By</td><td>生產者發酵不到 10%</td></tr><tr><td>Vinted and Bottled By</td><td>生產者購買其他地方釀的酒並調配，或讓酒在自己的酒窖存放一段時間</td></tr></tbody></table><p class=\"source-note\">📌 說明：Capstone 把 California 標示為 100%、County 為 75% 以符合加州規定；聯邦規定不同，考試請依題目所指的來源。品種名稱是通用名稱，不能註冊成品牌；Sonoma 這類產地名是受法律保護的用語，而 Reserve、Old Vines 等沒有統一的法律定義（見學員整理筆記）。</p></div>",
  },

  {
    title: "AVA 補充事實與五家歷史酒廠",
    content: "<div class=\"ca-l110\"><ul><li>第一個 AVA 是 1980 年的密蘇里州 Augusta；第二個是 1981 年的 Napa Valley。2002 年起由 TTB 負責審核 AVA 申請。申請須證明該區以此名稱為人所知、說明邊界與獨特性，並附 USGS 地圖。</li><li>巢狀層級：Oakville → Napa Valley → North Coast → California。North Coast AVA 涵蓋 Napa、Sonoma、Mendocino、Lake、Marin、Solano 六個郡。Howell Mountain（1983）是 Napa Valley 第一個巢狀 AVA。酒廠常用最具體的 AVA。</li><li>Los Carneros 橫跨 Napa 與 Sonoma；Cole Ranch（Mendocino）是全美最小的 AVA；Paso Robles 源自西班牙語 “Pass of the Oaks”；Petaluma Gap 讓太平洋冷空氣東流。Tehachapi Mountains 是加州最新的 AVA（2020 年 11 月）。</li></ul><p class=\"source-note\">📌 AVA 數量：講義寫「2022 年 8 月加州 147 個、全美 267 個」，與課程其他課的數字不同；各來源截止日不同，本課不出題。</p><table class=\"compare-table\"><thead><tr><th>酒廠</th><th>關鍵人物與年份</th><th>重點</th></tr></thead><tbody><tr><td>Beringer</td><td>Jacob 與 Frederick Beringer；1875 年買地、1934 年起 Napa 首家公開導覽</td><td>Private Reserve Cabernet 與 White Zinfandel 並存；Rhine House；1971 年被 Nestlé 收購</td></tr><tr><td>Buena Vista</td><td>Count Agoston Haraszthy；1856/57 年落腳 Sonoma</td><td>有「加州葡萄酒之父」之稱；1860 年其子 Arpad 赴歐洲帶回約 300 個品種</td></tr><tr><td>Chateau Montelena</td><td>Alfred Tubbs 1880 年代興建；1972 年 Barrett 家族買下</td><td>1973 Chardonnay（釀酒師 Mike Grgich）在 1976 年巴黎盲飲勝出；莊園 Cabernet 以平衡見長</td></tr><tr><td>E. & J. Gallo</td><td>Ernest 與 Julio Gallo；1933 年創立</td><td>以平價不低品質、大量生產著稱；率先採用無菌裝瓶系統；後來收購多個高級品牌</td></tr><tr><td>Robert Mondavi Winery</td><td>Robert Mondavi；1966 年創立於 Oakville</td><td>禁酒令後 Napa 第一座新建酒廠；1980 年與 Baron Philippe de Rothschild 合作推出 Opus One</td></tr></tbody></table><p class=\"source-note\">📌 講義說 Beringer 是 Napa「持續營運最久」的酒廠，另一份講義說 Charles Krug 是 Napa「現存最古老的營運酒廠」；兩種說法並存，本課不出題。講義寫 Mondavi 命名 Fumé Blanc 為 1986 年，與 California 101 簡報的 1968 年不一致，亦不出題。Wente Vineyards（1883）在學員題目中被稱為美國持續經營最久的家族酒廠。</p></div>",
  },

  {
    title: "年份概念與關鍵統計",
    content: "<div class=\"ca-l110\"><ul><li>年份（vintage）是葡萄生長與採收的曆年，反映該年天氣：霜害、冰凍、冰雹、雨、野火與煙害。年度生長季通常 150–190 天。</li><li>天候不佳時釀酒師常被迫在未完全成熟前採收；熱浪或大雨可能使採收提前（未成熟）或延後（過熟）。未熟的酒生澀、尖銳、單寧粗硬；過熟的酒果味濃烈但缺乏細緻度。</li><li>陳年潛力：乾年出的厚皮紅葡萄比濕年更容易陳年；冷年的白酒可能需要更長的瓶中時間來馴服高酸；溫暖均勻的天氣帶來較柔的單寧，讓加州許多厚實紅酒相對早就適飲；高海拔葡萄園的酒更有結構與濃縮度，需要更多時間展現。</li></ul><table class=\"compare-table\"><thead><tr><th>指標</th><th>講義數值</th></tr></thead><tbody><tr><td>占美國國土</td><td>約 4.3%</td></tr><tr><td>占美國葡萄酒產量</td><td>超過 80%；年產量超過 23 億公升（逾 2.5 億箱）</td></tr><tr><td>若視為國家的全球排名</td><td>第 4 名，次於義大利、法國、西班牙，高於阿根廷、智利、澳洲</td></tr><tr><td>酒款組成</td><td>46% 紅酒、44% 白酒、10% 粉紅酒</td></tr><tr><td>出口</td><td>只出口總產量的約 1.4%，仍有成長空間</td></tr><tr><td>美國銷量最高的品種／酒款</td><td>Chardonnay、Cabernet Sauvignon、Red Blends、Pinot Grigio/Gris、Pinot Noir</td></tr></tbody></table><p class=\"source-note\">📌 數字提醒：講義列出 2019 年葡萄種植面積 257,000 公頃、酒廠 4,500 家、全美 786,000 個職位等，另有加州自銷占全美銷售 16% 等數字；各數字年份與來源口徑不一，本課只出題上表的觀念性數字。「美國最受歡迎的葡萄酒類別」在不同整理筆記中答案不同（Chardonnay 或佐餐酒），請依題目所指。</p></div>",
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
            question: "全球多數葡萄栽培集中在哪個緯度帶？",
            options: ["A. 南北半球 30°–50°", "B. 只有北半球 30°–50°", "C. 越靠近赤道越好", "D. 北緯 32°–42°"],
            correct: 0,
            explanation: "北緯 32°–42° 是加州本身的緯度範圍；南半球（智利、阿根廷、紐西蘭等）同樣是重要產區。",
          },
          {
            type: "single",
            question: "北美原生種（如 Vitis riparia）在葡萄栽培中的主要用途是？",
            options: ["A. 釀造高級紅酒", "B. 作為抗根瘤蚜的砧木", "C. 提供橡木", "D. 製作雜交種鮮食葡萄"],
            correct: 1,
            explanation: "歐洲種嫁接在這些砧木上，嫁接點是砧木與歐洲種接合的膨大處。",
          },
          {
            type: "single",
            question: "河流與湖泊如何幫助葡萄緩慢而均勻地成熟？",
            options: ["A. 反射陽光", "B. 提高園內溫度", "C. 調節並緩和炎熱的夏季溫度", "D. 消除葡萄樹的壓力"],
            correct: 2,
            explanation: "水體升降溫較慢，能避免葡萄因高溫過快成熟而流失酸度。",
          },
          {
            type: "single",
            question: "白酒與紅酒的釀造順序，哪一項正確？",
            options: ["A. 紅酒與白酒都是先發酵再壓榨", "B. 白酒破碎後先壓榨再發酵；紅酒先帶皮發酵再壓榨", "C. 紅酒先壓榨再發酵", "D. 兩者都不需要壓榨"],
            correct: 1,
            explanation: "紅酒需要浸皮萃取顏色與單寧；白酒不需要，所以先取汁。",
          },
          {
            type: "single",
            question: "Bordelaise 與 Burgundian 橡木桶的容量大約是？",
            options: ["A. 約 225 與 228 公升", "B. 約 500 公升", "C. 約 2,000 公升以上", "D. 約 100 公升"],
            correct: 0,
            explanation: "Puncheon（500 公升）與 foudre（2,000–12,000 公升）是大型規格，橡木風味與氧化較少。",
          },
          {
            type: "single",
            question: "橡木桶陳年的兩個主要目的是？",
            options: ["A. 賦予色素與單寧", "B. 提供緩慢氧化並賦予風味", "C. 降低酒精度與酸度", "D. 增加成本與香料味"],
            correct: 1,
            explanation: "成本高是橡木的缺點，不是目的；輕烘烤與重烘烤帶來不同風味。",
          },
          {
            type: "single",
            question: "依聯邦與州的分工，下列何者正確？",
            options: ["A. TTB 管定義與生產，各州管銷售與分銷", "B. 州政府可以自己當葡萄酒生產商", "C. TTB 管各州的酒類執照", "D. 聯邦消費稅與酒精度無關"],
            correct: 0,
            explanation: "消費稅依酒精度與是否起泡計算，不依酒的價格；起泡酒稅率最高。",
          },
          {
            type: "single",
            question: "下列哪一項不能作為「wine」的成分而不改標示？",
            options: ["A. 蒸餾葡萄烈酒（加烈）", "B. 草藥（加香）", "C. 桑椹汁", "D. 不起泡的葡萄汁"],
            correct: 2,
            explanation: "非葡萄的水果發酵汁必須標成「水果名＋wine」，例如 mulberry wine。",
          },
          {
            type: "single",
            question: "酒標標示 AVA 產地時，至少多少比例的葡萄須來自該 AVA？",
            options: ["A. 75%", "B. 95%", "C. 100%", "D. 85%"],
            correct: 3,
            explanation: "County 為 75%、California 為 100%；標示葡萄園為 95%。",
          },
          {
            type: "single",
            question: "「Produced and Bottled By」代表什麼？",
            options: ["A. 生產者發酵了 75% 以上的酒", "B. 生產者只發酵不到 10%", "C. 葡萄全部來自酒廠自有、同一 AVA 的葡萄園", "D. 酒是向別處購買並調配"],
            correct: 0,
            explanation: "Made and Bottled By 至少 10%；Vinted and Bottled By 是購買他處的酒調配或存放。",
          },
          {
            type: "single",
            question: "美國第一個核准的 AVA 是哪一個？",
            options: ["A. Napa Valley", "B. Walla Walla Valley", "C. Augusta, Missouri", "D. The Hamptons"],
            correct: 2,
            explanation: "Augusta 在 1980 年；Napa Valley 在 1981 年，是加州第一個。",
          },
          {
            type: "single",
            question: "哪一個酒廠在 1966 年於 Oakville 創立，是禁酒令後 Napa 第一座新建酒廠？",
            options: ["A. Robert Mondavi Winery", "B. Beringer", "C. E. & J. Gallo", "D. Buena Vista"],
            correct: 0,
            explanation: "Gallo 是 1933 年創立於 Modesto；Buena Vista 在 Sonoma，Beringer 1875 年買地。",
          },
          {
            type: "single",
            question: "葡萄開始轉色並累積糖分的階段稱為？",
            options: ["A. 萌芽 budbreak", "B. 開花 flowering", "C. 木質化 lignification", "D. 著色 veraison"],
            correct: 3,
            explanation: "這是採收將近的第一個訊號；木質化是枝梢變硬以抵禦寒冷。",
          },
          {
            type: "single",
            question: "若將加州視為一個國家，其葡萄酒產量全球排名約第幾？",
            options: ["A. 第 1 名", "B. 第 4 名", "C. 第 8 名", "D. 第 12 名"],
            correct: 1,
            explanation: "次於義大利、法國、西班牙；加州占美國 80% 以上的產量，但只出口約 1.4%。",
          },
          {
            type: "single",
            question: "下列哪一種情況通常會產出生澀、尖銳、單寧粗硬的未熟葡萄酒？",
            options: ["A. 溫暖均勻的天氣", "B. 必須在尚未完全成熟時採收", "C. 延後採收", "D. 低產量"],
            correct: 1,
            explanation: "延後採收或過熟會帶來果味濃烈、缺乏細緻度的酒。",
          },
        ]
      }
    }
  }
]

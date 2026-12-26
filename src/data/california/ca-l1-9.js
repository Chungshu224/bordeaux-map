/**
 * CA-L1-9 California 101 官方簡報補充：關鍵數字、歷史分期、山脈與洋流、六大產區、四個產區快照、品種面積、永續認證
 * 資料來源：Wine Institute「California 101: An Introduction to the Capstone California Education Program」入門簡報（© 2021–2023）、
 *   Wine Institute 品種面積地圖（資料來源 USDA NASS，未註明年份）。
 * 查證原則：簡報與本課程其他課不一致的數字（全美產量占比、出口占比、AVA 數量、Yount 年份、Sonoma AVA 數）並列標示，不出題；
 *   簡報中明顯的換算錯誤（洋流溫差、Pinot Noir 地圖 Sonoma 面積）與有爭議的史實（1542 年 Cortés、1769 年 Serra、1872 年根瘤蚜）都在投影片註明。
 */

export const lessonContent = [
  {
    type: "intro",
    title: "課程導讀",
    content: "<div class=\"intro-content\"><p class=\"intro-lead\">這一課整理 Wine Institute 的「California 101」官方入門簡報（Capstone California 教育課程），補充前面各課沒有提到的數字、年表、地理與永續認證。簡報與本課程其他課的數字有幾處不一致，本課會直接標出來。</p><h3 class=\"section-title\">本課學習目標</h3><div class=\"learning-points\"><div class=\"point-item\"><h4>📊 加州關鍵數字</h4><p>面積、海岸線、葡萄農與酒廠數量，以及這些數字的出處差異</p></div><div class=\"point-item\"><h4>🗓️ 五個歷史時期</h4><p>從原住民時期到建州，以及禁酒令前後的關鍵年份</p></div><div class=\"point-item\"><h4>🌊 山脈、河流與加州洋流</h4><p>霧是怎麼形成的，哪些山脈與河流塑造產區</p></div><div class=\"point-item\"><h4>🍇 品種面積與永續認證</h4><p>六個主要品種的 2020 年各郡面積，與 CCSW 等認證</p></div></div><p class=\"source-note\">📌 出處：Wine Institute「California 101」Capstone 入門簡報（2021–2023 版權）。</p></div>"
  },

  {
    title: "加州關鍵數字（California 101）",
    content: "<div class=\"ca101-facts\"><h3>📊 簡報列出的十個數字</h3><div class=\"stat-grid\"><div class=\"stat-box\"><div class=\"stat-number\">404,000</div><div class=\"stat-label\">平方公里面積</div></div><div class=\"stat-box\"><div class=\"stat-number\">1,300</div><div class=\"stat-label\">公里太平洋海岸線</div></div><div class=\"stat-box\"><div class=\"stat-number\">5,900</div><div class=\"stat-label\">葡萄農</div></div><div class=\"stat-box\"><div class=\"stat-number\">4,500</div><div class=\"stat-label\">酒廠</div></div></div><table class=\"compare-table\"><thead><tr><th>項目</th><th>簡報數字</th></tr></thead><tbody><tr><td>首府</td><td>Sacramento</td></tr><tr><td>暱稱</td><td>黃金之州（Golden State）</td></tr><tr><td>AVA 數量</td><td>142（關鍵數字頁）；149（AVA 頁，2023 年）</td></tr><tr><td>占全美產量</td><td>95%</td></tr><tr><td>葡萄酒出口額</td><td>15 億美元</td></tr><tr><td>占全美葡萄酒出口</td><td>98%</td></tr></tbody></table><p class=\"source-note\">⚠️ 數字對照：本課程其他課依 Wine Institute 其他資料寫「約 85% 的全美產量」「約 95% 的出口值」，AVA 依 TTB 清單為 154 個。差異來自統計年份與口徑不同，考試時請以題目給的出處為準，本課不出這幾題。</p></div>"
  },

  {
    title: "五個歷史時期與年表補充",
    content: "<div class=\"history-section\"><p class=\"history-intro\">簡報把加州歷史分成五個時期：</p></div><table class=\"compare-table\"><thead><tr><th>時期</th><th>年代</th></tr></thead><tbody><tr><td>原住民時期</td><td>約一萬年前至 1542 年</td></tr><tr><td>歐洲探索時期</td><td>1542–1769</td></tr><tr><td>西班牙殖民時期</td><td>1769–1821</td></tr><tr><td>墨西哥時期</td><td>1821–1848</td></tr><tr><td>美國建州</td><td>1850 年 9 月 9 日至今（第 31 州）</td></tr></tbody></table><div class=\"timeline-container\"><div class=\"timeline-item\"><div class=\"timeline-badge ancient\">1542</div><div class=\"timeline-content\"><strong>歐洲接觸</strong><p>簡報寫西班牙征服者 Hernán Cortés 受「財富之島」傳說吸引而派船。一般史書把 1542 年的航行記為 Juan Rodríguez Cabrillo 的船隊。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge ancient\">1769</div><div class=\"timeline-content\"><strong>Junípero Serra</strong><p>方濟各會神父 Junípero Serra 在 Mission San Diego de Alcalá 種下加州第一批釀酒葡萄（簡報說法；第一批葡萄的確切年份與地點，史料仍有不同說法）。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge ancient\">1771</div><div class=\"timeline-content\"><strong>Mission San Gabriel</strong><p>在洛杉磯附近建立，簡報稱它是加州最古老的酒廠。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge medieval\">1833</div><div class=\"timeline-content\"><strong>Jean-Louis Vignes</strong><p>加州第一位商業葡萄農，把歐洲葡萄苗引進洛杉磯地區。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge medieval\">1834</div><div class=\"timeline-content\"><strong>George Calvert Yount</strong><p>在今天的 Yountville 種下 Napa Valley 第一批葡萄。簡報寫 1834 年，本課程 Napa 一課依其他資料寫 1839 年。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge renaissance\">1872</div><div class=\"timeline-content\"><strong>根瘤蚜</strong><p>簡報寫 1872 年在 Napa 發現，到 19 世紀末加州剩下不到一半的葡萄園。也有資料記為 1873 年在 Sonoma 首次確認。1873 年起，Missouri 的葡萄栽培學者 George Husmann（簡報拼作 Hussmann）推廣把歐洲葡萄嫁接到美洲砧木上。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge austria\">1919–1933</div><div class=\"timeline-content\"><strong>禁酒令</strong><p>1900 年前後加州酒已出口世界；禁酒令讓商業釀酒違法，簡報說加州葡萄酒產量因此減少 94%。1933 年廢除。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge modern\">1933–1935</div><div class=\"timeline-content\"><strong>重建</strong><p>1933 年 Gallo 兄弟在 Modesto 創立 E. & J. Gallo；1934 年成立 Wine Institute（加州葡萄酒協會）；1935 年起 UC Berkeley 與 UC Davis 帶動栽培與釀造研究。</p></div></div><div class=\"timeline-item\"><div class=\"timeline-badge modern\">1966–1976</div><div class=\"timeline-content\"><strong>現代加州</strong><p>1960、70 年代大量新酒廠成立；1966 年 Robert Mondavi 在 Napa 建廠，是禁酒令後當地第一間大型新酒廠；1976 年巴黎審判由《時代》雜誌報導。</p></div></div></div><p class=\"source-note\">📌 出處：Wine Institute「California 101」Capstone 入門簡報（2021–2023 版權）。</p>"
  },

  {
    title: "山脈、河流與加州洋流",
    content: "<div class=\"ca101-geo\"><h3>⛰️ 山脈</h3><ul><li><strong>Coast Range（海岸山脈）</strong>：在北海岸與中海岸調節冷空氣與海洋影響進入內陸的程度</li><li><strong>Sonoma Mountain</strong> 之於 Sonoma Valley；<strong>Mayacamas</strong> 與 <strong>Vaca</strong> 山脈之於 Napa Valley；以及 <strong>Santa Cruz Mountains</strong></li><li>加州最大的葡萄種植區 <strong>Central Valley</strong>，夾在海岸山脈與 <strong>Sierra Nevada</strong> 之間</li></ul><h3>🏞️ 河流與湖泊</h3><div class=\"subava-grid\"><div class=\"subava-card\"><h4>Napa River</h4><p>Napa Valley</p></div><div class=\"subava-card\"><h4>Russian River</h4><p>Sonoma County</p></div><div class=\"subava-card\"><h4>Sacramento 三角洲水系</h4><p>Lodi</p></div><div class=\"subava-card\"><h4>Clear Lake</h4><p>Lake County</p></div></div><p>河流長期搬運土壤，也改變了各產區的地質。</p><h3>🌫️ 加州洋流與霧</h3><ul><li>加州洋流是寒流，從加拿大 British Columbia 沿岸往南流到墨西哥的 Baja California 半島</li><li>它比西邊的太平洋海水平均低約 10°F（溫差約 5.6°C）</li><li>海面較暖時，西風把潮濕空氣推過這道冷水帶，溫差使水氣凝結，替沿海產區帶來雲、霧與涼爽空氣</li></ul><p class=\"source-note\">⚠️ 簡報把溫差寫成「-12.2°C（10°F）」，這是把 10°F 當成溫度換算的結果；作為溫差，10°F 約等於 5.6°C。</p></div>"
  },

  {
    title: "六大產區、AVA 與酒標補充",
    content: "<div class=\"ca101-regions\"><h3>🗺️ 簡報的六大產區</h3><table class=\"compare-table\"><thead><tr><th>產區</th><th>範圍</th></tr></thead><tbody><tr><td>North Coast 與 Far North</td><td>舊金山以北的所有產區（兩區合併說明）</td></tr><tr><td>Inland Valleys（內陸谷地）</td><td>大約從 Chico 到 Bakersfield</td></tr><tr><td>Sierra Foothills</td><td>內陸谷地東側、Sierra Nevada 山麓</td></tr><tr><td>Central Coast</td><td>從舊金山到 Santa Barbara</td></tr><tr><td>Southern California</td><td>從 Malibu 到 San Diego</td></tr></tbody></table><h3>📍 AVA 是什麼</h3><p>AVA（American Viticultural Area）是法定的釀酒葡萄種植區，依氣候、地質、土壤與海拔等特徵和其他產區區分。和歐洲的法定產區不同，AVA 不規定釀造方式、可種品種或採收時間。</p><h3>🏷️ 酒標補充（前面課程未提到的部分）</h3><table class=\"compare-table\"><thead><tr><th>標示</th><th>規定</th></tr></thead><tbody><tr><td>葡萄園名稱</td><td>標示特定葡萄園時，至少 95% 須來自該葡萄園</td></tr><tr><td>Estate Bottled</td><td>葡萄來自酒廠自有、位於同一 AVA 的葡萄園，並在酒廠內連續完成壓榨、發酵、熟成、處理與裝瓶</td></tr><tr><td>專有名稱</td><td>混調酒可用自訂名稱，例如「Insignia」</td></tr></tbody></table><p class=\"source-note\">📌 出處：Wine Institute「California 101」Capstone 入門簡報（2021–2023 版權）。</p></div>"
  },

  {
    title: "四個產區快照：Napa、Sonoma、Lodi、Monterey",
    content: "<div class=\"ca101-snap\"><div class=\"subava-grid\"><div class=\"subava-card\"><h4>Napa Valley</h4><p>約占加州產量 4%；乾燥的地中海型氣候，南部較涼、北部較暖；霧從 San Pablo Bay（與 Petaluma Gap）進入；山區葡萄園帶來清爽度；土壤有海洋與火山兩種來源；16 個子 AVA。</p></div><div class=\"subava-card\"><h4>Sonoma County</h4><p>超過 50 英里海岸線；主要品種 Chardonnay 27%、Pinot Noir 23%、Cabernet Sauvignon 22%、Zinfandel 8%、Merlot 7%；乾燥地中海型氣候帶海洋影響；土壤有沖積、崩積、火山與沉積的砂壤或黏壤；簡報寫 18 個子 AVA（本課程 Sonoma 一課寫 19 個 AVA，算法不同）。</p></div><div class=\"subava-card\"><h4>Lodi</h4><p>Lodi AVA 1986 年設立，超過 10 萬英畝葡萄園，由 750 位葡萄農耕作；7 個子 AVA：Alta Mesa、Borden Ranch、Clements Hills、Cosumnes River、Jahant、Mokelumne River、Sloughhouse。</p></div><div class=\"subava-card\"><h4>Monterey</h4><p>1790 年代方濟各會修士首次種植，現代栽培始於 1960 年代；位於 Salinas Valley，夾在 Gabilan 與 Santa Lucia 山脈之間；冷空氣經 Monterey Bay 灌入，越往東、往南越暖，涼爽品種種在靠海處；10 個子 AVA、46,000 英畝（18,600 公頃），如 Arroyo Seco、Carmel Valley、Santa Lucia Highlands。</p></div></div><p class=\"source-note\">📌 出處：Wine Institute「California 101」Capstone 入門簡報（2021–2023 版權）。</p></div>"
  },

  {
    title: "品種版圖：栽種比例與 2020 年各郡面積",
    content: "<div class=\"ca101-grapes\"><p>加州種植超過 100 個品種，最重要的是 Cabernet Sauvignon 與 Chardonnay。最早的品種 Mission（又稱 Criolla、País）由西班牙人引進，在每座教會旁種植。</p><div class=\"stat-grid\"><div class=\"stat-box\"><div class=\"stat-number\">20.2%</div><div class=\"stat-label\">Cabernet Sauvignon</div></div><div class=\"stat-box\"><div class=\"stat-number\">19.3%</div><div class=\"stat-label\">Chardonnay</div></div><div class=\"stat-box\"><div class=\"stat-number\">10.2%</div><div class=\"stat-label\">Pinot Noir</div></div><div class=\"stat-box\"><div class=\"stat-number\">8.4%</div><div class=\"stat-label\">Zinfandel</div></div></div><p>其餘：Merlot 7.7%、Pinot Gris 3.5%、Sauvignon Blanc 3.4%、Syrah 3.2%、Petite Sirah 2.6%、其他 21.5%（簡報圓餅圖，未註明年份）。</p><h4>2020 年面積（含未結果樹）與前三大郡</h4><table class=\"compare-table\"><thead><tr><th>品種</th><th>全州</th><th>前三大郡</th><th>簡報重點</th></tr></thead><tbody><tr><td>Cabernet Sauvignon</td><td>94,670 英畝（38,312 公頃）</td><td>Napa 22,481 · San Luis Obispo 14,809 · Sonoma 12,720</td><td>Sauvignon Blanc 與 Cabernet Franc 的雜交；第一批商業種植在 1846 年</td></tr><tr><td>Chardonnay</td><td>90,688 英畝（36,700 公頃）</td><td>Monterey 17,146 · Sonoma 15,512 · San Joaquin 12,549</td><td>1960 年代中期只有數百英畝；2011 年約 95,000 英畝；最好的來自涼爽產區</td></tr><tr><td>Pinot Noir</td><td>47,885 英畝（19,379 公頃）</td><td>Sonoma 13,013 · Monterey 11,126 · Santa Barbara 5,768</td><td>1850 年代從法國引進；2004 年電影《Sideways》帶動銷售；也是加州優質氣泡酒的主力</td></tr><tr><td>Zinfandel</td><td>39,578 英畝（16,017 公頃）</td><td>San Joaquin 15,630 · Sonoma 4,759 · Fresno 3,005</td><td>加州的「傳家品種」；與義大利 Primitivo 基因相同，源自克羅埃西亞的 Tribidrag</td></tr><tr><td>Sauvignon Blanc</td><td>15,866 英畝（6,421 公頃）</td><td>Napa 2,632 · Sonoma 2,620 · Lake 2,059</td><td>1968 年 Robert Mondavi 推出 Fumé Blanc；白葡萄面積第三，次於 Chardonnay 與 Pinot Gris；比羅亞爾河等涼爽產區更圓潤、果味更多，部分用橡木桶</td></tr><tr><td>Syrah</td><td>14,912 英畝（6,035 公頃）</td><td>San Luis Obispo 2,071 · Madera 1,552 · San Joaquin 1,430</td><td>紅葡萄面積第五（次於 Cabernet、Pinot Noir、Zinfandel、Merlot）；風格介於澳洲與隆河之間；在 Paso Robles 有明確定位</td></tr></tbody></table><p class=\"source-note\">⚠️ 資料夾裡另有 6 張 Wine Institute 品種面積地圖（資料來源 USDA 國家農業統計局，未註明年份），數字與上表略有差異，例如 Chardonnay 的 Monterey 為 17,160 英畝、Syrah 第二名是 San Joaquin。各品種第一名的郡都相同。Pinot Noir 地圖把 Sonoma 印成「113,093 英畝」，依公頃換算應為約 13,093 英畝。</p></div>"
  },

  {
    title: "永續：準則、認證與數字",
    content: "<div class=\"ca101-sus\"><p>2002 年，Wine Institute 與加州葡萄農協會（CAWG）推出《加州永續釀酒葡萄種植準則》（Code of Sustainable Winegrowing），涵蓋超過 200 項最佳做法。簡報寫有 2,100 家酒廠與葡萄園參與以此為基礎的加州永續種植計畫，占全州葡萄園面積 75%、酒廠箱數 80%。</p><p><strong>CCSW（Certified California Sustainable Winegrowing）</strong>以這套準則為基礎，提供第三方驗證，確認業者確實採用這些做法並朝目標前進。</p><div class=\"stat-grid\"><div class=\"stat-box\"><div class=\"stat-number\">171</div><div class=\"stat-label\">認證酒廠，年產 2.55 億箱（加州酒的 80%）</div></div><div class=\"stat-box\"><div class=\"stat-number\">2,247</div><div class=\"stat-label\">認證葡萄園，共 204,122 英畝</div></div><div class=\"stat-box\"><div class=\"stat-number\">12.2M</div><div class=\"stat-label\">箱認證葡萄酒（1.46 億瓶）</div></div></div><p>永續的三個面向是 People、Planet、Product：生產高品質葡萄與酒、保護環境、做好鄰居與雇主、維持長期經營。</p><table class=\"compare-table\"><thead><tr><th>類型</th><th>簡報的說明</th></tr></thead><tbody><tr><td>永續</td><td>可包含有機或生物動力法；例如用羊與益鳥控制雜草與害蟲、覆蓋作物、滴灌與處理池節水、堆肥與回收、保護空氣與水質、保育當地生態</td></tr><tr><td>有機</td><td>依美國國家有機計畫（NOP）規範種植，只能用核准資材；標示「organic」的葡萄酒不得添加亞硫酸鹽</td></tr><tr><td>生物動力</td><td>把葡萄園視為封閉循環；用堆肥茶與天然製劑養土；依月相決定種植與修剪</td></tr></tbody></table><p>其他加州認證：Napa Green（Land 與 Winery）、Fish Friendly Farming、LODI RULES、Sonoma County Sustainably Farmed Grapes、SIP Certified。</p><p class=\"source-note\">⚠️ 簡報沒有註明這些認證數字的年份。兩個「80%」意思不同：一個是參與計畫者占酒廠箱數的比例，另一個是認證酒廠產量占加州葡萄酒的比例。</p></div>"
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
            type: 'single',
            question: "加州在哪一年成為美國第 31 州？",
            options: ["A. 1821 年", "B. 1848 年", "C. 1850 年", "D. 1869 年"],
            correct: 2,
            explanation: "1850 年 9 月 9 日。1821–1848 年是墨西哥時期。"
          },
          {
            type: 'single',
            question: "Wine Institute（加州葡萄酒協會）成立於哪一年？",
            options: ["A. 1966 年", "B. 1919 年", "C. 1933 年", "D. 1934 年"],
            correct: 3,
            explanation: "禁酒令 1933 年廢除後的隔年成立。"
          },
          {
            type: 'single',
            question: "加州洋流的特性是？",
            options: ["A. 只在冬季出現的季風", "B. 從內華達山脈吹下的焚風", "C. 由北往南流的寒流", "D. 由南往北流的暖流"],
            correct: 2,
            explanation: "從 British Columbia 往南流到 Baja California；溫差使水氣凝結成霧。"
          },
          {
            type: 'single',
            question: "加州最大的葡萄種植區 Central Valley 位於哪兩者之間？",
            options: ["A. Mayacamas 與 Vaca 山脈", "B. Gabilan 與 Santa Lucia 山脈", "C. 太平洋與 Clear Lake", "D. 海岸山脈與 Sierra Nevada"],
            correct: 3,
            explanation: "Mayacamas 與 Vaca 圍出 Napa Valley；Gabilan 與 Santa Lucia 夾著 Monterey 的 Salinas Valley。"
          },
          {
            type: 'single',
            question: "下列哪一個「不是」簡報列出的加州產區？",
            options: ["A. Sierra Foothills", "B. Inland Valleys", "C. Pacific Northwest", "D. Southern California"],
            correct: 2,
            explanation: "Pacific Northwest 指 Oregon 與 Washington。"
          },
          {
            type: 'single',
            question: "酒標標示特定葡萄園名稱時，至少要有多少比例來自該葡萄園？",
            options: ["A. 100%", "B. 75%", "C. 85%", "D. 95%"],
            correct: 3,
            explanation: "AVA 是 85%，郡是 75%，加州是 100%。"
          },
          {
            type: 'single',
            question: "「Estate Bottled」代表什麼？",
            options: ["A. 100% 單一品種", "B. 只在加州裝瓶即可", "C. 葡萄來自酒廠自有、同一 AVA 的葡萄園，並在酒廠內連續完成釀造與裝瓶", "D. 至少熟成 5 年"],
            correct: 2,
            explanation: "壓榨、發酵、熟成、處理與裝瓶都在酒廠內完成。"
          },
          {
            type: 'single',
            question: "2020 年加州 Chardonnay 面積最大的郡是？",
            options: ["A. Napa", "B. Santa Barbara", "C. Mendocino", "D. Monterey"],
            correct: 3,
            explanation: "Monterey 17,146 英畝，其次是 Sonoma 與 San Joaquin。"
          },
          {
            type: 'single',
            question: "2020 年加州 Zinfandel 面積最大的郡是？",
            options: ["A. Sonoma", "B. San Joaquin", "C. Amador", "D. Napa"],
            correct: 1,
            explanation: "San Joaquin（Lodi 所在）15,630 英畝，遠多於第二名 Sonoma 的 4,759 英畝。"
          },
          {
            type: 'single',
            question: "加州的 Mission 葡萄又稱為？",
            options: ["A. Petite Sirah", "B. Criolla 或 País", "C. Primitivo", "D. Tribidrag"],
            correct: 1,
            explanation: "由西班牙人引進，在各教會旁種植。Primitivo 與 Tribidrag 是 Zinfandel 的別名。"
          },
          {
            type: 'single',
            question: "《加州永續釀酒葡萄種植準則》是哪一年推出的？",
            options: ["A. 2002 年", "B. 2015 年", "C. 1976 年", "D. 1994 年"],
            correct: 0,
            explanation: "由 Wine Institute 與 CAWG 推出，涵蓋超過 200 項做法；CCSW 以它為基礎做第三方認證。"
          },
          {
            type: 'single',
            question: "依簡報，標示「organic」的葡萄酒有什麼限制？",
            options: ["A. 必須依月相採收", "B. 必須是單一葡萄園", "C. 不得使用橡木桶", "D. 不得添加亞硫酸鹽"],
            correct: 3,
            explanation: "依月相決定種植與修剪是生物動力法的做法。"
          }
        ]
      }
    }
  }
]

# 每日檢視：southafrica（南非）— 2026-12-30

選課：課程清單 39 門（router 路徑去重、排除 pricing/dashboard/login 等非課程路由後依字母排序），序號 = 20817 mod 39 = 30（0 起算）→ southafrica。此課之前沒有檢視報告。
範圍：21 課 zh-TW 題庫 96 題（腳本統計）、en/ja overlay 42 檔逐鍵比對、router／migration（僅讀）、WO 標籤與 Cap Classique 規定、2025 年統計與出口數據。未做：此課無煙霧測試，未建置、未檢視手機版面。

## 發現
| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| 1 | 中 | 全部題庫 | 96 題正解 A/B/C/D = 28/45/22/1；D 只出現 1 次，B 佔 47%；za-l3-2 四題全是 B、za-l1-1／2-1／2-5 各 4 題中 3 題是 B | 重排選項（en/ja overlay 的 options 需同步，correct 只在 zh 檔），等決定 |
| 2 | 中 | za-l3-5「2024 年出口」整段與兩題（含 za-l3-7 重複題） | 2025 全年數據已發布：出口 2.64 億公升（−13.8%）、R98 億（−2.4%）；英國仍最大市場，量 −7%、值 +4%；美國瓶裝量 −21%（30% 關稅）。課文仍用 2024 | 更新為 2025（找 WOSA 官方報告確認瓶裝／散裝與 Cap Classique 分項後），或標明「2024 年」並加註新資料 |
| 3 | 中 | za-l1-5、l3-2、l3-7「Cap Classique 瓶內壓力至少 3 bar」 | 12 個月（2023 年份起，原 9 個月）與整串壓榨已由 Wine With Seth 證實；3 bar 查不到可靠來源（該頁未載壓力） | 對照 WCA／SAWIS 規章；查證前建議標「未核對」或移出測驗 |
| 4 | 中 | za-l3-4 甜酒糖度門檻（Natural Sweet >20、NLH >50、Straw wine >30 g/L） | Liquor Products Act 定義頁沒有這些數值，無法由官方條文核對 | 對照 WO 規章 section 12/13 與 Origin Scheme（SAWIS PDF）；未核對前標註 |
| 5 | 低 | za-l3-4 Muscadel | 白 Muscadel 列「Muscat Blanc à Petits Grains」、紅 Muscadel 列「Muscat de Frontignan」，但兩者為同一品種（紅色應為 Muscat de Frontignan Rouge） | 改寫為「紅色變異」；來源未取得，故未擅改 |
| 6 | 低 | za-l2-1 Coastal Region「八個 District」 | Wine With Seth 列九個（多一個 Lutzville Valley）；課程 l2-6 又把 Lutzville Valley 放在 Olifants River，來源互相不一致 | 課程已聲明不出數量題；建議在課文註明來源差異 |
| 7 | 低 | za-l3-3 | 只有 3 題、四項比較（降雨、海拔等）無對應題；其他課 4 題以上 | 視需要補題 |
| 8 | 低 | migration 20261029000000 | active=false、show_on_home=false 符合；price_basic 1200 等非 0（與其他課同慣例，僅準備檔案） | 若要嚴格價格 0 請指示 |
| 9 | 低 | 題庫 | 部分題目答案可由題幹／上一題推出（l1-6 與 l1-1/l1-5 重複題；l3-7 與 l3-1/2/4/5 重複題，為綜合評量用途） | 可接受，或改寫 |

## 已修正
- 無。以上皆需使用者決定或需官方條文核對，依規則不擅改。

## 已查證無誤
- 路由 /southafrica 為 requiresAdmin、/southafrica/course 轉址；PlatformHome 卡片僅 isAdmin 顯示。
- migration 時間戳記與其他檔案無重複。
- en／ja overlay 各 21 檔，與 zh-TW 可翻譯欄位逐鍵比對無缺漏、無多餘；ja 與 zh 相同者皆為正確日文漢字詞（石灰岩、火山岩等）。
- 題庫無重複選項、無答案越界、皆有解析；選項字母與位置一致。
- Cap Classique：2023 年份起酒渣陳年至少 12 個月（原 9）、整串壓榨（Wine With Seth）；Single Vineyard 上限 6 公頃；2025 年葡萄園面積 86,525 ha（Wine With Seth 引 SAWIS）與課文一致。

## 無法查證
- 3 bar、甜酒糖度門檻（見 #3、#4）。
- Mont Rochelle 2001 年「首家完全由黑人擁有的酒廠」、Geographical Units 1993 年 4 月 2 日、Tulbagh District 1971 年、Wellington 2012 年 9 月 21 日、IPW「每三年稽核」、2024 年「88% 合併封條」：本次未取得官方來源。

## 需要使用者決定
1. 是否重排題庫正解位置（#1）。
2. 出口數據是否更新到 2025（#2）。
3. 3 bar 與糖度門檻是否先標「未核對」（#3、#4）。

來源：[Wine With Seth Cap Classique](https://www.winewithseth.com/winewiki/cap-classique/)、[Wine With Seth South Africa](https://www.winewithseth.com/winewiki/south-africa/)、[Engineering News 2026-01-26 出口](https://www.engineeringnews.co.za/article/south-africas-wine-exports-decrease-2026-01-26)、[Liquor Products Act 定義](https://shop.acts.co.za/liquor-products-act-1989/nr1434_1__definitions.php)

# 紐西蘭課程檢視報告（2026-12-25，第三次檢視）

**選課**：newzealand（router 課程清單 39 門，字母序；20812 mod 39 = 25 → 0 起算第 26 門）。前兩天（12/23、12/24）清單為 38 門，新增 mexico 後序號位移，使紐西蘭連續第三天被選中。
**範圍**：避開前兩份報告（`review/newzealand-20261223`、`-20261224`，皆尚未合併）已深入檢查的 01-xx 與題庫，改查其未涵蓋的 lesson-02-01、02-02、04-01～04-04 的年份、人名與品種敘述。未建置、未跑煙霧測試（此課無 smoke test，本次僅改一個 JSON 資料檔）。
**注意**：本分支從 origin/master 開出，不含前兩份報告分支的修正（題庫選項重排、05-01 timeline 鍵名）；合併時請一併處理。

## 發現清單

| # | 嚴重度 | 位置 | 證據 | 處理 |
|---|---|---|---|---|
| 1 | 中 | lesson-04-02：Rippon「1974 年創立」（timeline、重點卡、總結共 3 處） | Rippon 官網 our-history：1973 年 Rolfe 與 Lois Mills 回到家族農場；「1975 年種下第一批實驗葡萄」；首個葡萄園區塊 1982 年（官網稱 winegrowers since 1982）。查無 1974 年之說 | **已修**：改為 1975 年試種、1982 年首個園區塊（維持時間軸順序） |
| 2 | 低 | lesson-02-02 / 重點：Abel 選系「果串較大、糖度偏低」 | World of Fine Wine（Abel clone mystery）：只描述果串有明顯副穗（shoulders）、發芽與開花較晚；**沒有**糖度偏低或果粒大小的資料。來源另指出 AWRI DNA 分析顯示 Abel 較接近瑞士選系（如 Mariafeld），而非法國材料，「勃艮第老藤」（傳說為 La Tâche 插條，海關人員 Malcolm Abel 於 1970 年代中於機場查獲）僅是未證實的傳說 | 未改。建議：刪「糖度偏低」，來源說法改為「傳說」並補上 DNA 研究。1980 年 Clive Paton 向 Abel 買苗種植、1985 年首支單一品種 Pinot 全用 Abel（已核對屬實） |
| 3 | 低 | lesson-04-01：「1973 年 8 月 24 日 Montana 首度大規模種植」 | NZW 與 Marlborough 產業時間軸：24 Aug 1973 是種植宣布／慶祝日，實際商業種植約 1973-07-30～08-03 開始 | 建議措辭改「1973 年（8 月 24 日對外宣布）」，未改 |
| 4 | 低 | 02-01：「Marlborough 自 1975 年種下首批 Sauvignon Blanc」與 04-01「1973 年」、1979 首次收成 | NZW Brancott 頁：1975 年 Sauvignon Blanc 與 Pinot Noir 取代部分不適合的原始品種；1979 年首次釀製／發行 Marlborough Sauvignon Blanc（Hunter's 同年亦有種植紀錄）。課文數字與之相符，但 04-01 未說明 1973 是葡萄園、非 SB | 資訊：建議在 04-01 補一句區分，避免學員混淆 |
| 5 | 資訊 | 02-01：UCD1 「源自 Sancerre」、「Marlborough 逾九成」；Clone 316/317「1990 年代自波爾多引進」 | 本次搜尋未找到官方出處 | 標「未核對」 |
| 6 | 資訊 | 04-03、02-01 酒莊年份（Seifried 1973、Neudorf 1978、Schuster 1986、Pegasus Bay 1985/86、Dog Point 2002、Greywacke 2009、Villa Maria 1961） | 皆為常見公開資料，本次未逐一對照官方頁 | 標「未逐項核對」，其中 Dog Point／Greywacke「委由 Dog Point 釀造」建議再核對 |

## 已查證無誤
- Rippon：Mills 家族自 1912 年務農（官網）。
- Waitaki Valley：第一批具規模商業葡萄園 2001 年左右（Howard Paterson 投資），Omarama 另有 1980 年代中期小園（後為 Clay Cliffs）；被稱為 NZ「最年輕產區」；GI 2018 年經 IPONZ 登記（Wikipedia；課文「獨立登記 GI」成立）。
- Montana 1973 年於 Brancott 開始種植；Brancott Estate 品牌 2011 年啟用（NZW 官方頁，與 12/24 報告引 Wikipedia 的 2010 年不同，建議 12/24 的 #5 以 2011 為準，課文原寫 2011 無誤）。
- Ata Rangi 1980 年 Abel 種植（見上）。

## 無法查證
Feraud 1860s Clyde 史實與澳洲競賽獲獎、Alan Brady 1981 與「第一座大型酒窖岩洞」、Danny Schuster「第二支國際金牌 Pinot」、Bell Hill／Pyramid Valley 敘述、Central Otago「唯一真正大陸性氣候」與海拔 200–400 m 說法。

## 本次修改
- `public/newzealand/modules/lessons/lesson-04-02-slides.json`：Rippon 1974 → 1975 試種／1982 首個區塊（3 處）。

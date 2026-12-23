# 紐西蘭課程檢視報告（2026-12-24）

**選課**：newzealand（router 課程清單 38 門，字母序；20810 mod 38 = 24 → 第 25 門）。
**範圍**：course-structure.json（36 課）、public/newzealand/modules/lessons 全部 slides JSON 與 3 份複習題庫（L1 30 題、L2 30 題、L3 60 題）、內嵌小測 150 題、i18n 首頁文字、migration 20260420200000。深入逐字查證 lesson-01-01～01-03、03-11；其餘課文只做數字抽查。**未執行建置／煙霧測試**：此課無 smoke test，且本次修改僅動 JSON 題庫。

## 發現清單

| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| 1 | 中 | 三份複習題庫、內嵌小測：正解位置集中 | L1 題庫 B 佔 20/30、L2 題庫 B 佔 25/30（83%）、L3 B 佔 29/60；150 題內嵌小測 B 佔 106（71%）。程式只隨機抽題，不打亂選項（NZReviewQuiz.vue） | **已修**（題庫）：確定性重排選項，正解改為 A/B/C/D ≈ 均勻；已驗證每題正解文字、選項集合與解析不變。內嵌小測（分散於 36 個 slides 檔）未改，待你決定是否同法處理，或改在前端打亂選項 |
| 2 | 中 | 題庫另一模式 | 正解為最長選項：L1 22/30、L2 25/30、L3 40/60，易被猜中 | 建議日後改寫干擾項使長度相近（內容改寫，未動） |
| 3 | 中 | lesson-01-02「根瘤蚜 2007 年確認遍及全國所有產區」與「Central Otago 保有原生根老藤」 | Central Otago 首次發現根瘤蚜約在 2013 年底（Bannockburn，Rural News 2015-04-28），與「2007 年已遍及所有產區」衝突；Central Otago 的自根藤多為 1990 年代種植（Mt Difficulty），並非「老藤」，且正逐步替換 | 建議刪除「2007」說法並改述；此題為內嵌小測，解析同步改。1895 年 Auckland 首度發現與 Bragato 報告未能在本次來源中核對 |
| 4 | 中 | lesson-01-01 Montana 年份矛盾 | 時間軸寫「1961 年 Yukich 家族創立 Montana」，同課小測解析寫「1944 年由 Ivan Yukich 創立」。Wikipedia（Brancott Estate）：Ivan 於 1934 年在 Titirangi 種葡萄，兒子 Mate、Frank 於 1961 年成立 Montana Wines | 兩處需一致；依該來源建議採 1961 並刪「1944」。1944 未找到來源 |
| 5 | 低 | lesson-01-01 更名年份 | 課文「2011 年更名 Brancott Estate」；Wikipedia 為 2010 年（原因：避免與美國 Montana 州混淆）。未找到官方來源 | 標「未核對」或查官方新聞稿後更正 |
| 6 | 中 | lesson-01-03 GI 數量與註冊時程 | 課文「2017/7 首批約 18 個完成註冊」「2024 約 23 個」。Wine with Seth：2017-07 是 18 個優先產區「提出申請」，目前紐西蘭本國酒 GI 約 22 個；且自 2024-05-01 起 IPONZ 註冊簿已納入大量歐盟 GI（皆登記日 2024-05-01），「註冊簿共約 23 個」的說法已過時 | 改為「本國葡萄酒 GI 約 22–23 個（以 IPONZ 註冊簿為準）」，並註明註冊簿含 EU 互惠 GI；IPONZ 官方頁未列數量，建議使用者以註冊簿核對 |
| 7 | 中 | lesson-01-03 AMW 細節 | 課文「50 多家、2018 年成立、100% Marlborough、須通過 SWNZ、採收 18 Brix 以上」。官方頁：2018-06-16 發布；發布時 36 家承諾加入，現稱超過 60 家；要求「認可的永續計畫」（未指名 SWNZ）、「最低採收成熟度」（未給 Brix 數字）、盲品小組、年度產量上限 | 2018、100% Marlborough、盲品屬實；「18 Brix」「須 SWNZ」「50 多家」未能證實，建議改述或標未核對（未改） |
| 8 | 低 | lesson-01-02 小測「產區緯度 南緯34–47度」 | 34–47° 是全國國土範圍；葡萄園實際約 36°S（Northland）至 45.5°S（Central Otago／Waitaki 一帶）。題幹問的是「葡萄酒產區」 | 改題幹為「國土」或改答案範圍（未改） |
| 9 | 低 | lesson-01-01「世界第一個全國性永續計畫」 | NZW 官方只說 SWNZ 是「全球唯一同類型（結合葡萄種植與釀造）」，未自稱「第一個」 | 建議改為官方措辭 |
| 10 | 低 | 課文「Central Otago 頁岩與石灰岩」（L1 題庫 q5 與 01-02 重點） | 01-02 課文本身寫「片岩 schist」，但題庫 q5 選項「頁岩與石灰岩」；Central Otago 一般為片岩（schist）。Waipara 才是石灰岩 | 題庫 q5 建議改為「片岩」（未改，需同步調整選項與解析） |
| 11 | 低 | i18n 首頁 | zh-TW home.js 描述同時寫「18 個產區」與「17 產區互動地圖」（migration 描述為 17） | 統一數字（需與地圖實際產區數核對） |
| 12 | 資訊 | 三語 | 課文／題庫為 public/ 下的單語（zh-TW）JSON，非 i18n 檔；本次未新增使用者可見文字 | 無需處理；若要提供英日版屬於大型工程 |
| 13 | 資訊 | 結構 | course-structure 的 36 課、slides 檔、模組編號一致無重複；L2 模組 03 的 12 課順序為 03-01,05–08,02,09–12,03,04（刻意分組，但 id 順序跳號）；lesson-05-02～05-06 與各 review 無 .html 版（僅 slides，屬設計） | 無需處理 |
| 14 | 資訊 | 存取 | 此為已上線公開課（minimumTier free；migration 為 active=true、有定價），不適用「新課程管理員專屬」規則；未動定價 | — |

## 已查證無誤
- Wine Act 2003、GI (Wine and Spirits) Registration Act 2006 於 2017 年 7 月生效（Wine with Seth；IPONZ 官網）。
- 紐歐 FTA 2024-05-01 生效，GI 互惠保護（IPONZ 註冊簿可見 2024-05-01 的歐盟 GI）。
- 2025 年出口約 NZ$21 億；約 90% 外銷；產量約占全球 1% 多（NZW 新聞稿、Vinetur）。
- SWNZ：約 98% 葡萄園面積、約 90% 產量（NZW 2025 永續報告，2025-04-14）。
- Montana 2000 買下 Corbans；Allied Domecq 2001 接手、Pernod Ricard 2005 併購 Allied Domecq（Wikipedia）。
- Ata Rangi：Clive Paton 買下 5 公頃礫石牧地（Ata Rangi 官方 40 週年頁）；Abel clone 1980 種植。
- AMW：2018-06-16 發布；100% Marlborough 果源；獨立盲品審核。

## 無法查證（建議標「未核對」或補來源）
Marsden 1819-09-25 之細節、Busby／d'Urville 1840、Bragato 1895、1919 公投差距 3,263 票、Marlborough 日照 2,400 小時與日夜溫差 11°C、UV 高 40%、Central Otago 夏季日夜溫差 20°C 以上、Gimblett Gravels 1991 年約 20 公頃、Omahu Gravels 800 公頃、Bridge Pa Triangle 2,100 公頃、03-11 酒莊創立年份（除 Ata Rangi 外）。本次未逐一查官方來源。

## 本次修改
- `lesson-01/03/05-review-questions.json`：僅重排選項順序並更新 `correct`；題目、選項文字、解析不變。

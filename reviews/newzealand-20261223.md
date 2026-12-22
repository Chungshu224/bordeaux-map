# 紐西蘭課程檢視報告（2026-12-23）

- 選課：`newzealand`（router 課程清單去重排序共 38 門；2026-12-23 天數 20810，20810 mod 38 = 24 → newzealand）
- 檢視範圍：`public/newzealand/modules/course-structure.json`（6 模組、36 課）、`lessons/*-slides.json` 33 檔與 3 個複習題庫（共 270 題）、`NZSlideViewer.vue` 顯示邏輯、migration `20260420200000_add_australia_newzealand_courses.sql`、router。課文放在 `public/newzealand/modules`（非 src/data）。
- 未做：沒有紐西蘭煙霧測試（scripts 內無）；未建置／未跑手機寬度（本次只改 JSON 一處資料，未動程式）。

## 發現清單

| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| 1 | 高（已修） | `lesson-05-01-slides.json` 第 11 張（灌溉管理時間線，`timeline`） | 該張使用 `events/period/description`，但 `NZSlideViewer.vue` 的 timeline 只讀 `items/year/text`；整個 34 張 timeline 只有這張格式不同，等於時間線畫面是空的，測驗卻考 RDI | 已把鍵名改成 `items/year/text`（保留 `importance`） |
| 2 | 中 | 5 張 comparison 的 `regionComparison`（lesson-05-01 第17張、05-02 第9、18張、05-03 第4張、05-review 第3張）；另 05-01 第 11 張的 `importance` | `NZSlideViewer.vue` 完全沒有使用 `regionComparison`（grep 0 筆），機械化比例（Marlborough 90%+、Central Otago 10%、Hawke's Bay 40–60%）等內容從未顯示。05-02 的碳足跡兩張還把「2050」「20+」塞進 `mechanization` 欄位，結構誤用 | 決定要在 comparison 版面加一個區塊顯示，或把內容併入 left/right；碳足跡兩張欄位重新命名 |
| 3 | 中 | 永續認證覆蓋率不一致：lesson-01-xx 寫「約98%」；lesson-05-02 寫「96%（2023）」「95%+」「80%（2012）」 | NZ Winegrowers 官方 Fast Facts：「98% of New Zealand's vineyard area operates under an independently audited sustainability programme」（nzwine.com/en/media/story/fast-facts-nz-wine） | 05-02 的時間線與總結改成最新 98%，並標示年份；「全球最高」「全球首個產業級認證」未核對，建議標註或移除 |
| 4 | 中 | 緯度題：lesson-01-02 第2張與題目「葡萄酒產區橫跨緯度」答案「南緯34到47度」 | 34–47 度是國土範圍；NZ Winegrowers：「Wine regions span latitudes of 36 and 46 degrees」，國土長約 1,600 km | 題幹若問葡萄酒產區，答案應改 36–46°S；或改問國土範圍 |
| 5 | 中 | AMW（Appellation Marlborough Wine）段落（lesson-01-03） | 課文「由50多家酒莊於2018年成立」「採收糖度須達18 Brix以上」。官方與 Jancis Robinson（2018-06-07）：創立 2018，發起時 36 家認證成員，現網站稱 60+ 家；官網只說「達到 AMW 認證的成熟度」，**沒有 18 Brix 數字**（Jancis 的條件是適當產量與永續計畫） | 「50多家」改為「創立時 36 家、現約 60 家以上」；18 Brix 查不到官方出處，建議移除或標「未核對」 |
| 6 | 低 | lesson-01-03「目前已有約23個地理標誌」 | IPONZ 頁面只確認 GI 法 2017 年生效（《Geographical Indications (Wine and Spirits) Registration Act 2006》），未提供數量；2024 年 NZ–EU FTA 後 GI 登記數已增加 | 數字無法查證，建議標「未核對」或改查 IPONZ 登記冊後更新 |
| 7 | 低 | Gimblett Gravels（lesson-03-05 附近） | 「1991年僅約20公頃」查無出處；官方資料：1981 年 Chris Pask 首次種植、約 800 公頃、2001 年協會成立、95% 土壤規則皆吻合 | 20 公頃標「未核對」 |
| 8 | 低 | 題庫答案位置 | 全站 270 題：正解 B 共 180 題（67%）、C 60、A 19、D 11。`lesson-01-review` B 20/30、`lesson-03-review` B 25/30、`lesson-05-review` B 29、C 21。另 201/270 題的正解是最長選項 | 以腳本重排選項（會連同 explanation 檢查），並縮短過長的正解；可由我下次處理 |
| 9 | 低 | 課表結構：`module-03/04` 為 Level 2，`module-06`（品酒，含 Level 1 複習）排在 Level 3 之後；`lesson-03-review` 在 module-04、`lesson-01-review` 在 module-06 | 課程順序與 Level 標記不直覺，但各 id 與檔案一一對得上，無重複 id | 若要整理順序需連同 UI 進度邏輯一起改，只列出 |
| 10 | 資訊 | 三語 | NZ 課文 JSON 僅有繁中；`home.js` 的 en/ja 有課程卡片文字，課文內容無 en/ja 版本（舊課程既有狀況） | 若要補三語需整批翻譯，請決定是否排程 |
| 11 | 資訊 | 存取 | NZ 為已販售課程（`requiresAuth`、free tier、migration active=true），不屬管理員專屬課程；migration 時間戳 `20260420200000` 無重複 | 無需調整 |

## 已查證無誤
- 2025 出口值約 NZ$21 億、約 90% 外銷（NZ Winegrowers 2025 Annual Report 新聞稿：over $2.10 billion、90% to global markets）
- Geographical Indications 法 2017 年生效（IPONZ）
- Ata Rangi 與 Felton Road 於 2010 年獲 Tipuranga Teitei o Aotearoa（Drinks International 2010-02-26）
- Gimblett Gravels：約 800 公頃、1867 年洪水使 Ngaruroro 河改道露出 Omahu 礫石、1981 年 Chris Pask 首次種植、2001 年協會成立、95% 土壤規則（Wine With Seth 引用協會規章，二級來源）
- Villa Maria 1988 年購入 Ngakirikiri（The Buyer 引 Karen Fistonich）；Trinity Hill 1993 年；Montana 1973 年於 Marlborough 大規模種植、Cloudy Bay 1985 年（常見共識，未逐筆對照官方）
- 「85% 規則」、全球產量約 1%、SWNZ 1995 年推行（官方 Fast Facts）
- 題庫結構：270 題皆有 4 個不重複選項、`correct` 在範圍內、皆有解析

## 無法查證
- 紫外線比同緯度歐洲高約 40%（無出處）
- Central Otago 重大霜害年份 2006、2011、2016（無出處）
- Gisborne 1921 年 Wohnsiedler、1972 年 Corbans 270 萬公升、1974 年 Montana 首支商業 Chardonnay
- 碳足跡 2010–2020 降低 20%（lesson-05-02 兩處與「某酒莊減少 40%」並列，來源不明）
- 銅製劑「歐盟 4 kg/ha/年（2019 起）」為歐盟規定，課文用於紐西蘭脈絡，建議說明適用範圍

## 本次修正
- `lesson-05-01-slides.json` 第 11 張：events/period/description → items/year/text（#1）

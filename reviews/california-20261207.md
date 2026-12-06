# 加州（california）課程檢視 — 2026-12-07

- 今日選課：**california**（課程清單共 38 門，依字母排序；自 1970-01-01 起算 20793 天，20793 mod 38 = 7，即第 8 門）。清單取自 `src/router/index.js` 去除平台頁（pricing、dashboard、login 等）後的第一層路徑。
- 檢視範圍：`src/data/california/ca-l1-1…ca-l3-4`（18 課，約 175 題）、`src/stores/californiaLearningStore.js`、`src/locales/{zh-TW,en,ja}/california.js` 與 `lessons/california/*.json`、migration `20260421200000_add_california_course.sql`、`lessonContentLoader.js` 映射。
- 未執行：此課沒有 `*_FACT_CHECK.md`、`*_COURSE_FRAMEWORK.md`、煙霧測試，故未建置與跑測試；未逐題核對所有事實，只抽查下列項目。
- 假設：California 是既有的付費課程（router 為 `minimumTier: free`＋Level 2 起需購買，migration `active=true`、有定價），所以「管理員專屬、不販售」規則（f）不適用，未更動任何定價。
- 本次**未修改任何課程內容**，只新增本報告，所有問題等使用者決定。

## 發現清單

### 中（建議處理）

1. **正解位置嚴重集中在 B**
   - 位置：`src/data/california/*.js` 全部 18 課的題庫。
   - 證據（正解選項索引統計，0=A、1=B…）：ca-l2-1 共 8 題全為 B；ca-l1-2 7/8 為 B；ca-l1-6 7/8；ca-l3-2 7/8；ca-l3-1 7/8；ca-l2-4 15/20；ca-l3-4 13/20；ca-l1-8 12/19。只有 ca-l1-9 分布較均勻（A1、B2、C4、D5）。學習者不讀題也能高機率猜中。
   - 建議：重新排列選項順序使正解均勻分布。注意 l1-9 的 en/ja 題庫有逐題翻譯（`options.N`、`correct` 以索引對應），改順序時三語要同步。
2. **英文／日文題庫未翻譯（17/18 課）**
   - 位置：`src/locales/en|ja/lessons/california/*.json`。
   - 證據：這些 overlay 只翻譯投影片 `title`／`content`，沒有 `componentProps.slide.questions.*` 鍵；只有 ca-l1-9 有 12 題完整翻譯。對照 southwest（114 鍵）、provence（126）、austria（84）、chile（94）等課，題庫都有翻譯。英日使用者在課文是英／日文、測驗卻是中文。
   - 建議：補翻 ca-l1-1…ca-l3-4 的題幹、選項與解析（約 160 題），或先確認是否為有意的分階段計畫。
3. **zh-TW 與 ja 的 `california.js` 缺 ca-l1-5…ca-l1-8 的課名／描述**
   - 位置：`src/locales/zh-TW/california.js`、`src/locales/ja/california.js` 的 `lessons`；en 版有完整 18 課。
   - 證據：zh-TW、ja 只有 14 個課 id（缺 l1-5、l1-6、l1-7、l1-8）。日文介面這四課的標題與簡介會缺字或退回其他語言。
   - 建議：補上四課的 title／description（zh-TW 可沿用 store 內的中文課名；ja 需翻譯）。
4. **「加州約占全美 85%」已與官方數字不符**
   - 位置：`ca-l1-1.js` 題 2（options D 為正解「約 85%」，explanation 同）、投影片標題「全美 85% 葡萄酒」（約第 61、69 行）；`ca-l1-9.js` 也提到本課程其他課寫約 85%。
   - 證據：Wine Institute 統計頁寫加州平均占全美葡萄酒產量 **81%**（多年平均）；同頁逐年表 2024 年約 78%（508,246,015 / 647,701,604 加侖）、2023 年約 80%。
   - 建議：改為「約八成（約 80%）」，並把選項改成 50% / 65% / 80% / 95% 之類的區隔，標註出處與年份。因涉及選項重設與三語，未自動修改。

### 低

5. **AVA 數量說法不一致**：ca-l1-1 投影片寫「逾 150 個 AVA」；ca-l2-5、zh-TW tagline、`CaliforniaRegionSelector.vue`（154 個）、`CaliforniaLevelSelector.vue`（154+）用 154。TTB 已建立 AVA 清單頁目前列加州 154 個，建議 l1-1 改為 154 並與其他處一致。
6. **ca-l1-1 題 3 選項釋義**：解析稱「標示 AVA 須 85%」，與 ca-l1-9 的 95%（葡萄園名稱）不同，屬不同規定，並無錯誤，但建議在 l1-1 補一句區分，避免學習者混淆。
7. **ca-l1-9 在 zh-TW lessons json 沒有檔案**（以及 ca-l2-5）：zh-TW 以資料檔本身為原文，json 只是覆蓋層，不影響功能，僅提醒其他課的 zh-TW json 並非必要。
8. **缺少煙霧測試**：`scripts/` 沒有 california 的 smoke test，建議比照其他課補一份（至少載入 `/california/course` 與各課）。

## 已查證無誤

- ca-l1-1 題 8：Wine Institute 2022 研究——加州葡萄酒與葡萄產業年貢獻 **730 億美元**、全美 **1,705 億美元**、加州 **42.2 萬** 全職等效就業（來源：Wine Institute 新聞稿〈California Wines Pour Jobs and Dollars into Economy〉）。
- Crystal Springs of Napa Valley 為 Napa 第 17 個子 AVA：Federal Register 2024-10-16（89 FR，2024-23655）公布，同時修訂 Calistoga；TTB 已建立 AVA 清單頁列在 Napa County 下。與課文「2024 年底」、「隔 2011 年 Coombsville 13 年」相符。
- TTB 已建立 AVA 清單頁：全美 280 個、加州 154 個（支持 ca-l2-5 與介面的 154）。
- Napa Valley 1981 為加州第一個 AVA、Judgment of Paris 1976 等一般史實與 ca-l1-1/1-3 題解一致（未逐一溯源）。
- 結構：store 的 18 個 lesson id 與 `src/data/california/` 檔案、`lessonContentLoader.js` 映射完全對得上；en 與 ja lesson json 鍵集合在每課都一致；題庫無重複選項、字母標示與位置一致、`correct` 皆在範圍內、每題皆有解析。

## 無法查證（未核對）

- ca-l1-3 題 5「Crystal Springs 全區約 230 英畝葡萄園」：Federal Register 頁面被擋（robots），無法確認，建議標「未核對」或查 TTB 規則全文。
- ca-l1-3 題 7「Napa Green 涵蓋約 94% 會員」「40% 認證酒莊位於 Napa County」：未找到可查證的最新出處；建議標註年份。
- ca-l1-1 題 5「AXR1 逾 5 萬英畝、重建成本逾 10 億美元」、題 9「全球第 4 大產量」：未查證。
- ca-l1-9 的 Wine Institute 簡報數字（面積、認證數量等）：簡報本身已註明出處與不一致處，未獨立核對。
- ca-l1-4／ca-l3-* 的 Sonoma 19 個 AVA、Paso Robles 子 AVA 數、各品種面積等：本次未逐項核對。
- 大多數題目的事實內容（共約 175 題）僅依今日時間抽查 l1-1 與 l1-3 兩課；其餘各課建議在後續輪到或另排時間處理。

## 需要使用者決定

1. 是否要統一重排各課題庫選項（發現 1），以及是否補翻 160 題 en/ja（發現 2）。
2. 是否把「85%」改為約 80%，以及 AVA 數字統一為 154（發現 4、5）。
3. 是否補 ja／zh-TW 的 l1-5～l1-8 課名簡介（發現 3）。

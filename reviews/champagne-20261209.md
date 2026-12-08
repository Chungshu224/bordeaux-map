# 每日課程檢視：champagne（香檳）— 2026-12-09

**選課**：router 課程路由去重、字母排序共 38 門；今天（台北時間）序號 = 20795 天 mod 38 = 9（0 起算）→ **champagne**。
**假設**：清單排除 `/pricing` 與非課程頁（dashboard、login、forum 等）；`/x/course`、`/x/map` 視為同一門。

**檢視範圍**：21 課課文與 85 題測驗（`src/data/champagne/ch-l*.js`）、`gameData`／`flashData`、en／ja lesson overlay 與 `champagneUi`、`CHAMPAGNE_COURSE_FRAMEWORK.md`、migration `20261026000200_add_champagne_course.sql`、村莊 geojson、router／PlatformHome 存取規則；執行 `scripts/check-champagne-i18n.mjs`、`check-champagne-final.mjs`。
**未做**：本課無煙霧測試腳本，未建置、未跑 vite preview；無實機地圖檢查（無 Mapbox token）；無 `*_FACT_CHECK.md`（查證記錄在 FRAMEWORK 第 7、10、12–14、16 節）。

## 發現清單

| # | 嚴重度 | 位置 | 證據 | 處理 |
|---|---|---|---|---|
| 1 | 中 | `ch-l1-1`、`ch-l1-4`、`ch-l2-5` 與對應 en／ja；`champagneUi` en／ja；`ChampagneLevelSelector.vue`；`champagneLearningStore.js`；migration description | 課文寫「D3 與 D5（氣泡酒）」。WSET Diploma 單元：D3 Wines of the World、**D4 Sparkling Wines**、D5 Fortified Wines（[WineWithSeth 整理](https://www.winewithseth.com/winewiki/wset-diploma-level-4/)、[WSET 規格](https://www.wsetglobal.com/media/17609/wset_l4wines_specification_en_august-2025.pdf)）。本站 sparkling 課程也用 D4；FRAMEWORK 設計稿原寫 D3／D4。 | **已修正**（14 檔，D5→D4；i18n 檢查結果與修改前相同） |
| 2 | 中 | 全部 85 題 | 正解為四個選項中**唯一最長**者：57／85（67%，隨機約 25%）；以更嚴格標準（明顯長於其他選項平均 1.6 倍）仍有 43 題。考生可不讀內容猜長選項。位置分布尚可（A19／B21／C26／D19），選項無重複、正解皆在範圍、皆有解析。 | 僅報告。建議逐題把錯誤選項補到相近長度，或縮短正解 |
| 3 | 低（時效） | `ch-l3-5` 商業產量段 | 課文只列到 2025（9,000 kg/ha）。2026 年採收的商業產量已定為 **8,800 kg/ha、連續第四年下降**（媒體：[Canal32](https://www.canal32.fr/champagne-le-rendement-2026-est-fixe-a-8-800-kg-par-hectare)、[France 3](https://france3-regions.franceinfo.fr/grand-est/marne/epernay/vendanges-2026-en-champagne-le-rendement-commercialisable-fixe-a-8-800-kg-de-raisin-a-l-hectare-a-nouveau-en-baisse-3390265.html)）；未取得 Comité 官方公告原文。 | 僅報告（需三語新增）。建議補一句並標「媒體引述」；不進測驗 |
| 4 | 低（可補查證） | `ch-l1-3`（及 FRAMEWORK 第 12 節第 3 項） | 課內因日期有出入而「不寫 Chardonnay Rosé 確切日期」。Comité 新聞稿（2025-10-16）寫明：**自 2025-07-31 起納入 AOC 規格，香檳許可品種共八種**（[新聞稿 PDF](https://www.champagne.fr/system/files/2025-10/Communique%cc%81%20de%20presse%20-%20Chardonnay%20Rose.pdf)）。同一份稿件一處稱其為主要品種、另一處稱「minoritaires」，措辭不一。 | 僅報告。可補寫「2025 年 7 月 31 日起納入規格」，仍不進測驗 |
| 5 | 低 | `ch-l1-1` 第 3 張「Reims 加冕」 | 課文稱「Comité Champagne 記載國王自 898 年至 1825 年在 Reims 加冕」。1825（Charles X，最後一位）有 [Wikipedia](https://en.wikipedia.org/wiki/Coronation_of_the_French_monarch) 佐證；該頁稱穩定於 Reims 加冕是自 1027 年起，**未能查到 898 年的出處**。 | 僅報告（無法查證）。建議回查 Comité 原文，或改寫為「中世紀起至 1825 年」 |
| 6 | 低（商業規則） | migration `20261026000200` | courses 價格為 1200／2400／290／1800／590／3600（沿用希臘暫定值），active=false、show_on_home=false、router 與 `ADMIN_ONLY_COURSES` 皆維持管理員專屬、定價頁無香檳。較新的 Turkey migration 價格為 0。 | 僅報告（規則禁止動定價）。若要與最新慣例一致需由您決定；此 migration 尚未套用，若已套用，DB 內 description 仍是舊的 D5 字樣（需另行更新） |
| 7 | 低 | `public/champagne/champagne_crus.geojson` | 合併新鎮整塊標為 Grand Cru：Aÿ-Champagne（含 Bisseuil、Mareuil-sur-Aÿ）、Val de Livre（含 Tauxières）、Blancs-Coteaux（含 Vertus、Voipreux），地圖會高估 Grand Cru 範圍。FRAMEWORK 15.1 已說明 `members`。 | 僅報告。建議確認地圖資訊面板／圖例有提示（本次未實機檢查） |
| 8 | 資訊 | `ch-l1-4` ja | i18n 檢查「同原文 1」為 `slides.5…options.2`（約 20 bar），已知誤報，與修改前一致 | 無需處理 |

## 已查證無誤
- 17 個 Grand Cru 為漢斯山 9／馬恩河谷 2／白丘 6，與 `crus.json`、geojson（17 個多邊形）一致。
- 2025 年出貨約 2.66 億瓶、出口近 1.52 億、法國約 1.14 億（Comité 新聞稿 2026-01-17，[PDF](https://www.champagne.fr/system/files/2026-01/Communiqu%C3%A9%20de%20presse%20-%20Exepeditions%202026%20VF.pdf)）；出口占比 57% 為課內自行計算（152÷266）。
- 2025 營收約 57 億歐元（−1.7%）有二手來源（[Portail Vins](https://www.portail-vins.com/champagne-export-2025-volumes-stables-chiffre-affaires-recul/) 引 Journal des Entreprises），與課文「暫定約 57 億」一致；仍為二手。
- WSET：D3 為 Wines of the World（修正後課文一致）。
- 三語：lesson en／ja 逐鍵缺漏 0、多餘 0（`check-champagne-i18n`）；`check-champagne-final` 全部通過。
- 存取：router `requiresAdmin: true`；`ADMIN_ONLY_COURSES` 含 champagne；migration active=false、show_on_home=false。
- 題庫結構：無重複選項、正解皆在範圍、皆有解析。

## 無法查證／未重查
- 898 年加冕（見 #5）。
- 其餘事實（INAO 規格各項數字、UNESCO 2015-07-04、muselet 1844、甜度邊界、Voltis 5%／10% 等）本次**未重新查證**，沿用 FRAMEWORK 第 12–16 節先前階段對 INAO 規格與 Comité 文件的結論。
- 2025 全年營收、庫存、集團持股：仍無官方 2025 全年數字。

## 需要您決定
1. 題庫正解偏長（#2）是否要統一重寫選項長度。
2. 是否補 2026 商業產量與 Chardonnay Rosé 日期（#3、#4，需三語）。
3. migration 價格是否改為 0；若 migration 已套用，是否更新 DB 的 description（#6）。

# Languedoc-Roussillon 課程檢視(2026-12-20)

**今日選到:** `languedoc`(router 課程清單共 38 門,序號 21 = 20807 mod 38)
**範圍:** 16 課課文與題庫(lg-l1-1 至 lg-l3-5)、三語 JSON、課程路由、migration、學習 store。此課程沒有 `*_FACT_CHECK.md`,也沒有 smoke test,所以沒有執行 smoke test,也沒有檢視手機版版面。

## 發現清單

| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| 1 | 中 | 全部 16 課題庫 | 114 題的正解位置:A(0) 51 題(45%)、B(1) 16 題(14%)、C(2) 42 題(37%)、D(3) 僅 5 題(4%)。數值型選項多依大小遞增排列,正解多落在 A 或 C。 | 重排選項順序,並同步調整 en/ja。這不是單純錯字修正,所以沒有自動修改,請你決定是否要做。 |
| 2 | 中 | lg-l1-4、lg-l2-5、lg-l1-5 Q11、lg-l3-2 | 課文寫 VDN 加入「5–10% 烈酒(至少 95% abv)」,並標示來源為 Wine With Seth。Wine With Seth 的 VDN 頁面現在寫「至少 96% vol」,為葡萄烈酒、占醪液體積 5–10%。其他可查來源(gov.uk、國民議會答問)沒有寫酒精度數。 | 建議核對 INAO 各 VDN 規格(cahier des charges)後,再決定 95 或 96。官方來源沒找到,所以未修改。 |
| 3 | 中 | lg-l1-5 Q11、lg-l1-1、lg-l2-4 | 課文與題目寫「Roussillon 約占法國 VDN 的八成」。Wine With Seth 該頁寫的是 Roussillon 占法國「強化酒」的 75%,沒有明說是 VDN 的 75%。 | 改成「約四分之三至八成(各來源不一)」,或直接移除該題。 |
| 4 | 低 | lg-l1-4 金字塔 / lg-l3-4 | 課文列「5 個村莊級 AOP:Boutenac、Faugères、La Clape、La Livinière、Montpeyroux」,但 Pic Saint-Loup、Terrasses du Larzac、Saint-Chinian、Corbières、Minervois 等也都是獨立 AOC。lg-l3-4 Q2「下列哪個不是村莊級 AOP」以 Fitou 為正解,Pic Saint-Loup 等同樣不在五個之列。Montpeyroux 的地位已在課文標註仍在變動,但 Q1(11 個 DGC)的清單內含 Montpeyroux。 | 在題幹或選項改用不含爭議的產區,或在解析註明「僅指 Languedoc 金字塔內」。 |
| 5 | 低 | lg-l2-5 | 標題原為「三種熟成路線」,內文只描述兩種(還原式與氧化式)。**已修正為「兩種」**,三語同步修改。 | — |
| 6 | 低 | `supabase/migrations/20261102000000_add_languedoc_course.sql` | `active=false`、`show_on_home=false`,符合不販售規則;但價格欄為 1200/2400、290/1800、590/3600,不是 0(內文註明沿用希臘課程暫定值,austria 等其他課程也是同樣寫法)。時間戳記沒有與其他檔案重複。 | 依你的規則,請決定是否把價格改成 0。我沒有動定價。 |
| 7 | 低 | lg-l3-3 | 「拔樹方案每公頃最高 €4,000、預算 1.2 億歐元」引用 Pleinchamp 2024-11-08,屬時效性資料。 | 之後可補 2025–2026 年的後續方案。 |
| 8 | 資訊 | lg-l2-4 等 | 多處標註「資料較舊」「來源不一致」並已排除在測驗外,做法一致,沒有問題。 | — |

## 已查證無誤
- **Languedoc AOC 2023 規格(INAO PNO 2023 規格文件):** 主要品種至少 50%、Mourvèdre 加 Syrah 至少 20%、Carignan 與 Cinsaut 各上限 40%、基礎產量紅 50 / 粉紅 54 / 白 60 hL/ha、最低種植密度 4,000 株/公頃、共 11 個 DGC(名單與課文一致)。課文未提 Grenache 加 Lledoner Pelut 在有 Carignan 時至少 20% 的條件。
- **Fitou(Wine With Seth,Wikipedia):** Carignan 至少 40%、Carignan 加 Grenache 至少 60% 且各至少 20%、單一品種不超過 80%、陳年至少 9 個月、最高 54 hL/ha、平均約 40 hL/ha、約 2,500 公頃、9 個村鎮。均與課文一致。
- **三語完整度:** 16 課的 en、ja JSON 與 zh-TW 資料逐鍵比對,沒有缺漏或多餘的鍵(32 組皆為 0)。en 檔案沒有殘留中文。
- **題庫結構:** 沒有重複選項、答案索引都在範圍內、每題都有解析,也沒有答案直接出現在題幹的題目。
- **課文與測驗對應(抽查):** 抽查多題,測驗考的內容都在課文頁面實際顯示。
- **存取規則:** `/languedoc` 路由有 `requiresAdmin`,PlatformHome 卡片只對管理員顯示,migration 的 active/show_on_home 為 false。

## 無法查證
- 各 AOC 的細部規格(Pic Saint-Loup、Terrasses du Larzac、La Clape、Banyuls Grand Cru、Maury、Rivesaltes 的比例與年份):未取得 INAO 規格文件,維持課文原本引用的二手來源。
- Languedoc 金字塔中 Montpeyroux「2026 年 2 月 INAO 確認」:我沒有查證這一點。
- Pays d'Oc 58 個品種、75 個 IGP 的 6 + 28 + 41 結構、2024 年出口 −6%:沒有逐項核對。

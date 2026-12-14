# 每日課程檢視：fortified（全球強化酒專論）— 2026-12-14

- 選課依據：router 課程清單（去除 /course、/map 重複，排除非課程路由）共 **38 門**，字母排序；天數 20801 mod 38 = 15 → 第 16 門（索引 15）**fortified**。
- 檢視範圍：`src/data/fortified/*`（lessons、level1–3 Content、gameData、regions）、FORTIFIED_FACT_CHECK／COURSE_FRAMEWORK、migration 三支、router／PlatformHome／PricingPage 的存取設定、`scripts/fortified-smoke-test.mjs`（已建置並跑完：**全部通過**，21 課無橫向溢出、無 JS 錯誤）。
- 假設：課程無 en／ja 在地化檔（見 F4），因此本次**不修改任何使用者可見文字**，全部只寫進報告。本分支只有此報告。

## 發現清單

| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| F1 | 中 | level2Content `fo-l2-1` 第一段；regions.js `jerez` note | 第一段寫「陳年**必須**在 Jerez、El Puerto、Sanlúcar 三城之一進行」，下一段卻說「陳年三角限制已被取消」，自相矛盾。Consejo 官網（sherry.wine/recent-regulatory-changes）：Trebujena、Lebrija、Chipiona、Rota、Chiclana、Puerto Real 的酒窖現可完成陳年並保有 DO。Quiz「Manzanilla 陳年地」仍正確（僅 Sanlúcar）。 | 改為「過去限於三城，現已擴及更多市鎮；Manzanilla 仍僅 Sanlúcar」；regions.js 同步。須三語。 |
| F2 | 中 | `fo-l2-1` practice／`fo-l3-3` 表／regions `sanlucar` | Consejo 官網：新規 Fino 產自 DO 內**除 Sanlúcar 以外**的市鎮，Sanlúcar 現有 Fino 有 10 年過渡期，Sanlúcar 的生物陳年酒一律歸 Manzanilla；該頁註明「尚待歐盟核准」（取得日 2026-12，未確認最終狀態；EUR-Lex 2026 已有 Jerez 規格修訂公告 C/2026/4549，未逐條核對）。課文「Fino 在 Jerez 或 El Puerto 陳年」符合新規，但缺 Sanlúcar 例外與過渡期說明。 | 補一句說明；待確認歐盟核准狀態後再定稿。 |
| F3 | 中 | `fo-l3-4` Q1、`fo-l3-7` Q8、`fo-l1-5` terms | 題幹「“Colheita” 代表？」干擾項含「Madeira 的等級」，但 Madeira 也有 Colheita（Harvest，單一年份、最少 5 年桶陳；來源：winewithseth，二手；Frasqueira 為 20 年以上）。該干擾項並非明確錯誤，答案有歧義。 | 題幹加「Port 酒標上的」，或換掉干擾項；l1-5 術語已註明「分別為 Port 與 Madeira 用語」，但 Colheita 在兩區都有，需改寫。 |
| F4 | 中（三語） | 全課程 | `src/locales/{zh-TW,en,ja}` 沒有任何 fortified 課程文字（home.js 僅有 Diploma 總覽字樣）；課文、題庫、UI 皆寫死繁中。其他課程（如 rhone、california）有 `locales/en/lessons/...`。 | 開放給使用者前需補 en／ja；管理員專屬階段可暫緩，請決定。 |
| F5 | 低 | 題庫整體 | 66 題中正解為最長選項者 42 題（64%）；正解位置 A/B/C/D = 0:18、1:13、2:23、3:12（content.js 固定輪轉，分布尚可，但 C 偏多）。多處干擾項明顯荒謬（如 l3-5 Q1「酒標顏色」、l3-7「都相同」、「瓶子大」），可由常識排除。 | 日後補題時讓干擾項長度與合理性接近；l3-5 Q1 解析「標籤顏色與成本無關」亦欠妥。 |
| F6 | 低 | lessons.js／課表 | 21 課 id 與 content 完全對應；評量題數 8／10／12 與課文宣稱一致；無重複選項、答案無越界、皆有解析、無重複題幹。 | 無需處理（列為已查證）。 |
| F7 | 低（時效） | `fo-l2-2` en rama 段 | 「2026 年 1 月 D5 考試首度出現 en rama」僅單一報導（thedrinksbusiness），課文以事實語氣陳述。 | 加「據報導」或移除；未核對。 |

## FACT_CHECK 待核對項目的新結論（官方來源）

| 項目 | 結果 | 來源 |
|---|---|---|
| Fino Viejo／Manzanilla Pasada 最少平均 7 年 | ✅ 官方確認（原為二手吻合） | sherry.wine/recent-regulatory-changes |
| Fino／Manzanilla 最低酒精 15%、Oloroso 17% | 官網以「例」列出 15%／17%，並說若天然達標可不加烈；Amontillado 數字仍未取得。 | 同上 |
| LBV 桶陳 4–6 年後裝瓶 | ✅ IVDP | ivdp.pt/en/wines/port-wines/special-categories/ |
| Colheita 木桶最少 7 年 | ✅ IVDP 官方（原為二手） | 同上 |
| **Vintage Port**：矛盾「桶陳 2 年 vs 3 年」 | **可解**：IVDP 寫「採收後 2 至 3 年內裝瓶」。課文寫「桶陳短」無誤；⚠ 段落可改為此官方說法。 | 同上 |
| Reserve Tawny 最低桶陳 6／7 年 | **仍無解**：IVDP 該頁僅稱「橡木陳年」，未列年數。保持 ⚠。 | 同上 |
| Banyuls 以 Grenache Noir 為主（原 ❓） | ✅ INAO CDC：Grenache noir 至少 50%，紅酒須以其為多數。FACT_CHECK 可改 ✅，l2-6 Q1 合法。 | extranet.inao.gouv.fr/fichier/PNOCDCBanyuls.pdf |

## 已查證無誤
- 兩段式 Sherry 概念、Port 類別家族（LBV 屬 Ruby 系、Colheita 屬 Tawny）、Madeira 四品種甜度排序、Rutherglen 四級排序、VDN 產區歸屬（Beaumes-de-Venise／Rasteau 屬 Rhône）。
- 存取與商業規則：router 的 `/fortified`、`/fortified/map` 皆 `requiresAdmin`；PricingPage `NOT_FOR_SALE_IDS` 含 fortified；PlatformHome `ADMIN_ONLY_COURSES` 含 fortified；migration `active=false`、`show_on_home=false`、價格 0。
- 煙霧測試全數通過（存取、21 課、評量鎖定與通過、5 種遊戲、地圖 15 產區、筆記、手機寬度無溢出）。

## 無法查證（未動）
- Topaque 2011 年改名、Rutherglen 各級平均年齡與分類起始年、Madeira 年齡等級界線、Reserve Tawny 年數、Amontillado／Oloroso 最低酒精度、Marsala 是否屬 D5 範圍、en rama 考題。

## 需要使用者決定
1. F1／F2：是否授權依官方說法改寫 l2-1／regions／l3-3（需同時提供 en、ja）？
2. F3：Colheita 題幹是否加「Port」限定？
3. F4：fortified 三語在地化的時程。

## 後續處理（使用者回覆後）
- F1／F2：已依 Consejo Regulador 官網改寫 `fo-l2-1`（陳年三角、Fino Viejo 7 年、Fino／Sanlúcar 新規與 10 年過渡，註明歐盟核准狀態以最終公告為準）與 regions.js 兩處備註。
- F3：兩題 Colheita 題幹加上「Port」；`fo-l1-5` 術語補述 Madeira 的 Colheita。
- F4：使用者表示專論僅自用，不需 en／ja，維持僅繁中。

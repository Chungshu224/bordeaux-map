# 全球氣泡酒專論（sparkling）檢視報告 2027-01-02

- 今日選課：sparkling（課程清單共 39 門，台北日期 2027-01-02 的序號 20820 mod 39 = 33；前一日序號 32 為 spain，與既有 review/spain-20270101 吻合）。
- 範圍：lessons.js、level1/2/3Content.js（21 課、68 題）、regions.js、gameData.js、SPARKLING_FACT_CHECK.md／COURSE_FRAMEWORK.md、三支 migration、router、PlatformHome、煙霧測試。
- 建置與煙霧測試：假 Supabase 環境變數建置成功；`scripts/sparkling-smoke-test.mjs` 全部 PASS（存取控制、21 課於 387px 寬度無溢出、評量鎖定與通過、6 款遊戲、筆記、成就、無 JS 例外）。

## 已修正（官方或有出處來源證實，同分支 commit）
1. **sp-l2-1 Premier Cru 數目**：課文標「常見說法 42、未能查證」。Union des Maisons de Champagne 官方說明頁載明 319 crus、17 Grand Cru、42 Premier Cru → 升級為已查證。來源：maisons-champagne.com/en/appellation/geographical-area/
2. **sp-l2-1 產量年份**：補 2026 年可售產量 8,800 kg/ha（Comité Champagne 2026-07-22 聲明，The Drinks Business 2026-07-23 報導；二手）。
3. **sp-l2-3 Crémant d'Alsace 列**：原只寫酒渣 9 個月，與同表 Bourgogne 列不一致，也讓「與香檳 NV 15 個月比較」失準。INAO 規格草案 cn250612 原文：酒渣不得少於 9 個月（第 VIII 章 2°d），且須自 tirage 起 12 個月以上才可供應消費者（VIII 5°a）。已補「自 tirage 起至少 12 個月才可供應消費者」。

## 發現（未修，等使用者決定）
| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| 1 | 中 | 全部 quiz 答案分布 | 68 題正解 A/B/C/D = 12/38/15/3（B 占 56%，D 僅 3 題）。sp-l3-7 12 題中 B 占 7 題、C 為 0；sp-l1-6 8 題中 B 占 5 題。另有多題正解為最長選項（如 sp-l3-7 Q2、Q3、Q8、Q10–12）。 | 重排選項順序使各位置約各 25%；縮短最長的正解或拉長干擾項。 |
| 2 | 中 | 三語 | 本課程所有課文、題庫、介面文字均只有繁中，無 en／ja（locales 內無 sparkling 檔案）。專案規則要求使用者可見文字三語。課程為管理員專屬。 | 先決定此管理員課是否豁免三語；若否，需另開工作項目翻譯。 |
| 3 | 低 | 綜合評量 sp-l1-6／l2-8／l3-7 | 多題與各課小測驗幾乎逐字重複（Charmat、Méthode Champenoise、NV 15 個月、Crémant de Loire 12 個月、Cap Classique 12 個月、Sekt 3.5 bar、Moscato d'Asti）。 | 評量改用不同題幹或情境題，否則只測記憶。 |
| 4 | 低 | lessons.js | 檔頭註解仍寫「階段 A 空殼」、keyPoints 仍有「⚠ 待查證」字樣，而 SparklingLessonList.vue 會把 keyPoints 顯示給使用者。 | 清理註解與 keyPoints。 |
| 5 | 低 | 時效：英國統計（sp-l2-6、l2-8 Q7） | WineGB 2025 Industry Report（2024 資料）：4,841 公頃；氣泡占產量 69%（為產量口徑，非面積口徑，不能直接替換課文 2023「氣泡占 76%」的面積口徑）。 | 確認 76% 的口徑後，決定是否改為 2024 資料並標明口徑；在此之前維持現狀並標年份。 |
| 6 | 低 | Asti 51 個市鎮（sp-l2-5） | 官方 disciplinare（Piemonte 2025-01 版）第 9(B) 條寫 51 個 comuni，但第 3 條逐一列出只有 50 個，文件自相矛盾。 | 課文維持 51 並加註「官方文件內部不一致」，或不進測驗。 |
| 7 | 低 | 腳本 | scripts/sparkling-smoke-test.mjs 內寫死一組管理員電子郵件字串（既有）。 | 改由環境變數提供，避免個資留在儲存庫。 |
| 8 | 低 | regions.js | 與 FACT_CHECK「建議後續 5」相同且尚未做：Alsace 品種列表不全、Limoux 缺 Pinot Noir、Tasmania「澳洲最涼爽之一」來源未支持。 | 沿用該清單逐項補。 |

## 已查證無誤
- Crémant d'Alsace 品種六種、Rosé 僅 Pinot Noir（INAO cn250612）。
- Asti 品種 ≥97% Moscato Bianco；Asti 實際酒精 ≥6%、總酒精 ≥11.5%；Moscato d'Asti 實際 4.5–6.5%、總 ≥11%（Piemonte disciplinare 2025-01）。
- Cap Classique：2023 年份起酒渣至少 12 個月，2022 年份及以前 9 個月（winewithseth 引 Government Notice R.5976, 2025-03-14；二手，法條原文未讀）。
- 答案索引都在選項範圍內、無重複選項、每題有解析、題幹未直接含答案；21 課皆有課文；課表 id 與課文 id 完全對應；合格線算術（5/8、6/10、8/12）正確。
- 課文頁實際顯示 blocks、terms、practice、quiz；抽查各測驗所考內容皆在課文顯示。
- 存取與商業規則：router 兩條路由皆 requiresAdmin；入口僅 isAdmin 顯示；migration active=false、show_on_home=false、價格 0；時間戳記 20261107000000／100／200 無重複；全 migration 目錄無重複前綴；未套用任何 migration。

## 無法查證
- EU Brut Nature／Extra Brut／Brut 邊界（3／6／12 g/L）與 3 g/L 容許誤差：本次亦未取得 EU 原文；課文已標 ⚠，維持。
- 各 Crémant（Limoux、Loire 等）現行規格、Sekt Austria 修訂年份、Corpinnat 歷年成員數：沿用 FACT_CHECK 的未決狀態。

# 布根地（bourgogne）每日檢視 2026-12-05

今日課程：bourgogne（router 課程清單去重排序共 38 門；2026-12-05 台北日數 20791 mod 38 = 5 → 第 6 門）。
檢視範圍：public/bourgogne/data/courses（level1–4、43 個模組 JSON、各級 quiz-bank 三語）、modules.json、src/locales/{zh-TW,en,ja}/lessons/bourgogne、題庫自動檢查。
未涵蓋（時間／資源限制）：GeoJSON、元件版面與手機寬度、vite build。bourgogne 無專屬煙霧測試、無 FACT_CHECK／COURSE_FRAMEWORK 文件、無 migration 中的課程上架設定（僅 spatial／quiz_scores），故 f、g 項未做。

## 發現
| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| 1 | 中 | level1~4 題庫（beginner-m* 等）正解位置 | 單選題正解索引統計：B(1)=606、C(2)=295、A(0)=172、D(3)=32（共 1105 題，B 佔 55%、D 僅 3%）。level2 quiz-bank 30 題中 20 題正解為 B；beginner-m8、intermediate-m8、master-m4 的模組題正解全為 B | 打亂選項順序並同步 en/ja（三語 correct 索引須一致，目前三語完全一致，需一併改）。未自動修改，因涉及大量三語資料 |
| 2 | 中 | beginner-m2.json（zh）與 ja overlay 第 1 節 | 課文稱「布根地有超過 100 個 AOC」。BIVB／勃艮第旅遊官方頁（burgundy-tourism.com「Burgundy wines for dummies」）：84 個 AOC（33 特級園、44 村莊級、7 區域級）。同模組另一處列「約 3,500 個 Climat」，與 beginner-m1 的 UNESCO「1,247 個地塊」互相矛盾 | 「超過 100 個」改為 84 個（有官方出處）；3,500 查無來源，建議移除或標「未核對」。需 zh/en/ja 同步，故留待決定 |
| 3 | 低 | modules.json level1 beginner-m5 | 標 3 課，實際 JSON 與課文為 4 課（夏布利地圖、風土、四級分級、品鑑） | **已修正**為 4 |
| 4 | 低 | level1 beginner-m3~m8 的 moduleId | JSON 內 moduleId 為 module3…module8，其餘為 beginner-mN，與檔名／modules.json 不一致 | 確認進度儲存是否使用該欄位後統一（未改，避免影響既有進度） |
| 5 | 低 | level3 多個 advanced-m* 的 true-false 題 | 無 options（以 boolean correctAnswer 表示），為設計差異，QuizEngine 需支援；非錯誤，僅記錄 | 確認前端已處理 |
| 6 | 低 | level3 advanced-m7/m10 等含「2023 年 OpenAI 推出侍酒師 GPT 模型」「2023 年全球餐廳葡萄酒銷售恢復至疫前 80%」「Gen Z 30% 不飲酒」等 | 查無可靠來源，疑為生成內容 | 移除或標「未核對」（未逐一查證，建議使用者決定） |
| 7 | 低 | level1 quiz-bank.en #35／#43 | 自動檢查標示題幹含正解字（Beaune；Chablis），屬題幹直接洩漏答案 | 改寫題幹 |

## 已查證無誤
- 84 AOC／33 特級園／44 村莊級／7 區域級（burgundy-tourism.com）；Climats 2015 列入 UNESCO。
- Clos des Lambrays 8.84 ha（Wikipedia；其中 Domaine 擁有 8.66 ha）；La Romanée 0.85 ha。
- Pommard 28 個一級園、Beaune 42 個、Rully 23 個、Gevrey-Chambertin 9 個特級園、夜丘 24 個特級園、Raimonds Tomsons 2023 年世界最佳侍酒師（依一般知識，未逐一取得官方網頁）。
- 三語 quiz-bank 題數與正解索引逐題一致（L1 72／L2 31／L3 155／L4 55）。
- 無重複選項、無答案超出範圍、單選題皆有解析。

## 無法查證
- Mercurey「32 個一級園」「占夏隆內丘產量 60%」（官方頁面本次無法取得，Mercurey 一般資料多為約 30 個，請核對 INAO／BIVB）。
- Chablis 各級面積（Petit Chablis 800 ha、Chablis 3,600 ha、一級園 740 ha、特級園 100 ha）。
- 氣候、市場、拍賣價格（2025 年 HK$ 價格等）、AI 趨勢類時效數據。
- 3,500 個 Climat。

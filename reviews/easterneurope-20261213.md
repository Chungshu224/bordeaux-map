# 東歐與巴爾幹課程檢視報告（2026-12-13）

選課：台北 2026-12-13 = 自 1970-01-01 起第 20800 天；課程清單共 38 門（去重、字母排序，排除 pricing／login 等非課程路由），20800 mod 38 = 14 → **easterneurope**。

檢視範圍：lessons.js、level1–3Content.js、content.js、元件、home.js 三語、migration 20261117000000、EASTERNEUROPE_FACT_CHECK／FRAMEWORK、煙霧測試（31 項全過）。

## 發現
| # | 嚴重度 | 位置 | 證據 | 處理 |
|---|---|---|---|---|
| 1 | 中 | level2Content.js（l2-2 來源與版本、檔頭註解）、level3Content.js（l3-3 表格） | 課文以 NN 76/2019 為克羅埃西亞四大區依據，並稱「無法確認其後是否修訂」。官方公報 NN 81/2022《Pravilnik o vinogradarstvu》第 20 條明載 NN 76/19 停止適用；其第 4 條仍列四個大區（Slavonija i Hrvatsko Podunavlje、Hrvatska Istra i Kvarner、Dalmacija、Središnja bregovita Hrvatska）與同樣的次區、分區。內容事實不變，出處過時。 | **已修**：出處改為 NN 81/2022（取代 NN 76/2019） |
| 2 | 低 | level1Content.js l1-5 表格 | 克羅埃西亞寫「大陸區與沿海區兩大塊」，Level 2 為官方四大區，說法不一致（不算錯，屬簡化）。 | 未改，建議改為「四大區（內陸兩個、沿海兩個）」 |
| 3 | 低 | Level 3 題庫 | 多題屬元認知題，答案可由題幹推出（如「引用推論時應該？標示為推論」「盲品第一步？描述觀察」「引用市場數據最需標示？年份與出處」，ee-l3-1/2/5/6、l3-7）。 | 未改，建議改為情境題或移除 |
| 4 | 低 | 評量課（l1-6、l2-8、l3-7） | 評量題大量與各課測驗重複（共 14 組同題），屬設計取捨。 | 未改，供決定 |
| 5 | 資訊 | l2-6 摩爾多瓦表格「位置感（二手說明）」 | 各 PGI 的紅／白風格連結（如 Valul lui Traian「較甜型」）無官方出處；英國登錄頁僅確認 Valul lui Traian 為 Moldova PGI。 | 建議標「未核對」或移除風格描述 |

## 已查證無誤
- 歐盟入盟年（斯 2004、羅保 2007、克 2013）、摩爾多瓦 2014 年簽署聯繫協定。
- 克羅埃西亞四大區的次區與分區名稱（Pag 屬 Kvarner i Hrvatsko primorje、Plešivica 屬中部丘陵、Pelješac 屬 Srednja i Južna Dalmacija 等）與 NN 81/2022 附件 I 一致。
- 斯洛維尼亞三區九分區、摩爾多瓦三個 PGI（與 FACT_CHECK 官方核對一致）。
- 題庫結構：21 課皆有內容、無重複選項、答案在範圍、皆有解析；95 題正解位置 A–D = 23／24／25／23，分布均勻。
- 存取與商業規則：router requiresAdmin、PricingPage NOT_FOR_SALE_IDS 含 easterneurope、PlatformHome 管理員專屬且 show_home=false；migration active=false、show_on_home=false、價格皆 0。
- 三語：home.js 的 zh-TW／en／ja 皆有 easterneurope 條目（與喬治亞、土耳其等管理員課程一致，課文本身僅 zh-TW）。

## 無法查證
- 羅馬尼亞八個栽培區細節、CMD／CT／CIB 條文編號（第 34 條）：本日未重新讀取法律全文，沿用 FACT_CHECK 結論。
- 保加利亞 Thracian Lowlands 規格、Danubian Plain 產量；歐盟 eAmbrosia 的克羅埃西亞 PDO 總數。
- 2025 摩爾多瓦出口結構（歐洲 60%、獨立國協 24%）原報導未重讀；時效為 2025 年數據，尚無更新版本被確認。
- WSET D3 範圍（延伸課程定位）仍待使用者以規格確認。

## 後續處理（依使用者確認「根據建議修正」）
- #2 已修：l1-5 克羅埃西亞改為「官方規則列四大區：內陸兩個、沿海兩個」。
- #3 已修：Level 3 九題過易的元認知題改為情境題（l3-2、l3-4、l3-5、l3-6、l3-1 及 l3-7 同步），答案仍由課文可推得但需應用。
- #4 採現行設計：評量題沿用各課題目，不調整。
- #5 已修：l2-6 摩爾多瓦表格標「未核對」，並移除各 PGI 的風格描述，僅保留位置。
- 驗證：僅資料檔變更，以 node 載入檢查 21 課、題庫結構、正解分布（23／24／25／23）；未重跑完整建置與煙霧測試。

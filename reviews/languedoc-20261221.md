# Languedoc-Roussillon 課程檢視（增量，2026-12-21）

**今日選到：** `languedoc`（router 課程清單 38 門，序號 = 20807 mod 38 = 21）。這與 2026-12-20 的檢視同一天序號（該報告 `reviews/languedoc-20261220.md` 已合併進 master），所以本次只做「增量」檢視，不重複整門課。

## 本次檢查與結果

| # | 嚴重度 | 位置 | 證據 | 建議 |
|---|---|---|---|---|
| 1 | 中（更新 12-20 報告第 2 項） | lg-l1-4（highlights、Q 解析）、lg-l2-5、`src/data/languedoc/gameData.js:169` | 課文寫 VDN 加入「5–10% 葡萄烈酒（至少 95% abv）」，來源為 Wine With Seth。官方來源：歐盟 Reg. 1308/2013 附件 VII 第 II 部分第 3(e) 點（liqueur wine 定義，[legislation.gov.uk](https://www.legislation.gov.uk/eur/2013/1308/annex/VII/part/II/adopted)）規定：葡萄來源中性酒精（neutral alcohol）至少 96% vol；葡萄酒或乾葡萄蒸餾物（wine spirit）為 52–86% vol。因此「至少 95%」與歐盟的通用定義不符。 | 建議改為「中性酒精至少 96% vol」。VDN 專屬的 INAO 規格（cahier des charges）我沒能取得，不確定法國對 VDN 是否另有更嚴格或不同的規定，所以**沒有自動修改**，請你決定。 |

## 已查證無誤
- 12-20 報告的其他項目（AOC 2023 規格、Fitou 規格、三語鍵一致、題庫結構、存取規則）本次不重複檢查，沿用昨日結論。
- 12-20 報告已修正的標題「兩種」熟成路線仍在 master 上。

## 無法查證／未執行
- VDN 專屬的 INAO 規格、Roussillon 占 VDN 比例（12-20 報告第 3 項）仍未有官方來源。
- 此課程沒有 smoke test；今日未重新建置此課程（A 部分已完整建置並通過，與本課無關）。
- 12-20 報告第 1、4、6、7 項仍待你決定，本次沒有變動。

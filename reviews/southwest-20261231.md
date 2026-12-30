# 西南產區（southwest）課程檢視報告 · 2026-12-31

- 今日輪播：southwest（router 課程清單共 39 門，台北日序 20818 mod 39 = 31）
- 檢視範圍：sw-l1-1 ～ sw-l3-5 共 16 課（課文、測驗、en／ja 疊加檔）、gameData.js、pointRef.js、southwestUi 字典、store、migration、router／首頁存取設定
- 主要查證來源：INAO／法國農業部公報（BO Agri）所載各 AOC 規格書 PDF（info.agriculture.gouv.fr），以及法文維基百科引用的政令日期。規格書版本見各項。
- 建置：`vite build`（假 Supabase 環境變數）通過。此課程沒有煙霧測試，管理員專屬頁面未做手機寬度實測。

## 一、已修正（官方規格書可直接證實；同一分支，zh-TW／en／ja 與 gameData／pointRef／UI 字典同步）

| # | 嚴重度 | 位置 | 原內容 | 官方規格書 | 修正 |
|---|---|---|---|---|---|
| 1 | 高 | sw-l2-1、sw-l3-4、pointRef、gameData 及測驗 | Saussignac AOC「2005 年」 | 規格書：「initialement reconnue par le décret du 28 avril 1982」 | 改為 1982；測驗選項改為 1946／1971／1982／1995，正解移到 C |
| 2 | 高 | sw-l2-1、sw-l3-4、pointRef | Côtes de Bergerac AOC「1995 年」 | Côtes de Bergerac 規格書：「initialement reconnue par le décret du 11 septembre 1936」 | 改為與 Bergerac 同源的 1936 年 9 月 11 日政令；年表重新分組（1970–1990、2009–2011） |
| 3 | 高 | sw-l1-4、sw-l2-3、sw-l2-6、sw-l3-4、pointRef、gameData 及 3 題測驗 | Gaillac Doux 殘糖「至少 70 g/L」 | Gaillac 規格書（2025-09-11 BO）：doux「supérieure ou égale à 45 g/L」；Vendanges Tardives ≥100 g/L | 改為 45 g/L；選項 4／12／45／100 |
| 4 | 中 | sw-l1-4、sw-l1-5、sw-l2-3、pointRef 及 3 題測驗 | Gaillac Primeur「純 Gamay」 | 規格書：primeur 紅酒「issus des seuls cépages gamay N et duras N」 | 改為 Gamay 與 Duras |
| 5 | 高 | sw-l2-4、sw-l2-6、pointRef 及測驗 | Pacherenc 乾白殘糖「最多 3 g/L」、甜白「至少 35 g/L」；乾白品種「Courbu 與 Petit Manseng 合計 ≥60%、單一 ≤80%」 | Pacherenc 規格書（2025-11-26 核准）：sec ≤4 g/L、其他 ≥45 g/L；sec 主要品種為 Petit Courbu、Petit Manseng、Gros Manseng，合計 ≥60%，Sauvignon ≤10%；甜白主要品種 Petit Manseng。2015、2017、2023 版數字相同 | 改為 4／45；移除無出處的「潛在酒精 ≥12%」「單一品種 ≤80%」 |
| 6 | 中 | sw-l2-5 | Jurançon 約每公頃 3,000 株 | Jurançon 規格書（2025-06）：種植時最低密度 4,000 株／公頃 | 改寫為規格書規定，並保留波爾多／勃艮第約 10,000 株的對照（原 Wine With Seth 出處） |

## 二、待使用者決定（未修改）

1. **Tursan 比例（高）**：sw-l2-4 寫「白酒 Baroque 占 30–90%；紅酒 Tannat 最多 40%」，並有測驗（sw-l2-4 Q4）。取得的 Tursan 規格書（2016-12 BO，homologué 2011）寫的是：主要品種各占園區 ≥20%；兩個主要品種在酒中合計 ≥50%，且「每個主要品種在調配中 ≤60%」。與課文數字不符。但我找不到更新的版本，所以先不改。建議：刪除該測驗題與課文數字，或改為規格書的「每個主要品種 ≤60%」。
2. **正解位置過度集中（中）**：全課 96 題中 A 占 53 題（55%）、B 17、C 32、D 12。sw-l1-2 為 5/6 題 A、sw-l3-4 為 5/6 題 A、sw-l1-3／sw-l1-4 為 4/6 題 A。需調整選項順序，三語疊加檔的選項索引須同步，工作量大，請決定是否要做。
3. **時效（中）**：sw-l3-3 的 Armagnac 出口排名（Drinks International 2021：美國第二、中國居首）與關稅數據（BNIA 2020）已偏舊；Plaimont 成員數與面積也標「資料較舊」。建議以 BNIA 近年資料更新，或刪除該題（sw-l3-3 Q3）。
4. **migration 價格（低）**：`20261103000000_add_southwest_course.sql` 的 active=false、show_on_home=false 正確，且 ON CONFLICT 只更新名稱與描述，不會自動上架；但價格欄位為 1200／2400／290／1800／590／3600，而專案規則是新課程價格 0。未套用，建議確認是否要改為 0。
5. **Côtes de Bergerac 的另一種說法（低）**：法文維基百科記載 1967-01-25 政令將 Bergerac、Bergerac sec、Côtes de Bergerac 重組為三個獨立 AOC。我依 INAO 規格書採 1936，若要談「獨立 AOC 的時間」可補一句 1967。
6. **Jurançon、Monbazillac 糖度門檻措辭（低）**：規格書寫「supérieure à（>）」40／55 與 45／85 g/L，課文為「至少」。Gaillac、Pacherenc 則是「≥」。不影響測驗，若要精準可改成「高於」。
7. **Cahors 配方措辭（低）**：課文「Merlot 與 Tannat 各可加到 30%」。依 Malbec ≥70%，兩者合計不超過 30%（法文維基百科引用 2011 規格書）。建議改寫為「合計不超過 30%」。
8. **測驗品質（低）**：sw-l3-4 Q5「論述時最有說服力的寫法是引用？」的正解可由題幹直接推出，建議改寫。多個評量課（sw-l1-5、sw-l2-6、sw-l3-5）題目與各課測驗逐字重複，屬設計選擇，但評量價值有限。
9. **Irouléguy 面積（低）**：課文「現約 210 公頃」（Wikipedia）；規格書（2024 BO）寫約 230 公頃。

## 三、已查證無誤（對照規格書）

- Madiran：政令 1948-07-10；Tannat ≥60%（園區比例與調配比例皆是，2025-11-26 核准版）；約 1,300 公頃（規格書文字）。
- Cahors：政令 1971-04-15；Malbec ≥70%；種植密度 ≥4,000 株／公頃（2005-09-29 政令）；1956 年 2 月霜害（法文維基百科：99% 葡萄園被毀）。
- Jurançon：AOC 1936（甜）、1975（Sec）、Vendanges Tardives 1995；Sec ≤4 g/L、甜 >40、VT >55 g/L；25 個村鎮；Gros 與 Petit Manseng 合計 >50%。
- Monbazillac：政令 1936-05-15；糖 >45／>85 g/L；分批 tries 手採。
- Gaillac：白 1938-03-21、紅粉紅 1970-10-23；紅酒主要品種合計 ≥70% 且至少兩種；白酒 ≥50%；Méthode ancestrale 製程（單次發酵、不加 liqueur de tirage）。
- Pécharmant、Rosette 1946-03-12；Montravel 白 1937-07-31、紅 2001-11-23；Côtes de Duras 1937-02-16；Buzet 1973-04-19（VDQS 1953）；Marcillac 與 Côtes du Marmandais 1990-04-02；Irouléguy 1970-10-29；Béarn VDQS 1951、AOC 1975-10-17；Tursan VDQS 1958-07-11、AOC 2011；Pacherenc 1948-07-10。
- 歐盟 607/2009：Vin de Pays 改稱 IGP（2009 年 8 月 1 日）、IGP 標示品種 ≥85%，屬一般歐盟規則，未逐條對照。

## 四、無法查證（保留原文，未改）

- Gaillac Primeur「11 月第三個星期四上市」：規格書僅引用農村法典 D.645-17，未取得該條文。
- Pacherenc 2005 年修訂（Arrufiac 比例、Sémillon）：僅有 Wikipedia 出處。
- Côtes de Gascogne 產量／出口比例／面積、Plaimont 數據、Armagnac 蒸餾度數與桶容（wein.plus）：二手來源，未對照 BNIA／IGP 規格書。
- MOX 的年份與劑量（Wine With Seth）、Cahors 霜害損失（wein.plus 未標年份）、Négrette 在 Fronton 的最低比例（來源互相矛盾，課程已標註不考）。
- 歷史軼事（1152 年婚禮、1253 年 Henry III、Henri IV 受洗等）：出處為 Wine With Seth，未獨立查證。

## 五、結構檢查

- store 的 16 課與 lessonContentLoader 及資料檔一一對應；課程 id 前綴一致（sw-）。
- en／ja 疊加檔數量與資料檔相同；修正後 zh-TW、en、ja、southwestUi 字典已同步。
- 評量題皆有解析、無重複選項、答案索引在範圍內。
- 測驗內容皆出現在課文的 highlights 卡片中（抽查 sw-l2-1、sw-l2-3、sw-l2-4、sw-l3-4）。
- 存取：router 有 requiresAdmin、首頁卡片 `v-if="isAdmin"`、migration active／show_on_home 皆為 false；migration 時間戳記 20261103000000／100／200 無重複。

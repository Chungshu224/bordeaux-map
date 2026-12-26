# 墨西哥葡萄酒課程框架（管理員專屬、不販售）

獨立課程，不依附美國或其他國家的產區課程。路由 `/mexico`（requiresAdmin），首頁卡片僅管理員可見；`courses` 的 migration 為 active=false、show_on_home=false、價格 0，只準備檔案、尚未套用。

## 課表（1 階段 5 課）

| id | 課名 | 重點 |
|---|---|---|
| mx-l1-1 | 歷史：從征服到現代 | Cortés 的命令、Misión 與 Criolla、王室限制、1597 年 Parras 的土地特許與 Casa Madero、傳教士、俄羅斯移民、Monte Xanic 與新一代 |
| mx-l1-2 | 地理與產區 | 北緯 30 度、海風與海拔、灌溉；Baja California 四個谷地與水的問題；Coahuila、Querétaro、Sonora 等中北部產區 |
| mx-l1-3 | 品種與風格 | 傳統品種、種植最多的品種、混釀、Baja 與中北部的風格 |
| mx-l1-4 | 法規與產業 | 《Ley de Fomento a la Industria Vitivinícola》（DOF 2018-05-23）、NOM-199-SCFI-2017、規模數字（不進測驗） |
| mx-l1-5 | 綜合複習 | 四個問題串起墨西哥、10 題綜合評量 |

另有：主要產區示意點地圖（非官方邊界）、三款互動練習（產區速答、事實快答、知識閃問）。

## 來源與查證原則

- 官方原文：《Ley de Fomento a la Industria Vitivinícola》第 1、3、9、20 條（ordenjuridico.gob.mx 與 sdv.com.mx 的條文轉載）；NOM-199-SCFI-2017（沿用每日檢視草稿已查證的部分）。
- 酒廠官方：Casa Madero「Nuestra historia」（1597-08-19 的 merced、1893 年 Evaristo Madero 買下、1946 年成立現代公司、1974 年轉向葡萄酒）。
- 二手資料（課文中逐條標明）：IWC「Wine in Mexico: A Mosaic of Five Centuries of Resilience and Reinvention」、Wine Folly「An Overview of Mexican Wine Country」、英文維基百科「Baja California wine industry」。
- 不進測驗：產量占比（85% 或 90%）、葡萄園面積（9,400 公頃或約 3,100 公頃）、王室禁令年份（Philip II 或 1699 年）、L.A. Cetto 的創立年份（各來源 1928／1934／1974 不一，課文不寫）。
- 未核對：墨西哥是否另有葡萄酒原產地或產區制度。2018 年的促進法沒有原產地名稱或地理標示的條文。

## 由草稿遷移

每日檢視在分支 `feat/cms-mexico-wine` 把墨西哥課寫成美國其他產區（usother）的 us-l3-8。本課程改從最新 master 建立，usother 不含墨西哥內容；草稿分支未合併，可在合併本分支後刪除。

# 🍸 雞尾酒課程（獨立課程）

> 狀態：草稿，待使用者審閱。課程代號 `cocktails`，課號前綴 `ck-l{階段}-{序號}`。僅管理員可見、不販售；`20261217000000_add_cocktails_course.sql` 尚未套用（active=false、show_on_home=false、價格 0）。

- 來源：CMS Introductory Sommelier Course and Certified Sommelier Theory Exam Curriculum Guide（2023.8）要求 Certified 考生知道 33 款雞尾酒的基酒、調味材料（mixer）與裝飾。
- 課程結構：Level 1 / 模組 CK1M1 / 課 `ck-l1-1`（5 頁重點＋出處頁＋11 題測驗）。
- 與 `sommelier` 課程無關；先前放在 sommelier 的草稿分支（`feat/cms-cocktails`、`feat/cms-cocktails-v2`）已被此獨立版取代。
- 配方：IBA 官網（iba-world.com，2026-12 查核）26 款；Kamikaze、Gibson、Gimlet、White Russian、Pimm's Cup 採 Difford's Guide，Greyhound 採維基百科。比例差異大者只寫通行材料。
- 大綱 PDF 的拼寫：Kir Royal（IBA 與課內用語）= 大綱的 Kir Royale。
- 上線前待辦：確認價格、套用 migration、移除路由 `requiresAdmin` 與 `ADMIN_ONLY_COURSES` 的 `cocktails`。

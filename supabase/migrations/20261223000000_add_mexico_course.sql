-- ============================================================
-- 新增 墨西哥課程至 courses 資料表（僅準備檔案，尚未套用到正式資料庫）
-- 注意：active = false、show_on_home = false、所有價格為 0（管理員專屬、不販售、不顯示於首頁）。
-- 首頁卡片目前僅管理員可見（PlatformHome 的 ADMIN_ONLY_COURSES），路由 /mexico 需 requiresAdmin。
-- ============================================================

INSERT INTO public.courses (
  id, name, name_zh, category,
  price_basic, price_premium,
  price_basic_monthly, price_basic_yearly,
  price_premium_monthly, price_premium_yearly,
  description, active, show_on_home
)
VALUES (
  'mexico',
  'Mexico',
  '墨西哥葡萄酒課程',
  'wine',
  0, 0,
  0, 0,
  0, 0,
  '依官方法源與標明出處的資料整理的精簡課程：殖民時期的教會葡萄園、1597 年 Parras 的土地特許、Baja California 的現代酒廠，以及 2018 年的葡萄酒業促進法，共 1 階段 5 課',
  false,
  false
)
ON CONFLICT (id) DO UPDATE SET
  name_zh     = EXCLUDED.name_zh,
  description = EXCLUDED.description;

-- 定價與公開由 Chungshu 決定；公開前不要執行任何 UPDATE。

SELECT pg_notify('pgrst', 'reload schema');

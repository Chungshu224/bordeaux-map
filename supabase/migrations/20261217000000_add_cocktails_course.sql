-- ============================================================
-- 新增 雞尾酒課程至 courses 資料表（僅準備檔案，尚未套用到正式資料庫）
-- 注意：active = false、show_on_home = false（不開放購買、不顯示於首頁），價格皆為 0。
-- 首頁卡片目前僅管理員可見（PlatformHome 的 ADMIN_ONLY_COURSES）。
-- ============================================================

INSERT INTO public.courses (
  id, name, name_zh, category,
  price_basic, price_premium,
  price_basic_monthly, price_basic_yearly,
  price_premium_monthly, price_premium_yearly,
  description, active, show_on_home
)
VALUES (
  'cocktails',
  'Cocktails',
  '雞尾酒',
  'wine',
  0, 0,
  0, 0,
  0, 0,
  'CMS 大綱 33 款雞尾酒的基酒、調味材料與裝飾，依 IBA 官方配方整理，附測驗',
  false,
  false
)
ON CONFLICT (id) DO UPDATE SET
  name_zh     = EXCLUDED.name_zh,
  description = EXCLUDED.description;

-- 準備好公開並確認價格後再執行：
-- UPDATE public.courses SET active = true, show_on_home = true WHERE id = 'cocktails';
-- （前端另需把 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'cocktails'，並移除路由的 requiresAdmin）

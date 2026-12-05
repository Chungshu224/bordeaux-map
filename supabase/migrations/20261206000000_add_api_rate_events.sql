-- ============================================================
-- 20261206000000_add_api_rate_events.sql
-- 給 /api/apply-coupon 使用的限流事件表。
-- 原本的限流（api/_lib/ratelimit.js）只看「10 秒內有沒有新的 purchases」，
-- 折扣／分潤優惠碼這條路徑不建立 purchases，等於沒有限制，
-- 已登入的使用者可以無限次試猜優惠碼。
--
-- 只有後端（service_role）會讀寫；啟用 RLS 且不建立任何政策，
-- 一般使用者經由 PostgREST 完全碰不到這張表。
-- 注意：本檔僅供審閱，請手動在 SQL Editor 套用；可重複執行（冪等）。
-- 未套用前，API 會放行（fail-open）並在 log 留下警告，行為與現在相同。
-- ============================================================

CREATE TABLE IF NOT EXISTS public.api_rate_events (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    uuid        NOT NULL,
  bucket     text        NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS api_rate_events_lookup
  ON public.api_rate_events (user_id, bucket, created_at DESC);

ALTER TABLE public.api_rate_events ENABLE ROW LEVEL SECURITY;
-- 刻意不建立任何 policy：僅 service_role（bypass RLS）可存取。
REVOKE ALL ON public.api_rate_events FROM anon, authenticated;

/**
 * api/_lib/ratelimit.js
 *
 * 輕量速率限制（不依賴外部服務，使用 Supabase purchases 表時間戳）
 *
 * 規則：同一 user 在 windowSec 秒內若已有付款請求，拒絕新請求
 * 適合場景：金流端點（呼叫頻率低、防灌爆）
 *
 * 限制：對 IP 級攻擊無效（攻擊者可換 user）；如需更強防護建議導入 Upstash Ratelimit
 */

import { getAdminClient } from './auth.js'

/**
 * @param {string} userId
 * @param {number} windowSec  視窗秒數（預設 10 秒）
 * @returns {Promise<boolean>} true=允許，false=被限制
 */
export async function checkUserCheckoutRate(userId, windowSec = 10) {
  if (!userId) return false
  const admin = getAdminClient()
  if (!admin) return true // Supabase 未設定時放行（不阻擋功能）

  const since = new Date(Date.now() - windowSec * 1000).toISOString()
  try {
    const { data, error } = await admin
      .from('purchases')
      .select('id')
      .eq('user_id', userId)
      .gte('created_at', since)
      .limit(1)
    if (error) return true // 查詢失敗時放行，避免誤殺
    return !data || data.length === 0
  } catch {
    return true
  }
}

/**
 * 以資料表為底的滑動視窗限流（需先套用 20261206000000_add_api_rate_events.sql）。
 *
 * 每次呼叫會先數視窗內已有幾筆，未超過上限才記一筆並放行。
 * 「先數再寫」不是原子操作：同時送出的大量請求可能略微超過上限，
 * 但足以擋住逐一試猜優惠碼這類行為。
 *
 * 資料表不存在或查詢失敗時放行（fail-open）並記錄警告，避免限流本身造成服務中斷。
 *
 * @param {object} admin   service-role client（getAdminClient()）
 * @param {string} userId
 * @param {string} bucket  限流名稱，例如 'apply-coupon'
 * @param {{max?: number, windowSec?: number}} [opts]
 * @returns {Promise<boolean>} true=允許，false=被限制
 */
export async function checkBucketRate(admin, userId, bucket, { max = 8, windowSec = 600 } = {}) {
  if (!admin || !userId) return true
  const since = new Date(Date.now() - windowSec * 1000).toISOString()
  try {
    const { count, error } = await admin
      .from('api_rate_events')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('bucket', bucket)
      .gte('created_at', since)
    if (error) {
      console.warn(`[ratelimit] ${bucket} 查詢失敗，放行（是否尚未套用 api_rate_events migration？）:`, error.message)
      return true
    }
    if ((count || 0) >= max) return false

    const { error: insErr } = await admin
      .from('api_rate_events')
      .insert({ user_id: userId, bucket })
    if (insErr) console.warn(`[ratelimit] ${bucket} 寫入失敗:`, insErr.message)
    return true
  } catch (err) {
    console.warn(`[ratelimit] ${bucket} 例外，放行:`, err?.message)
    return true
  }
}

/** 清掉過期的限流事件（由對帳排程順便呼叫）。 */
export async function pruneRateEvents(admin, olderThanSec = 86400) {
  if (!admin) return
  const before = new Date(Date.now() - olderThanSec * 1000).toISOString()
  const { error } = await admin.from('api_rate_events').delete().lt('created_at', before)
  if (error) console.warn('[ratelimit] 清理失敗:', error.message)
}

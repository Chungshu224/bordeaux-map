/**
 * api/reconcile-subscriptions.js — Vercel Cron（每日）
 *
 * 補救「訂單已標記 paid，但 auth.users.app_metadata 沒更新成功」的使用者。
 * ecpay-callback.js 在訂單轉 paid 之後才更新 subscription_tier；那一步失敗只會記 log、
 * 並照常回 1|OK（ECPay 不會重送），使用者就會付了錢卻沒開通。
 *
 * 規則（只會「補」，不會「降」）：
 *   - 掃描近 LOOKBACK_DAYS 天內付款、且尚未到期的 purchases（paid / active）
 *   - 每位使用者取最高 tier 與最晚到期日
 *   - 若 metadata 的 tier 較低、或到期日較早，就補成較高者
 *   - metadata 為付費 tier 但沒有到期日（視為管理員手動給的永久權限）→ 不動
 *
 * 保護：必須帶 Authorization: Bearer <CRON_SECRET>（Vercel Cron 會自動帶）。
 * 未設定 CRON_SECRET 時一律拒絕。加 ?dry=1 只回報、不寫入。
 *
 * 另外順便清掉超過一天的 api_rate_events。
 */

import crypto from 'crypto'
import { getAdminClient } from './_lib/auth.js'
import { maskId } from './_lib/security.js'
import { pruneRateEvents } from './_lib/ratelimit.js'

const TIER_WEIGHT = { free: 0, basic: 1, premium: 2 }
const LOOKBACK_DAYS = 7
const MAX_USERS = 200

const w = (t) => TIER_WEIGHT[t] ?? 0
const time = (d) => (d ? new Date(d).getTime() : NaN)

function secretMatches(header, secret) {
  if (!secret) return false
  const given = Buffer.from(String(header || ''))
  const want = Buffer.from(`Bearer ${secret}`)
  return given.length === want.length && crypto.timingSafeEqual(given, want)
}

/**
 * 核心對帳邏輯（獨立出來方便測試）。
 * @returns {Promise<{checked:number, fixed:string[], skipped:number, failed:number, dry:boolean}>}
 */
export async function reconcile(admin, { now = new Date(), dry = false } = {}) {
  const since = new Date(now.getTime() - LOOKBACK_DAYS * 86400000).toISOString()
  const { data: rows, error } = await admin
    .from('purchases')
    .select('user_id, tier, expires_at')
    .in('status', ['paid', 'active'])
    .gte('paid_at', since)
    .gt('expires_at', now.toISOString())
    .limit(1000)
  if (error) throw new Error('讀取 purchases 失敗：' + error.message)

  const best = new Map() // user_id -> { tier, expiresAt }
  for (const r of rows || []) {
    if (!r.user_id || w(r.tier) === 0) continue
    const cur = best.get(r.user_id) || { tier: 'free', expiresAt: null }
    if (w(r.tier) > w(cur.tier)) cur.tier = r.tier
    if (!cur.expiresAt || time(r.expires_at) > time(cur.expiresAt)) cur.expiresAt = r.expires_at
    best.set(r.user_id, cur)
  }

  const result = { checked: 0, fixed: [], skipped: 0, failed: 0, dry }
  for (const [userId, want] of [...best.entries()].slice(0, MAX_USERS)) {
    result.checked++
    try {
      const { data, error: getErr } = await admin.auth.admin.getUserById(userId)
      if (getErr || !data?.user) { result.failed++; continue }
      const meta = data.user.app_metadata || {}
      const curTier = meta.subscription_tier || 'free'
      const curExpires = meta.subscription_expires_at || null

      // 付費 tier 但沒有到期日：視為手動給的永久權限，不要替它加上期限
      if (w(curTier) > 0 && !curExpires) { result.skipped++; continue }

      const nextTier = w(curTier) >= w(want.tier) ? curTier : want.tier
      const nextExpires = time(curExpires) >= time(want.expiresAt) ? curExpires : want.expiresAt
      const needsFix = nextTier !== curTier || nextExpires !== curExpires
      if (!needsFix) { result.skipped++; continue }

      if (!dry) {
        const { error: updErr } = await admin.auth.admin.updateUserById(userId, {
          app_metadata: { ...meta, subscription_tier: nextTier, subscription_expires_at: nextExpires },
        })
        if (updErr) { result.failed++; console.error('[reconcile] 更新失敗', maskId(userId), updErr.message); continue }
      }
      result.fixed.push(maskId(userId))
      console.log(`[reconcile] ${dry ? '(dry) ' : ''}補開通 user=${maskId(userId)} ${curTier}→${nextTier} until ${nextExpires}`)
    } catch (err) {
      result.failed++
      console.error('[reconcile] 例外', maskId(userId), err?.message)
    }
  }
  return result
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }
  if (!secretMatches(req.headers.authorization, process.env.CRON_SECRET)) {
    return res.status(401).json({ message: '未授權' })
  }
  const admin = getAdminClient()
  if (!admin) return res.status(500).json({ message: 'Supabase 未設定' })

  const dry = req.query?.dry === '1' || req.query?.dry === 'true'
  try {
    const result = await reconcile(admin, { dry })
    if (!dry) await pruneRateEvents(admin)
    return res.status(200).json(result)
  } catch (err) {
    console.error('[reconcile] 失敗:', err)
    return res.status(500).json({ message: '對帳失敗' })
  }
}

export function normalizeCouponCode(input) {
  return String(input || '').trim().toUpperCase().slice(0, 50)
}

export function isCouponActiveNow(coupon, now = new Date()) {
  if (!coupon || !coupon.active) return { ok: false, message: '此優惠碼已停用' }
  if (coupon.valid_from && new Date(coupon.valid_from) > now) {
    return { ok: false, message: '優惠碼尚未生效' }
  }
  if (coupon.valid_until && new Date(coupon.valid_until) < now) {
    return { ok: false, message: '優惠碼已過期' }
  }
  if (coupon.max_uses !== null && (coupon.used_count || 0) >= coupon.max_uses) {
    return { ok: false, message: '優惠碼使用次數已達上限' }
  }
  return { ok: true }
}

export function parseCouponPolicy(coupon) {
  return {
    scope:   coupon?.scope || 'any',
    billing: coupon?.billing_restriction || null
  }
}

export function validateCouponPolicy({ coupon, courseId, billingPeriod }) {
  const policy = parseCouponPolicy(coupon)

  if (policy.scope === 'single' && courseId === 'global') {
    return { ok: false, message: '此優惠碼僅適用於單一課程，不適用全球通行證。' }
  }
  if (policy.scope === 'global' && courseId !== 'global') {
    return { ok: false, message: '此優惠碼僅適用於全球通行證。' }
  }
  if (policy.billing && billingPeriod && policy.billing !== billingPeriod) {
    return { ok: false, message: `此優惠碼僅適用 ${policy.billing === 'monthly' ? '月繳' : '年繳'}。` }
  }

  return { ok: true }
}

export function couponBonusDays(coupon) {
  return Math.max(0, Number(coupon?.trial_days || 0))
}

/**
 * 原子扣用優惠碼名額。優先呼叫 consume_coupon_use；RPC 尚未部署時退回 increment_coupon_used。
 * （原本在 apply-coupon.js 與 ecpay-callback.js 各有一份，僅 log 前綴不同）
 */
export async function consumeCouponUse(admin, code, logTag = 'coupon') {
  const { data, error } = await admin.rpc('consume_coupon_use', { p_code: code })
  if (!error) return { ok: data === true, mode: 'atomic' }

  const msg = String(error?.message || '')
  const rpcMissing = msg.includes('consume_coupon_use') || msg.includes('42883')
  if (!rpcMissing) {
    console.error(`[${logTag}] consume_coupon_use RPC error:`, error)
    return { ok: false, mode: 'atomic_error' }
  }

  console.warn(`[${logTag}] consume_coupon_use not found; fallback to increment_coupon_used`)
  const { error: incErr } = await admin.rpc('increment_coupon_used', { p_code: code })
  if (incErr) {
    console.error(`[${logTag}] increment_coupon_used fallback error:`, incErr)
    return { ok: false, mode: 'fallback_error' }
  }
  return { ok: true, mode: 'fallback' }
}

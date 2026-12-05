/**
 * api/_lib/ecpay.js
 *
 * ECPay CheckMacValue 共用實作（原本在 ecpay-checkout.js 與 ecpay-callback.js 各寫一份）。
 * 規則：參數照 key 排序 → 前後夾 HashKey/HashIV → UrlEncode → ToLower → SHA256 → ToUpper
 */
import crypto from 'crypto'

export function calcCheckMacValue(params, hashKey, hashIV) {
  let raw = `HashKey=${hashKey}`
  for (const k of Object.keys(params).sort()) {
    raw += `&${k}=${params[k]}`
  }
  raw += `&HashIV=${hashIV}`

  // ECPay 指定的 URL encode（與標準 encodeURIComponent 略有差異）
  const encoded = encodeURIComponent(raw)
    .toLowerCase()
    .replace(/%20/g, '+')
    .replace(/%21/g, '!')
    .replace(/%28/g, '(')
    .replace(/%29/g, ')')
    .replace(/%2a/g, '*')
    .replace(/%7e/g, '~')
    .replace(/%27/g, "'")

  return crypto.createHash('sha256').update(encoded).digest('hex').toUpperCase()
}

export function verifyCheckMacValue(params, hashKey, hashIV) {
  const { CheckMacValue, ...rest } = params
  const a = Buffer.from(calcCheckMacValue(rest, hashKey, hashIV))
  const b = Buffer.from(String(CheckMacValue || '').toUpperCase())
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

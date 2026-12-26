#!/usr/bin/env node
/**
 * 墨西哥葡萄酒課程整合測試（靜態檢查 + Playwright 手機寬度 387px）
 * 前置：以假的 Supabase 環境變數 build 並啟動 preview：
 *   NODE_OPTIONS=--max-old-space-size=6144 VITE_SUPABASE_URL=https://ayyrxnaigvzqktkswhnd.supabase.co VITE_SUPABASE_ANON_KEY=fake npx vite build --outDir /tmp/dist-x --emptyOutDir
 *   npx vite preview --outDir /tmp/dist-x --port 4173
 * 用法：node scripts/mexico-smoke-test.mjs [--base=http://localhost:4173] [--static-only]
 */
import { createRequire } from 'module'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const BASE = (process.argv.find(a => a.startsWith('--base=')) || '--base=http://localhost:4173').split('=')[1]
const STATIC_ONLY = process.argv.includes('--static-only')
const ADMIN_EMAIL = 'chungshu224@gmail.com'
let failed = 0
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  ' + extra : ''}`); if (!ok) failed++ }

// ── 靜態檢查 ──
const storeSrc = fs.readFileSync(path.join(ROOT, 'src/stores/mexicoLearningStore.js'), 'utf8')
const lessonIds = [...storeSrc.matchAll(/"id": "(mx-l\d-\d)"/g)].map(m => m[1])
check('課表共 5 課且 id 不重複', lessonIds.length === 5 && new Set(lessonIds).size === 5, lessonIds.join(','))
const loaderSrc = fs.readFileSync(path.join(ROOT, 'src/data/lessonContentLoader.js'), 'utf8')
check('5 課都已註冊到 lessonContentLoader', lessonIds.every(id => loaderSrc.includes(`'${id}': () => import('./mexico/${id}.js')`)))

const flatten = (o, pre = '', out = {}) => {
  if (Array.isArray(o)) o.forEach((v, i) => flatten(v, `${pre}${i}.`, out))
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) flatten(v, `${pre}${k}.`, out)
  else out[pre.slice(0, -1)] = o
  return out
}
const TEXT_KEYS = /(^|\.)(title|subtitle|content|question|explanation)$|\.options\.\d+$/
let quizOk = true, keysOk = true, dist = [0, 0, 0, 0], totalQ = 0
for (const id of lessonIds) {
  const { lessonContent } = await import(path.join(ROOT, 'src/data/mexico', `${id}.js`))
  const flat = flatten({ slides: lessonContent })
  const zhKeys = Object.keys(flat).filter(k => TEXT_KEYS.test(k) && !/\.icon$|background/.test(k) && !k.endsWith('.id'))
    .filter(k => !/componentProps\.slide\.(isFinalExam|passScore)/.test(k))
  for (const loc of ['en', 'ja']) {
    const tr = JSON.parse(fs.readFileSync(path.join(ROOT, `src/locales/${loc}/lessons/mexico/${id}.json`), 'utf8'))
    const missing = zhKeys.filter(k => !(k in tr) || !String(tr[k]).trim())
    const extra = Object.keys(tr).filter(k => !(k in flat))
    if (missing.length || extra.length) { keysOk = false; console.log(`  ${loc}/${id} 缺 ${missing.length}、多 ${extra.length}`, missing.slice(0, 3), extra.slice(0, 3)) }
  }
  for (const s of lessonContent) {
    const qs = s.componentProps?.slide?.questions || []
    for (const q of qs) {
      totalQ++
      dist[q.correct]++
      if (!(q.options.length === 4 && q.correct >= 0 && q.correct < 4 && new Set(q.options).size === 4 && q.explanation)) { quizOk = false; console.log('  題目異常：', id, q.question) }
    }
  }
}
check('en／ja 課文翻譯的鍵與中文完全對應', keysOk)
check('測驗結構正確（四個不重複選項、正解在範圍內、每題有解析）', quizOk, `${totalQ} 題`)
check('正解位置分散（每個位置都有，且最多不超過三成五）', dist.every(n => n > 0) && Math.max(...dist) / totalQ <= 0.35, dist.join('/'))

const mig = fs.readdirSync(path.join(ROOT, 'supabase/migrations'))
const mxMig = mig.filter(f => f.includes('mexico'))
const stamps = mig.map(f => f.split('_')[0])
check('有且只有一個墨西哥 migration，時間戳記不重複', mxMig.length === 1 && new Set(stamps).size === stamps.length, mxMig.join(','))
const migSql = fs.readFileSync(path.join(ROOT, 'supabase/migrations', mxMig[0]), 'utf8')
check('migration 為 active=false、show_on_home=false、價格 0', /false,\s*\n\s*false\s*\n\)/.test(migSql) && /'wine',\s*\n\s*0, 0,\s*\n\s*0, 0,\s*\n\s*0, 0,/.test(migSql))
const routerSrc = fs.readFileSync(path.join(ROOT, 'src/router/index.js'), 'utf8')
check('路由 /mexico 需管理員', /path: '\/mexico',[\s\S]{0,300}?requiresAdmin: true/.test(routerSrc))
const homeSrc = fs.readFileSync(path.join(ROOT, 'src/components/PlatformHome.vue'), 'utf8')
check('首頁卡片僅管理員可見且列在 ADMIN_ONLY_COURSES', homeSrc.includes('v-if="isAdmin" class="course-card mexico"') && /ADMIN_ONLY_COURSES = \[[^\]]*'mexico'/.test(homeSrc))
const plansFiles = fs.readdirSync(path.join(ROOT, 'src/components')).filter(f => /plan|pricing/i.test(f))
check('方案頁沒有墨西哥', plansFiles.every(f => !/mexico/i.test(fs.readFileSync(path.join(ROOT, 'src/components', f), 'utf8'))), plansFiles.join(','))
const usother = fs.readdirSync(path.join(ROOT, 'src/data/usother')).filter(f => fs.readFileSync(path.join(ROOT, 'src/data/usother', f), 'utf8').includes('墨西哥葡萄酒'))
check('美國其他產區課程裡沒有墨西哥課文（不重複）', usother.length === 0, usother.join(','))

if (STATIC_ONLY) { console.log(failed ? `\n${failed} 項失敗` : '\n靜態檢查全部通過'); process.exit(failed ? 1 : 0) }

// ── 瀏覽器檢查 ──
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url')
async function newCtx(browser, email, locale = 'zh-TW') {
  const ctx = await browser.newContext({ viewport: { width: 387, height: 860 }, isMobile: true, hasTouch: true })
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
  let user = null
  if (email) {
    const now = Math.floor(Date.now() / 1000)
    user = { id: '11111111-1111-1111-1111-111111111111', aud: 'authenticated', role: 'authenticated', email, app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() }
    const jwt = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: user.id, exp: now + 3600, role: 'authenticated' }) + '.s'
    const session = { access_token: jwt, refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, user }
    await ctx.addInitScript(([k, s]) => localStorage.setItem(k, JSON.stringify(s)), ['sb-ayyrxnaigvzqktkswhnd-auth-token', session])
  }
  await ctx.addInitScript((l) => localStorage.setItem('app_locale', l), locale)
  await ctx.route('**/*.supabase.co/**', r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors })
    if (r.request().url().includes('/auth/v1/user') && user) return r.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(user) })
    return r.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: '[]' })
  })
  await ctx.route('**/api/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }))
  await ctx.route('**/api.mapbox.com/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }))
  return ctx
}
const overflow = p => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
const settle = async (p, ms = 1500) => { await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(ms) }

const browser = await chromium.launch()
for (const [label, email] of [['未登入', null], ['非管理員', 'someone@example.com']]) {
  const ctx = await newCtx(browser, email)
  const p = await ctx.newPage()
  await p.goto(`${BASE}/mexico`); await settle(p, 2500)
  check(`${label}進入 /mexico 會被導走`, !new URL(p.url()).pathname.startsWith('/mexico'), p.url())
  await p.goto(`${BASE}/`); await settle(p, 2000)
  check(`${label}首頁沒有墨西哥卡片`, (await p.locator('.course-card.mexico').count()) === 0)
  await ctx.close()
}

const ctx = await newCtx(browser, ADMIN_EMAIL)
const p = await ctx.newPage()
const errors = []
p.on('pageerror', e => errors.push(e.message))
await p.goto(`${BASE}/`); await settle(p, 2500)
check('首頁（管理員）有墨西哥卡片', (await p.locator('.course-card.mexico').count()) === 1)
await p.evaluate(() => document.querySelector('.course-card.mexico .btn-enter-course')?.click()); await p.waitForTimeout(1200)
check('點卡片按鈕可進入 /mexico', new URL(p.url()).pathname === '/mexico', p.url())
await p.goto(`${BASE}/mexico`); await settle(p)
check('課程首頁標題正確', (await p.locator('text=墨西哥葡萄酒').count()) > 0)
check('課程首頁無橫向溢出', (await overflow(p)) <= 1, String(await overflow(p)))
check('一張階段卡片', (await p.locator('.level-card').count()) === 1)
await p.screenshot({ path: '/tmp/mx-home.png', fullPage: false })

await p.locator('.level-card').first().click(); await settle(p, 800)
check('課表顯示 5 課', (await p.locator('.lesson-card').count()) === 5)
let opened = 0, over = 0, quizzes = 0
for (let i = 0; i < 5; i++) {
  await p.locator('.lesson-card').nth(i).click(); await settle(p, 800)
  if ((await p.locator('.lh-nav-label').count()) === 1) opened++
  for (let k = 0; k < 8; k++) {
    if ((await overflow(p)) > 1) { over++; break }
    const next = p.locator('.lh-nav-btn').nth(1)
    if (await next.isDisabled()) break
    await next.click(); await p.waitForTimeout(250)
  }
  if ((await p.locator('.quiz-options, .quiz-option, [class*="quiz"]').count()) > 0) quizzes++
  if (i === 1) await p.screenshot({ path: '/tmp/mx-lesson.png' })
  await p.locator('.lh-back-btn').click(); await settle(p, 500)
}
check('5 課都能開啟', opened === 5, `${opened}/5`)
check('5 課翻頁過程無橫向溢出', over === 0, String(over))
check('5 課最後都有測驗', quizzes === 5, `${quizzes}/5`)

await p.goto(`${BASE}/mexico`); await settle(p)
await p.locator('.qn-card').first().click(); await settle(p, 1500)
check('地圖頁可開啟（有地圖區塊）', (await p.locator('.map-section').count()) === 1)
await p.goto(`${BASE}/mexico`); await settle(p)
await p.locator('.qn-card').nth(1).click(); await settle(p, 1000)
check('互動練習頁列出 3 款遊戲', (await p.locator('text=產區速答').count()) > 0 && (await p.locator('text=事實快答').count()) > 0 && (await p.locator('text=知識閃問').count()) > 0)
check('互動練習頁無橫向溢出', (await overflow(p)) <= 1)
check('頁面無 JS 錯誤', errors.length === 0, errors.slice(0, 2).join(' | '))
await ctx.close()

for (const [loc, title, lessonTitle] of [['en', 'Mexican wine', 'History: from the conquest to today'], ['ja', 'メキシコワイン', '歴史：征服から現代まで']]) {
  const c = await newCtx(browser, ADMIN_EMAIL, loc)
  const q = await c.newPage()
  await q.goto(`${BASE}/mexico`); await settle(q)
  check(`${loc} 課程首頁有翻譯標題`, (await q.locator(`text=${title}`).count()) > 0)
  await q.locator('.level-card').first().click(); await settle(q, 800)
  check(`${loc} 課表有翻譯課名`, (await q.locator(`text=${lessonTitle}`).count()) > 0)
  await q.locator('.lesson-card').first().click(); await settle(q, 1200)
  check(`${loc} 課文封面為翻譯版`, (await q.locator(`text=${lessonTitle}`).count()) > 0)
  if (loc === 'ja') await q.screenshot({ path: '/tmp/mx-lesson-ja.png' })
  await c.close()
}
await browser.close()
console.log(failed ? `\n${failed} 項失敗` : '\n全部通過')
process.exit(failed ? 1 : 0)

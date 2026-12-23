// 所有 localStorage 課程的跨裝置進度同步工具
// 複用現有 learning_progress 資料表（course_id 欄位），無需額外 migration
import { supabase } from './supabaseClient.js'

// ─── 通用 helpers ────────────────────────────────────────────────

async function upsertLesson(userId, courseId, lessonId, unitId = 'main') {
  if (!supabase || !userId || !lessonId) return
  const now = new Date().toISOString()
  const { error } = await supabase.from('learning_progress').upsert(
    { user_id: userId, course_id: courseId, module_id: lessonId,
      unit_id: unitId, completed: true, completed_at: now, updated_at: now },
    { onConflict: 'user_id,course_id,module_id,unit_id' }
  )
  if (error) console.error(`[${courseId}Sync] save:`, error.message)
}

async function fetchRows(userId, courseId) {
  if (!supabase || !userId) return []
  const { data, error } = await supabase
    .from('learning_progress')
    .select('module_id, unit_id')
    .eq('user_id', userId)
    .eq('course_id', courseId)
    .eq('completed', true)
  if (error) { console.error(`[${courseId}Sync] load:`, error.message); return [] }
  return data || []
}

// 合併 remoteIds 到儲存 { completedLessons: [] } 格式的 localStorage key
function mergeArrayKey(storageKey, remoteIds) {
  if (!remoteIds.length) return false
  const raw = localStorage.getItem(storageKey)
  const local = raw ? JSON.parse(raw) : { completedLessons: [] }
  const prev = local.completedLessons || []
  const merged = Array.from(new Set([...prev, ...remoteIds]))
  if (merged.length === prev.length) return false
  localStorage.setItem(storageKey, JSON.stringify({ ...local, completedLessons: merged }))
  return true
}

// 依 lessonId 前綴分組至各 levelKey
function groupByPrefix(ids, map) {
  const result = {}
  for (const id of ids) {
    for (const { prefix, levelKey } of map) {
      if (id.startsWith(prefix)) {
        if (!result[levelKey]) result[levelKey] = []
        result[levelKey].push(id)
        break
      }
    }
  }
  return result
}

// ─── Germany ─────────────────────────────────────────────────────
export const saveGermanyLesson = (userId, lessonId) => upsertLesson(userId, 'germany', lessonId)

export async function loadAndMergeGermanyProgress(userId) {
  const rows = await fetchRows(userId, 'germany')
  if (!rows.length) return false
  const byLevel = groupByPrefix(rows.map(r => r.module_id), [
    { prefix: 'G1', levelKey: 'level1' },
    { prefix: 'G2', levelKey: 'level2' },
    { prefix: 'G3', levelKey: 'level3' },
  ])
  let didUpdate = false
  for (const [lk, ids] of Object.entries(byLevel))
    if (mergeArrayKey(`germany-${lk}-progress:${userId}`, ids)) didUpdate = true
  if (didUpdate) console.log('[germanySync] ✅ synced')
  return didUpdate
}

// ─── Spain ───────────────────────────────────────────────────────
export const saveSpainLesson = (userId, lessonId) => upsertLesson(userId, 'spain', lessonId)

export async function loadAndMergeSpainProgress(userId) {
  const rows = await fetchRows(userId, 'spain')
  if (!rows.length) return false
  const byLevel = groupByPrefix(rows.map(r => r.module_id), [
    { prefix: 'S1', levelKey: 'level1' },
    { prefix: 'S2', levelKey: 'level2' },
    { prefix: 'S3', levelKey: 'level3' },
    { prefix: 'S4', levelKey: 'level4' },
  ])
  let didUpdate = false
  for (const [lk, ids] of Object.entries(byLevel))
    if (mergeArrayKey(`spain_course_progress_${lk}:${userId}`, ids)) didUpdate = true
  if (didUpdate) console.log('[spainSync] ✅ synced')
  return didUpdate
}

// ─── Portugal ────────────────────────────────────────────────────
export const savePortugalLesson = (userId, lessonId) => upsertLesson(userId, 'portugal', lessonId)

export async function loadAndMergePortugalProgress(userId) {
  const rows = await fetchRows(userId, 'portugal')
  if (!rows.length) return false
  const byLevel = groupByPrefix(rows.map(r => r.module_id), [
    { prefix: 'P1', levelKey: 'level1' },
    { prefix: 'P2', levelKey: 'level2' },
    { prefix: 'P3', levelKey: 'level3' },
    { prefix: 'P4', levelKey: 'level4' },
  ])
  let didUpdate = false
  for (const [lk, ids] of Object.entries(byLevel))
    if (mergeArrayKey(`portugal_course_progress_${lk}:${userId}`, ids)) didUpdate = true
  if (didUpdate) console.log('[portugalSync] ✅ synced')
  return didUpdate
}

// ─── Australia ───────────────────────────────────────────────────
// Australia 使用 dict 格式：{ [lessonId]: true }
export const saveAustraliaLesson = (userId, lessonId) => upsertLesson(userId, 'australia', lessonId)

export async function loadAndMergeAustraliaProgress(userId) {
  const rows = await fetchRows(userId, 'australia')
  if (!rows.length) return false
  const byLevel = groupByPrefix(rows.map(r => r.module_id), [
    { prefix: 'A1', levelKey: 'level1' },
    { prefix: 'A2', levelKey: 'level2' },
    { prefix: 'A3', levelKey: 'level3' },
  ])
  let didUpdate = false
  for (const [lk, ids] of Object.entries(byLevel)) {
    const key = `australia_course_progress_${lk}:${userId}`
    const raw = localStorage.getItem(key)
    const local = raw ? JSON.parse(raw) : {}
    let updated = false
    for (const id of ids) if (!local[id]) { local[id] = true; updated = true }
    if (updated) { localStorage.setItem(key, JSON.stringify(local)); didUpdate = true }
  }
  if (didUpdate) console.log('[australiaSync] ✅ synced')
  return didUpdate
}

// ─── New Zealand ─────────────────────────────────────────────────
// NZ 使用單一全域 key，flat array
export const saveNZLesson = (userId, lessonId) => upsertLesson(userId, 'nz', lessonId)

export async function loadAndMergeNZProgress(userId) {
  const rows = await fetchRows(userId, 'nz')
  if (!rows.length) return null
  const remote = rows.map(r => r.module_id)
  const key = `nz-wine-progress:${userId}`
  const raw = localStorage.getItem(key)
  const local = raw ? JSON.parse(raw) : []
  const merged = Array.from(new Set([...local, ...remote]))
  if (merged.length === local.length) return null
  localStorage.setItem(key, JSON.stringify(merged))
  console.log('[nzSync] ✅ synced')
  return merged  // 回傳合併後陣列，供呼叫端更新 ref
}

// ─── Bourgogne ───────────────────────────────────────────────────
// 使用 per-moduleId key：'completed-lessons-{moduleId}' = [lessonId…]
// Supabase: module_id=lessonId, unit_id=moduleId
export const saveBourgogneLesson = (userId, lessonId, moduleId) =>
  upsertLesson(userId, 'bourgogne', lessonId, moduleId)

export async function loadAndMergeBourgogneProgress(userId) {
  const rows = await fetchRows(userId, 'bourgogne')
  if (!rows.length) return false
  const byModule = {}
  for (const { module_id: lessonId, unit_id: moduleId } of rows) {
    if (!byModule[moduleId]) byModule[moduleId] = []
    byModule[moduleId].push(lessonId)
  }
  let didUpdate = false
  for (const [moduleId, remoteLessons] of Object.entries(byModule)) {
    const key = `completed-lessons-${moduleId}:${userId}`
    const raw = localStorage.getItem(key)
    const local = raw ? JSON.parse(raw) : []
    const merged = Array.from(new Set([...local, ...remoteLessons]))
    if (merged.length > local.length) {
      localStorage.setItem(key, JSON.stringify(merged))
      didUpdate = true
    }
  }
  if (didUpdate) console.log('[bourgogneSync] ✅ synced')
  return didUpdate
}

// ─── Hungary ─────────────────────────────────────────────────────
// Hungary 已有 localStorage，只需加 Supabase 同步
export const saveHungaryLesson = (userId, lessonId) => upsertLesson(userId, 'hungary', lessonId)

export async function loadAndMergeHungaryProgress(userId) {
  const rows = await fetchRows(userId, 'hungary')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `hungary-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[hungarySync] ✅ synced')
  return true
}

// ─── Greece ──────────────────────────────────────────────────────
// Greece 使用 store state + localStorage，加 Supabase 同步（與 Hungary 同模式）
export const saveGreeceLesson = (userId, lessonId) => upsertLesson(userId, 'greece', lessonId)

export async function loadAndMergeGreeceProgress(userId) {
  const rows = await fetchRows(userId, 'greece')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `greece-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[greeceSync] ✅ synced')
  return true
}

// ─── Rhone ──────────────────────────────────────────────────────
// Rhone 使用 store state + localStorage，加 Supabase 同步（與 Hungary 同模式）
export const saveRhoneLesson = (userId, lessonId) => upsertLesson(userId, 'rhone', lessonId)

export async function loadAndMergeRhoneProgress(userId) {
  const rows = await fetchRows(userId, 'rhone')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `rhone-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[rhoneSync] ✅ synced')
  return true
}

// ─── Champagne ───────────────────────────────────────────────────
// Champagne 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveChampagneLesson = (userId, lessonId) => upsertLesson(userId, 'champagne', lessonId)

export async function loadAndMergeChampagneProgress(userId) {
  const rows = await fetchRows(userId, 'champagne')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `champagne-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[champagneSync] ✅ synced')
  return true
}

// ─── Languedoc ───────────────────────────────────────────────────
// Languedoc 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveLanguedocLesson = (userId, lessonId) => upsertLesson(userId, 'languedoc', lessonId)

export async function loadAndMergeLanguedocProgress(userId) {
  const rows = await fetchRows(userId, 'languedoc')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `languedoc-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[languedocSync] ✅ synced')
  return true
}

// ─── Southwest ───────────────────────────────────────────────────
// Southwest 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveSouthwestLesson = (userId, lessonId) => upsertLesson(userId, 'southwest', lessonId)

export async function loadAndMergeSouthwestProgress(userId) {
  const rows = await fetchRows(userId, 'southwest')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `southwest-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[southwestSync] ✅ synced')
  return true
}

// ─── Brandy ───────────────────────────────────────────────────
// Brandy 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveBrandyLesson = (userId, lessonId) => upsertLesson(userId, 'brandy', lessonId)

export async function loadAndMergeBrandyProgress(userId) {
  const rows = await fetchRows(userId, 'brandy')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `brandy-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[brandySync] ✅ synced')
  return true
}

// ─── Provence ───────────────────────────────────────────────────
// Provence 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveProvenceLesson = (userId, lessonId) => upsertLesson(userId, 'provence', lessonId)

export async function loadAndMergeProvenceProgress(userId) {
  const rows = await fetchRows(userId, 'provence')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `provence-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[provenceSync] ✅ synced')
  return true
}

// ─── Canada ───────────────────────────────────────────────────
// Canada 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveCanadaLesson = (userId, lessonId) => upsertLesson(userId, 'canada', lessonId)

export async function loadAndMergeCanadaProgress(userId) {
  const rows = await fetchRows(userId, 'canada')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `canada-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[canadaSync] ✅ synced')
  return true
}

// ─── Diploma 通論 ───────────────────────────────────────────────────
// Diploma 使用 store state + localStorage，加 Supabase 同步（與 Brandy 同模式）
export const saveDiplomaLesson = (userId, lessonId) => upsertLesson(userId, 'diploma', lessonId)

export async function loadAndMergeDiplomaProgress(userId) {
  const rows = await fetchRows(userId, 'diploma')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `diploma-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[diplomaSync] ✅ synced')
  return true
}

// ─── Morocco 摩洛哥 ───────────────────────────────────────────────────
// Morocco 使用 store state + localStorage，加 Supabase 同步（與 Brandy 同模式）
export const saveMoroccoLesson = (userId, lessonId) => upsertLesson(userId, 'morocco', lessonId)

export async function loadAndMergeMoroccoProgress(userId) {
  const rows = await fetchRows(userId, 'morocco')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `morocco-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[moroccoSync] ✅ synced')
  return true
}

// ─── Tunisia 突尼西亞 ───────────────────────────────────────────────────
// Tunisia 使用 store state + localStorage，加 Supabase 同步（與 Brandy 同模式）
export const saveTunisiaLesson = (userId, lessonId) => upsertLesson(userId, 'tunisia', lessonId)

export async function loadAndMergeTunisiaProgress(userId) {
  const rows = await fetchRows(userId, 'tunisia')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `tunisia-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[tunisiaSync] ✅ synced')
  return true
}

// ─── Uruguay 烏拉圭 ───────────────────────────────────────────────────
// Uruguay 使用 store state + localStorage，加 Supabase 同步（與 Brandy 同模式）
export const saveUruguayLesson = (userId, lessonId) => upsertLesson(userId, 'uruguay', lessonId)

export async function loadAndMergeUruguayProgress(userId) {
  const rows = await fetchRows(userId, 'uruguay')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `uruguay-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[uruguaySync] ✅ synced')
  return true
}

// ─── Mexico 墨西哥 ───────────────────────────────────────────────────
// Mexico 使用 store state + localStorage，加 Supabase 同步（與 Brandy 同模式）
export const saveMexicoLesson = (userId, lessonId) => upsertLesson(userId, 'mexico', lessonId)

export async function loadAndMergeMexicoProgress(userId) {
  const rows = await fetchRows(userId, 'mexico')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `mexico-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[mexicoSync] ✅ synced')
  return true
}

// ─── Sommelier 侍酒師實務 ───────────────────────────────────────────────────
// Sommelier 使用 store state + localStorage，加 Supabase 同步（與 Brandy 同模式）
export const saveSommelierLesson = (userId, lessonId) => upsertLesson(userId, 'sommelier', lessonId)

export async function loadAndMergeSommelierProgress(userId) {
  const rows = await fetchRows(userId, 'sommelier')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `sommelier-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[sommelierSync] ✅ synced')
  return true
}

// ─── UsOther ───────────────────────────────────────────────────
// UsOther 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveUsOtherLesson = (userId, lessonId) => upsertLesson(userId, 'usother', lessonId)

export async function loadAndMergeUsOtherProgress(userId) {
  const rows = await fetchRows(userId, 'usother')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `usother-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[usotherSync] ✅ synced')
  return true
}

// ─── Argentina ───────────────────────────────────────────────────
// Argentina 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveArgentinaLesson = (userId, lessonId) => upsertLesson(userId, 'argentina', lessonId)

export async function loadAndMergeArgentinaProgress(userId) {
  const rows = await fetchRows(userId, 'argentina')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `argentina-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[argentinaSync] ✅ synced')
  return true
}

// ─── Chile ───────────────────────────────────────────────────
// Chile 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveChileLesson = (userId, lessonId) => upsertLesson(userId, 'chile', lessonId)

export async function loadAndMergeChileProgress(userId) {
  const rows = await fetchRows(userId, 'chile')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `chile-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[chileSync] ✅ synced')
  return true
}

// ─── SouthAfrica ───────────────────────────────────────────────────
// SouthAfrica 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveSouthAfricaLesson = (userId, lessonId) => upsertLesson(userId, 'southafrica', lessonId)

export async function loadAndMergeSouthAfricaProgress(userId) {
  const rows = await fetchRows(userId, 'southafrica')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `southafrica-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[southafricaSync] ✅ synced')
  return true
}

// ─── Austria ───────────────────────────────────────────────────
// Austria 使用 store state + localStorage，加 Supabase 同步（與 Greece 同模式）
export const saveAustriaLesson = (userId, lessonId) => upsertLesson(userId, 'austria', lessonId)

export async function loadAndMergeAustriaProgress(userId) {
  const rows = await fetchRows(userId, 'austria')
  if (!rows.length) return false
  const remote = rows.map(r => r.module_id)
  const STORAGE_KEY = `austria-wine-academy-progress:${userId}`
  const raw = localStorage.getItem(STORAGE_KEY)
  const local = raw ? JSON.parse(raw) : { completedLessons: [], userProgress: {} }
  const merged = Array.from(new Set([...(local.completedLessons || []), ...remote]))
  if (merged.length === (local.completedLessons || []).length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...local, completedLessons: merged }))
  console.log('[austriaSync] ✅ synced')
  return true
}

// ─── Loire ───────────────────────────────────────────────────────
// Loire 使用 store state；localStorage 由 store 負責（已補上）
export const saveLoireLesson = (userId, lessonId) => upsertLesson(userId, 'loire', lessonId)

export async function loadAndMergeLoireProgress(userId) {
  const rows = await fetchRows(userId, 'loire')
  if (!rows.length) return null
  const remote = rows.map(r => r.module_id)
  const key = `loire-progress:${userId}`
  const raw = localStorage.getItem(key)
  const local = raw ? JSON.parse(raw) : []
  const merged = Array.from(new Set([...local, ...remote]))
  if (merged.length === local.length) return null
  localStorage.setItem(key, JSON.stringify(merged))
  console.log('[loireSync] ✅ synced')
  return merged  // 回傳合併後陣列，供 store reload 使用
}

// ─── California ──────────────────────────────────────────────────
// California 使用 store state；localStorage 由 store 負責（已補上）
export const saveCaliforniaLesson = (userId, lessonId) => upsertLesson(userId, 'california', lessonId)

export async function loadAndMergeCaliforniaProgress(userId) {
  const rows = await fetchRows(userId, 'california')
  if (!rows.length) return null
  const remote = rows.map(r => r.module_id)
  const key = `california-progress:${userId}`
  const raw = localStorage.getItem(key)
  const local = raw ? JSON.parse(raw) : []
  const merged = Array.from(new Set([...local, ...remote]))
  if (merged.length === local.length) return null
  localStorage.setItem(key, JSON.stringify(merged))
  console.log('[californiaSync] ✅ synced')
  return merged  // 回傳合併後陣列，供 store reload 使用
}

// ─── Alsace ──────────────────────────────────────────────────────
export const saveAlsaceLesson = (userId, lessonId) => upsertLesson(userId, 'alsace', lessonId)

export async function loadAndMergeAlsaceProgress(userId) {
  const rows = await fetchRows(userId, 'alsace')
  if (!rows.length) return false
  const byLevel = groupByPrefix(rows.map(r => r.module_id), [
    { prefix: 'AL1', levelKey: 'level1' },
    { prefix: 'AL2', levelKey: 'level2' },
    { prefix: 'AL3', levelKey: 'level3' },
    { prefix: 'AL4', levelKey: 'level4' },
  ])
  let didUpdate = false
  for (const [lk, ids] of Object.entries(byLevel))
    if (mergeArrayKey(`alsace_course_progress_${lk}:${userId}`, ids)) didUpdate = true
  if (didUpdate) console.log('[alsaceSync] ✅ synced')
  return didUpdate
}

/**
 * 課程內容載入管理器
 * 負責動態載入和快取課程內容
 */

import { applyTranslations } from './lessonI18nUtils.js'
import { applyAlsace } from '../components/alsace/data/alsaceI18n.js'

// ── i18n overlay：以 import.meta.glob 預先索引各語系 lesson 翻譯 JSON ──
// Vite 會把它們打成獨立 chunk（不會全部一次載入）
const LESSON_TRANSLATIONS = import.meta.glob('../locales/*/lessons/*/*.json')

function findTranslationLoader(locale, lessonId) {
  // 鍵格式：'../locales/en/lessons/california/ca-l1-1.json'
  const suffix = `/lessons/`
  for (const key of Object.keys(LESSON_TRANSLATIONS)) {
    if (key.includes(`/locales/${locale}/`) && key.endsWith(`/${lessonId}.json`) && key.includes(suffix)) {
      return LESSON_TRANSLATIONS[key]
    }
  }
  return null
}

function getCurrentLocale() {
  if (typeof window === 'undefined') return 'zh-TW'
  return window.localStorage?.getItem('app_locale') || document.documentElement.getAttribute('lang') || 'zh-TW'
}

class LessonContentManager {
  constructor() {
    this.contentCache = new Map() // key: `${locale}::${lessonId}`
    this.loadingPromises = new Map()
  }

  /**
   * 載入課程內容（自動依當前語系套上翻譯 overlay）
   * @param {string} lessonId - 課程ID (如 'l2-7')
   * @param {string} [locale] - 強制指定語系；省略則讀取當前語系
   * @returns {Promise<Array>} 課程內容陣列
   */
  async loadLesson(lessonId, locale) {
    const lc = locale || getCurrentLocale()
    const cacheKey = `${lc}::${lessonId}`

    // 檢查快取
    if (this.contentCache.has(cacheKey)) {
      return this.contentCache.get(cacheKey)
    }

    // 檢查是否正在載入
    if (this.loadingPromises.has(cacheKey)) {
      return this.loadingPromises.get(cacheKey)
    }

    // 開始載入
    const loadPromise = this._loadLessonContent(lessonId, lc)
    this.loadingPromises.set(cacheKey, loadPromise)

    try {
      const content = await loadPromise
      this.contentCache.set(cacheKey, content)
      return content
    } catch (error) {
      console.error(`Failed to load lesson ${lessonId}:`, error)
      return this._getFallbackContent(lessonId)
    } finally {
      this.loadingPromises.delete(cacheKey)
    }
  }

  /**
   * 動態載入課程內容
   * @private
   */
  async _loadLessonContent(lessonId, locale = 'zh-TW') {
    // 顯式載入映射，避免把整個 lessons 目錄都打包成動態 chunk
    const loaders = lessonModuleLoaders
    const loader = loaders[lessonId]
    if (!loader) {
      // 直接丟出錯誤，讓上層採用 fallback，而不是回傳空陣列造成 UI 報錯
      throw new Error(`[lessonLoader] No loader mapped for id=${lessonId}`)
    }
    try {
      const module = await loader()
      // 統一尋找可能的匯出鍵
      const candidates = [
        'default','lessonContent','l21Content','l22Content','l23Content','l24Content','l25Content','l26Content','l27Content','l28Content','l29Content','l210Content','l211Content','l212Content','l31Content','l32Content','l33Content','l34Content','l35Content','l36Content','l37Content','l38Content','l39Content','l310Content','l311Part1Content','l311Part2Content','l312Content','l313Part1Content','l313Part2Content','l314Content','l3gtcContent','l410Content','l411Content','l412Content','l413Content'
      ]
      let baseContent = null
      for (const key of candidates) {
        if (module[key]) {
          const content = module[key]
          if (Array.isArray(content) && content.length > 0) {
            baseContent = content
            break
          }
        }
      }
      if (!baseContent) {
        throw new Error(`[lessonLoader] Invalid or empty content export for ${lessonId}`)
      }

      // ── i18n overlay：非中文時嘗試套上翻譯 ─────────────
      if (locale && locale !== 'zh-TW') {
        const translationLoader = findTranslationLoader(locale, lessonId)
        if (translationLoader) {
          try {
            const mod = await translationLoader()
            const flat = mod?.default || mod
            if (flat && typeof flat === 'object') {
              // Loire 使用「路徑鍵」overlay（與阿爾薩斯相同格式），其餘課程沿用索引鍵
              if (lessonId.startsWith('lo-')) return applyAlsace(baseContent, flat)
              return applyTranslations(baseContent, flat)
            }
          } catch (e) {
            console.warn(`[lessonLoader] Translation overlay failed for ${lessonId}/${locale}:`, e.message)
            // overlay 失敗 → 回退原文，不阻擋課程載入
          }
        }
      }

      return baseContent
    } catch (e) {
      // 往上丟出，讓 loadLesson() 的 catch 返回後備內容
      throw e
    }
  }

  /**
   * 獲取後備內容
   * @private
   */
  _getFallbackContent(_lessonId) {
    return [
      { type: 'title' },
      {
        title: '課程載入中...',
        highlights: [
          { id: 1, icon: '⏳', title: '載入中', content: '課程內容正在載入，請稍候' }
        ],
        content: '<div class="loading-content"><p>課程內容載入中，請稍候...</p></div>',
        hasMap: false,
        quiz: {
          question: '課程載入中...',
          options: ['請稍候', '載入中', '準備中', '處理中'],
          correct: 0,
          explanation: '課程內容正在載入中。'
        }
      }
    ]
  }

  /**
   * 清除快取
   */
  clearCache() {
    this.contentCache.clear()
    this.loadingPromises.clear()
  }

  /**
   * 預載入課程
   */
  async preloadLessons(lessonIds) {
    const promises = lessonIds.map(id => this.loadLesson(id))
    await Promise.allSettled(promises)
  }
}

// 建立單例實例
export const lessonManager = new LessonContentManager()

// 監聽語系切換事件 → 清除快取，下次載入會套用新語系
if (typeof window !== 'undefined') {
  window.addEventListener('app:locale-change', () => {
    lessonManager.clearCache()
  })
}

// 匯出預設載入函數
export async function loadLessonContent(lessonId) {
  return lessonManager.loadLesson(lessonId)
}

// 匯出課程預載入函數
export async function preloadLessons(lessonIds) {
  return lessonManager.preloadLessons(lessonIds)
}

// ====== 顯式課程模組映射 (僅列出實際使用的檔案) ======
// 若新增 / 刪除課程，請同步更新這裡，避免無用 chunk 生成。
// 已合併的 L3-5 舊 part 檔 (l3-5-part1..3b) 不列入，避免多餘輸出。
export const lessonModuleLoaders = {
  // Level 1
  'l1-1': () => import('./lessons/l1-1.js'),
  'l1-2': () => import('./lessons/l1-2.js'),
  'l1-3': () => import('./lessons/l1-3.js'),
  'l1-4': () => import('./lessons/l1-4.js'),
  'l1-5': () => import('./lessons/l1-5.js'),
  'l1-6': () => import('./lessons/l1-6.js'),
  'l1-7': () => import('./lessons/l1-7.js'),
  'l1-8': () => import('./lessons/l1-8.js'),
  // Level 2
  'l2-1': () => import('./lessons/l2-1.js'),
  'l2-2': () => import('./lessons/l2-2.js'),
  'l2-3': () => import('./lessons/l2-3.js'),
  'l2-4': () => import('./lessons/l2-4.js'),
  'l2-5': () => import('./lessons/l2-5.js'),
  'l2-6': () => import('./lessons/l2-6.js'),
  'l2-7': () => import('./lessons/l2-7.js'),
  'l2-8': () => import('./lessons/l2-8.js'),
  'l2-9': () => import('./lessons/l2-9.js'), // Level 2 綜合評量
  'l2-10': () => import('./lessons/l2-10.js'), // 蘇玳與巴薩克：貴腐甜酒傳奇
  'l2-11': () => import('./lessons/l2-11.js'), // Pessac-Léognan：波爾多城裡的礫石王國
  'l2-12': () => import('./lessons/l2-12.js'), // Graves：波爾多最古老的身世
  // Level 3 (現存模組)
  'l3-1': () => import('./lessons/l3-1.js'),
  'l3-2': () => import('./lessons/l3-2.js'),
  'l3-3': () => import('./lessons/l3-3.js'),
  'l3-4': () => import('./lessons/l3-4.js'),
  'l3-5': () => import('./lessons/l3-5.js'), // 合併後唯一 L3-5
  'l3-6': () => import('./lessons/l3-6.js'),
  // 'l3-7': () => import('./lessons/l3-7.js'), // 已合併進 l3-5，預設不再載入
  // 'l3-8': () => import('./lessons/l3-8.js'), // 已合併進 l3-5，預設不再載入
  'l3-9': () => import('./lessons/l3-9.js'),
  // 'l3-gtc': () => import('./lessons/l3-gtc.js'), // 已被 l3-1/2/3 取代，預設不再載入
  'l3-10': () => import('./lessons/l3-10.js'),
  'l3-11': () => import('./lessons/l3-11.js'),
  'l3-12': () => import('./lessons/l3-12.js'),
  'l3-13-part1': () => import('./lessons/l3-13-part1.js'),
  'l3-13-part2': () => import('./lessons/l3-13-part2.js'),
  'l3-14': () => import('./lessons/l3-14.js'), // Level 3 綜合評量
  // California Level 1
  'ca-l1-1': () => import('./california/ca-l1-1.js'),
  'ca-l1-2': () => import('./california/ca-l1-2.js'),
  'ca-l1-3': () => import('./california/ca-l1-3.js'),
  'ca-l1-4': () => import('./california/ca-l1-4.js'),
  'ca-l1-5': () => import('./california/ca-l1-5.js'),
  'ca-l1-6': () => import('./california/ca-l1-6.js'),
  'ca-l1-7': () => import('./california/ca-l1-7.js'),
  'ca-l1-8': () => import('./california/ca-l1-8.js'),
  'ca-l1-9': () => import('./california/ca-l1-9.js'),
  // California Level 2
  'ca-l2-1': () => import('./california/ca-l2-1.js'),
  'ca-l2-2': () => import('./california/ca-l2-2.js'),
  'ca-l2-3': () => import('./california/ca-l2-3.js'),
  'ca-l2-4': () => import('./california/ca-l2-4.js'),
  'ca-l2-5': () => import('./california/ca-l2-5.js'),
  // California Level 3
  'ca-l3-1': () => import('./california/ca-l3-1.js'),
  'ca-l3-2': () => import('./california/ca-l3-2.js'),
  'ca-l3-3': () => import('./california/ca-l3-3.js'),
  'ca-l3-4': () => import('./california/ca-l3-4.js'),
  // Hungary Level 1
  'hu-l1-1': () => import('./hungary/hu-l1-1.js'),
  'hu-l1-2': () => import('./hungary/hu-l1-2.js'),
  'hu-l1-3': () => import('./hungary/hu-l1-3.js'),
  'hu-l1-4': () => import('./hungary/hu-l1-4.js'),
  'hu-l1-5': () => import('./hungary/hu-l1-5.js'),
  'hu-l1-6': () => import('./hungary/hu-l1-6.js'),
  'hu-l1-7': () => import('./hungary/hu-l1-7.js'),
  'hu-l1-8': () => import('./hungary/hu-l1-8.js'),
  // Greece（框架版：Level 1–3）
  'gr-l1-1': () => import('./greece/gr-l1-1.js'),
  'gr-l1-2': () => import('./greece/gr-l1-2.js'),
  'gr-l1-3': () => import('./greece/gr-l1-3.js'),
  'gr-l1-4': () => import('./greece/gr-l1-4.js'),
  'gr-l1-5': () => import('./greece/gr-l1-5.js'),
  'gr-l1-6': () => import('./greece/gr-l1-6.js'),
  'gr-l2-1': () => import('./greece/gr-l2-1.js'),
  'gr-l2-2': () => import('./greece/gr-l2-2.js'),
  'gr-l2-3': () => import('./greece/gr-l2-3.js'),
  'gr-l2-4': () => import('./greece/gr-l2-4.js'),
  'gr-l2-5': () => import('./greece/gr-l2-5.js'),
  'gr-l2-6': () => import('./greece/gr-l2-6.js'),
  'gr-l2-7': () => import('./greece/gr-l2-7.js'),
  'gr-l2-8': () => import('./greece/gr-l2-8.js'),
  'gr-l3-1': () => import('./greece/gr-l3-1.js'),
  'gr-l3-2': () => import('./greece/gr-l3-2.js'),
  'gr-l3-3': () => import('./greece/gr-l3-3.js'),
  'gr-l3-4': () => import('./greece/gr-l3-4.js'),
  'gr-l3-5': () => import('./greece/gr-l3-5.js'),
  'gr-l3-6': () => import('./greece/gr-l3-6.js'),
  'gr-l3-7': () => import('./greece/gr-l3-7.js'),
  // Rhône（框架版：Level 1–3，內容製作中）
  'rh-l1-1': () => import('./rhone/rh-l1-1.js'),
  'rh-l1-2': () => import('./rhone/rh-l1-2.js'),
  'rh-l1-3': () => import('./rhone/rh-l1-3.js'),
  'rh-l1-4': () => import('./rhone/rh-l1-4.js'),
  'rh-l1-5': () => import('./rhone/rh-l1-5.js'),
  'rh-l1-6': () => import('./rhone/rh-l1-6.js'),
  'rh-l2-1': () => import('./rhone/rh-l2-1.js'),
  'rh-l2-2': () => import('./rhone/rh-l2-2.js'),
  'rh-l2-3': () => import('./rhone/rh-l2-3.js'),
  'rh-l2-4': () => import('./rhone/rh-l2-4.js'),
  'rh-l2-5': () => import('./rhone/rh-l2-5.js'),
  'rh-l2-6': () => import('./rhone/rh-l2-6.js'),
  'rh-l2-7': () => import('./rhone/rh-l2-7.js'),
  'rh-l2-8': () => import('./rhone/rh-l2-8.js'),
  'rh-l3-1': () => import('./rhone/rh-l3-1.js'),
  'rh-l3-2': () => import('./rhone/rh-l3-2.js'),
  'rh-l3-3': () => import('./rhone/rh-l3-3.js'),
  'rh-l3-4': () => import('./rhone/rh-l3-4.js'),
  'rh-l3-5': () => import('./rhone/rh-l3-5.js'),
  'rh-l3-6': () => import('./rhone/rh-l3-6.js'),
  'rh-l3-7': () => import('./rhone/rh-l3-7.js'),
  // Champagne（框架版：Level 1–3，21 課空殼）
  'ch-l1-1': () => import('./champagne/ch-l1-1.js'),
  'ch-l1-2': () => import('./champagne/ch-l1-2.js'),
  'ch-l1-3': () => import('./champagne/ch-l1-3.js'),
  'ch-l1-4': () => import('./champagne/ch-l1-4.js'),
  'ch-l1-5': () => import('./champagne/ch-l1-5.js'),
  'ch-l1-6': () => import('./champagne/ch-l1-6.js'),
  'ch-l2-1': () => import('./champagne/ch-l2-1.js'),
  'ch-l2-2': () => import('./champagne/ch-l2-2.js'),
  'ch-l2-3': () => import('./champagne/ch-l2-3.js'),
  'ch-l2-4': () => import('./champagne/ch-l2-4.js'),
  'ch-l2-5': () => import('./champagne/ch-l2-5.js'),
  'ch-l2-6': () => import('./champagne/ch-l2-6.js'),
  'ch-l2-7': () => import('./champagne/ch-l2-7.js'),
  'ch-l2-8': () => import('./champagne/ch-l2-8.js'),
  'ch-l3-1': () => import('./champagne/ch-l3-1.js'),
  'ch-l3-2': () => import('./champagne/ch-l3-2.js'),
  'ch-l3-3': () => import('./champagne/ch-l3-3.js'),
  'ch-l3-4': () => import('./champagne/ch-l3-4.js'),
  'ch-l3-5': () => import('./champagne/ch-l3-5.js'),
  'ch-l3-6': () => import('./champagne/ch-l3-6.js'),
  'ch-l3-7': () => import('./champagne/ch-l3-7.js'),
  // 白蘭地（框架版：Level 1–3，16 課空殼）
  'bd-l1-1': () => import('./brandy/bd-l1-1.js'),
  'bd-l1-2': () => import('./brandy/bd-l1-2.js'),
  'bd-l1-3': () => import('./brandy/bd-l1-3.js'),
  'bd-l1-4': () => import('./brandy/bd-l1-4.js'),
  'bd-l1-5': () => import('./brandy/bd-l1-5.js'),
  'bd-l2-1': () => import('./brandy/bd-l2-1.js'),
  'bd-l2-2': () => import('./brandy/bd-l2-2.js'),
  'bd-l2-3': () => import('./brandy/bd-l2-3.js'),
  'bd-l2-4': () => import('./brandy/bd-l2-4.js'),
  'bd-l2-5': () => import('./brandy/bd-l2-5.js'),
  'bd-l2-6': () => import('./brandy/bd-l2-6.js'),
  'bd-l3-1': () => import('./brandy/bd-l3-1.js'),
  'bd-l3-2': () => import('./brandy/bd-l3-2.js'),
  'bd-l3-3': () => import('./brandy/bd-l3-3.js'),
  'bd-l3-4': () => import('./brandy/bd-l3-4.js'),
  'bd-l3-5': () => import('./brandy/bd-l3-5.js'),
  // Diploma 通論
  'dp-l1-1': () => import('./diploma/dp-l1-1.js'),
  'dp-l1-2': () => import('./diploma/dp-l1-2.js'),
  'dp-l1-3': () => import('./diploma/dp-l1-3.js'),
  'dp-l1-4': () => import('./diploma/dp-l1-4.js'),
  'dp-l1-5': () => import('./diploma/dp-l1-5.js'),
  'dp-l1-6': () => import('./diploma/dp-l1-6.js'),
  'dp-l2-1': () => import('./diploma/dp-l2-1.js'),
  'dp-l2-2': () => import('./diploma/dp-l2-2.js'),
  'dp-l2-3': () => import('./diploma/dp-l2-3.js'),
  'dp-l2-4': () => import('./diploma/dp-l2-4.js'),
  'dp-l2-5': () => import('./diploma/dp-l2-5.js'),
  'dp-l3-1': () => import('./diploma/dp-l3-1.js'),
  'dp-l4-1': () => import('./diploma/dp-l4-1.js'),
  'dp-l4-2': () => import('./diploma/dp-l4-2.js'),
  'dp-l4-3': () => import('./diploma/dp-l4-3.js'),
  'dp-l4-4': () => import('./diploma/dp-l4-4.js'),
  'dp-l4-5': () => import('./diploma/dp-l4-5.js'),
  'dp-l5-1': () => import('./diploma/dp-l5-1.js'),
  'dp-l5-2': () => import('./diploma/dp-l5-2.js'),
  'dp-l5-3': () => import('./diploma/dp-l5-3.js'),
  'dp-l5-4': () => import('./diploma/dp-l5-4.js'),
  'dp-l5-5': () => import('./diploma/dp-l5-5.js'),
  'dp-l5-6': () => import('./diploma/dp-l5-6.js'),
  // 侍酒師實務
  'ma-l1-1': () => import('./morocco/ma-l1-1.js'),
  'ma-l1-2': () => import('./morocco/ma-l1-2.js'),
  'ma-l1-3': () => import('./morocco/ma-l1-3.js'),
  'ma-l1-4': () => import('./morocco/ma-l1-4.js'),
  'ma-l1-5': () => import('./morocco/ma-l1-5.js'),
  'ma-l2-1': () => import('./morocco/ma-l2-1.js'),
  'ma-l2-2': () => import('./morocco/ma-l2-2.js'),
  'ma-l2-3': () => import('./morocco/ma-l2-3.js'),
  'ma-l2-4': () => import('./morocco/ma-l2-4.js'),
  'ma-l2-5': () => import('./morocco/ma-l2-5.js'),
  'tn-l1-1': () => import('./tunisia/tn-l1-1.js'),
  'tn-l1-2': () => import('./tunisia/tn-l1-2.js'),
  'tn-l1-3': () => import('./tunisia/tn-l1-3.js'),
  'tn-l1-4': () => import('./tunisia/tn-l1-4.js'),
  'tn-l1-5': () => import('./tunisia/tn-l1-5.js'),
  'tn-l2-1': () => import('./tunisia/tn-l2-1.js'),
  'tn-l2-2': () => import('./tunisia/tn-l2-2.js'),
  'tn-l2-3': () => import('./tunisia/tn-l2-3.js'),
  'tn-l2-4': () => import('./tunisia/tn-l2-4.js'),
  'tn-l2-5': () => import('./tunisia/tn-l2-5.js'),
  'uy-l1-1': () => import('./uruguay/uy-l1-1.js'),
  'uy-l1-2': () => import('./uruguay/uy-l1-2.js'),
  'uy-l1-3': () => import('./uruguay/uy-l1-3.js'),
  'uy-l1-4': () => import('./uruguay/uy-l1-4.js'),
  'uy-l1-5': () => import('./uruguay/uy-l1-5.js'),
  'uy-l2-1': () => import('./uruguay/uy-l2-1.js'),
  'uy-l2-2': () => import('./uruguay/uy-l2-2.js'),
  'uy-l2-3': () => import('./uruguay/uy-l2-3.js'),
  'uy-l2-4': () => import('./uruguay/uy-l2-4.js'),
  'uy-l2-5': () => import('./uruguay/uy-l2-5.js'),
  'mx-l1-1': () => import('./mexico/mx-l1-1.js'),
  'mx-l1-2': () => import('./mexico/mx-l1-2.js'),
  'mx-l1-3': () => import('./mexico/mx-l1-3.js'),
  'mx-l1-4': () => import('./mexico/mx-l1-4.js'),
  'mx-l1-5': () => import('./mexico/mx-l1-5.js'),
  'sm-l1-1': () => import('./sommelier/sm-l1-1.js'),
  'sm-l1-2': () => import('./sommelier/sm-l1-2.js'),
  'sm-l1-3': () => import('./sommelier/sm-l1-3.js'),
  'sm-l1-4': () => import('./sommelier/sm-l1-4.js'),
  'sm-l1-5': () => import('./sommelier/sm-l1-5.js'),
  'sm-l2-1': () => import('./sommelier/sm-l2-1.js'),
  'sm-l2-2': () => import('./sommelier/sm-l2-2.js'),
  'sm-l2-3': () => import('./sommelier/sm-l2-3.js'),
  'sm-l2-4': () => import('./sommelier/sm-l2-4.js'),
  'sm-l2-5': () => import('./sommelier/sm-l2-5.js'),
  'sm-l3-1': () => import('./sommelier/sm-l3-1.js'),
  'sm-l3-2': () => import('./sommelier/sm-l3-2.js'),
  'sm-l3-3': () => import('./sommelier/sm-l3-3.js'),
  'sm-l3-4': () => import('./sommelier/sm-l3-4.js'),
  'sm-l4-1': () => import('./sommelier/sm-l4-1.js'),
  'sm-l4-2': () => import('./sommelier/sm-l4-2.js'),
  'sm-l4-3': () => import('./sommelier/sm-l4-3.js'),
  'sm-l4-4': () => import('./sommelier/sm-l4-4.js'),
  'sm-l4-5': () => import('./sommelier/sm-l4-5.js'),
  // 普羅旺斯與科西嘉（框架版：Level 1–3，18 課空殼）
  'pv-l1-1': () => import('./provence/pv-l1-1.js'),
  'pv-l1-2': () => import('./provence/pv-l1-2.js'),
  'pv-l1-3': () => import('./provence/pv-l1-3.js'),
  'pv-l1-4': () => import('./provence/pv-l1-4.js'),
  'pv-l1-5': () => import('./provence/pv-l1-5.js'),
  'pv-l2-1': () => import('./provence/pv-l2-1.js'),
  'pv-l2-2': () => import('./provence/pv-l2-2.js'),
  'pv-l2-3': () => import('./provence/pv-l2-3.js'),
  'pv-l2-4': () => import('./provence/pv-l2-4.js'),
  'pv-l2-5': () => import('./provence/pv-l2-5.js'),
  'pv-l2-6': () => import('./provence/pv-l2-6.js'),
  'pv-l2-7': () => import('./provence/pv-l2-7.js'),
  'pv-l2-8': () => import('./provence/pv-l2-8.js'),
  'pv-l3-1': () => import('./provence/pv-l3-1.js'),
  'pv-l3-2': () => import('./provence/pv-l3-2.js'),
  'pv-l3-3': () => import('./provence/pv-l3-3.js'),
  'pv-l3-4': () => import('./provence/pv-l3-4.js'),
  'pv-l3-5': () => import('./provence/pv-l3-5.js'),
  // 加拿大（框架版：Level 1–3，18 課空殼）
  'can-l1-1': () => import('./canada/can-l1-1.js'),
  'can-l1-2': () => import('./canada/can-l1-2.js'),
  'can-l1-3': () => import('./canada/can-l1-3.js'),
  'can-l1-4': () => import('./canada/can-l1-4.js'),
  'can-l1-5': () => import('./canada/can-l1-5.js'),
  'can-l2-1': () => import('./canada/can-l2-1.js'),
  'can-l2-2': () => import('./canada/can-l2-2.js'),
  'can-l2-3': () => import('./canada/can-l2-3.js'),
  'can-l2-4': () => import('./canada/can-l2-4.js'),
  'can-l2-5': () => import('./canada/can-l2-5.js'),
  'can-l2-6': () => import('./canada/can-l2-6.js'),
  'can-l2-7': () => import('./canada/can-l2-7.js'),
  'can-l2-8': () => import('./canada/can-l2-8.js'),
  'can-l3-1': () => import('./canada/can-l3-1.js'),
  'can-l3-2': () => import('./canada/can-l3-2.js'),
  'can-l3-3': () => import('./canada/can-l3-3.js'),
  'can-l3-4': () => import('./canada/can-l3-4.js'),
  'can-l3-5': () => import('./canada/can-l3-5.js'),
  // 西南產區（框架版：Level 1–3，16 課空殼）
  'sw-l1-1': () => import('./southwest/sw-l1-1.js'),
  'sw-l1-2': () => import('./southwest/sw-l1-2.js'),
  'sw-l1-3': () => import('./southwest/sw-l1-3.js'),
  'sw-l1-4': () => import('./southwest/sw-l1-4.js'),
  'sw-l1-5': () => import('./southwest/sw-l1-5.js'),
  'sw-l2-1': () => import('./southwest/sw-l2-1.js'),
  'sw-l2-2': () => import('./southwest/sw-l2-2.js'),
  'sw-l2-3': () => import('./southwest/sw-l2-3.js'),
  'sw-l2-4': () => import('./southwest/sw-l2-4.js'),
  'sw-l2-5': () => import('./southwest/sw-l2-5.js'),
  'sw-l2-6': () => import('./southwest/sw-l2-6.js'),
  'sw-l3-1': () => import('./southwest/sw-l3-1.js'),
  'sw-l3-2': () => import('./southwest/sw-l3-2.js'),
  'sw-l3-3': () => import('./southwest/sw-l3-3.js'),
  'sw-l3-4': () => import('./southwest/sw-l3-4.js'),
  'sw-l3-5': () => import('./southwest/sw-l3-5.js'),
  // Languedoc-Roussillon（框架版：Level 1–3，16 課空殼）
  'lg-l1-1': () => import('./languedoc/lg-l1-1.js'),
  'lg-l1-2': () => import('./languedoc/lg-l1-2.js'),
  'lg-l1-3': () => import('./languedoc/lg-l1-3.js'),
  'lg-l1-4': () => import('./languedoc/lg-l1-4.js'),
  'lg-l1-5': () => import('./languedoc/lg-l1-5.js'),
  'lg-l2-1': () => import('./languedoc/lg-l2-1.js'),
  'lg-l2-2': () => import('./languedoc/lg-l2-2.js'),
  'lg-l2-3': () => import('./languedoc/lg-l2-3.js'),
  'lg-l2-4': () => import('./languedoc/lg-l2-4.js'),
  'lg-l2-5': () => import('./languedoc/lg-l2-5.js'),
  'lg-l2-6': () => import('./languedoc/lg-l2-6.js'),
  'lg-l3-1': () => import('./languedoc/lg-l3-1.js'),
  'lg-l3-2': () => import('./languedoc/lg-l3-2.js'),
  'lg-l3-3': () => import('./languedoc/lg-l3-3.js'),
  'lg-l3-4': () => import('./languedoc/lg-l3-4.js'),
  'lg-l3-5': () => import('./languedoc/lg-l3-5.js'),
  // Chile（框架版：Level 1–3，14 課空殼）
  'cl-l1-1': () => import('./chile/cl-l1-1.js'),
  'cl-l1-2': () => import('./chile/cl-l1-2.js'),
  'cl-l1-3': () => import('./chile/cl-l1-3.js'),
  'cl-l1-4': () => import('./chile/cl-l1-4.js'),
  'cl-l1-5': () => import('./chile/cl-l1-5.js'),
  'cl-l2-1': () => import('./chile/cl-l2-1.js'),
  'cl-l2-2': () => import('./chile/cl-l2-2.js'),
  'cl-l2-3': () => import('./chile/cl-l2-3.js'),
  'cl-l2-4': () => import('./chile/cl-l2-4.js'),
  'cl-l2-5': () => import('./chile/cl-l2-5.js'),
  'cl-l3-1': () => import('./chile/cl-l3-1.js'),
  'cl-l3-2': () => import('./chile/cl-l3-2.js'),
  'cl-l3-3': () => import('./chile/cl-l3-3.js'),
  'cl-l3-4': () => import('./chile/cl-l3-4.js'),
  // US Other Regions（框架版：Level 1–3，21 課空殼）
  'us-l1-1': () => import('./usother/us-l1-1.js'),
  'us-l1-2': () => import('./usother/us-l1-2.js'),
  'us-l1-3': () => import('./usother/us-l1-3.js'),
  'us-l1-4': () => import('./usother/us-l1-4.js'),
  'us-l1-5': () => import('./usother/us-l1-5.js'),
  'us-l1-6': () => import('./usother/us-l1-6.js'),
  'us-l2-1': () => import('./usother/us-l2-1.js'),
  'us-l2-2': () => import('./usother/us-l2-2.js'),
  'us-l2-3': () => import('./usother/us-l2-3.js'),
  'us-l2-4': () => import('./usother/us-l2-4.js'),
  'us-l2-5': () => import('./usother/us-l2-5.js'),
  'us-l2-6': () => import('./usother/us-l2-6.js'),
  'us-l2-7': () => import('./usother/us-l2-7.js'),
  'us-l2-8': () => import('./usother/us-l2-8.js'),
  'us-l3-1': () => import('./usother/us-l3-1.js'),
  'us-l3-2': () => import('./usother/us-l3-2.js'),
  'us-l3-3': () => import('./usother/us-l3-3.js'),
  'us-l3-4': () => import('./usother/us-l3-4.js'),
  'us-l3-5': () => import('./usother/us-l3-5.js'),
  'us-l3-6': () => import('./usother/us-l3-6.js'),
  'us-l3-7': () => import('./usother/us-l3-7.js'),
  // Argentina（框架版：Level 1–3，14 課空殼）
  'ar-l1-1': () => import('./argentina/ar-l1-1.js'),
  'ar-l1-2': () => import('./argentina/ar-l1-2.js'),
  'ar-l1-3': () => import('./argentina/ar-l1-3.js'),
  'ar-l1-4': () => import('./argentina/ar-l1-4.js'),
  'ar-l1-5': () => import('./argentina/ar-l1-5.js'),
  'ar-l2-1': () => import('./argentina/ar-l2-1.js'),
  'ar-l2-2': () => import('./argentina/ar-l2-2.js'),
  'ar-l2-3': () => import('./argentina/ar-l2-3.js'),
  'ar-l2-4': () => import('./argentina/ar-l2-4.js'),
  'ar-l2-5': () => import('./argentina/ar-l2-5.js'),
  'ar-l3-1': () => import('./argentina/ar-l3-1.js'),
  'ar-l3-2': () => import('./argentina/ar-l3-2.js'),
  'ar-l3-3': () => import('./argentina/ar-l3-3.js'),
  'ar-l3-4': () => import('./argentina/ar-l3-4.js'),
  // South Africa（框架版：Level 1–3，21 課空殼）
  'za-l1-1': () => import('./southafrica/za-l1-1.js'),
  'za-l1-2': () => import('./southafrica/za-l1-2.js'),
  'za-l1-3': () => import('./southafrica/za-l1-3.js'),
  'za-l1-4': () => import('./southafrica/za-l1-4.js'),
  'za-l1-5': () => import('./southafrica/za-l1-5.js'),
  'za-l1-6': () => import('./southafrica/za-l1-6.js'),
  'za-l2-1': () => import('./southafrica/za-l2-1.js'),
  'za-l2-2': () => import('./southafrica/za-l2-2.js'),
  'za-l2-3': () => import('./southafrica/za-l2-3.js'),
  'za-l2-4': () => import('./southafrica/za-l2-4.js'),
  'za-l2-5': () => import('./southafrica/za-l2-5.js'),
  'za-l2-6': () => import('./southafrica/za-l2-6.js'),
  'za-l2-7': () => import('./southafrica/za-l2-7.js'),
  'za-l2-8': () => import('./southafrica/za-l2-8.js'),
  'za-l3-1': () => import('./southafrica/za-l3-1.js'),
  'za-l3-2': () => import('./southafrica/za-l3-2.js'),
  'za-l3-3': () => import('./southafrica/za-l3-3.js'),
  'za-l3-4': () => import('./southafrica/za-l3-4.js'),
  'za-l3-5': () => import('./southafrica/za-l3-5.js'),
  'za-l3-6': () => import('./southafrica/za-l3-6.js'),
  'za-l3-7': () => import('./southafrica/za-l3-7.js'),
  // Austria（框架版：Level 1–3，21 課空殼）
  'at-l1-1': () => import('./austria/at-l1-1.js'),
  'at-l1-2': () => import('./austria/at-l1-2.js'),
  'at-l1-3': () => import('./austria/at-l1-3.js'),
  'at-l1-4': () => import('./austria/at-l1-4.js'),
  'at-l1-5': () => import('./austria/at-l1-5.js'),
  'at-l1-6': () => import('./austria/at-l1-6.js'),
  'at-l2-1': () => import('./austria/at-l2-1.js'),
  'at-l2-2': () => import('./austria/at-l2-2.js'),
  'at-l2-3': () => import('./austria/at-l2-3.js'),
  'at-l2-4': () => import('./austria/at-l2-4.js'),
  'at-l2-5': () => import('./austria/at-l2-5.js'),
  'at-l2-6': () => import('./austria/at-l2-6.js'),
  'at-l2-7': () => import('./austria/at-l2-7.js'),
  'at-l2-8': () => import('./austria/at-l2-8.js'),
  'at-l3-1': () => import('./austria/at-l3-1.js'),
  'at-l3-2': () => import('./austria/at-l3-2.js'),
  'at-l3-3': () => import('./austria/at-l3-3.js'),
  'at-l3-4': () => import('./austria/at-l3-4.js'),
  'at-l3-5': () => import('./austria/at-l3-5.js'),
  'at-l3-6': () => import('./austria/at-l3-6.js'),
  'at-l3-7': () => import('./austria/at-l3-7.js'),
  // Hungary Level 2
  'hu-l2-1': () => import('./hungary/hu-l2-1.js'),
  'hu-l2-2': () => import('./hungary/hu-l2-2.js'),
  'hu-l2-3': () => import('./hungary/hu-l2-3.js'),
  'hu-l2-4': () => import('./hungary/hu-l2-4.js'),
  'hu-l2-5': () => import('./hungary/hu-l2-5.js'),
  'hu-l2-6': () => import('./hungary/hu-l2-6.js'),
  // Loire Level 1
  'lo-l1-1': () => import('./loire/lo-l1-1.js'),
  'lo-l1-2': () => import('./loire/lo-l1-2.js'),
  'lo-l1-3': () => import('./loire/lo-l1-3.js'),
  'lo-l1-4': () => import('./loire/lo-l1-4.js'),
  'lo-l1-5': () => import('./loire/lo-l1-5.js'),
  'lo-l1-6': () => import('./loire/lo-l1-6.js'),
  'lo-l1-7': () => import('./loire/lo-l1-7.js'),
  'lo-l1-8': () => import('./loire/lo-l1-8.js'),
  // Loire Level 2
  'lo-l2-1': () => import('./loire/lo-l2-1.js'),
  'lo-l2-2': () => import('./loire/lo-l2-2.js'),
  'lo-l2-3': () => import('./loire/lo-l2-3.js'),
  'lo-l2-4': () => import('./loire/lo-l2-4.js'),
  'lo-l2-5': () => import('./loire/lo-l2-5.js'),
  'lo-l2-6': () => import('./loire/lo-l2-6.js'),
  'lo-l2-7': () => import('./loire/lo-l2-7.js'),
  'lo-l2-8': () => import('./loire/lo-l2-8.js'),
  'lo-l2-9': () => import('./loire/lo-l2-9.js'),
  // Loire Level 3
  'lo-l3-1': () => import('./loire/lo-l3-1.js'),
  'lo-l3-2': () => import('./loire/lo-l3-2.js'),
  'lo-l3-3': () => import('./loire/lo-l3-3.js'),
  'lo-l3-4': () => import('./loire/lo-l3-4.js'),
  'lo-l3-5': () => import('./loire/lo-l3-5.js'),
  'lo-l3-6': () => import('./loire/lo-l3-6.js'),
  'lo-l3-7': () => import('./loire/lo-l3-7.js'),
  'lo-l3-8': () => import('./loire/lo-l3-8.js'),
  'lo-l3-9': () => import('./loire/lo-l3-9.js'),
  'lo-l3-10': () => import('./loire/lo-l3-10.js'),
  'lo-l3-11': () => import('./loire/lo-l3-11.js'),
  'lo-l3-12': () => import('./loire/lo-l3-12.js'),
  // Loire Level 4
  'lo-l4-1': () => import('./loire/lo-l4-1.js'),
  'lo-l4-2': () => import('./loire/lo-l4-2.js'),
  'lo-l4-3': () => import('./loire/lo-l4-3.js'),
  'lo-l4-4': () => import('./loire/lo-l4-4.js'),
  'lo-l4-5': () => import('./loire/lo-l4-5.js'),
  'lo-l4-6': () => import('./loire/lo-l4-6.js'),
  'lo-l4-7': () => import('./loire/lo-l4-7.js'),
  // Level 4 (逐步擴充)
  'l4-1': () => import('./lessons/l4-1.js'),
  'l4-2': () => import('./lessons/l4-2.js'),
  'l4-3': () => import('./lessons/l4-3.js'),
  'l4-4': () => import('./lessons/l4-4.js'),
  'l4-5': () => import('./lessons/l4-5.js'),
  'l4-6': () => import('./lessons/l4-6.js'),
  'l4-7': () => import('./lessons/l4-7.js'),
  'l4-8': () => import('./lessons/l4-8.js'),
  'l4-9': () => import('./lessons/l4-9.js'),
  'l4-10': () => import('./lessons/l4-10.js'),
  'l4-11': () => import('./lessons/l4-11.js'),
  'l4-12': () => import('./lessons/l4-12.js'),
  'l4-13': () => import('./lessons/l4-13.js') // 組織領導與家族酒莊治理
}

// 開發期健檢：列出未映射但存在的 lessons（不會阻塞）
if (import.meta && import.meta.env && import.meta.env.DEV) {
  // 動態獲取實際檔案需要 import.meta.glob；這裡保持輕量：
  // 若後續新增課程未編入映射，可在 console 提醒（需手動維護）
  // 可擴充：使用 import.meta.glob('./lessons/*.js') 對比映射鍵。
  // 目前保持最小侵入。
  // console.debug('[lessonLoader] lessonModuleLoaders keys =', Object.keys(lessonModuleLoaders))
}
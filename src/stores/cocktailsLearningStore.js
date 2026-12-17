// 雞尾酒課程學習進度狀態（獨立課程，id: cocktails）
import { reactive, computed, watch } from 'vue'
import { authState } from './authStore.js'

export const cocktailsLearningState = reactive({
  currentLevel: 1,
  currentLesson: null,
  completedLessons: [],
  testMode: false,
  userProgress: {
    level1: { completed: 0, total: 1 }
  },
  achievements: []
})

export const cocktailsLearningLevels = {
  "level1": {
    "title": "Level 1 - 雞尾酒",
    "description": "33 款 CMS 大綱雞尾酒的基酒、調味材料與裝飾",
    "color": "#6B2D3C",
    "modules": [
      {
        "id": "CK1M1",
        "title": "雞尾酒",
        "lessonIds": [
          "ck-l1-1"
        ]
      }
    ],
    "lessons": [
      {
        "id": "ck-l1-1",
        "title": "雞尾酒：基酒、調味材料與裝飾",
        "description": "33 款經典雞尾酒的基酒、調味材料（mixer）與裝飾，依 IBA 官方配方整理",
        "duration": 30
      }
    ]
  }
}

// ── localStorage 進度持久化（依帳號 id 區分，避免同一瀏覽器不同帳號互相看到彼此的進度）──
const DIPLOMA_PROGRESS_KEY = 'cocktails-wine-academy-progress'

function progressStorageKey(userId) {
  return `${DIPLOMA_PROGRESS_KEY}:${userId}`
}

function saveProgressToStorage() {
  const userId = authState.user?.id
  if (!userId) return
  try {
    localStorage.setItem(progressStorageKey(userId), JSON.stringify({
      completedLessons: cocktailsLearningState.completedLessons,
      userProgress: cocktailsLearningState.userProgress
    }))
  } catch (e) { console.warn('[cocktails-learn] save error', e) }
}

function loadProgressFromStorage() {
  const userId = authState.user?.id
  if (!userId) return
  try {
    const raw = localStorage.getItem(progressStorageKey(userId))
    if (!raw) return
    const data = JSON.parse(raw)
    if (Array.isArray(data.completedLessons)) {
      cocktailsLearningState.completedLessons = data.completedLessons
    }
    if (data.userProgress) {
      Object.keys(data.userProgress).forEach(key => {
        if (cocktailsLearningState.userProgress[key]) {
          cocktailsLearningState.userProgress[key].completed = data.userProgress[key].completed || 0
        }
      })
    }
  } catch (e) { console.warn('[cocktails-learn] load error', e) }
}

// 供 CocktailsLearningSystem 在 Supabase 同步後呼叫，重新載入 store 狀態
export function cocktailsReloadFromStorage() {
  cocktailsLearningState.completedLessons = []
  Object.keys(cocktailsLearningState.userProgress).forEach(k => {
    cocktailsLearningState.userProgress[k].completed = 0
  })
  loadProgressFromStorage()
}

// 登入／切換帳號時重新載入該帳號自己的進度，避免殘留前一位使用者的資料
watch(() => authState.user?.id, (userId, prevUserId) => {
  if (userId !== prevUserId) cocktailsReloadFromStorage()
})

// 侍酒師實務學習操作
export const cocktailsLearningActions = {
  // 取得指定 Level 最後一課 ID
  getFinalLessonId(level) {
    const levelData = cocktailsLearningLevels[`level${level}`]
    if (!levelData?.lessons?.length) return null
    return levelData.lessons[levelData.lessons.length - 1].id
  },

  // 切換學習等級
  setLevel(level) {
    cocktailsLearningState.currentLevel = level
    cocktailsLearningState.currentLesson = null
  },

  // 開始課程
  startLesson(lessonId) {
    const level = cocktailsLearningLevels[`level${cocktailsLearningState.currentLevel}`]
    const lesson = level?.lessons.find(l => l.id === lessonId)
    if (lesson) {
      cocktailsLearningState.currentLesson = lesson
    }
  },

  // 退出課程
  exitLesson() {
    cocktailsLearningState.currentLesson = null
  },

  // 完成課程
  completeLesson(lessonId) {
    if (!cocktailsLearningState.completedLessons.includes(lessonId)) {
      cocktailsLearningState.completedLessons.push(lessonId)

      // 從 lessonId 解析所屬 level（如 ck-l1-1 → level1）
      const match = lessonId.match(/^ck-l(\d+)-/)
      const lessonLevel = match ? parseInt(match[1]) : cocktailsLearningState.currentLevel
      const levelKey = `level${lessonLevel}`
      if (cocktailsLearningState.userProgress[levelKey]) {
        cocktailsLearningState.userProgress[levelKey].completed = Math.min(
          cocktailsLearningState.userProgress[levelKey].completed + 1,
          cocktailsLearningState.userProgress[levelKey].total
        )
      }
      saveProgressToStorage()
    }
  },

  // 啟用測試模式
  enableTestMode() {
    cocktailsLearningState.testMode = true
  },

  // 停用測試模式
  disableTestMode() {
    cocktailsLearningState.testMode = false
    cocktailsLearningState.completedLessons = []
    Object.keys(cocktailsLearningState.userProgress).forEach(key => {
      cocktailsLearningState.userProgress[key].completed = 0
    })
    saveProgressToStorage()
  }
}

// 計算屬性：整體進度
export const cocktailsLearningProgress = computed(() => {
  const levels = Object.values(cocktailsLearningState.userProgress)
  const totalCompleted = levels.reduce((sum, l) => sum + l.completed, 0)
  const totalLessons = levels.reduce((sum, l) => sum + l.total, 0)
  return Math.round((totalCompleted / totalLessons) * 100)
})

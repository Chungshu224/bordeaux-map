// 墨西哥課程學習系統狀態管理
import { reactive, computed, watch } from 'vue'
import { authState } from './authStore.js'

// 墨西哥課程學習進度狀態
export const mexicoLearningState = reactive({
  currentLevel: 1,
  currentLesson: null,
  completedLessons: [],
  testMode: false,
  userProgress: {
    level1: { completed: 0, total: 5 }
  },
  achievements: []
})

// 墨西哥課程學習等級配置（大綱以 MEXICO_COURSE_FRAMEWORK.md 為準）
export const mexicoLearningLevels = {
  "level1": {
    "title": "Level 1 - 認識墨西哥",
    "description": "從殖民與教會到現代 Baja California 的歷史、產區、品種與風格、2018 年的葡萄酒業促進法",
    "color": "#0E6B47",
    "modules": [
      {
        "id": "MX1M1",
        "title": "歷史與產區",
        "lessonIds": [
          "mx-l1-1",
          "mx-l1-2"
        ]
      },
      {
        "id": "MX1M2",
        "title": "品種與法規",
        "lessonIds": [
          "mx-l1-3",
          "mx-l1-4"
        ]
      },
      {
        "id": "MX1M3",
        "title": "綜合複習",
        "lessonIds": [
          "mx-l1-5"
        ]
      }
    ],
    "lessons": [
      {
        "id": "mx-l1-1",
        "title": "歷史：從征服到現代",
        "description": "殖民與教會、Parras 的 Casa Madero、Baja California 與品質轉向",
        "duration": 16
      },
      {
        "id": "mx-l1-2",
        "title": "地理與產區",
        "description": "北緯 30 度、海風與海拔、Baja California 與中北部產區",
        "duration": 16
      },
      {
        "id": "mx-l1-3",
        "title": "品種與風格",
        "description": "Misión 與 Criolla、現代品種、混釀與各地風格",
        "duration": 15
      },
      {
        "id": "mx-l1-4",
        "title": "法規與產業",
        "description": "2018 年的葡萄酒業促進法、NOM-199 與產業規模",
        "duration": 16
      },
      {
        "id": "mx-l1-5",
        "title": "綜合複習",
        "description": "用四個問題串起墨西哥，完成綜合評量",
        "duration": 15
      }
    ]
  }
}

// ── localStorage 進度持久化（依帳號 id 區分，避免同一瀏覽器不同帳號互相看到彼此的進度）──
const DIPLOMA_PROGRESS_KEY = 'mexico-wine-academy-progress'

function progressStorageKey(userId) {
  return `${DIPLOMA_PROGRESS_KEY}:${userId}`
}

function saveProgressToStorage() {
  const userId = authState.user?.id
  if (!userId) return
  try {
    localStorage.setItem(progressStorageKey(userId), JSON.stringify({
      completedLessons: mexicoLearningState.completedLessons,
      userProgress: mexicoLearningState.userProgress
    }))
  } catch (e) { console.warn('[mexico-learn] save error', e) }
}

function loadProgressFromStorage() {
  const userId = authState.user?.id
  if (!userId) return
  try {
    const raw = localStorage.getItem(progressStorageKey(userId))
    if (!raw) return
    const data = JSON.parse(raw)
    if (Array.isArray(data.completedLessons)) {
      mexicoLearningState.completedLessons = data.completedLessons
    }
    if (data.userProgress) {
      Object.keys(data.userProgress).forEach(key => {
        if (mexicoLearningState.userProgress[key]) {
          mexicoLearningState.userProgress[key].completed = data.userProgress[key].completed || 0
        }
      })
    }
  } catch (e) { console.warn('[mexico-learn] load error', e) }
}

// 供 MexicoLearningSystem 在 Supabase 同步後呼叫，重新載入 store 狀態
export function mexicoReloadFromStorage() {
  mexicoLearningState.completedLessons = []
  Object.keys(mexicoLearningState.userProgress).forEach(k => {
    mexicoLearningState.userProgress[k].completed = 0
  })
  loadProgressFromStorage()
}

// 登入／切換帳號時重新載入該帳號自己的進度，避免殘留前一位使用者的資料
watch(() => authState.user?.id, (userId, prevUserId) => {
  if (userId !== prevUserId) mexicoReloadFromStorage()
})

// 墨西哥課程學習操作
export const mexicoLearningActions = {
  // 取得指定 Level 最後一課 ID
  getFinalLessonId(level) {
    const levelData = mexicoLearningLevels[`level${level}`]
    if (!levelData?.lessons?.length) return null
    return levelData.lessons[levelData.lessons.length - 1].id
  },

  // 切換學習等級
  setLevel(level) {
    mexicoLearningState.currentLevel = level
    mexicoLearningState.currentLesson = null
  },

  // 開始課程
  startLesson(lessonId) {
    const level = mexicoLearningLevels[`level${mexicoLearningState.currentLevel}`]
    const lesson = level?.lessons.find(l => l.id === lessonId)
    if (lesson) {
      mexicoLearningState.currentLesson = lesson
    }
  },

  // 退出課程
  exitLesson() {
    mexicoLearningState.currentLesson = null
  },

  // 完成課程
  completeLesson(lessonId) {
    if (!mexicoLearningState.completedLessons.includes(lessonId)) {
      mexicoLearningState.completedLessons.push(lessonId)

      // 從 lessonId 解析所屬 level（如 mx-l1-3 → level1, mx-l2-1 → level2）
      const match = lessonId.match(/^mx-l(\d+)-/)
      const lessonLevel = match ? parseInt(match[1]) : mexicoLearningState.currentLevel
      const levelKey = `level${lessonLevel}`
      if (mexicoLearningState.userProgress[levelKey]) {
        mexicoLearningState.userProgress[levelKey].completed = Math.min(
          mexicoLearningState.userProgress[levelKey].completed + 1,
          mexicoLearningState.userProgress[levelKey].total
        )
      }
      saveProgressToStorage()
    }
  },

  // 啟用測試模式
  enableTestMode() {
    mexicoLearningState.testMode = true
  },

  // 停用測試模式
  disableTestMode() {
    mexicoLearningState.testMode = false
    mexicoLearningState.completedLessons = []
    Object.keys(mexicoLearningState.userProgress).forEach(key => {
      mexicoLearningState.userProgress[key].completed = 0
    })
    saveProgressToStorage()
  }
}

// 計算屬性：整體進度
export const mexicoLearningProgress = computed(() => {
  const levels = Object.values(mexicoLearningState.userProgress)
  const totalCompleted = levels.reduce((sum, l) => sum + l.completed, 0)
  const totalLessons = levels.reduce((sum, l) => sum + l.total, 0)
  return Math.round((totalCompleted / totalLessons) * 100)
})

<template>
  <CourseHomeLayout
    :theme="theme"
    :region-name="gt('墨西哥')"
    :breadcrumb-country="gt('北美洲')"
  >
    <!-- 1. Hero -->
    <RegionHero
      :icon="theme.icon"
      :tagline="gt('殖民歷史、Baja California 與 2018 年的葡萄酒法')"
      :title="gt('墨西哥葡萄酒')"
      subtitle="Valle de Guadalupe · Parras · Querétaro"
      :description="gt('從 1597 年 Parras 的土地特許，到 Baja California 的現代酒廠。本課程用 5 課認識墨西哥的歷史、產區、品種與 2018 年的葡萄酒業促進法，並標明每個說法的來源。')"
      :stats="heroStats"
    />

    <!-- 2. Progress Strip -->
    <ProgressStrip
      :headline="progressHeadline"
      :subline="progressSubline"
      :percent="totalProgressPct"
      :completed-count="completedLessons.length"
      :total-count="totalLessonCount"
      :achievement-count="0"
      :streak="0"
      :cta-text="heroButtonText"
      @cta="startJourney"
      @open-progress="showProgressModal = true"
    />

    <!-- 3. Quick Nav -->
    <QuickNavGrid :items="quickNavItems" @select="onQuickNav" />

    <!-- 4. Level Track -->
    <LevelTrack
      :title="gt('選擇課程階段')"
      :subtitle="gt('一個階段、五堂課：歷史、產區、品種、法規，最後綜合複習。')"
      :levels="levelData"
      :max-columns="1"
      @enter="(n) => emit('enterLevel', n)"
    />

    <!-- 5. Story -->
    <RegionStoryGrid
      :title="gt('為什麼值得學墨西哥？')"
      :items="overviewItems"
    />

    <ProgressModal
      :open="showProgressModal"
      :completed-count="completedLessons.length"
      :total-count="totalLessonCount"
      :overall-pct="totalProgressPct"
      :levels="progressLevels"
      :theme-color="theme.primary"
      @close="showProgressModal = false"
    />
  </CourseHomeLayout>
</template>

<script setup>
import { gt } from '../../locales/mexicoUi/index.js'
import { ref, computed } from 'vue'
import {
  CourseHomeLayout,
  RegionHero,
  ProgressStrip,
  QuickNavGrid,
  LevelTrack,
  RegionStoryGrid,
  ProgressModal,
  getTheme
} from '../shared/courseHome/index.js'
import { mexicoLearningState, mexicoLearningLevels } from '../../stores/mexicoLearningStore.js'

const emit = defineEmits(['enterLevel', 'openMap', 'openGames'])

const theme = getTheme('mexico')
const showProgressModal = ref(false)

const LEVELS = [1]
const completedLessons = computed(() => mexicoLearningState.completedLessons)
const LEVEL_LESSON_IDS = Object.fromEntries(
  LEVELS.map(n => [n, (mexicoLearningLevels[`level${n}`]?.lessons || []).map(l => l.id)])
)
const totalLessonCount = LEVELS.reduce((s, n) => s + LEVEL_LESSON_IDS[n].length, 0)

function levelProgress(n) {
  const ids = LEVEL_LESSON_IDS[n] || []
  if (!ids.length) return 0
  const done = completedLessons.value.filter(id => ids.includes(id)).length
  return (done / ids.length) * 100
}

const totalProgressPct = computed(() => {
  if (!totalLessonCount) return 0
  return Math.round((completedLessons.value.length / totalLessonCount) * 100)
})

const progressLevels = computed(() =>
  LEVELS.map(n => ({ label: `Level ${n}`, pct: levelProgress(n) }))
)

// 目前應該繼續的階段：第一個尚未完成的階段（各階段互不相依）
const nextLevel = computed(() => {
  for (const n of LEVELS) {
    if (levelProgress(n) < 100) return n
  }
  return 1
})

const heroButtonText = computed(() => {
  if (totalProgressPct.value === 0) return gt('開始學習')
  if (totalProgressPct.value >= 100) return gt('複習課程')
  return gt('繼續 Level {n}', { n: nextLevel.value })
})

const progressHeadline = computed(() => {
  if (totalProgressPct.value === 0) return gt('開始你的墨西哥之旅')
  if (totalProgressPct.value >= 100) return gt('🎉 已完成全部課程！')
  return gt('已完成 {done} / {total} 課', { done: completedLessons.value.length, total: totalLessonCount })
})

const progressSubline = computed(() => {
  if (totalProgressPct.value === 0) return gt('從 Level 1 入門開始')
  if (totalProgressPct.value >= 100) return ''
  return gt('當前階段：Level {n}', { n: nextLevel.value })
})

function startJourney() {
  emit('enterLevel', totalProgressPct.value >= 100 ? 1 : nextLevel.value)
}

const heroStats = [
  { value: '1', label: gt('學習階段') },
  { value: String(totalLessonCount), label: gt('系統課程') },
  { value: '1597', label: gt('Parras 的土地特許') }
]

const quickNavItems = computed(() => [
  { key: 'map', desc: gt('主要產區示意點地圖') },
  { key: 'games', desc: gt('產區、事實、知識閃問') },
  { key: 'progress', desc: gt('{pct}% 完成・{n} 課', { pct: totalProgressPct.value, n: completedLessons.value.length }) }
])

function onQuickNav(key) {
  if (key === 'map') emit('openMap')
  else if (key === 'games') emit('openGames')
  else if (key === 'progress') showProgressModal.value = true
}

const LEVEL_META = [
  { number: 1, title: '認識墨西哥', subtitle: '基礎認識', icon: '🌵', description: '從殖民與教會到現代 Baja California 的歷史、產區、品種與風格、2018 年的葡萄酒業促進法。', tags: ['歷史', '產區', '品種', '法規'] }
]

const levelData = computed(() => LEVEL_META.map(m => ({
  number: m.number,
  title: gt(m.title),
  subtitle: gt(m.subtitle),
  icon: m.icon,
  description: gt(m.description),
  tags: m.tags.map(x => gt(x)),
  modules: mexicoLearningLevels[`level${m.number}`]?.modules?.length || 0,
  lessons: LEVEL_LESSON_IDS[m.number].length,
  progress: levelProgress(m.number),
  unlocked: true
})))

const overviewItems = [
  { icon: '⛪', title: gt('美洲最早的葡萄園之一'), desc: gt('殖民時期為教會用酒種下葡萄；Parras 的 Casa Madero 常被稱為美洲最古老的酒廠。') },
  { icon: '🌊', title: gt('靠海與靠山'), desc: gt('緯度偏南，Baja California 靠太平洋降溫，中部高地靠海拔。') },
  { icon: '⚖️', title: gt('讀得到的法律'), desc: gt('2018 年的葡萄酒業促進法定義了葡萄酒與「墨西哥葡萄酒」，原文可以直接查證。') },
  { icon: '🔎', title: gt('誠實標示來源'), desc: gt('本課程區分官方原文與二手資料，數字對不上的地方會直接告訴你。') }
]
</script>

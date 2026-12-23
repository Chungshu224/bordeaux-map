<template>
  <div class="mexico-page" :key="i18n.global.locale.value" :class="{ 'is-selector': view === 'selector' }">
    <!-- 課程首頁 -->
    <MexicoLevelSelector
      v-if="view === 'selector'"
      style="min-height: 100vh;"
      @enterLevel="goToLevel"
      @openMap="view = 'map'"
      @openGames="view = 'game'"
    />

    <!-- 地圖 -->
    <MexicoMapPage v-else-if="view === 'map'" @back-to-course="view = 'selector'" />

    <!-- 互動練習 -->
    <MexicoGameHubPage v-else-if="view === 'game'" @back="view = 'selector'" />

    <!-- 課程模式 -->
    <MexicoLearningSystem
      v-else
      :selectedLevel="selectedLevel"
      @exitLearning="view = 'selector'"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { i18n } from '../../locales/index.js'
import MexicoLevelSelector from './MexicoLevelSelector.vue'
import MexicoLearningSystem from './MexicoLearningSystem.vue'
import MexicoMapPage from './MexicoMapPage.vue'
import MexicoGameHubPage from './MexicoGameHubPage.vue'

const view = ref('selector') // 'selector' | 'map' | 'game' | 'course'
const selectedLevel = ref(1)

function goToLevel(n) {
  selectedLevel.value = n
  view.value = 'course'
}
</script>

<style scoped>
.mexico-page {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}
.mexico-page.is-selector {
  height: auto;
}
</style>

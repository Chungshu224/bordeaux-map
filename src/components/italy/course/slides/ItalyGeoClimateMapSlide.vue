<template>
  <div ref="slideRoot" class="geo-slide" :class="{ 'is-fullscreen': isFullscreen, 'is-fallback-fs': fallbackFs }">
    <!-- Header -->
    <div class="slide-top">
      <div class="title-group">
        <h2>{{ c.ui.title }}</h2>
        <p class="hint">{{ c.ui.hint }}</p>
      </div>
      <div class="layer-tabs">
        <button class="layer-btn fs-btn" @click="toggleFullscreen">
          {{ isFullscreen ? c.ui.exitFullscreen : c.ui.fullscreen }}
        </button>
        <button
          v-for="lay in LAYERS" :key="lay.key"
          class="layer-btn"
          :class="{ active: activeLayer === lay.key }"
          :style="activeLayer === lay.key ? { background: lay.color, color: '#fff', borderColor: lay.color } : {}"
          @click="switchLayer(lay.key)"
        >
          {{ lay.icon }} {{ lay.label }}
        </button>
        <button
          class="layer-btn"
          :class="{ active: isHeat }"
          :style="isHeat ? { background: HEAT_COLOR, color: '#fff', borderColor: HEAT_COLOR } : {}"
          @click="switchLayer('heat')"
        >
          🔥 {{ c.ui.heatTab }}
        </button>
      </div>
    </div>

    <div class="slide-body">
      <!-- Mapbox Map Panel -->
      <div class="map-panel">
        <div ref="mapContainer" class="mapbox-container"></div>

        <div v-if="loading" class="map-overlay">
          <div class="loading-spinner"></div>
          <span>{{ c.ui.loading }}</span>
        </div>
        <div v-if="mapError" class="map-overlay error-overlay">
          <span>⚠️ {{ mapError }}</span>
        </div>

        <div v-if="!loading && !mapError && isHeat && heatData" class="map-legend heat-legend">
          <div class="heat-legend-title">🌡 {{ c.ui.heatLegend }}</div>
          <div class="heat-gradient" :style="{ background: heatGradientCss }"></div>
          <div class="heat-legend-labels">
            <span>{{ heatRange[0] }}°C</span>
            <span>{{ heatRange[1] }}°C</span>
          </div>
        </div>

        <div v-else-if="!loading && !mapError" class="map-legend">
          <div
            v-for="z in ZONES" :key="z.id"
            class="legend-item"
            :class="{ active: activeZone === z.id }"
            @click="selectZone(z.id)"
          >
            <span class="legend-dot" :style="{ background: zoneColor(z.id) }"></span>
            <span>{{ z.label }}</span>
          </div>
        </div>
      </div>

      <!-- Info Panel -->
      <div class="info-panel">
        <!-- 氣候熱力：20 個大區夏季均溫 -->
        <template v-if="isHeat">
          <div class="overview-header">
            <span class="overview-icon">🌡️</span>
            <div>
              <h3>{{ c.ui.heatTitle }}</h3>
              <p class="overview-sub">{{ c.ui.heatDesc }}</p>
            </div>
          </div>

          <p v-if="!heatData" class="overview-hint">{{ heatError ? c.ui.heatLoadFail : c.ui.loading }}</p>

          <template v-else>
            <div class="heat-period-btns">
              <button class="heat-period-btn" :class="{ active: heatPeriod === 'recent' }" @click="heatPeriod = 'recent'">
                {{ c.ui.avgRecent }}
              </button>
              <button class="heat-period-btn" :class="{ active: heatPeriod === '1980s' }" @click="heatPeriod = '1980s'">
                {{ c.ui.avg1980s }}
              </button>
            </div>

            <div class="heat-year-row">
              <span class="heat-year-num">{{ heatPeriodLabel }}</span>
              <span class="heat-year-tip">{{ c.ui.dragHint }}</span>
            </div>
            <input
              class="heat-slider"
              type="range"
              :min="heatYears[0]"
              :max="heatYears[heatYears.length - 1]"
              step="1"
              :value="heatYear"
              @input="onHeatYearInput"
            />
            <div class="heat-axis">
              <span>{{ heatYears[0] }}</span>
              <span>{{ heatYears[heatYears.length - 1] }}</span>
            </div>

            <div v-if="selectedRegion" class="heat-detail">
              <div class="heat-detail-name">{{ selectedRegion }}</div>
              <div class="heat-detail-value" :style="{ color: heatColor(heatValues[selectedRegion]) }">
                {{ fmtTemp(heatValues[selectedRegion]) }}
              </div>
              <div v-if="regionWarming(selectedRegion) !== null" class="heat-detail-delta">
                {{ c.ui.warmingLabel }}
                <strong>{{ regionWarming(selectedRegion) > 0 ? '+' : '' }}{{ regionWarming(selectedRegion).toFixed(1) }}°C</strong>
              </div>
            </div>

            <div class="heat-list">
              <div
                v-for="name in heatRegionOrder" :key="name"
                class="heat-row"
                :class="{ active: selectedRegion === name }"
                @click="selectRegion(name)"
              >
                <span class="heat-row-name">{{ name }}</span>
                <span class="heat-row-bar">
                  <span
                    class="heat-row-fill"
                    :style="{ width: heatBarWidth(heatValues[name]), background: heatColor(heatValues[name]) }"
                  ></span>
                </span>
                <span class="heat-row-val">{{ fmtTemp(heatValues[name]) }}</span>
              </div>
            </div>
            <p class="heat-footnote">{{ c.ui.heatFootnote }}</p>
          </template>
        </template>

        <!-- Zone detail (when zone selected) -->
        <template v-else-if="activeZone && currentDetail">
          <div class="detail-header" :style="{ borderColor: currentLayer.color }">
            <div class="detail-badge" :style="{ background: zoneColor(activeZone) }">
              {{ currentDetail.icon }}
            </div>
            <div>
              <h3 class="detail-title">{{ currentDetail.title }}</h3>
              <p class="detail-subtitle">{{ currentDetail.subtitle }}</p>
            </div>
          </div>
          <p class="detail-summary">{{ currentDetail.summary }}</p>
          <div class="detail-points">
            <div v-for="pt in currentDetail.points" :key="pt" class="detail-point">
              <span class="point-bullet" :style="{ color: currentLayer.color }">▸</span>
              {{ pt }}
            </div>
          </div>
          <div v-if="currentDetail.regions?.length" class="region-tags-wrap">
            <h4 class="region-tags-title">{{ c.ui.regionsTitle }}</h4>
            <div class="region-tags">
              <span v-for="r in currentDetail.regions" :key="r" class="region-tag"
                    :style="{ borderColor: currentLayer.color, color: currentLayer.color }">
                {{ r }}
              </span>
            </div>
          </div>
        </template>

        <!-- Layer overview (no zone selected) -->
        <template v-else>
          <div class="overview-header">
            <span class="overview-icon">{{ currentLayer.icon }}</span>
            <div>
              <h3>{{ currentLayer.label }}</h3>
              <p class="overview-sub">{{ currentLayer.desc }}</p>
            </div>
          </div>
          <div class="overview-cards">
            <div
              v-for="z in ZONES" :key="z.id"
              class="overview-card"
              :style="{ borderLeftColor: zoneColor(z.id) }"
              @click="selectZone(z.id)"
            >
              <div class="ov-card-top">
                <span class="ov-icon" :style="{ background: zoneColor(z.id) }">
                  {{ layerZone(z.id).icon }}
                </span>
                <div>
                  <div class="ov-title">{{ layerZone(z.id).title }}</div>
                  <div class="ov-sub">{{ layerZone(z.id).subtitle }}</div>
                </div>
              </div>
            </div>
          </div>
          <p class="overview-hint">{{ c.ui.overviewHint }}</p>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useI18n } from 'vue-i18n'
import { GEO_CLIMATE_CONTENT } from './data/italyGeoClimate.js'

defineProps({ slide: { type: Object, default: () => ({}) } })

const mapContainer = ref(null)
const loading = ref(true)
const mapError = ref(null)
const activeLayer = ref('geo')
const activeZone = ref(null)
let map = null

const { locale } = useI18n()
const c = computed(() => GEO_CLIMATE_CONTENT[locale.value] || GEO_CLIMATE_CONTENT['zh-TW'])

const ZONE_IDS = ['north', 'center', 'south', 'islands']
const ZONES = computed(() => ZONE_IDS.map(id => ({ id, label: c.value.zones[id] })))
const LAYERS = computed(() => c.value.layers)

function layerObj () { return LAYERS.value.find(l => l.key === activeLayer.value) }
const currentLayer = computed(() => layerObj())
function layerZone (zoneId) { return layerObj()?.zones[zoneId] || {} }
function zoneColor (zoneId) { return layerZone(zoneId).color || '#aaa' }
const currentDetail = computed(() => activeZone.value ? layerZone(activeZone.value) : null)

function getZoneColorMap () {
  return Object.fromEntries(ZONE_IDS.map(id => ({ id })).map(z => [z.id, zoneColor(z.id)]))
}

function updateMapColors () {
  if (!map) return
  const colors = getZoneColorMap()
  ZONE_IDS.forEach(id => { const z = { id }
    if (map.getLayer(`fill-${z.id}`)) {
      map.setPaintProperty(`fill-${z.id}`, 'fill-color', colors[z.id])
      map.setPaintProperty(`line-${z.id}`, 'line-color', colors[z.id])
    }
  })
}

function applyZoneHighlight (zoneId) {
  if (!map) return
  ZONE_IDS.forEach(id => { const z = { id }
    if (!map.getLayer(`fill-${z.id}`)) return
    const opacity = zoneId ? (z.id === zoneId ? 0.6 : 0.15) : 0.35
    map.setPaintProperty(`fill-${z.id}`, 'fill-opacity', opacity)
  })
  // 20 個行政大區的邊界與名稱：選中分區時亮起該區、淡化其他區
  const pick = (on, off, all) => zoneId ? ['case', ['==', ['get', 'zone'], zoneId], on, off] : all
  if (map.getLayer('region-line')) map.setPaintProperty('region-line', 'line-opacity', pick(0.9, 0.2, 0.6))
  if (map.getLayer('region-label')) map.setPaintProperty('region-label', 'text-opacity', pick(1, 0.25, 0.95))
}

// ── 放大地圖（瀏覽器全螢幕；不支援時改用固定定位鋪滿視窗）──
const slideRoot = ref(null)
const isFullscreen = ref(false)
const fallbackFs = ref(false)
const ITALY_BOUNDS = [[6.6, 36.6], [18.6, 47.1]]
let resizeObserver = null

function fitItaly () {
  if (!map) return
  map.resize()
  map.fitBounds(ITALY_BOUNDS, { padding: 24, duration: 0 })
}

async function toggleFullscreen () {
  const el = slideRoot.value
  if (!el) return
  if (isFullscreen.value) {
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {})
    else { fallbackFs.value = false; isFullscreen.value = false }
    return
  }
  if (el.requestFullscreen) {
    try { await el.requestFullscreen(); return } catch { /* 改用備援 */ }
  }
  fallbackFs.value = true
  isFullscreen.value = true
}

function onFullscreenChange () {
  isFullscreen.value = document.fullscreenElement === slideRoot.value
  fallbackFs.value = false
}

function onKeydown (e) {
  if (e.key === 'Escape' && fallbackFs.value) { fallbackFs.value = false; isFullscreen.value = false }
}

watch(isFullscreen, () => nextTick(() => setTimeout(fitItaly, 60)))

function selectZone (zoneId) {
  activeZone.value = activeZone.value === zoneId ? null : zoneId
}

// ── 氣候熱力：20 個大區夏季均溫（6–8 月），資料為各大區產區平均 ──
const HEAT_COLOR = '#c0392b'
const HEAT_STOPS = ['#2c7bb6', '#abd9e9', '#ffffbf', '#fdae61', '#d7191c']
const RECENT = [2015, 2024]
const EIGHTIES = [1980, 1989]
const heatData = ref(null)
const heatError = ref(false)
const heatPeriod = ref('recent')   // 'recent' | '1980s' | 'year'
const heatYear = ref(RECENT[1])
const selectedRegion = ref(null)
const isHeat = computed(() => activeLayer.value === 'heat')
const heatYears = computed(() => heatData.value?.meta.years || [])
const heatRegionOrder = computed(() => ["Valle d'Aosta", ...Object.keys(heatData.value?.regions || {})])
let defaultLabelField = null

async function loadHeatData () {
  if (heatData.value) return
  try {
    const res = await fetch('/italy/italy-region-climate.json')
    if (!res.ok) throw new Error(res.statusText)
    heatData.value = await res.json()
  } catch (e) {
    console.warn('[ItalyGeoClimateMapSlide] 無法載入大區氣候資料', e)
    heatError.value = true
  }
}

function periodAvg (name, [from, to]) {
  const r = heatData.value?.regions[name]
  if (!r) return null
  const vals = heatYears.value
    .map((y, i) => (y >= from && y <= to ? r.temps[i] : null))
    .filter(v => v != null)
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null
}

const heatValues = computed(() => {
  const out = {}
  for (const name of heatRegionOrder.value) {
    if (heatPeriod.value === 'recent') out[name] = periodAvg(name, RECENT)
    else if (heatPeriod.value === '1980s') out[name] = periodAvg(name, EIGHTIES)
    else {
      const i = heatYears.value.indexOf(heatYear.value)
      out[name] = heatData.value?.regions[name]?.temps[i] ?? null
    }
  }
  return out
})

// 色階固定在所有年份的最小／最大值，拖動年份時顏色才能互相比較
const heatRange = computed(() => {
  const all = Object.values(heatData.value?.regions || {}).flatMap(r => r.temps).filter(v => v != null)
  return all.length ? [Math.floor(Math.min(...all)), Math.ceil(Math.max(...all))] : [18, 28]
})
const heatGradientCss = computed(() => `linear-gradient(90deg, ${HEAT_STOPS.join(', ')})`)

const heatPeriodLabel = computed(() => {
  if (heatPeriod.value === 'recent') return `${RECENT[0]}–${RECENT[1]}`
  if (heatPeriod.value === '1980s') return `${EIGHTIES[0]}–${EIGHTIES[1]}`
  return String(heatYear.value)
})

function hexToRgb (h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) }
function heatColor (v) {
  if (v == null) return '#777777'
  const [lo, hi] = heatRange.value
  const t = Math.min(1, Math.max(0, (v - lo) / (hi - lo))) * (HEAT_STOPS.length - 1)
  const i = Math.min(HEAT_STOPS.length - 2, Math.floor(t))
  const a = hexToRgb(HEAT_STOPS[i]); const b = hexToRgb(HEAT_STOPS[i + 1]); const f = t - i
  return `rgb(${a.map((x, k) => Math.round(x + (b[k] - x) * f)).join(',')})`
}
function heatBarWidth (v) {
  if (v == null) return '0%'
  const [lo, hi] = heatRange.value
  return `${Math.max(4, ((v - lo) / (hi - lo)) * 100)}%`
}
function fmtTemp (v) { return v == null ? c.value.ui.noData : `${v.toFixed(1)}°C` }
function regionWarming (name) {
  const a = periodAvg(name, RECENT); const b = periodAvg(name, EIGHTIES)
  return a != null && b != null ? a - b : null
}

function onHeatYearInput (e) {
  heatYear.value = Number(e.target.value)
  heatPeriod.value = 'year'
}

function selectRegion (name) {
  selectedRegion.value = selectedRegion.value === name ? null : name
}

function setVis (id, on) {
  if (map?.getLayer(id)) map.setLayoutProperty(id, 'visibility', on ? 'visible' : 'none')
}

function updateHeatMap () {
  if (!map || !map.getLayer('region-heat')) return
  if (!isHeat.value || !heatData.value) return
  const colorPairs = []; const textPairs = []
  for (const name of heatRegionOrder.value) {
    colorPairs.push(name, heatColor(heatValues.value[name]))
    const v = heatValues.value[name]
    textPairs.push(name, v == null ? '—' : `${v.toFixed(1)}°`)
  }
  map.setPaintProperty('region-heat', 'fill-color', ['match', ['get', 'name'], ...colorPairs, '#777777'])
  map.setLayoutProperty('region-label', 'text-field',
    ['format', ['get', 'name'], {}, '\n', {}, ['match', ['get', 'name'], ...textPairs, ''], { 'font-scale': 1.1 }])
  map.setFilter('region-selected', ['all', ['==', ['get', 'kind'], 'area'], ['==', ['get', 'name'], selectedRegion.value || '']])
}

function applyLayerMode () {
  if (!map) return
  const heat = isHeat.value
  ZONE_IDS.forEach(id => { setVis(`fill-${id}`, !heat); setVis(`line-${id}`, !heat) })
  setVis('region-heat', heat)
  setVis('region-selected', heat)
  if (map.getLayer('region-label')) {
    if (heat) {
      map.setPaintProperty('region-label', 'text-opacity', 1)
      map.setPaintProperty('region-line', 'line-opacity', 0.9)
      updateHeatMap()
    } else {
      if (defaultLabelField) map.setLayoutProperty('region-label', 'text-field', defaultLabelField)
      applyZoneHighlight(activeZone.value)
    }
  }
}

watch([heatValues, selectedRegion], () => updateHeatMap())

function switchLayer (layerKey) {
  activeLayer.value = layerKey
  activeZone.value = null
  selectedRegion.value = null
  if (layerKey === 'heat') loadHeatData().then(applyLayerMode)
  else updateMapColors()
  applyLayerMode()
}

async function initMap () {
  await nextTick()
  if (!mapContainer.value) return

  loading.value = true
  mapError.value = null

  const token = import.meta.env.VITE_MAPBOX_TOKEN
  if (!token) {
    mapError.value = c.value.ui.noToken
    loading.value = false
    return
  }

  let zonesGeoJSON
  try {
    const res = await fetch('/italy/italy-zones.geojson')
    if (!res.ok) throw new Error(c.value.ui.loadFail)
    zonesGeoJSON = await res.json()
  } catch (e) {
    mapError.value = e.message
    loading.value = false
    return
  }

  // 20 個行政大區的邊界與標籤（載入失敗時只顯示四大分區）
  const regionsGeoJSON = await fetch('/italy/italy-regions.geojson')
    .then(r => (r.ok ? r.json() : null))
    .catch(() => null)

  mapboxgl.accessToken = token
  const mapInst = new mapboxgl.Map({
    container: mapContainer.value,
    style: 'mapbox://styles/mapbox/satellite-streets-v12',
    center: [12.5, 42.5],
    zoom: 4.8,
    attributionControl: false,
  })
  map = mapInst

  mapInst.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right')
  mapInst.addControl(new mapboxgl.AttributionControl({ compact: true }), 'bottom-left')

  mapInst.on('load', () => {
    const colors = getZoneColorMap()

    zonesGeoJSON.features.forEach(feature => {
      const zoneId = feature.properties.zone
      const color = colors[zoneId] || '#888'

      mapInst.addSource(`zone-${zoneId}`, {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [feature] },
      })

      mapInst.addLayer({
        id: `fill-${zoneId}`,
        type: 'fill',
        source: `zone-${zoneId}`,
        paint: { 'fill-color': color, 'fill-opacity': 0.35 },
      })

      mapInst.addLayer({
        id: `line-${zoneId}`,
        type: 'line',
        source: `zone-${zoneId}`,
        paint: { 'line-color': color, 'line-width': 2, 'line-opacity': 0.8 },
      })

      mapInst.on('click', `fill-${zoneId}`, () => selectZone(zoneId))
      mapInst.on('mouseenter', `fill-${zoneId}`, () => { mapInst.getCanvas().style.cursor = 'pointer' })
      mapInst.on('mouseleave', `fill-${zoneId}`, () => { mapInst.getCanvas().style.cursor = '' })
    })

    if (regionsGeoJSON) {
      mapInst.addSource('regions', { type: 'geojson', data: regionsGeoJSON })
      // 氣候熱力模式用：依大區夏季均溫上色（預設隱藏）
      mapInst.addLayer({
        id: 'region-heat',
        type: 'fill',
        source: 'regions',
        filter: ['==', ['get', 'kind'], 'area'],
        layout: { visibility: 'none' },
        paint: { 'fill-color': '#777777', 'fill-opacity': 0.72 },
      })
      mapInst.on('click', 'region-heat', e => {
        const name = e.features?.[0]?.properties?.name
        if (name) selectRegion(name)
      })
      mapInst.on('mouseenter', 'region-heat', () => { mapInst.getCanvas().style.cursor = 'pointer' })
      mapInst.on('mouseleave', 'region-heat', () => { mapInst.getCanvas().style.cursor = '' })
      mapInst.addLayer({
        id: 'region-line',
        type: 'line',
        source: 'regions',
        filter: ['==', ['get', 'kind'], 'area'],
        paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 4, 0.6, 7, 1.4], 'line-opacity': 0.6 },
      })
      const showZh = locale.value === 'zh-TW'
      mapInst.addLayer({
        id: 'region-label',
        type: 'symbol',
        source: 'regions',
        filter: ['==', ['get', 'kind'], 'label'],
        layout: {
          'text-field': showZh
            ? ['format', ['get', 'name'], {}, '\n', {}, ['get', 'zh'], { 'font-scale': 0.85 }]
            : ['get', 'name'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 4, 9, 5.5, 12, 7, 15],
          'text-font': ['DIN Pro Bold', 'Arial Unicode MS Bold'],
          'text-allow-overlap': true,
          'text-ignore-placement': true,
          'text-line-height': 1.1,
        },
        paint: {
          'text-color': '#ffffff',
          'text-halo-color': 'rgba(0,0,0,0.75)',
          'text-halo-width': 1.4,
          'text-opacity': 0.95,
        },
      })
      defaultLabelField = mapInst.getLayoutProperty('region-label', 'text-field')
      // 熱力模式中被點選的大區：加粗黃框
      mapInst.addLayer({
        id: 'region-selected',
        type: 'line',
        source: 'regions',
        filter: ['all', ['==', ['get', 'kind'], 'area'], ['==', ['get', 'name'], '']],
        layout: { visibility: 'none' },
        paint: { 'line-color': '#ffd54f', 'line-width': 3 },
      }, 'region-label')
    }

    mapInst.fitBounds(ITALY_BOUNDS, { padding: 24, duration: 0 })
    applyZoneHighlight(activeZone.value)
    applyLayerMode()
    loading.value = false
  })

  mapInst.on('error', e => {
    mapError.value = `${c.value.ui.mapError}${e.error?.message || c.value.ui.unknown}`
    loading.value = false
  })
}

function destroyMap () {
  if (map) { map.remove(); map = null }
}

watch(activeZone, newZone => applyZoneHighlight(newZone))

onMounted(() => {
  initMap()
  document.addEventListener('fullscreenchange', onFullscreenChange)
  window.addEventListener('keydown', onKeydown)
  if (window.ResizeObserver && mapContainer.value) {
    resizeObserver = new ResizeObserver(() => map?.resize())
    resizeObserver.observe(mapContainer.value)
  }
})
onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  window.removeEventListener('keydown', onKeydown)
  resizeObserver?.disconnect()
  if (document.fullscreenElement === slideRoot.value) document.exitFullscreen().catch(() => {})
  destroyMap()
})
</script>

<style scoped>
.geo-slide {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #fef9f5 0%, #f5e8d8 100%);
  color: #2d1a0f;
  overflow: hidden;
  font-family: 'Segoe UI', 'Microsoft YaHei', Arial, sans-serif;
}

/* ── Header ── */
.slide-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.6rem 0.6rem;
  gap: 1rem;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(123, 31, 42, 0.1);
}
.title-group h2 {
  font-size: 1.4rem;
  font-weight: 800;
  color: #7B1F2A;
  margin: 0 0 0.15rem;
}
.hint {
  font-size: 0.76rem;
  color: #9a7058;
  margin: 0;
}
.layer-tabs {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}
.layer-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 7px 14px;
  border: 2px solid #d0b090;
  border-radius: 20px;
  background: white;
  color: #5a3828;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}
.layer-btn:hover { background: #f5e8d8; }
.layer-btn.active { box-shadow: 0 4px 12px rgba(0,0,0,0.18); }

/* ── Body ── */
.slide-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
  flex: 1;
  min-height: 0;
  padding: 0.8rem 1rem;
  overflow: hidden;
}

/* ── Map Panel ── */
.map-panel {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: #0e1624;
  min-height: 0;
}

.mapbox-container {
  width: 100%;
  height: 100%;
}

/* overlays */
.map-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  gap: 10px;
  font-size: 0.88rem;
  z-index: 5;
}
.error-overlay { background: rgba(120, 0, 0, 0.55); }

.loading-spinner {
  width: 30px;
  height: 30px;
  border: 3px solid rgba(255, 255, 255, 0.25);
  border-top-color: #c8a96e;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* legend overlay */
.map-legend {
  position: absolute;
  bottom: 32px;
  left: 10px;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(6px);
  border-radius: 8px;
  padding: 6px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 4;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  color: #fff;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
  transition: background 0.15s;
  white-space: nowrap;
}
.legend-item:hover, .legend-item.active { background: rgba(255,255,255,0.15); }
.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

/* ── Info Panel ── */
.info-panel {
  background: white;
  border-radius: 12px;
  padding: 1rem 1.2rem;
  box-shadow: 0 4px 16px rgba(123, 31, 42, 0.1);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  min-height: 0;
}

.detail-header {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
  padding-bottom: 0.7rem;
  border-bottom: 2px solid;
}
.detail-badge {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  flex-shrink: 0;
}
.detail-title {
  font-size: 1.05rem;
  font-weight: 800;
  color: #2d1a0f;
  margin: 0 0 0.15rem;
}
.detail-subtitle {
  font-size: 0.78rem;
  color: #7a6048;
  margin: 0;
  font-style: italic;
}
.detail-summary {
  font-size: 0.82rem;
  color: #4a3826;
  line-height: 1.6;
  padding: 0.6rem 0.8rem;
  background: #faf3e8;
  border-radius: 6px;
  border-left: 3px solid #c9a84c;
  margin: 0;
}
.detail-points {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.detail-point {
  font-size: 0.8rem;
  color: #4a3826;
  display: flex;
  gap: 6px;
  line-height: 1.4;
}
.point-bullet { font-weight: 800; flex-shrink: 0; margin-top: 1px; }
.region-tags-wrap { margin-top: 0.2rem; }
.region-tags-title {
  font-size: 0.8rem;
  color: #7B1F2A;
  margin: 0 0 0.4rem;
  font-weight: 700;
}
.region-tags { display: flex; flex-wrap: wrap; gap: 5px; }
.region-tag {
  padding: 3px 9px;
  border-radius: 12px;
  border: 1.5px solid;
  font-size: 0.72rem;
  font-weight: 600;
  background: white;
}

/* Overview (no zone selected) */
.overview-header {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid #f0e8e0;
}
.overview-icon { font-size: 2rem; }
.overview-header h3 { margin: 0 0 0.2rem; font-size: 1.1rem; color: #2d1a0f; }
.overview-sub { font-size: 0.78rem; color: #7a6048; margin: 0; }
.overview-cards { display: flex; flex-direction: column; gap: 0.5rem; }
.overview-card {
  padding: 0.7rem 0.9rem;
  background: #faf3e8;
  border-radius: 8px;
  border-left: 4px solid;
  cursor: pointer;
  transition: all 0.15s;
}
.overview-card:hover { transform: translateX(3px); background: #f5e8d0; }
.ov-card-top { display: flex; align-items: center; gap: 0.7rem; }
.ov-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
}
.ov-title { font-size: 0.88rem; font-weight: 700; color: #2d1a0f; }
.ov-sub { font-size: 0.74rem; color: #7a6048; margin-top: 1px; }
.overview-hint {
  font-size: 0.74rem;
  color: #9a7058;
  text-align: center;
  margin: 0;
  padding-top: 0.3rem;
}

/* ── 氣候熱力 ── */
.heat-legend { min-width: 170px; color: #fff; }
.heat-legend-title { font-size: 0.72rem; font-weight: 700; }
.heat-gradient { height: 10px; border-radius: 5px; margin: 2px 0; }
.heat-legend-labels { display: flex; justify-content: space-between; font-size: 0.68rem; }
.heat-period-btns { display: flex; gap: 6px; flex-wrap: wrap; }
.heat-period-btn {
  flex: 1;
  padding: 6px 10px;
  border: 2px solid #e0c8b0;
  border-radius: 16px;
  background: white;
  color: #5a3828;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}
.heat-period-btn.active { background: #c0392b; border-color: #c0392b; color: #fff; }
.heat-year-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.heat-year-num { font-size: 1.6rem; font-weight: 800; color: #7B1F2A; font-variant-numeric: tabular-nums; }
.heat-year-tip { font-size: 0.72rem; color: #9a7058; }
.heat-slider { width: 100%; accent-color: #c0392b; cursor: pointer; }
.heat-axis { display: flex; justify-content: space-between; font-size: 0.7rem; color: #9a7058; margin-top: -0.4rem; }
.heat-detail {
  background: #faf3e8;
  border-radius: 8px;
  border-left: 4px solid #ffd54f;
  padding: 0.6rem 0.9rem;
}
.heat-detail-name { font-size: 0.95rem; font-weight: 800; color: #2d1a0f; }
.heat-detail-value { font-size: 1.8rem; font-weight: 800; line-height: 1.2; font-variant-numeric: tabular-nums; text-shadow: 0 1px 0 rgba(0,0,0,0.15); }
.heat-detail-delta { font-size: 0.8rem; color: #4a3826; }
.heat-detail-delta strong { color: #c0392b; }
.heat-list { display: flex; flex-direction: column; gap: 2px; }
.heat-row {
  display: grid;
  grid-template-columns: 9.5rem 1fr 3.8rem;
  align-items: center;
  gap: 8px;
  padding: 3px 6px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.76rem;
}
.heat-row:hover { background: #faf3e8; }
.heat-row.active { background: #fff3c4; }
.heat-row-name { color: #2d1a0f; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.heat-row-bar { height: 8px; background: #f0e6da; border-radius: 4px; overflow: hidden; }
.heat-row-fill { display: block; height: 100%; border-radius: 4px; transition: width 0.25s, background 0.25s; }
.heat-row-val { text-align: right; font-variant-numeric: tabular-nums; color: #4a3826; }
.heat-footnote { font-size: 0.68rem; color: #9a7058; margin: 0; }

/* ── 放大地圖 ── */
.fs-btn { border-color: #7B1F2A; color: #7B1F2A; }
.is-fallback-fs {
  position: fixed;
  inset: 0;
  z-index: 9999;
}
.is-fullscreen .slide-body {
  grid-template-columns: minmax(0, 1fr) 380px;
  padding: 0.8rem 1.2rem 1.2rem;
}
.is-fullscreen .legend-item { font-size: 0.9rem; padding: 3px 6px; }
.is-fullscreen .legend-dot { width: 12px; height: 12px; }
.is-fullscreen .map-legend { padding: 8px 12px; gap: 6px; bottom: 40px; left: 14px; }

@media (max-width: 700px) {
  .is-fullscreen .slide-body { grid-template-columns: 1fr; grid-template-rows: 1fr auto; }
  .is-fullscreen .info-panel { max-height: 35vh; }
  .slide-body { grid-template-columns: 1fr; }
  .slide-top { flex-direction: column; align-items: flex-start; }
}
</style>

<style>
/* Mapbox attribution override (must be global) */
.mapboxgl-ctrl-bottom-left .mapboxgl-ctrl-attrib {
  font-size: 0.6rem;
}
</style>

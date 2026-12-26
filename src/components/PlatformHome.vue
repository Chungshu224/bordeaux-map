<template>
  <div class="platform-home">

    <!-- ═══ 頂部導覽列 ═══════════════════════════════════════════════════════ -->
    <nav class="top-nav">
      <div class="nav-inner">
        <div class="nav-logo" @click="scrollToTop">
          <img src="/logo.png" class="logo-icon-img" alt="侍酒師的筆記本" />
          <div>
            <div class="logo-title">{{ $t('home.nav.brand') }}</div>
            <div class="logo-sub">{{ $t('home.nav.brandSub') }}</div>
          </div>
        </div>

        <!-- 桌面導覽 -->
        <div class="nav-actions nav-desktop">
          <template v-if="authUser">
            <span class="nav-greeting">{{ displayName }}</span>
            <router-link v-if="isAdmin" to="/admin" class="btn-nav admin-nav-btn">{{ $t('home.nav.adminLink') }}</router-link>
            <router-link v-if="isAdmin" to="/sparkling" class="btn-nav admin-nav-btn">🥂 氣泡酒專論</router-link>
            <router-link v-if="isAdmin" to="/fortified" class="btn-nav admin-nav-btn">🥃 強化酒專論</router-link>
            <router-link v-if="isAdmin" to="/d1" class="btn-nav admin-nav-btn">🍇 D1 生產專論</router-link>
            <router-link v-if="isAdmin" to="/d2" class="btn-nav admin-nav-btn">💼 D2 商業專論</router-link>
            <router-link :to="entryCoursePath" class="btn-nav primary">{{ $t('home.nav.enterCourse') }}</router-link>
            <router-link to="/dashboard" class="btn-nav">{{ $t('home.nav.myOrders') }}</router-link>
            <button class="btn-nav ghost" @click="handleLogout">{{ $t('home.nav.logout') }}</button>
          </template>
          <template v-else>
            <router-link to="/login"    class="btn-nav">{{ $t('home.nav.login') }}</router-link>
            <router-link to="/register" class="btn-nav primary">{{ $t('home.nav.startFree') }}</router-link>
          </template>
        </div>

        <!-- 手機導覽 -->
        <div class="nav-mobile">
          <template v-if="authUser">
            <router-link :to="entryCoursePath" class="btn-nav primary btn-mobile-cta">{{ $t('home.nav.courseMobile') }}</router-link>
            <button class="nav-hamburger" @click="showMobileMenu = !showMobileMenu" :class="{ active: showMobileMenu }">
              <span></span><span></span><span></span>
            </button>
          </template>
          <template v-else>
            <router-link to="/login" class="btn-nav btn-mobile-login">{{ $t('home.nav.login') }}</router-link>
            <router-link to="/register" class="btn-nav primary btn-mobile-cta">{{ $t('home.nav.startFree') }}</router-link>
          </template>
        </div>
      </div>

    </nav>

    <!-- 手機下拉選單（移至 nav 外避免 sticky 定位問題） -->
    <transition name="nmd">
      <div v-if="showMobileMenu" class="nav-mobile-dropdown" @click="showMobileMenu = false">
        <div class="nmd-inner" @click.stop>
          <div v-if="authUser" class="nmd-user">👤 {{ displayName }}</div>
          <router-link v-if="isAdmin" to="/admin" class="nmd-item" @click="showMobileMenu = false">{{ $t('home.nav.adminLink') }}</router-link>
          <router-link v-if="isAdmin" to="/sparkling" class="nmd-item" @click="showMobileMenu = false">🥂 氣泡酒專論</router-link>
          <router-link v-if="isAdmin" to="/fortified" class="nmd-item" @click="showMobileMenu = false">🥃 強化酒專論</router-link>
          <router-link v-if="isAdmin" to="/d1" class="nmd-item" @click="showMobileMenu = false">🍇 D1 生產專論</router-link>
          <router-link v-if="isAdmin" to="/d2" class="nmd-item" @click="showMobileMenu = false">💼 D2 商業專論</router-link>
          <router-link :to="entryCoursePath" class="nmd-item nmd-primary" @click="showMobileMenu = false">{{ $t('home.nav.enterCourseMobile') }}</router-link>
          <router-link to="/dashboard" class="nmd-item" @click="showMobileMenu = false">{{ $t('home.nav.myOrdersMobile') }}</router-link>
          <button class="nmd-item nmd-logout" @click="showMobileMenu = false; handleLogout()">{{ $t('home.nav.logoutMobile') }}</button>
        </div>
      </div>
    </transition>

    <!-- ═══ 公告 Banner ════════════════════════════════════════════════════ -->
    <transition name="ann-fade">
      <div
        v-if="activeBanner"
        :class="['ann-banner', 'ann-banner--' + activeBanner.type]"
      >
        <span class="ann-banner-icon">{{ annTypeIcon(activeBanner.type) }}</span>
        <div class="ann-banner-text">
          <strong v-if="activeBanner.title" class="ann-banner-title">{{ activeBanner.title }}</strong>
          <span class="ann-banner-content">{{ activeBanner.content }}</span>
        </div>
        <button class="ann-banner-close" @click="dismissBanner(activeBanner.id)" :aria-label="$t('home.ann.closeLabel')">✕</button>
      </div>
    </transition>

    <!-- ═══ 公告 Modal ══════════════════════════════════════════════════════ -->
    <transition name="ann-fade">
      <div v-if="activeModal" class="ann-modal-overlay" @click.self="dismissBanner(activeModal.id)">
        <div :class="['ann-modal', 'ann-modal--' + activeModal.type]">
          <div class="ann-modal-header">
            <span class="ann-modal-icon">{{ annTypeIcon(activeModal.type) }}</span>
            <h3 class="ann-modal-title">{{ activeModal.title }}</h3>
            <button class="ann-modal-close" @click="dismissBanner(activeModal.id)">✕</button>
          </div>
          <div class="ann-modal-body">{{ activeModal.content }}</div>
          <div class="ann-modal-footer">
            <label class="ann-no-today">
              <input type="checkbox" v-model="noTodayCheck" />
              {{ $t('home.ann.noToday') }}
            </label>
            <button class="ann-modal-ok" @click="dismissModal">{{ $t('home.ann.ok') }}</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- ═══ Hero ════════════════════════════════════════════════════════════ -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-tag">🌍 {{ $t('home.hero.tag', { count: visibleCourseCount }) }}</div>
        <h1 class="hero-title">{{ $t('home.hero.title1') }}<span class="accent">{{ $t('home.hero.titleAccent') }}</span>{{ $t('home.hero.title2') }}</h1>
        <p class="hero-desc">
          {{ $t('home.hero.desc') }}<br>
          {{ $t('home.hero.descSub') }}
        </p>
        <!-- 已登入：顯示課程入口 -->
        <div v-if="authUser" class="hero-cta logged-in-cta">
          <div class="course-entry-title">{{ $t('home.hero.welcomeBack', { name: displayName }) }}</div>
          <div class="hero-map">
            <CourseWorldMap
              :courses="visibleCourses"
              :statuses="courseStatuses"
              :is-admin="isAdmin"
              :authed="true"
              @detail="openCourseDetail"
              @plans="goToPricing"
            />
          </div>
        </div>
        <!-- 未登入：增強版 CTA -->
        <div v-else class="hero-cta guest-cta">
          <div class="region-badges">
            <span v-for="course in visibleCourses" :key="course.id" class="rb">{{ course.label }}</span>
          </div>
          <div class="cta-btns">
            <button class="cta-primary" @click="handleStartFree">
              {{ $t('home.hero.ctaStartFree') }}
            </button>
            <button class="cta-secondary" @click="goToPricing">
              {{ $t('home.hero.ctaViewPlans') }}
            </button>
            <button class="cta-tertiary" @click="scrollToCourses">
              {{ $t('home.hero.ctaViewAll') }}
            </button>
          </div>
          <p class="cta-trust">{{ $t('home.hero.trust') }}</p>
        </div>
        <div class="hero-stats">
          <div class="stat-item"><span class="stat-num">{{ visibleCourseCount }}</span><span class="stat-label">{{ $t('home.hero.stats.regions') }}</span></div>
          <div class="stat-div"></div>
          <div class="stat-item"><span class="stat-num">4</span><span class="stat-label">{{ $t('home.hero.stats.levels') }}</span></div>
          <div class="stat-div"></div>
          <div class="stat-item"><span class="stat-num">200+</span><span class="stat-label">{{ $t('home.hero.stats.exercises') }}</span></div>
          <div class="stat-div"></div>
          <div class="stat-item"><span class="stat-num">NT$290</span><span class="stat-label">{{ $t('home.hero.stats.priceFrom') }}</span></div>
        </div>
      </div>
    </section>

    <!-- ═══ 課程區塊 ══════════════════════════════════════════════════════════ -->
    <section class="courses-section" ref="coursesRef">
      <div class="section-inner">
        <div class="section-header">
          <h2>{{ $t('home.courses.sectionTitle') }}</h2>
          <p>{{ $t('home.courses.sectionDesc') }}</p>
        </div>

      <CourseWorldMap
        v-if="!authUser"
        :courses="visibleCourses"
        :statuses="courseStatuses"
        :is-admin="isAdmin"
        :authed="!!authUser"
        @detail="openCourseDetail"
        @plans="goToPricing"
      />

      <details class="cwm-list">
        <summary>{{ $t('home.courses.map.listToggle') }}</summary>
      <!-- ── 法國 France ── -->
      <div v-if="showFrance" class="region-group">
        <div class="region-group-header">
          <span class="rg-icon">🇫🇷</span>
          <span class="rg-name">{{ $t('home.courses.groups.france') }}</span>
          <span class="rg-en">France</span>
        </div>
        <div class="courses-grid">

          <!-- ── Bordeaux ── -->
          <div v-if="courseShowHome['bordeaux'] || isAdmin" class="course-card bordeaux">
            <div :class="['card-status', courseStatuses.bordeaux ? 'available' : 'planning']">
              {{ courseStatuses.bordeaux ? $t('home.courses.bordeaux.statusActive') : $t('home.courses.bordeaux.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🏰</div>
              <div class="card-region">France · Bordeaux</div>
              <h3 class="card-title">{{ $t('home.courses.bordeaux.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.bordeaux.desc') }}</p>
            </div>
            <!-- 課程深度預覽 -->
            <div class="course-preview-strip">
              <div class="cp-stat">
                <span class="cp-num">4</span>
                <span class="cp-label" v-html="$t('home.courses.bordeaux.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">80<span class="cp-plus">+</span></span>
                <span class="cp-label" v-html="$t('home.courses.bordeaux.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">2</span>
                <span class="cp-label" v-html="$t('home.courses.bordeaux.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">100<span class="cp-plus">+</span></span>
                <span class="cp-label" v-html="$t('home.courses.bordeaux.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features">
              <span class="cpf-item">{{ ck($t('home.courses.bordeaux.f1')) }}</span>
              <span class="cpf-item">{{ ck($t('home.courses.bordeaux.f2')) }}</span>
              <span class="cpf-item">{{ ck($t('home.courses.bordeaux.f3')) }}</span>
            </div>

            <div class="card-pricing-cta">
              <div class="cpc-hint">{{ $t('home.courses.bordeaux.priceHint') }}</div>
              <div class="cpc-actions">
                <button class="cpc-btn-free" @click="openCourseDetail('bordeaux')">{{ $t('home.courses.bordeaux.courseDetailBtn') }}</button>
                <button class="cpc-btn-plan" @click="goToPricing">{{ $t('home.courses.bordeaux.viewPlansBtn') }} →</button>
              </div>
            </div>
          </div>

          <!-- ── Bourgogne ── -->
          <div v-if="courseShowHome['bourgogne'] || isAdmin" class="course-card bourgogne">
            <div :class="['card-status', courseStatuses.bourgogne ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.bourgogne ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🍇</div>
              <div class="card-region">France · Bourgogne</div>
              <h3 class="card-title">{{ $t('home.courses.bourgogne.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.bourgogne.desc') }}</p>
            </div>
            <!-- 課程深度預覽 -->
            <div class="course-preview-strip">
              <div class="cp-stat">
                <span class="cp-num">4</span>
                <span class="cp-label" v-html="$t('home.courses.bourgogne.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">33</span>
                <span class="cp-label" v-html="$t('home.courses.bourgogne.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">2</span>
                <span class="cp-label" v-html="$t('home.courses.bourgogne.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">60<span class="cp-plus">+</span></span>
                <span class="cp-label" v-html="$t('home.courses.bourgogne.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features">
              <span class="cpf-item">{{ ck($t('home.courses.bourgogne.f1')) }}</span>
              <span class="cpf-item">{{ ck($t('home.courses.bourgogne.f2')) }}</span>
              <span class="cpf-item">{{ ck($t('home.courses.bourgogne.f3')) }}</span>
            </div>
            <div class="card-pricing-cta">
              <div class="cpc-hint">{{ $t('home.courses.bourgogne.priceHint') }}</div>
              <div class="cpc-actions">
                <button class="cpc-btn-free" @click="openCourseDetail('bourgogne')">{{ $t('home.courses.bourgogne.courseDetailBtn') }}</button>
                <button class="cpc-btn-plan" @click="goToPricing">{{ $t('home.courses.common.viewPlansBtn') }} →</button>
                <button v-if="isAdmin" class="cpc-btn-free" @click="router.push('/bourgogne')">{{ $t('home.courses.common.enterAdmin') }}</button>
              </div>
            </div>

          </div>

          <!-- ── Loire ── -->
          <div v-if="courseShowHome['loire'] || isAdmin" class="course-card loire">
            <div :class="['card-status', courseStatuses.loire ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.loire ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🌿</div>
              <div class="card-region">France · Loire Valley</div>
              <h3 class="card-title">{{ $t('home.courses.loire.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.loire.desc') }}</p>
            </div>
            <div class="course-preview-strip loire-strip">
              <div class="cp-stat">
                <span class="cp-num">13</span>
                <span class="cp-label" v-html="$t('home.courses.loire.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">800</span>
                <span class="cp-label" v-html="$t('home.courses.loire.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">SB</span>
                <span class="cp-label" v-html="$t('home.courses.loire.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3+</span>
                <span class="cp-label" v-html="$t('home.courses.loire.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features loire-features">
              <span class="cpf-item loire-tag">{{ ck($t('home.courses.loire.f1')) }}</span>
              <span class="cpf-item loire-tag">{{ ck($t('home.courses.loire.f2')) }}</span>
              <span class="cpf-item loire-tag">{{ ck($t('home.courses.loire.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.loire" class="btn-enter-course" @click="router.push('/loire')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.enter') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>
          </div>

        </div><!-- /courses-grid 法國 -->
      </div><!-- /region-group 法國 -->

      <!-- ── 舊世界 Old World ── -->
      <div v-if="showOldWorld" class="region-group">
        <div class="region-group-header">
          <span class="rg-icon">🏛️</span>
          <span class="rg-name">{{ $t('home.courses.groups.oldWorld') }}</span>
          <span class="rg-en">Old World</span>
        </div>
        <div class="courses-grid">

          <!-- ── Italy ── -->
          <div v-if="courseShowHome['italy'] || isAdmin" class="course-card italy">
            <div :class="['card-status', courseStatuses.italy ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.italy ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇮🇹</div>
              <div class="card-region">Italy</div>
              <h3 class="card-title">{{ $t('home.courses.italy.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.italy.desc') }}</p>
            </div>
            <!-- 課程深度預覽 -->
            <div class="course-preview-strip italy-strip">
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.italy.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">66</span>
                <span class="cp-label" v-html="$t('home.courses.italy.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">20</span>
                <span class="cp-label" v-html="$t('home.courses.italy.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">425</span>
                <span class="cp-label" v-html="$t('home.courses.italy.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features italy-features">
              <span class="cpf-item italy-tag">{{ ck($t('home.courses.italy.f1')) }}</span>
              <span class="cpf-item italy-tag">{{ ck($t('home.courses.italy.f2')) }}</span>
              <span class="cpf-item italy-tag">{{ ck($t('home.courses.italy.f3')) }}</span>
            </div>
            <div class="card-pricing-cta">
              <div class="cpc-hint">{{ $t('home.courses.italy.priceHint') }}</div>
              <div class="cpc-actions">
                <button class="cpc-btn-free" @click="openCourseDetail('italy')">{{ $t('home.courses.italy.courseDetailBtn') }}</button>
                <button class="cpc-btn-plan" @click="goToPricing">{{ $t('home.courses.common.viewPlansBtn') }} →</button>
                <button v-if="isAdmin" class="cpc-btn-free" @click="router.push('/italy')">{{ $t('home.courses.common.enterAdmin') }}</button>
              </div>
            </div>

          </div>

          <!-- ── Spain ── -->
          <div v-if="courseShowHome['spain'] || isAdmin" class="course-card spain">
            <div :class="['card-status', courseStatuses.spain ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.spain ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇪🇸</div>
              <div class="card-region">Spain · España</div>
              <h3 class="card-title">{{ $t('home.courses.spain.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.spain.desc') }}</p>
            </div>
            <!-- 課程深度預覽 -->
            <div class="course-preview-strip spain-strip">
              <div class="cp-stat">
                <span class="cp-num">4</span>
                <span class="cp-label" v-html="$t('home.courses.spain.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">96</span>
                <span class="cp-label" v-html="$t('home.courses.spain.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">6</span>
                <span class="cp-label" v-html="$t('home.courses.spain.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">62</span>
                <span class="cp-label" v-html="$t('home.courses.spain.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features spain-features">
              <span class="cpf-item spain-tag">{{ ck($t('home.courses.spain.f1')) }}</span>
              <span class="cpf-item spain-tag">{{ ck($t('home.courses.spain.f2')) }}</span>
              <span class="cpf-item spain-tag">{{ ck($t('home.courses.spain.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.spain" class="btn-enter-course" @click="router.push('/spain')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>

          </div>

          <!-- ── Germany ── -->
          <div v-if="courseShowHome['germany'] || isAdmin" class="course-card germany">
            <div :class="['card-status', courseStatuses.germany ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.germany ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇩🇪</div>
              <div class="card-region">Germany · Deutschland</div>
              <h3 class="card-title">{{ $t('home.courses.germany.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.germany.desc') }}</p>
            </div>
            <div class="course-preview-strip germany-strip">
              <div class="cp-stat">
                <span class="cp-num">13</span>
                <span class="cp-label" v-html="$t('home.courses.germany.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Riesling</span>
                <span class="cp-label" v-html="$t('home.courses.germany.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">QmP</span>
                <span class="cp-label" v-html="$t('home.courses.germany.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">{{ $t('home.courses.common.satellite') }}</span>
                <span class="cp-label" v-html="$t('home.courses.germany.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features germany-features">
              <span class="cpf-item germany-tag">{{ ck($t('home.courses.germany.f1')) }}</span>
              <span class="cpf-item germany-tag">{{ ck($t('home.courses.germany.f2')) }}</span>
              <span class="cpf-item germany-tag">{{ ck($t('home.courses.germany.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.germany" class="btn-enter-course" @click="router.push('/germany')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>

          </div>

          <!-- ── Portugal ── -->
          <div v-if="courseShowHome['portugal'] || isAdmin" class="course-card portugal">
            <div :class="['card-status', courseStatuses.portugal ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.portugal ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇵🇹</div>
              <div class="card-region">Portugal · Vinho</div>
              <h3 class="card-title">{{ $t('home.courses.portugal.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.portugal.desc') }}</p>
            </div>
            <div class="course-preview-strip portugal-strip">
              <div class="cp-stat">
                <span class="cp-num">31</span>
                <span class="cp-label" v-html="$t('home.courses.portugal.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Porto</span>
                <span class="cp-label" v-html="$t('home.courses.portugal.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Touriga</span>
                <span class="cp-label" v-html="$t('home.courses.portugal.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">{{ $t('home.courses.common.satellite') }}</span>
                <span class="cp-label" v-html="$t('home.courses.portugal.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features portugal-features">
              <span class="cpf-item portugal-tag">{{ ck($t('home.courses.portugal.f1')) }}</span>
              <span class="cpf-item portugal-tag">{{ ck($t('home.courses.portugal.f2')) }}</span>
              <span class="cpf-item portugal-tag">{{ ck($t('home.courses.portugal.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.portugal" class="btn-enter-course" @click="router.push('/portugal')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>

          </div>

          <!-- ── Hungary ── -->
          <div v-if="courseShowHome['hungary'] || isAdmin" class="course-card hungary">
            <div :class="['card-status', courseStatuses.hungary ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.hungary ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇭🇺</div>
              <div class="card-region">Hungary · Magyarország</div>
              <h3 class="card-title">{{ $t('home.courses.hungary.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.hungary.desc') }}</p>
            </div>
            <div class="course-preview-strip hungary-strip">
              <div class="cp-stat">
                <span class="cp-num">22</span>
                <span class="cp-label" v-html="$t('home.courses.hungary.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Tokaji</span>
                <span class="cp-label" v-html="$t('home.courses.hungary.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">5</span>
                <span class="cp-label" v-html="$t('home.courses.hungary.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Furmint</span>
                <span class="cp-label" v-html="$t('home.courses.hungary.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features hungary-features">
              <span class="cpf-item hungary-tag">{{ ck($t('home.courses.hungary.f1')) }}</span>
              <span class="cpf-item hungary-tag">{{ ck($t('home.courses.hungary.f2')) }}</span>
              <span class="cpf-item hungary-tag">{{ ck($t('home.courses.hungary.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.hungary" class="btn-enter-course" @click="router.push('/hungary')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>
          </div>


          <!-- ── Switzerland（目前僅管理員可見；日後開放時：從 ADMIN_ONLY_COURSES 移除，並在 courses 設 active／show_on_home）── -->
          <div v-if="courseShowHome['switzerland'] || isAdmin" class="course-card switzerland">
            <div :class="['card-status', courseStatuses.switzerland ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.switzerland ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🏔️</div>
              <div class="card-region">Valais · Vaud · Geneva · Three Lakes · Ticino</div>
              <h3 class="card-title">{{ $t('home.courses.switzerland.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.switzerland.desc') }}</p>
            </div>
            <div class="course-preview-strip switzerland-strip">
              <div class="cp-stat">
                <span class="cp-num">6</span>
                <span class="cp-label" v-html="$t('home.courses.switzerland.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">AOC</span>
                <span class="cp-label" v-html="$t('home.courses.switzerland.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">18</span>
                <span class="cp-label" v-html="$t('home.courses.switzerland.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">4</span>
                <span class="cp-label" v-html="$t('home.courses.switzerland.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features switzerland-features">
              <span class="cpf-item switzerland-tag">{{ $t('home.courses.switzerland.f1') }}</span>
              <span class="cpf-item switzerland-tag">{{ $t('home.courses.switzerland.f2') }}</span>
              <span class="cpf-item switzerland-tag">{{ $t('home.courses.switzerland.f3') }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="isAdmin || courseStatuses.switzerland" class="btn-enter-course" @click="router.push('/switzerland')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>
          </div>

          <!-- ── Georgia（目前僅管理員可見；日後開放時：從 ADMIN_ONLY_COURSES 移除，並在 courses 設 active／show_on_home）── -->
          <div v-if="courseShowHome['georgia'] || isAdmin" class="course-card georgia">
            <div :class="['card-status', courseStatuses.georgia ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.georgia ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🏺</div>
              <div class="card-region">Kakheti · Kartli · Imereti · Racha</div>
              <h3 class="card-title">{{ $t('home.courses.georgia.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.georgia.desc') }}</p>
            </div>
            <div class="course-preview-strip georgia-strip">
              <div class="cp-stat">
                <span class="cp-num">8000</span>
                <span class="cp-label" v-html="$t('home.courses.georgia.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Qvevri</span>
                <span class="cp-label" v-html="$t('home.courses.georgia.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">21</span>
                <span class="cp-label" v-html="$t('home.courses.georgia.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.georgia.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features georgia-features">
              <span class="cpf-item georgia-tag">{{ $t('home.courses.georgia.f1') }}</span>
              <span class="cpf-item georgia-tag">{{ $t('home.courses.georgia.f2') }}</span>
              <span class="cpf-item georgia-tag">{{ $t('home.courses.georgia.f3') }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="isAdmin || courseStatuses.georgia" class="btn-enter-course" @click="router.push('/georgia')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>
          </div>

          <!-- ── Eastern Europe（目前僅管理員可見；日後開放時：從 ADMIN_ONLY_COURSES 移除，並在 courses 設 active／show_on_home）── -->
          <div v-if="courseShowHome['easterneurope'] || isAdmin" class="course-card easterneurope">
            <div :class="['card-status', courseStatuses.easterneurope ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.easterneurope ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🏔️</div>
              <div class="card-region">Slovenia · Croatia · Romania · Bulgaria · Moldova</div>
              <h3 class="card-title">{{ $t('home.courses.easterneurope.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.easterneurope.desc') }}</p>
            </div>
            <div class="course-preview-strip easterneurope-strip">
              <div class="cp-stat">
                <span class="cp-num">5+1</span>
                <span class="cp-label" v-html="$t('home.courses.easterneurope.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">PDO</span>
                <span class="cp-label" v-html="$t('home.courses.easterneurope.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">21</span>
                <span class="cp-label" v-html="$t('home.courses.easterneurope.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.easterneurope.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features easterneurope-features">
              <span class="cpf-item easterneurope-tag">{{ $t('home.courses.easterneurope.f1') }}</span>
              <span class="cpf-item easterneurope-tag">{{ $t('home.courses.easterneurope.f2') }}</span>
              <span class="cpf-item easterneurope-tag">{{ $t('home.courses.easterneurope.f3') }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="isAdmin || courseStatuses.easterneurope" class="btn-enter-course" @click="router.push('/easterneurope')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>
          </div>

          <!-- ── Turkey（目前僅管理員可見；日後開放時：從 ADMIN_ONLY_COURSES 移除，並在 courses 設 active／show_on_home）── -->
          <div v-if="courseShowHome['turkey'] || isAdmin" class="course-card turkey">
            <div :class="['card-status', courseStatuses.turkey ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.turkey ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇹🇷</div>
              <div class="card-region">Aegean · Thrace · Anatolia</div>
              <h3 class="card-title">{{ $t('home.courses.turkey.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.turkey.desc') }}</p>
            </div>
            <div class="course-preview-strip turkey-strip">
              <div class="cp-stat">
                <span class="cp-num">5+1</span>
                <span class="cp-label" v-html="$t('home.courses.turkey.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">PDO</span>
                <span class="cp-label" v-html="$t('home.courses.turkey.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">21</span>
                <span class="cp-label" v-html="$t('home.courses.turkey.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.turkey.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features turkey-features">
              <span class="cpf-item turkey-tag">{{ $t('home.courses.turkey.f1') }}</span>
              <span class="cpf-item turkey-tag">{{ $t('home.courses.turkey.f2') }}</span>
              <span class="cpf-item turkey-tag">{{ $t('home.courses.turkey.f3') }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="isAdmin || courseStatuses.turkey" class="btn-enter-course" @click="router.push('/turkey')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>
          </div>

          <!-- ── Greece（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card greece">
            <div :class="['card-status', courseStatuses.greece ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇬🇷</div>
              <div class="card-region">Greece · Ελλάδα</div>
              <h3 class="card-title">{{ $t('home.courses.greece.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.greece.desc') }}</p>
            </div>
            <div class="course-preview-strip greece-strip">
              <div class="cp-stat">
                <span class="cp-num">33</span>
                <span class="cp-label" v-html="$t('home.courses.greece.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Santorini</span>
                <span class="cp-label" v-html="$t('home.courses.greece.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.greece.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Assyrtiko</span>
                <span class="cp-label" v-html="$t('home.courses.greece.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features greece-features">
              <span class="cpf-item greece-tag">{{ ck($t('home.courses.greece.f1')) }}</span>
              <span class="cpf-item greece-tag">{{ ck($t('home.courses.greece.f2')) }}</span>
              <span class="cpf-item greece-tag">{{ ck($t('home.courses.greece.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/greece')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── Rhône（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card rhone">
            <div :class="['card-status', courseStatuses.rhone ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇫🇷</div>
              <div class="card-region">Rhône · Vallée du Rhône</div>
              <h3 class="card-title">{{ $t('home.courses.rhone.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.rhone.desc') }}</p>
            </div>
            <div class="course-preview-strip rhone-strip">
              <div class="cp-stat">
                <span class="cp-num">2</span>
                <span class="cp-label" v-html="$t('home.courses.rhone.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Syrah</span>
                <span class="cp-label" v-html="$t('home.courses.rhone.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.rhone.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Grenache</span>
                <span class="cp-label" v-html="$t('home.courses.rhone.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features rhone-features">
              <span class="cpf-item rhone-tag">{{ ck($t('home.courses.rhone.f1')) }}</span>
              <span class="cpf-item rhone-tag">{{ ck($t('home.courses.rhone.f2')) }}</span>
              <span class="cpf-item rhone-tag">{{ ck($t('home.courses.rhone.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/rhone')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── Champagne（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card champagne">
            <div :class="['card-status', courseStatuses.champagne ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🥂</div>
              <div class="card-region">Champagne · France</div>
              <h3 class="card-title">{{ $t('home.courses.champagne.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.champagne.desc') }}</p>
            </div>
            <div class="course-preview-strip champagne-strip">
              <div class="cp-stat">
                <span class="cp-num">17</span>
                <span class="cp-label" v-html="$t('home.courses.champagne.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Grand Cru</span>
                <span class="cp-label" v-html="$t('home.courses.champagne.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.champagne.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Chardonnay</span>
                <span class="cp-label" v-html="$t('home.courses.champagne.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features champagne-features">
              <span class="cpf-item champagne-tag">{{ ck($t('home.courses.champagne.f1')) }}</span>
              <span class="cpf-item champagne-tag">{{ ck($t('home.courses.champagne.f2')) }}</span>
              <span class="cpf-item champagne-tag">{{ ck($t('home.courses.champagne.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/champagne')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── Brandy（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card brandy">
            <div :class="['card-status', courseStatuses.brandy ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🥃</div>
              <div class="card-region">Brandy · Cognac · Armagnac · Jerez · Pisco · Grappa</div>
              <h3 class="card-title">{{ $t('home.courses.brandy.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.brandy.desc') }}</p>
            </div>
            <div class="course-preview-strip brandy-strip">
              <div class="cp-stat">
                <span class="cp-num">Cognac</span>
                <span class="cp-label" v-html="$t('home.courses.brandy.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Armagnac</span>
                <span class="cp-label" v-html="$t('home.courses.brandy.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.brandy.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">D5</span>
                <span class="cp-label" v-html="$t('home.courses.brandy.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features brandy-features">
              <span class="cpf-item brandy-tag">{{ ck($t('home.courses.brandy.f1')) }}</span>
              <span class="cpf-item brandy-tag">{{ ck($t('home.courses.brandy.f2')) }}</span>
              <span class="cpf-item brandy-tag">{{ ck($t('home.courses.brandy.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/brandy')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── Provence（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card provence">
            <div :class="['card-status', courseStatuses.provence ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🌿</div>
              <div class="card-region">Provence · Bandol · Corsica · Patrimonio</div>
              <h3 class="card-title">{{ $t('home.courses.provence.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.provence.desc') }}</p>
            </div>
            <div class="course-preview-strip provence-strip">
              <div class="cp-stat">
                <span class="cp-num">Rosé</span>
                <span class="cp-label" v-html="$t('home.courses.provence.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Corse</span>
                <span class="cp-label" v-html="$t('home.courses.provence.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.provence.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">D3</span>
                <span class="cp-label" v-html="$t('home.courses.provence.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features provence-features">
              <span class="cpf-item provence-tag">{{ $t('home.courses.provence.f1') }}</span>
              <span class="cpf-item provence-tag">{{ $t('home.courses.provence.f2') }}</span>
              <span class="cpf-item provence-tag">{{ $t('home.courses.provence.f3') }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/provence')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── Diploma 通論（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card diploma">
            <div :class="['card-status', courseStatuses.diploma ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🎓</div>
              <div class="card-region">Viticulture · Business · Sparkling · Fortified</div>
              <h3 class="card-title">{{ $t('home.courses.diploma.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.diploma.desc') }}</p>
            </div>
            <div class="course-preview-strip diploma-strip">
              <div class="cp-stat">
                <span class="cp-num">D1</span>
                <span class="cp-label" v-html="$t('home.courses.diploma.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">D2</span>
                <span class="cp-label" v-html="$t('home.courses.diploma.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">D4</span>
                <span class="cp-label" v-html="$t('home.courses.diploma.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">D5</span>
                <span class="cp-label" v-html="$t('home.courses.diploma.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features diploma-features">
              <span class="cpf-item diploma-tag">{{ ck($t('home.courses.diploma.f1')) }}</span>
              <span class="cpf-item diploma-tag">{{ ck($t('home.courses.diploma.f2')) }}</span>
              <span class="cpf-item diploma-tag">{{ ck($t('home.courses.diploma.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/diploma')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── 摩洛哥（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card morocco">
            <div :class="['card-status', courseStatuses.morocco ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🏜️</div>
              <div class="card-region">Meknès · AOG · AOC · Vin Gris</div>
              <h3 class="card-title">{{ $t('home.courses.morocco.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.morocco.desc') }}</p>
            </div>
            <div class="course-preview-strip morocco-strip">
              <div class="cp-stat">
                <span class="cp-num">14</span>
                <span class="cp-label" v-html="$t('home.courses.morocco.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.morocco.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">🌸</span>
                <span class="cp-label" v-html="$t('home.courses.morocco.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">📜</span>
                <span class="cp-label" v-html="$t('home.courses.morocco.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features morocco-features">
              <span class="cpf-item morocco-tag">{{ ck($t('home.courses.morocco.f1')) }}</span>
              <span class="cpf-item morocco-tag">{{ ck($t('home.courses.morocco.f2')) }}</span>
              <span class="cpf-item morocco-tag">{{ ck($t('home.courses.morocco.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/morocco')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── 突尼西亞（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card tunisia">
            <div :class="['card-status', courseStatuses.tunisia ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🏛️</div>
              <div class="card-region">Cap Bon · Mornag · Muscat de Kélibia</div>
              <h3 class="card-title">{{ $t('home.courses.tunisia.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.tunisia.desc') }}</p>
            </div>
            <div class="course-preview-strip tunisia-strip">
              <div class="cp-stat">
                <span class="cp-num">7</span>
                <span class="cp-label" v-html="$t('home.courses.tunisia.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">1958</span>
                <span class="cp-label" v-html="$t('home.courses.tunisia.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">🌼</span>
                <span class="cp-label" v-html="$t('home.courses.tunisia.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">📜</span>
                <span class="cp-label" v-html="$t('home.courses.tunisia.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features tunisia-features">
              <span class="cpf-item tunisia-tag">{{ ck($t('home.courses.tunisia.f1')) }}</span>
              <span class="cpf-item tunisia-tag">{{ ck($t('home.courses.tunisia.f2')) }}</span>
              <span class="cpf-item tunisia-tag">{{ ck($t('home.courses.tunisia.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/tunisia')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── 烏拉圭（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card uruguay">
            <div :class="['card-status', courseStatuses.uruguay ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">☀️</div>
              <div class="card-region">Canelones · Maldonado · Tannat</div>
              <h3 class="card-title">{{ $t('home.courses.uruguay.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.uruguay.desc') }}</p>
            </div>
            <div class="course-preview-strip uruguay-strip">
              <div class="cp-stat">
                <span class="cp-num">26.5%</span>
                <span class="cp-label" v-html="$t('home.courses.uruguay.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">1987</span>
                <span class="cp-label" v-html="$t('home.courses.uruguay.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">🌊</span>
                <span class="cp-label" v-html="$t('home.courses.uruguay.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">📜</span>
                <span class="cp-label" v-html="$t('home.courses.uruguay.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features uruguay-features">
              <span class="cpf-item uruguay-tag">{{ ck($t('home.courses.uruguay.f1')) }}</span>
              <span class="cpf-item uruguay-tag">{{ ck($t('home.courses.uruguay.f2')) }}</span>
              <span class="cpf-item uruguay-tag">{{ ck($t('home.courses.uruguay.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/uruguay')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── 墨西哥（僅管理員可見，上線前預覽，不販售）── -->
          <div v-if="isAdmin" class="course-card mexico">
            <div :class="['card-status', courseStatuses.mexico ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🌵</div>
              <div class="card-region">Valle de Guadalupe · Parras · Querétaro</div>
              <h3 class="card-title">{{ $t('home.courses.mexico.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.mexico.desc') }}</p>
            </div>
            <div class="course-preview-strip mexico-strip">
              <div class="cp-stat">
                <span class="cp-num">1597</span>
                <span class="cp-label" v-html="$t('home.courses.mexico.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">2018</span>
                <span class="cp-label" v-html="$t('home.courses.mexico.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">🌊</span>
                <span class="cp-label" v-html="$t('home.courses.mexico.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">📜</span>
                <span class="cp-label" v-html="$t('home.courses.mexico.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features mexico-features">
              <span class="cpf-item mexico-tag">{{ ck($t('home.courses.mexico.f1')) }}</span>
              <span class="cpf-item mexico-tag">{{ ck($t('home.courses.mexico.f2')) }}</span>
              <span class="cpf-item mexico-tag">{{ ck($t('home.courses.mexico.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/mexico')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── 侍酒師實務（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card sommelier">
            <div :class="['card-status', courseStatuses.sommelier ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🍷</div>
              <div class="card-region">Service · Spirits · Sake · Beer</div>
              <h3 class="card-title">{{ $t('home.courses.sommelier.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.sommelier.desc') }}</p>
            </div>
            <div class="course-preview-strip sommelier-strip">
              <div class="cp-stat">
                <span class="cp-num">🍽️</span>
                <span class="cp-label" v-html="$t('home.courses.sommelier.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">🥃</span>
                <span class="cp-label" v-html="$t('home.courses.sommelier.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">🍶</span>
                <span class="cp-label" v-html="$t('home.courses.sommelier.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">🎤</span>
                <span class="cp-label" v-html="$t('home.courses.sommelier.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features sommelier-features">
              <span class="cpf-item sommelier-tag">{{ ck($t('home.courses.sommelier.f1')) }}</span>
              <span class="cpf-item sommelier-tag">{{ ck($t('home.courses.sommelier.f2')) }}</span>
              <span class="cpf-item sommelier-tag">{{ ck($t('home.courses.sommelier.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/sommelier')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── Austria（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card austria">
            <div :class="['card-status', courseStatuses.austria ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🏔️</div>
              <div class="card-region">Austria · Österreich</div>
              <h3 class="card-title">{{ $t('home.courses.austria.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.austria.desc') }}</p>
            </div>
            <div class="course-preview-strip austria-strip">
              <div class="cp-stat">
                <span class="cp-num">DAC</span>
                <span class="cp-label" v-html="$t('home.courses.austria.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Grüner</span>
                <span class="cp-label" v-html="$t('home.courses.austria.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.austria.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Zweigelt</span>
                <span class="cp-label" v-html="$t('home.courses.austria.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features austria-features">
              <span class="cpf-item austria-tag">{{ ck($t('home.courses.austria.f1')) }}</span>
              <span class="cpf-item austria-tag">{{ ck($t('home.courses.austria.f2')) }}</span>
              <span class="cpf-item austria-tag">{{ ck($t('home.courses.austria.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/austria')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── Languedoc（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card languedoc">
            <div :class="['card-status', courseStatuses.languedoc ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🌞</div>
              <div class="card-region">France · Languedoc · Roussillon · Corbières · Limoux</div>
              <h3 class="card-title">{{ $t('home.courses.languedoc.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.languedoc.desc') }}</p>
            </div>
            <div class="course-preview-strip languedoc-strip">
              <div class="cp-stat">
                <span class="cp-num">Carignan</span>
                <span class="cp-label" v-html="$t('home.courses.languedoc.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">AOC</span>
                <span class="cp-label" v-html="$t('home.courses.languedoc.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.languedoc.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">VDN</span>
                <span class="cp-label" v-html="$t('home.courses.languedoc.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features languedoc-features">
              <span class="cpf-item languedoc-tag">{{ ck($t('home.courses.languedoc.f1')) }}</span>
              <span class="cpf-item languedoc-tag">{{ ck($t('home.courses.languedoc.f2')) }}</span>
              <span class="cpf-item languedoc-tag">{{ ck($t('home.courses.languedoc.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/languedoc')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── Southwest（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card southwest">
            <div :class="['card-status', courseStatuses.southwest ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🍇</div>
              <div class="card-region">France · Sud-Ouest · Bergerac · Cahors · Madiran · Jurançon</div>
              <h3 class="card-title">{{ $t('home.courses.southwest.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.southwest.desc') }}</p>
            </div>
            <div class="course-preview-strip southwest-strip">
              <div class="cp-stat">
                <span class="cp-num">Malbec</span>
                <span class="cp-label" v-html="$t('home.courses.southwest.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">AOC</span>
                <span class="cp-label" v-html="$t('home.courses.southwest.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.southwest.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Tannat</span>
                <span class="cp-label" v-html="$t('home.courses.southwest.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features southwest-features">
              <span class="cpf-item southwest-tag">{{ ck($t('home.courses.southwest.f1')) }}</span>
              <span class="cpf-item southwest-tag">{{ ck($t('home.courses.southwest.f2')) }}</span>
              <span class="cpf-item southwest-tag">{{ ck($t('home.courses.southwest.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/southwest')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


        </div><!-- /courses-grid 舊世界 -->
      </div><!-- /region-group 舊世界 -->

      <!-- ── 新世界 New World ── -->
      <div v-if="showNewWorld" class="region-group">
        <div class="region-group-header">
          <span class="rg-icon">🌏</span>
          <span class="rg-name">{{ $t('home.courses.groups.newWorld') }}</span>
          <span class="rg-en">New World</span>
        </div>
        <div class="courses-grid">

          <!-- ── Australia ── -->
          <div v-if="courseShowHome['australia'] || isAdmin" class="course-card australia">
            <div :class="['card-status', courseStatuses.australia ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.australia ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🦘</div>
              <div class="card-region">Australia · Down Under</div>
              <h3 class="card-title">{{ $t('home.courses.australia.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.australia.desc') }}</p>
            </div>
            <div class="course-preview-strip australia-strip">
              <div class="cp-stat">
                <span class="cp-num">65+</span>
                <span class="cp-label" v-html="$t('home.courses.australia.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">6</span>
                <span class="cp-label" v-html="$t('home.courses.australia.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Shiraz</span>
                <span class="cp-label" v-html="$t('home.courses.australia.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">100+</span>
                <span class="cp-label" v-html="$t('home.courses.australia.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features australia-features">
              <span class="cpf-item australia-tag">{{ ck($t('home.courses.australia.f1')) }}</span>
              <span class="cpf-item australia-tag">{{ ck($t('home.courses.australia.f2')) }}</span>
              <span class="cpf-item australia-tag">{{ ck($t('home.courses.australia.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.australia" class="btn-enter-course" @click="router.push('/australia')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.explore') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>

          </div>

          <!-- ── New Zealand ── -->
          <div v-if="courseShowHome['newzealand'] || isAdmin" class="course-card newzealand">
            <div :class="['card-status', courseStatuses.newzealand ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.newzealand ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🥝</div>
              <div class="card-region">New Zealand · Clean & Green</div>
              <h3 class="card-title">{{ $t('home.courses.newzealand.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.newzealand.desc') }}</p>
            </div>
            <div class="course-preview-strip newzealand-strip">
              <div class="cp-stat">
                <span class="cp-num">17</span>
                <span class="cp-label" v-html="$t('home.courses.newzealand.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">2</span>
                <span class="cp-label" v-html="$t('home.courses.newzealand.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">SB</span>
                <span class="cp-label" v-html="$t('home.courses.newzealand.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3+</span>
                <span class="cp-label" v-html="$t('home.courses.newzealand.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features newzealand-features">
              <span class="cpf-item newzealand-tag">{{ ck($t('home.courses.newzealand.f1')) }}</span>
              <span class="cpf-item newzealand-tag">{{ ck($t('home.courses.newzealand.f2')) }}</span>
              <span class="cpf-item newzealand-tag">{{ ck($t('home.courses.newzealand.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.newzealand" class="btn-enter-course" @click="router.push('/newzealand')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.enter') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>

          </div>

          <!-- ── California ── -->
          <div v-if="courseShowHome['california'] || isAdmin" class="course-card california">
            <div :class="['card-status', courseStatuses.california ? 'active' : 'planning']">
              {{ isAdmin ? $t('home.courses.common.statusAdmin') : courseStatuses.california ? $t('home.courses.common.statusActive') : $t('home.courses.common.statusPlanning') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🍷</div>
              <div class="card-region">United States · California</div>
              <h3 class="card-title">{{ $t('home.courses.california.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.california.desc') }}</p>
            </div>
            <div class="course-preview-strip california-strip">
              <div class="cp-stat">
                <span class="cp-num">154+</span>
                <span class="cp-label" v-html="$t('home.courses.california.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">8</span>
                <span class="cp-label" v-html="$t('home.courses.california.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Cab</span>
                <span class="cp-label" v-html="$t('home.courses.california.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">2+</span>
                <span class="cp-label" v-html="$t('home.courses.california.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features california-features">
              <span class="cpf-item california-tag">{{ ck($t('home.courses.california.f1')) }}</span>
              <span class="cpf-item california-tag">{{ ck($t('home.courses.california.f2')) }}</span>
              <span class="cpf-item california-tag">{{ ck($t('home.courses.california.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button v-if="courseStatuses.california" class="btn-enter-course" @click="router.push('/california/course')">{{ isAdmin ? $t('home.courses.common.enterAdmin') : $t('home.courses.common.enter') }} →</button>
              <span v-else class="planning-cta">{{ $t('home.courses.common.comingSoon') }}</span>
            </div>

          </div>


          <!-- ── SouthAfrica（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card southafrica">
            <div :class="['card-status', courseStatuses.southafrica ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🌅</div>
              <div class="card-region">South Africa · Western Cape</div>
              <h3 class="card-title">{{ $t('home.courses.southafrica.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.southafrica.desc') }}</p>
            </div>
            <div class="course-preview-strip southafrica-strip">
              <div class="cp-stat">
                <span class="cp-num">WO</span>
                <span class="cp-label" v-html="$t('home.courses.southafrica.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Chenin</span>
                <span class="cp-label" v-html="$t('home.courses.southafrica.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.southafrica.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Pinotage</span>
                <span class="cp-label" v-html="$t('home.courses.southafrica.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features southafrica-features">
              <span class="cpf-item southafrica-tag">{{ ck($t('home.courses.southafrica.f1')) }}</span>
              <span class="cpf-item southafrica-tag">{{ ck($t('home.courses.southafrica.f2')) }}</span>
              <span class="cpf-item southafrica-tag">{{ ck($t('home.courses.southafrica.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/southafrica')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>



          <!-- ── Chile（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card chile">
            <div :class="['card-status', courseStatuses.chile ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇨🇱</div>
              <div class="card-region">Chile · Maipo · Colchagua · Casablanca</div>
              <h3 class="card-title">{{ $t('home.courses.chile.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.chile.desc') }}</p>
            </div>
            <div class="course-preview-strip chile-strip">
              <div class="cp-stat">
                <span class="cp-num">Carmenère</span>
                <span class="cp-label" v-html="$t('home.courses.chile.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">DO</span>
                <span class="cp-label" v-html="$t('home.courses.chile.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.chile.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Sauvignon</span>
                <span class="cp-label" v-html="$t('home.courses.chile.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features chile-features">
              <span class="cpf-item chile-tag">{{ ck($t('home.courses.chile.f1')) }}</span>
              <span class="cpf-item chile-tag">{{ ck($t('home.courses.chile.f2')) }}</span>
              <span class="cpf-item chile-tag">{{ ck($t('home.courses.chile.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/chile')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── UsOther（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card usother">
            <div :class="['card-status', courseStatuses.usother ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇺🇸</div>
              <div class="card-region">USA · Oregon · Washington · New York</div>
              <h3 class="card-title">{{ $t('home.courses.usother.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.usother.desc') }}</p>
            </div>
            <div class="course-preview-strip usother-strip">
              <div class="cp-stat">
                <span class="cp-num">AVA</span>
                <span class="cp-label" v-html="$t('home.courses.usother.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Pinot</span>
                <span class="cp-label" v-html="$t('home.courses.usother.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.usother.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Riesling</span>
                <span class="cp-label" v-html="$t('home.courses.usother.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features usother-features">
              <span class="cpf-item usother-tag">{{ ck($t('home.courses.usother.f1')) }}</span>
              <span class="cpf-item usother-tag">{{ ck($t('home.courses.usother.f2')) }}</span>
              <span class="cpf-item usother-tag">{{ ck($t('home.courses.usother.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/usother')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

          <!-- ── Argentina（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card argentina">
            <div :class="['card-status', courseStatuses.argentina ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🇦🇷</div>
              <div class="card-region">Argentina · Mendoza · Salta · Patagonia</div>
              <h3 class="card-title">{{ $t('home.courses.argentina.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.argentina.desc') }}</p>
            </div>
            <div class="course-preview-strip argentina-strip">
              <div class="cp-stat">
                <span class="cp-num">Malbec</span>
                <span class="cp-label" v-html="$t('home.courses.argentina.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Altitude</span>
                <span class="cp-label" v-html="$t('home.courses.argentina.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.argentina.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">Torrontés</span>
                <span class="cp-label" v-html="$t('home.courses.argentina.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features argentina-features">
              <span class="cpf-item argentina-tag">{{ ck($t('home.courses.argentina.f1')) }}</span>
              <span class="cpf-item argentina-tag">{{ ck($t('home.courses.argentina.f2')) }}</span>
              <span class="cpf-item argentina-tag">{{ ck($t('home.courses.argentina.f3')) }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/argentina')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>


          <!-- ── Canada（僅管理員可見，上線前預覽）── -->
          <div v-if="isAdmin" class="course-card canada">
            <div :class="['card-status', courseStatuses.canada ? 'active' : 'planning']">
              {{ $t('home.courses.common.statusAdmin') }}
            </div>
            <div class="card-hero">
              <div class="card-icon">🍁</div>
              <div class="card-region">Ontario · British Columbia · Nova Scotia · Quebec</div>
              <h3 class="card-title">{{ $t('home.courses.canada.title') }}</h3>
              <p class="card-desc">{{ $t('home.courses.canada.desc') }}</p>
            </div>
            <div class="course-preview-strip canada-strip">
              <div class="cp-stat">
                <span class="cp-num">Ice</span>
                <span class="cp-label" v-html="$t('home.courses.canada.s1label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">VQA</span>
                <span class="cp-label" v-html="$t('home.courses.canada.s2label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">3</span>
                <span class="cp-label" v-html="$t('home.courses.canada.s3label')"></span>
              </div>
              <div class="cp-divider"></div>
              <div class="cp-stat">
                <span class="cp-num">D3</span>
                <span class="cp-label" v-html="$t('home.courses.canada.s4label')"></span>
              </div>
            </div>
            <div class="course-preview-features canada-features">
              <span class="cpf-item canada-tag">{{ $t('home.courses.canada.f1') }}</span>
              <span class="cpf-item canada-tag">{{ $t('home.courses.canada.f2') }}</span>
              <span class="cpf-item canada-tag">{{ $t('home.courses.canada.f3') }}</span>
            </div>
            <div class="card-enter-cta">
              <button class="btn-enter-course" @click="router.push('/canada')">{{ $t('home.courses.common.enterAdmin') }} →</button>
            </div>
          </div>

        </div><!-- /courses-grid 新世界 -->
      </div><!-- /region-group 新世界 -->
      </details>

      </div><!-- /section-inner -->
    </section>

    <!-- ═══ 特色區塊 ══════════════════════════════════════════════════════════ -->
    <section class="features-section">
      <div class="section-inner">
        <div class="section-header">
          <h2>{{ $t('home.features.sectionTitle') }}</h2>
        </div>
        <div class="features-grid">
          <div class="feature-item" v-for="f in features" :key="f.title">
            <div class="fi-icon">{{ f.icon }}</div>
            <h4>{{ f.title }}</h4>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ FAQ ══════════════════════════════════════════════════════════════ -->
    <section class="faq-section">
      <div class="section-inner">
        <div class="section-header">
          <h2>{{ $t('home.faq.sectionTitle') }}</h2>
        </div>
        <div class="faq-list">
          <div class="faq-item" v-for="(faq, i) in faqs" :key="i" @click="toggleFaq(i)">
            <div class="faq-q">
              <span>{{ faq.q }}</span>
              <span class="faq-arrow" :class="{ open: openFaq === i }">▾</span>
            </div>
            <div class="faq-a" v-show="openFaq === i">{{ faq.a }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ 論壇預覽 ═══════════════════════════════════════════════════════════ -->
    <section class="forum-preview-section">
      <div class="section-inner">
        <div class="section-heading">
          <span class="sh-eyebrow">{{ $t('home.forum.eyebrow') }}</span>
          <h2>{{ $t('home.forum.title') }}</h2>
          <p>{{ $t('home.forum.desc') }}</p>
        </div>

        <div v-if="forumLoading" class="fp-loading">{{ $t('home.forum.loading') }}</div>
        <div v-else-if="recentPosts.length" class="fp-list">
          <div
            v-for="post in recentPosts"
            :key="post.id"
            class="fp-card"
            @click="router.push(`/forum/${post.id}`)"
          >
            <div class="fp-card-title">{{ post.title }}</div>
            <div class="fp-card-meta">
              <span>{{ post.display_name }}</span>
              <span>💬 {{ post.reply_count }}</span>
            </div>
          </div>
        </div>

        <div class="fp-actions">
          <button class="fp-btn outline" @click="authUser ? router.push('/forum') : router.push({ path: '/login', query: { redirect: '/forum' } })">{{ $t('home.forum.viewForum') }} →</button>
          <button v-if="authUser" class="fp-btn primary" @click="router.push('/forum')">{{ $t('home.forum.newPost') }}</button>
          <button v-else class="fp-btn primary" @click="router.push({ path: '/login', query: { redirect: '/forum' } })">{{ $t('home.forum.loginToJoin') }}</button>
        </div>
      </div>
    </section>

    <!-- ═══ Footer ═══════════════════════════════════════════════════════════ -->
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-logo">
          <span>🍷</span>
          <div>
            <div class="fl-title">{{ $t('home.footer.brand') }}</div>
            <div class="fl-copy">{{ $t('home.footer.copy') }}</div>
          </div>
        </div>
        <div class="footer-links">
          <router-link to="/login">{{ $t('home.footer.login') }}</router-link>
          <router-link to="/register">{{ $t('home.footer.register') }}</router-link>
          <a href="mailto:chungshu224@gmail.com">{{ $t('home.footer.contact') }}</a>
        </div>
      </div>
    </footer>

    <!-- ═══ 付款跳轉 Overlay ══════════════════════════════════════════════════ -->
    <div class="checkout-overlay" v-if="checkoutLoading">
      <div class="checkout-box">
        <div class="co-spinner"></div>
        <p>{{ $t('home.checkout.loading') }}</p>
      </div>
    </div>

    <!-- ═══ 課程說明 Modal ══════════════════════════════════════════════════ -->
    <div class="cm-backdrop" v-if="showCourseModal" @click.self="showCourseModal = false">
      <div class="cm-modal">
        <button class="cm-close" @click="showCourseModal = false">✕</button>

        <template v-if="activeCourseDetail === 'bordeaux'">

        <!-- 標題 -->
        <div class="cm-header">
          <div class="cm-icon">🏰</div>
          <h2 class="cm-title">{{ $t('home.modal.bordeaux.title') }}</h2>
          <p class="cm-sub">{{ $t('home.modal.bordeaux.sub') }}</p>
        </div>

        <!-- 課程總覽 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.bordeaux.overviewTitle') }}</h3>
          <div class="cm-levels-grid">
            <div class="cm-level">
              <div class="cm-lv-badge">{{ $t('home.modal.bordeaux.levels.l1.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bordeaux.levels.l1.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bordeaux.levels.l1.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv2">{{ $t('home.modal.bordeaux.levels.l2.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bordeaux.levels.l2.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bordeaux.levels.l2.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv3">{{ $t('home.modal.bordeaux.levels.l3.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bordeaux.levels.l3.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bordeaux.levels.l3.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv4">{{ $t('home.modal.bordeaux.levels.l4.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bordeaux.levels.l4.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bordeaux.levels.l4.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- 互動工具 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.bordeaux.toolsTitle') }}</h3>
          <div class="cm-tools-grid">
            <div class="cm-tool" v-for="tool in $tm('home.modal.bordeaux.tools')" :key="tool.name">
              <span class="ct-icon">{{ tool.icon }}</span>
              <span class="ct-name">{{ tool.name }}</span>
              <span class="ct-desc">{{ tool.desc }}</span>
            </div>
          </div>
        </div>

        <!-- 方案比較 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.bordeaux.compareTitle') }}</h3>
          <div class="cm-compare-table">
            <div class="cm-compare-header">
              <div class="cc-col feature-col">{{ $t('home.modal.bordeaux.compareFeature') }}</div>
              <div class="cc-col basic-col popular-col" v-html="$t('home.modal.bordeaux.compareBasic', { price: pricing.basic.monthly })"></div>
              <div class="cc-col premium-col" v-html="$t('home.modal.bordeaux.comparePremium', { price: GLOBAL_PASS_PRICE })"></div>
            </div>
            <div v-for="row in compareRows" :key="row.feature" class="cm-compare-row">
              <div class="cc-col feature-col">{{ row.feature }}</div>
              <div class="cc-col basic-col"><span :class="row.basic ? 'cc-yes' : 'cc-no'">{{ row.basic ? '✓' : '✗' }}</span><span v-if="row.basicNote" class="cc-note">{{ row.basicNote }}</span></div>
              <div class="cc-col premium-col"><span :class="row.premium ? 'cc-yes' : 'cc-no'">{{ row.premium ? '✓' : '✗' }}</span><span v-if="row.premiumNote" class="cc-note">{{ row.premiumNote }}</span></div>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="cm-cta">
          <button class="cm-btn basic" @click="showCourseModal = false; handlePurchase('bordeaux','basic')">{{ $t('home.modal.bordeaux.btnBasicPrice', { price: pricing.basic.monthly }) }}</button>
          <button class="cm-btn premium" @click="goToGlobalCheckout()">{{ $t('home.modal.bordeaux.btnGlobalPrice', { price: GLOBAL_PASS_PRICE }) }}</button>
        </div>
        </template>

        <template v-else-if="activeCourseDetail === 'bourgogne'">

        <!-- 標題 -->
        <div class="cm-header">
          <div class="cm-icon">🍇</div>
          <h2 class="cm-title">{{ $t('home.modal.bourgogne.title') }}</h2>
          <p class="cm-sub">{{ $t('home.modal.bourgogne.sub') }}</p>
        </div>

        <!-- 課程總覽 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.bourgogne.overviewTitle') }}</h3>
          <div class="cm-levels-grid">
            <div class="cm-level">
              <div class="cm-lv-badge">{{ $t('home.modal.bourgogne.levels.l1.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bourgogne.levels.l1.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bourgogne.levels.l1.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv2">{{ $t('home.modal.bourgogne.levels.l2.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bourgogne.levels.l2.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bourgogne.levels.l2.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv3">{{ $t('home.modal.bourgogne.levels.l3.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bourgogne.levels.l3.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bourgogne.levels.l3.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv4">{{ $t('home.modal.bourgogne.levels.l4.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.bourgogne.levels.l4.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.bourgogne.levels.l4.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- 互動工具 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.bourgogne.toolsTitle') }}</h3>
          <div class="cm-tools-grid">
            <div class="cm-tool" v-for="tool in $tm('home.modal.bourgogne.tools')" :key="tool.name">
              <span class="ct-icon">{{ tool.icon }}</span>
              <span class="ct-name">{{ tool.name }}</span>
              <span class="ct-desc">{{ tool.desc }}</span>
            </div>
          </div>
        </div>

        <!-- 方案比較 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.bourgogne.compareTitle') }}</h3>
          <div class="cm-compare-table">
            <div class="cm-compare-header">
              <div class="cc-col feature-col">{{ $t('home.modal.bourgogne.compareFeature') }}</div>
              <div class="cc-col basic-col popular-col" v-html="$t('home.modal.bourgogne.compareBasic', { price: COURSE_PRICING.bourgogne.basic.monthly })"></div>
              <div class="cc-col premium-col" v-html="$t('home.modal.bourgogne.comparePremium', { price: GLOBAL_PASS_PRICE })"></div>
            </div>
            <div v-for="row in $tm('home.modal.bourgogne.compareRows')" :key="row.feature" class="cm-compare-row">
              <div class="cc-col feature-col">{{ row.feature }}</div>
              <div class="cc-col basic-col"><span :class="row.basic ? 'cc-yes' : 'cc-no'">{{ row.basic ? '✓' : '✗' }}</span></div>
              <div class="cc-col premium-col"><span :class="row.premium ? 'cc-yes' : 'cc-no'">{{ row.premium ? '✓' : '✗' }}</span></div>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="cm-cta">
          <button class="cm-btn basic" @click="showCourseModal = false; handlePurchase('bourgogne','basic')">{{ $t('home.modal.bourgogne.btnBasicPrice', { price: COURSE_PRICING.bourgogne.basic.monthly }) }}</button>
          <button class="cm-btn premium" @click="goToGlobalCheckout()">{{ $t('home.modal.bourgogne.btnGlobalPrice', { price: GLOBAL_PASS_PRICE }) }}</button>
        </div>
        </template>

        <template v-else-if="activeCourseDetail === 'italy'">

        <!-- 標題 -->
        <div class="cm-header">
          <div class="cm-icon">🇮🇹</div>
          <h2 class="cm-title">{{ $t('home.modal.italy.title') }}</h2>
          <p class="cm-sub">{{ $t('home.modal.italy.sub') }}</p>
        </div>

        <!-- 課程總覽 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.italy.overviewTitle') }}</h3>
          <div class="cm-levels-grid cm-levels-grid-3">
            <div class="cm-level">
              <div class="cm-lv-badge">{{ $t('home.modal.italy.levels.l1.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.italy.levels.l1.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.italy.levels.l1.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv2">{{ $t('home.modal.italy.levels.l2.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.italy.levels.l2.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.italy.levels.l2.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div class="cm-level">
              <div class="cm-lv-badge lv3">{{ $t('home.modal.italy.levels.l3.badge') }}</div>
              <div class="cm-lv-name">{{ $t('home.modal.italy.levels.l3.name') }}</div>
              <ul class="cm-lv-list">
                <li v-for="item in $tm('home.modal.italy.levels.l3.items')" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- 互動工具 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.italy.toolsTitle') }}</h3>
          <div class="cm-tools-grid">
            <div class="cm-tool" v-for="tool in $tm('home.modal.italy.tools')" :key="tool.name">
              <span class="ct-icon">{{ tool.icon }}</span>
              <span class="ct-name">{{ tool.name }}</span>
              <span class="ct-desc">{{ tool.desc }}</span>
            </div>
          </div>
        </div>

        <!-- 方案比較 -->
        <div class="cm-section">
          <h3 class="cm-sec-title">{{ $t('home.modal.italy.compareTitle') }}</h3>
          <div class="cm-compare-table">
            <div class="cm-compare-header">
              <div class="cc-col feature-col">{{ $t('home.modal.italy.compareFeature') }}</div>
              <div class="cc-col basic-col popular-col" v-html="$t('home.modal.italy.compareBasic', { price: COURSE_PRICING.italy.basic.monthly })"></div>
              <div class="cc-col premium-col" v-html="$t('home.modal.italy.comparePremium', { price: GLOBAL_PASS_PRICE })"></div>
            </div>
  { id: 'chile', label: t('home.courses.labels.chile'), route: '/chile', group: 'newworld' },
            <div v-for="row in $tm('home.modal.italy.compareRows')" :key="row.feature" class="cm-compare-row">
              <div class="cc-col feature-col">{{ row.feature }}</div>
              <div class="cc-col basic-col"><span :class="row.basic ? 'cc-yes' : 'cc-no'">{{ row.basic ? '✓' : '✗' }}</span></div>
              <div class="cc-col premium-col"><span :class="row.premium ? 'cc-yes' : 'cc-no'">{{ row.premium ? '✓' : '✗' }}</span></div>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="cm-cta">
          <button class="cm-btn basic" @click="showCourseModal = false; handlePurchase('italy','basic')">{{ $t('home.modal.italy.btnBasicPrice', { price: COURSE_PRICING.italy.basic.monthly }) }}</button>
          <button class="cm-btn premium" @click="goToGlobalCheckout()">{{ $t('home.modal.italy.btnGlobalPrice', { price: GLOBAL_PASS_PRICE }) }}</button>
        </div>
        </template>
      </div>
    </div>

  </div>
</template>

<script setup>
import CourseWorldMap from './home/CourseWorldMap.vue'
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { supabase } from '../lib/supabaseClient.js'
import { authState, authActions } from '../stores/authStore.js'
import { initiateCheckout, submitEcpayForm, getCourseAccess, COURSE_PRICING } from '../lib/purchaseService.js'
import { fetchRecentPosts } from '../lib/forumService.js'

const router = useRouter()
const { t, tm } = useI18n()

// ─── Auth ─────────────────────────────────────────────────────────────────────
const authUser    = computed(() => authState.user)
const authLoading = computed(() => authState.loading)
const isAdmin     = computed(() => {
  if (authState.loading) return false
  return authActions.isAdmin()
})
const displayName = computed(() => authActions.getDisplayName() || t('home.hero.studentFallback'))

const handleLogout = async () => {
  await authActions.signOut()
  // 留在首頁
}

// ─── Scroll ───────────────────────────────────────────────────────────────────
const coursesRef = ref(null)
const scrollToCourses = () => coursesRef.value?.scrollIntoView({ behavior: 'smooth' })
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const goToPricing = () => router.push('/pricing')

// ─── 手機選單 ─────────────────────────────────────────────────────────────────
const showMobileMenu = ref(false)

// ─── 免費開始 ─────────────────────────────────────────────────────────────────
const handleStartFree = () => {
  if (authUser.value) {
    router.push('/bordeaux')
  } else {
    router.push('/register')
  }
}

// ─── 用戶訂閱課程檢測 ────────────────────────────────────────────────────────────
const userPurchasedCourses = ref({})
const entryCoursePath = ref('/bordeaux') // 預設進入波爾多

async function loadUserPurchasedCourses() {
  if (!authUser.value?.id) {
    entryCoursePath.value = '/bordeaux'
    return
  }

  try {
    // 檢查用戶在各課程的訂閱狀態
    const coursesToCheck = ['bordeaux', 'bourgogne', 'italy', 'spain']
    const purchases = {}
    
    for (const courseId of coursesToCheck) {
      const tier = await getCourseAccess(authUser.value.id, courseId)
      purchases[courseId] = tier
    }
    
    userPurchasedCourses.value = purchases
    
    // 決定進入課程的邏輯
    // 優先順序：已購課程 > 免費課程（波爾多）
    // 如果有購買 basic/premium，進入第一個已購課程
    for (const courseId of coursesToCheck) {
      if (purchases[courseId] === 'basic' || purchases[courseId] === 'premium') {
        entryCoursePath.value = courseId === 'california' ? '/california/course' : `/${courseId}`
        return
      }
    }
    
    // 沒有購買任何課程，進入免費課程
    entryCoursePath.value = '/bordeaux'
  } catch (err) {
    console.error('[Home] 無法取得訂閱狀態:', err)
    entryCoursePath.value = '/bordeaux'
  }
}

// 監聽用戶登入狀態變化
onMounted(() => {
  loadUserPurchasedCourses()
})

// 當用戶登入/登出時重新加載課程訂閱狀態
watch(() => authUser.value?.id, () => {
  loadUserPurchasedCourses()
})

// ─── 課程設定清單（順序即為顯示順序）──────────────────────────────────
const courseConfig = computed(() => [
  { id: 'bordeaux',   label: t('home.courses.labels.bordeaux'), route: '/bordeaux',          group: 'france'   },
  { id: 'bourgogne',  label: t('home.courses.labels.bourgogne'), route: '/bourgogne',         group: 'france'   },
  { id: 'loire',      label: t('home.courses.labels.loire'), route: '/loire',             group: 'france'   },
  { id: 'italy',      label: t('home.courses.labels.italy'), route: '/italy',            group: 'europe'   },
  { id: 'spain',      label: t('home.courses.labels.spain'), route: '/spain',            group: 'europe'   },
  { id: 'germany',    label: t('home.courses.labels.germany'), route: '/germany',          group: 'europe'   },
  { id: 'portugal',   label: t('home.courses.labels.portugal'), route: '/portugal',         group: 'europe'   },
  { id: 'hungary',    label: t('home.courses.labels.hungary'), route: '/hungary',          group: 'europe'   },
  { id: 'switzerland', label: t('home.courses.labels.switzerland'), route: '/switzerland', group: 'europe' },
  { id: 'georgia', label: t('home.courses.labels.georgia'), route: '/georgia', group: 'europe' },
  { id: 'easterneurope', label: t('home.courses.labels.easterneurope'), route: '/easterneurope', group: 'europe' },
  { id: 'turkey', label: t('home.courses.labels.turkey'), route: '/turkey', group: 'europe' },
  { id: 'greece',     label: t('home.courses.labels.greece'), route: '/greece',           group: 'europe'   },
  { id: 'rhone',      label: t('home.courses.labels.rhone'), route: '/rhone',            group: 'france'   },
  { id: 'champagne',  label: t('home.courses.labels.champagne'), route: '/champagne',        group: 'france'   },
  { id: 'languedoc', label: t('home.courses.labels.languedoc'), route: '/languedoc', group: 'france' },
  { id: 'southwest', label: t('home.courses.labels.southwest'), route: '/southwest', group: 'france' },
  { id: 'brandy', label: t('home.courses.labels.brandy'), route: '/brandy', group: 'europe' },
  { id: 'diploma', label: t('home.courses.labels.diploma'), route: '/diploma', group: 'europe' },
  { id: 'sommelier', label: t('home.courses.labels.sommelier'), route: '/sommelier', group: 'europe' },
  { id: 'morocco', label: t('home.courses.labels.morocco'), route: '/morocco', group: 'newworld' },
  { id: 'tunisia', label: t('home.courses.labels.tunisia'), route: '/tunisia', group: 'newworld' },
  { id: 'uruguay', label: t('home.courses.labels.uruguay'), route: '/uruguay', group: 'newworld' },
  { id: 'mexico', label: t('home.courses.labels.mexico'), route: '/mexico', group: 'newworld' },
  { id: 'provence', label: t('home.courses.labels.provence'), route: '/provence', group: 'france' },
  { id: 'usother', label: t('home.courses.labels.usother'), route: '/usother', group: 'newworld' },
  { id: 'argentina', label: t('home.courses.labels.argentina'), route: '/argentina', group: 'newworld' },
  { id: 'chile', label: t('home.courses.labels.chile'), route: '/chile', group: 'newworld' },
  { id: 'southafrica', label: t('home.courses.labels.southafrica'), route: '/southafrica', group: 'newworld' },
  { id: 'austria', label: t('home.courses.labels.austria'), route: '/austria', group: 'europe' },
  { id: 'australia',  label: t('home.courses.labels.australia'), route: '/australia',         group: 'newworld' },
  { id: 'newzealand', label: t('home.courses.labels.newzealand'), route: '/newzealand',        group: 'newworld' },
  { id: 'california', label: t('home.courses.labels.california'), route: '/california/course', group: 'newworld' },
  { id: 'canada', label: t('home.courses.labels.canada'), route: '/canada', group: 'newworld' },
  { id: 'alsace',     label: t('home.courses.labels.alsace'), route: '/alsace',           group: 'france'   },
])

// ─── 課程狀態 + 訂閱定價（從 DB 讀取）────────────────────────────────
const pricing = ref({
  basic:   { monthly: 290,  yearly: 1800 },
  premium: { monthly: 590,  yearly: 3600 }
})
// 各課程上架狀態（預設 active=true 防止加載前閃爍）
const courseStatuses = ref({ bordeaux: true, bourgogne: true, italy: true, spain: true, germany: true, portugal: true, australia: true, newzealand: true, loire: true, california: true, hungary: false, switzerland: false, georgia: false, easterneurope: false, turkey: false, greece: false, rhone: false, champagne: false, languedoc: false, southwest: false, brandy: false, diploma: false, sommelier: false, provence: false, canada: false, usother: false, argentina: false, chile: false, southafrica: false, austria: false, alsace: true })
// 各課程首頁顯示狀態（保守預設：只有波爾多，其餘等 DB 載入後決定）
const courseShowHome = ref({ bordeaux: true, bourgogne: true, italy: true, spain: false, germany: false, portugal: false, australia: false, newzealand: false, loire: false, california: false, hungary: false, switzerland: false, georgia: false, easterneurope: false, turkey: false, greece: false, rhone: false, champagne: false, languedoc: false, southwest: false, brandy: false, diploma: false, sommelier: false, provence: false, canada: false, usother: false, argentina: false, chile: false, southafrica: false, austria: false, alsace: false })

// 尚未公開、只有管理員看得到的課程（公開時從此清單移除，並把 show_on_home 設為 true）
const ADMIN_ONLY_COURSES = ['greece', 'rhone', 'champagne', 'austria', 'southafrica', 'usother', 'argentina', 'chile', 'languedoc', 'southwest', 'brandy', 'provence', 'canada', 'diploma', 'sommelier', 'morocco', 'tunisia', 'uruguay', 'mexico', 'fortified', 'd1', 'd2', 'switzerland', 'georgia', 'easterneurope', 'turkey']


async function loadCourseData() {
  try {
    const { data } = await supabase
      .from('courses')
      .select('id,active,show_on_home,price_basic_monthly,price_basic_yearly,price_premium_monthly,price_premium_yearly')
    if (data) {
      data.forEach(c => {
        courseStatuses.value[c.id] = c.active
        courseShowHome.value[c.id] = c.show_on_home !== false && !ADMIN_ONLY_COURSES.includes(c.id)
        if (c.id === 'bordeaux') {
          pricing.value = {
            basic:   { monthly: c.price_basic_monthly   ?? 290,  yearly: c.price_basic_yearly   ?? 1800 },
            premium: { monthly: c.price_premium_monthly ?? 590,  yearly: c.price_premium_yearly ?? 3600 }
          }
        }
      })
    }
  } catch { /* 使用預設定價 */ }
}

// ─── 首頁動態課程 computed ─────────────────────────────────────────────────────────
// 已上架顯示的課程（管理員可看全部）
const visibleCourses = computed(() =>
  courseConfig.value.filter(c => courseShowHome.value[c.id] || isAdmin.value)
)
// 實際上架數量（不含管理員 override，用於顯示數字）
const groupHasCourse = (ids) => isAdmin.value || ids.some(id => courseShowHome.value[id])
const showFrance   = computed(() => groupHasCourse(['bordeaux', 'bourgogne', 'loire']))
const showOldWorld = computed(() => groupHasCourse(['italy', 'spain', 'germany', 'portugal', 'hungary', 'switzerland']))
const showNewWorld = computed(() => groupHasCourse(['australia', 'newzealand', 'california']))
// 特色標籤：統一移除字串開頭的勾號，由 CSS 加上單一勾號
const ck = (str) => String(str).replace(/^[\s✔✓]+/, '')

const visibleCourseCount = computed(() =>
  courseConfig.value.filter(c => courseShowHome.value[c.id]).length
)
// 依地區分組的已上架課程
const visibleCoursesByGroup = computed(() => {
  const groupDefs = [
    { key: 'france',   label: t('home.courses.groupLabels.france') },
    { key: 'europe',   label: t('home.courses.groupLabels.europe') },
    { key: 'newworld', label: t('home.courses.groupLabels.newworld') },
  ]
  return groupDefs
    .map(g => ({ label: g.label, courses: visibleCourses.value.filter(c => c.group === g.key) }))
    .filter(g => g.courses.length > 0)
})

// ─── 訂閱流程 ──────────────────────────────────────────────────────────────────────────
const billingPeriod   = ref('monthly')
const checkoutLoading = ref(false)

const handlePurchase = async (courseId, tier) => {
  if (!authUser.value) {
    router.push({ path: '/register', query: { courseId, tier } })
    return
  }
  checkoutLoading.value = true
  try {
    const { formHtml } = await initiateCheckout({
      courseId,
      tier,
      billingPeriod: billingPeriod.value,
      paymentMethod: 'ALL',
    })
    submitEcpayForm(formHtml)
  } catch (err) {
    checkoutLoading.value = false
    alert(`付款初始化失敗：${err.message || '請稍後再試'}`)
  }
}

const GLOBAL_PASS_PRICE = 690

const goToGlobalCheckout = () => {
  showCourseModal.value = false
  const query = { courseId: 'global', billingPeriod: 'monthly', paymentMethod: 'ALL' }
  if (!authUser.value) {
    router.push({ path: '/register', query: { redirect: `/checkout/cart?${new URLSearchParams(query).toString()}` } })
    return
  }
  router.push({ path: '/checkout/cart', query })
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const openFaq = ref(null)
const toggleFaq = (i) => { openFaq.value = openFaq.value === i ? null : i }

// ─── 課程說明 Modal ──────────────────────────────────────────────────────────
const showCourseModal = ref(false)
const activeCourseDetail = ref('bordeaux')

const openCourseDetail = (courseId = 'bordeaux') => {
  activeCourseDetail.value = courseId
  showCourseModal.value = true
}

const compareRows = computed(() => tm('home.modal.bordeaux.compareRows'))

// ─── 靜態資料（locale-aware） ──────────────────────────────────────────────────
const features = computed(() => tm('home.features.items'))

const faqs = computed(() => tm('home.faq.items'))

// ─── 公告 ─────────────────────────────────────────────────────────────────────
const allAnnouncements = ref([])

const DISMISSED_KEY = 'dismissed_announcements'
const NO_TODAY_KEY  = 'ann_no_today'

function getDismissed() {
  try { return JSON.parse(localStorage.getItem(DISMISSED_KEY) || '[]') } catch { return [] }
}
function saveDismissed(ids) {
  localStorage.setItem(DISMISSED_KEY, JSON.stringify(ids))
}

// 取得「今日不再顯示」清單
function getNoToday() {
  try {
    const raw = JSON.parse(localStorage.getItem(NO_TODAY_KEY) || '{}')
    const today = new Date().toDateString()
    // 清除非今日的紀錄
    if (raw.date !== today) return []
    return raw.ids || []
  } catch { return [] }
}
function saveNoToday(id) {
  const today = new Date().toDateString()
  const cur = getNoToday()
  if (!cur.includes(id)) {
    localStorage.setItem(NO_TODAY_KEY, JSON.stringify({ date: today, ids: [...cur, id] }))
  }
}

// 依使用者層級過濾
function annMatchesTier(ann) {
  if (ann.target_tier === 'all') return true
  const userTier = authState.profile?.tier ?? 'free'
  return ann.target_tier === userTier
}

const visibleAnnouncements = computed(() => {
  const dismissed = getDismissed()
  const noToday   = getNoToday()
  return allAnnouncements.value.filter(a =>
    !dismissed.includes(a.id) &&
    !noToday.includes(a.id) &&
    annMatchesTier(a)
  )
})

const activeBanner = computed(() =>
  visibleAnnouncements.value.find(a => a.display_mode === 'banner') ?? null
)
const activeModal = computed(() =>
  visibleAnnouncements.value.find(a => a.display_mode === 'modal') ?? null
)

const noTodayCheck = ref(false)

function dismissBanner(id) {
  const dismissed = getDismissed()
  if (!dismissed.includes(id)) {
    saveDismissed([...dismissed, id])
  }
  // 強制更新視圖
  allAnnouncements.value = [...allAnnouncements.value]
}

function dismissModal() {
  if (!activeModal.value) return
  const id = activeModal.value.id
  if (noTodayCheck.value) {
    saveNoToday(id)
  } else {
    const dismissed = getDismissed()
    if (!dismissed.includes(id)) saveDismissed([...dismissed, id])
  }
  noTodayCheck.value = false
  allAnnouncements.value = [...allAnnouncements.value]
}

function annTypeIcon(type) {
  return { info: 'ℹ️', warning: '⚠️', promo: '🎉', maintenance: '🔧' }[type] ?? 'ℹ️'
}

async function loadAnnouncements() {
  try {
    const { supabase } = await import('../lib/supabaseClient.js')
    const { data } = await supabase
      .from('announcements')
      .select('id, title, content, type, display_mode, target_tier, priority')
      .eq('is_active', true)
      .lte('starts_at', new Date().toISOString())
      .or('ends_at.is.null,ends_at.gt.' + new Date().toISOString())
      .order('priority', { ascending: false })
    allAnnouncements.value = data ?? []
  } catch (e) {
    console.warn('announcements load error', e)
  }
}

// ─── 論壇預覽 ─────────────────────────────────────────────────────────────────
const recentPosts  = ref([])
const forumLoading = ref(false)

onMounted(async () => {
  loadCourseData()
  loadAnnouncements()
  forumLoading.value = true
  try {
    recentPosts.value = await fetchRecentPosts(5)
  } catch (e) {
    console.error('forum preview error', e)
  } finally {
    forumLoading.value = false
  }
})
</script>

<style scoped>
/* ─── 論壇預覽 ──────────────────────────────────────────────────────────── */
.forum-preview-section { background: #0a0306; padding: 80px 20px; text-align: center; }
.fp-loading { text-align: center; color: #7a6a5a; padding: 20px; font-size: 0.9rem; }
.fp-list { display: flex; flex-direction: column; gap: 10px; max-width: 720px; margin: 0 auto 28px; }
.fp-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(212,175,55,0.12);
  border-radius: 10px;
  padding: 14px 18px;
  cursor: pointer;
  transition: border-color .2s, background .2s;
}
.fp-card:hover { border-color: rgba(212,175,55,0.35); background: rgba(255,255,255,0.07); }
.fp-card-title { font-size: 0.95rem; color: #e8dcc8; margin-bottom: 6px; font-weight: 600; }
.fp-card-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: #7a6a5a; }
.fp-actions { display: flex; justify-content: center; gap: 12px; margin-top: 10px; }
.fp-btn {
  padding: 10px 24px; border-radius: 24px; font-size: 0.88rem;
  font-weight: 600; cursor: pointer; transition: all .2s;
}
.fp-btn.outline { background: transparent; border: 1.5px solid rgba(212,175,55,0.5); color: #d4af37; }
.fp-btn.outline:hover { background: rgba(212,175,55,0.1); }
.fp-btn.primary { background: #722f37; color: #fff; border: 1.5px solid #722f37; }
.fp-btn.primary:hover { background: #9b3a45; }

/* ─── 計費週期切換 ────────────────────────────────────────────────────────── */
.billing-toggle { display:flex; justify-content:center; gap:8px; margin-bottom:20px; }
.bt-btn { padding:8px 20px; border-radius:20px; border:1px solid rgba(255,255,255,0.2); background:transparent; color:#c8bba8; cursor:pointer; font-size:0.88rem; transition:all .2s; }
.bt-btn.active { background:#722f37; border-color:#722f37; color:#fff; }
.bt-save { display:inline-block; margin-left:6px; background:#2a7a3b; color:#fff; font-size:0.72rem; padding:2px 7px; border-radius:10px; }
.price-note { font-size:0.78rem; color:#8cb87a; margin-top:4px; }
.price-unit { font-size:0.9rem; color:#a89060; }

/* ─── 公告 Banner ──────────────────────────────────────────────────────────── */
.ann-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  font-size: 0.88rem;
  line-height: 1.5;
}
.ann-banner--info        { background: #1a3a5c; color: #a8d0f5; }
.ann-banner--warning     { background: #4a2e00; color: #ffd580; }
.ann-banner--promo       { background: #1a3a25; color: #8cde9e; }
.ann-banner--maintenance { background: #2e1a40; color: #c8a8f5; }
.ann-banner-icon  { font-size: 1.1rem; flex-shrink: 0; }
.ann-banner-text  { flex: 1; }
.ann-banner-title { margin-right: 8px; }
.ann-banner-content { opacity: 0.9; }
.ann-banner-close {
  background: transparent;
  border: none;
  color: inherit;
  opacity: 0.6;
  cursor: pointer;
  font-size: 0.9rem;
  padding: 4px 8px;
  flex-shrink: 0;
  transition: opacity .2s;
}
.ann-banner-close:hover { opacity: 1; }

/* ─── 公告 Modal ───────────────────────────────────────────────────────────── */
.ann-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}
.ann-modal {
  background: #1a0f14;
  border-radius: 16px;
  max-width: 500px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0,0,0,.6);
  overflow: hidden;
}
.ann-modal--info        { border-top: 4px solid #2980b9; }
.ann-modal--warning     { border-top: 4px solid #e67e22; }
.ann-modal--promo       { border-top: 4px solid #27ae60; }
.ann-modal--maintenance { border-top: 4px solid #8e44ad; }
.ann-modal-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 14px;
  border-bottom: 1px solid rgba(255,255,255,.08);
}
.ann-modal-icon  { font-size: 1.3rem; }
.ann-modal-title { flex: 1; font-size: 1.05rem; font-weight: 700; color: #f5f0e8; margin: 0; }
.ann-modal-close {
  background: transparent; border: none; color: #aaa;
  cursor: pointer; font-size: 1rem; padding: 4px 8px;
  transition: color .2s;
}
.ann-modal-close:hover { color: #fff; }
.ann-modal-body { padding: 16px 20px; color: #c8bba8; font-size: 0.9rem; line-height: 1.7; }
.ann-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px 18px;
  border-top: 1px solid rgba(255,255,255,.06);
}
.ann-no-today {
  display: flex; align-items: center; gap: 8px;
  font-size: 0.82rem; color: #7a6a5a; cursor: pointer;
}
.ann-no-today input { accent-color: #8b1a2b; }
.ann-modal-ok {
  padding: 8px 22px; border-radius: 20px;
  background: #722f37; border: none; color: #fff;
  font-size: 0.88rem; font-weight: 600; cursor: pointer;
  transition: background .2s;
}
.ann-modal-ok:hover { background: #9b3a45; }

/* ─── 公告動畫 ────────────────────────────────────────────────────────────── */
.ann-fade-enter-active, .ann-fade-leave-active { transition: opacity .3s, transform .3s; }
.ann-fade-enter-from  { opacity: 0; transform: translateY(-6px); }
.ann-fade-leave-to    { opacity: 0; transform: translateY(-6px); }

/* ─── 基礎 ─────────────────────────────────────────────────────────────────── */
.platform-home {
  min-height: 100vh;
  font-family: 'Segoe UI', 'PingFang TC', 'Noto Sans TC', sans-serif;
  background: #0e0406;
  color: #f5f0e8;
}

/* ─── 導覽列 ──────────────────────────────────────────────────────────────── */
.top-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(14, 4, 6, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
@media (min-width: 641px) { .nav-inner { padding-right: 150px; } }
.nav-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.logo-icon { font-size: 1.6rem; }
.logo-icon-img { width: 36px; height: 36px; object-fit: contain; border-radius: 50%; flex-shrink: 0; }
.logo-title { color: #d4af37; font-size: 1rem; font-weight: 700; line-height: 1.2; }
.logo-sub { color: #a89060; font-size: 0.7rem; }
.nav-actions { display: flex; align-items: center; gap: 10px; }
.nav-greeting { color: #d4af37; font-size: 0.85rem; margin-right: 4px; }
.btn-nav {
  padding: 7px 16px;
  border-radius: 20px;
  border: 1px solid rgba(255,255,255,0.25);
  background: transparent;
  color: #e8dcc8;
  font-size: 0.82rem;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  white-space: nowrap;
  transition: all .2s;
}
.btn-nav:hover { border-color: #d4af37; color: #d4af37; }
.btn-nav.primary { background: #722f37; border-color: #722f37; color: #fff; }
.btn-nav.primary:hover { background: #8b3a43; }
.btn-nav.ghost { background: transparent; border-color: rgba(255,255,255,0.15); color: #9a8878; }
.btn-nav.admin-nav-btn { background: transparent; border-color: #c9a84c; color: #c9a84c; }
.btn-nav.admin-nav-btn:hover { background: #c9a84c; color: #1a0a00; }

/* ─── 導覽列 RWD ─────────────────────────────────────────────────────────── */
/* 手機版預設隱藏桌面導覽，顯示手機導覽 */
.nav-desktop { display: flex; }
.nav-mobile  { display: none; align-items: center; gap: 8px; }

/* 漢堡按鈕 */
.nav-hamburger {
  width: 36px; height: 36px;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 5px;
  background: transparent;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 8px;
  cursor: pointer;
  padding: 0;
  transition: border-color .2s;
  flex-shrink: 0;
}
.nav-hamburger span {
  display: block;
  width: 18px; height: 2px;
  background: #e8dcc8;
  border-radius: 2px;
  transition: all .25s;
  transform-origin: center;
}
.nav-hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav-hamburger.active span:nth-child(2) { opacity: 0; }
.nav-hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.nav-hamburger:hover { border-color: #d4af37; }

.btn-mobile-cta { padding: 6px 12px; font-size: 0.78rem; }
.btn-mobile-login { padding: 6px 10px; font-size: 0.78rem; }

/* 手機下拉選單 — fixed 定位于手機 nav 正下方 */
.nav-mobile-dropdown {
  position: fixed;
  top: 52px; /* 手機 nav 高度 */
  left: 0;
  right: 0;
  z-index: 999;
  background: rgba(10, 3, 5, 0.97);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 8px 24px rgba(0,0,0,0.5);
}
.nmd-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 8px 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.nmd-user {
  color: #d4af37;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 8px 12px 6px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  margin-bottom: 4px;
}
.nmd-item {
  display: block;
  width: 100%;
  text-align: left;
  padding: 11px 12px;
  font-size: 0.88rem;
  color: #e8dcc8;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  transition: background .15s;
}
.nmd-item:hover, .nmd-item:active { background: rgba(255,255,255,0.06); color: #d4af37; }
.nmd-item.nmd-primary { color: #fff; font-weight: 600; }
.nmd-item.nmd-logout { color: #9a8878; }
/* 下拉動畫 */
.nmd-enter-active, .nmd-leave-active { transition: opacity .18s, transform .18s; }
.nmd-enter-from, .nmd-leave-to { opacity: 0; transform: translateY(-6px); }

@media (max-width: 640px) {
  .nav-desktop { display: none; }
  .nav-mobile  { display: flex; }
  .nav-inner { height: 52px; padding: 0 68px 0 14px; }
  .logo-icon { font-size: 1.3rem; }
  .logo-icon-img { width: 28px; height: 28px; }
  .logo-title { font-size: 0.88rem; }
  .logo-sub { display: none; }
}

/* ─── Hero ────────────────────────────────────────────────────────────────── */
.hero {
  position: relative;
  min-height: 78vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: linear-gradient(135deg, #1a0409 0%, #2d0a11 40%, #0e0406 100%);
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 60%, rgba(114,47,55,0.3) 0%, transparent 70%);
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
.hero-content {
  position: relative;
  z-index: 2;
  max-width: 720px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 36px 24px;
}
.hero-tag {
  display: inline-block;
  background: rgba(212,175,55,0.15);
  border: 1px solid rgba(212,175,55,0.4);
  color: #d4af37;
  padding: 6px 18px;
  border-radius: 20px;
  font-size: 0.8rem;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
}
.hero-title {
  font-size: clamp(2.4rem, 6vw, 3.8rem);
  font-weight: 800;
  margin: 0 0 20px;
  line-height: 1.15;
  color: #f5f0e8;
}
.hero-title .accent { color: #d4af37; }
.hero-desc {
  font-size: 1.1rem;
  color: #c0a888;
  line-height: 1.7;
  margin-bottom: 36px;
}
.hero-cta { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 48px; }
.cta-primary {
  padding: 14px 32px;
  background: linear-gradient(135deg, #722f37, #9b3a45);
  border: none;
  border-radius: 30px;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 24px rgba(114,47,55,0.5);
  transition: transform .2s, box-shadow .2s;
}
.cta-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(114,47,55,0.6); }
.cta-secondary {
  padding: 14px 28px;
  background: transparent;
  border: 1.5px solid rgba(212,175,55,0.5);
  border-radius: 30px;
  color: #d4af37;
  font-size: 1rem;
  cursor: pointer;
  transition: all .2s;
.course-card.chile { border-color: rgba(164,52,58,0.4); background: rgba(164,52,58,0.05); }
}
.cta-secondary:hover { background: rgba(212,175,55,0.08); }
.cta-tertiary {
  padding: 14px 28px;
  background: transparent;
  border: 1.5px solid rgba(255,255,255,0.15);
  border-radius: 30px;
  color: #9a8878;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all .2s;
}
.cta-tertiary:hover { border-color: rgba(255,255,255,0.3); color: #c0b098; }
/* 未登入 Guest CTA */
.guest-cta { flex-direction: column; align-items: center; gap: 0; }
.region-badges { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 28px; }
.rb {
  padding: 6px 14px;
  background: rgba(212,175,55,0.1);
  border: 1px solid rgba(212,175,55,0.25);
  border-radius: 20px;
  font-size: 0.82rem;
  color: #d4af37;
  transition: background .2s;
}
.cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 16px; }
.cta-trust { font-size: 0.78rem; color: #6a5848; margin: 0; letter-spacing: 0.3px; }
/* 已登入課程入口 */
.logged-in-cta { flex-direction: column; align-items: center; gap: 0; }
.course-entry-title { color: #d4af37; font-size: 1rem; margin-bottom: 20px; }
.course-entry-groups { display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 680px; }
.ceg-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: center; }
.ceg-label { font-size: 0.75rem; color: #9a8878; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 4px 10px; white-space: nowrap; }
.cta-course {
  padding: 12px 24px;
  border-radius: 30px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s, box-shadow .2s;
  border: none;
}
.bordeaux-btn {
  background: linear-gradient(135deg, #722f37, #9b3a45);
  color: #fff;
  box-shadow: 0 4px 20px rgba(114,47,55,0.5);
}
.bordeaux-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(114,47,55,0.6); }
.bourgogne-btn {
  background: linear-gradient(135deg, #4a1e5e, #6b2d8b);
  color: #fff;
  box-shadow: 0 4px 20px rgba(74,30,94,0.5);
}
.bourgogne-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(74,30,94,0.6); }
.italy-btn {
  background: linear-gradient(135deg, #7a2020, #a33030);
  color: #fff;
  box-shadow: 0 4px 20px rgba(122,32,32,0.5);
}
.italy-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(122,32,32,0.6); }
.spain-btn {
  background: linear-gradient(135deg, #c0392b, #e74c3c);
  color: #fff;
  box-shadow: 0 4px 20px rgba(192,57,43,0.5);
}
.spain-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(192,57,43,0.65); }
.spain-cta {
  background: linear-gradient(135deg, #c0392b, #e74c3c) !important;
}
.germany-btn {
  background: linear-gradient(135deg, #2c3e50, #3d5a80);
  color: #fff;
  box-shadow: 0 4px 20px rgba(44,62,80,0.5);
}
.germany-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(44,62,80,0.65); }
.hero-stats { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; }
.stat-item { text-align: center; padding: 0 12px; }
.stat-num { display: block; font-size: 2rem; font-weight: 800; color: #d4af37; line-height: 1; }
.stat-label { font-size: 0.75rem; color: #9a8878; margin-top: 4px; }
.stat-div { width: 1px; height: 36px; background: rgba(255,255,255,0.15); }
@media (max-width: 640px) {
  .hero-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 20px 0; max-width: 340px; margin: 0 auto; }
  .stat-div { display: none; }
  .stat-item { padding: 0 8px; }
  .stat-item:nth-child(4n+1) { border-right: 1px solid rgba(255,255,255,0.15); }
  .stat-num { font-size: 1.7rem; }
}

/* ─── Sections ────────────────────────────────────────────────────────────── */
.section-inner { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-header h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); color: #f5f0e8; margin: 0 0 12px; }
.section-header p { color: #9a8878; font-size: 1rem; }

/* ─── 課程區 ──────────────────────────────────────────────────────────────── */
.courses-section { padding: 72px 0; background: #120508; }

/* ─── 產區分組 ────────────────────────────────────────────────────────────── */
.region-group { margin-bottom: 44px; }
.region-group:last-child { margin-bottom: 0; }
.region-group-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.12);
}
.rg-icon { font-size: 1.4rem; line-height: 1; }
.rg-name { font-size: 1.15rem; font-weight: 700; color: #fff; letter-spacing: 0.06em; }
.rg-en   { font-size: 0.85rem; color: #9a8878; font-style: italic; }

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 340px));
  justify-content: center;
  gap: 24px;
  align-items: stretch;
}
@media (max-width: 600px) { .courses-grid { grid-template-columns: minmax(0, 1fr); max-width: 460px; margin: 0 auto; } }


/* ─── 課程卡片 ────────────────────────────────────────────────────────────── */
.course-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 22px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, box-shadow 0.2s;
}
.course-card:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(0,0,0,0.35); }
.course-card > .card-hero { flex: 1; }
.course-card > .card-status { align-self: flex-start; }
.course-card > .card-pricing-cta, .course-card > .card-enter-cta { margin-top: auto; }
.course-card.bordeaux { border-color: rgba(212,175,55,0.3); background: rgba(212,175,55,0.04); }
.course-card.bourgogne { border-color: rgba(107,45,139,0.4); background: rgba(107,45,139,0.05); }
.course-card.spain { border-color: rgba(192,57,43,0.4); background: rgba(192,57,43,0.05); }
.course-card.greece { border-color: rgba(13,94,175,0.4); background: rgba(13,94,175,0.05); }
.course-card.rhone { border-color: rgba(122,46,92,0.4); background: rgba(122,46,92,0.05); }
.course-card.champagne { border-color: rgba(168,128,28,0.4); background: rgba(168,128,28,0.05); }
.course-card.languedoc { border-color: rgba(156,74,26,0.4); background: rgba(156,74,26,0.05); }
.course-card.southwest { border-color: rgba(75,46,85,0.4); background: rgba(75,46,85,0.05); }
.course-card.brandy { border-color: rgba(138,75,20,0.4); background: rgba(138,75,20,0.05); }
.course-card.diploma { border-color: rgba(47,72,88,0.4); background: rgba(47,72,88,0.05); }
.course-card.morocco { border-color: rgba(193,39,45,0.4); background: rgba(193,39,45,0.05); }
.course-card.tunisia { border-color: rgba(181,18,27,0.4); background: rgba(181,18,27,0.05); }
.course-card.uruguay { border-color: rgba(31,95,168,0.4); background: rgba(31,95,168,0.05); }
.course-card.mexico { border-color: rgba(14,107,71,0.4); background: rgba(14,107,71,0.05); }
.course-card.sommelier { border-color: rgba(107,45,60,0.4); background: rgba(107,45,60,0.05); }
.course-card.provence { border-color: rgba(111,90,168,0.4); background: rgba(111,90,168,0.05); }
.course-card.canada { border-color: rgba(200,16,46,0.4); background: rgba(200,16,46,0.05); }
.course-card.usother { border-color: rgba(31,78,121,0.4); background: rgba(31,78,121,0.05); }
.course-card.argentina { border-color: rgba(106,44,94,0.4); background: rgba(106,44,94,0.05); }
.course-card.southafrica { border-color: rgba(194,87,26,0.4); background: rgba(194,87,26,0.05); }
.course-card.austria { border-color: rgba(179,32,46,0.4); background: rgba(179,32,46,0.05); }
/* 課程深度預覽 strip */
.course-preview-strip {
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(107,45,139,0.12);
  border: 1px solid rgba(107,45,139,0.25);
  border-radius: 10px;
  padding: 14px 16px;
  margin: 14px 0 10px;
  gap: 4px;
}
.cp-stat { display: flex; flex-direction: column; align-items: center; gap: 3px; flex: 1; }
.cp-num { font-size: 1.5rem; font-weight: 800; color: #c89ee0; line-height: 1; }
.cp-plus { font-size: 0.9rem; font-weight: 700; }
.cp-label { font-size: 0.62rem; color: #9a7ab0; text-align: center; line-height: 1.35; }
.cp-divider { width: 1px; height: 32px; background: rgba(107,45,139,0.3); flex-shrink: 0; }
.course-preview-features {
  display: flex; flex-wrap: wrap; gap: 6px;
  margin-bottom: 4px;
}
.cpf-item::before { content: "✓ "; font-weight: 700; }
.cpf-item {
  font-size: 0.68rem; color: #9a7ab0;
  background: rgba(107,45,139,0.08);
  border: 1px solid rgba(107,45,139,0.2);
  border-radius: 20px;
  padding: 3px 10px;
}
/* Chile card */
.chile-strip { background: rgba(164,52,58,0.07); border-color: rgba(164,52,58,0.22); }
.chile-strip .cp-num { color: #A4343A; font-size: 0.9rem; }
.chile-strip .cp-label { color: #5E1B20; }
.chile-strip .cp-divider { background: rgba(164,52,58,0.25); }
.chile-features .chile-tag { color: #A4343A; background: rgba(164,52,58,0.06); border-color: rgba(164,52,58,0.18); }
/* Italy strip */
.italy-strip { background: rgba(192,57,43,0.08); border-color: rgba(192,57,43,0.2); }
.italy-strip .cp-num { color: #e07060; }
.italy-strip .cp-label { color: #a07060; }
.italy-strip .cp-divider { background: rgba(192,57,43,0.25); }
.italy-features .italy-tag { color: #b05040; background: rgba(192,57,43,0.07); border-color: rgba(192,57,43,0.18); }
/* Spain strip */
.spain-strip { background: rgba(192,57,43,0.08); border-color: rgba(192,57,43,0.25); }
.spain-strip .cp-num { color: #e85c3a; }
.spain-strip .cp-label { color: #a06050; }
.spain-strip .cp-divider { background: rgba(192,57,43,0.28); }
.spain-features .spain-tag { color: #c0402a; background: rgba(192,57,43,0.07); border-color: rgba(192,57,43,0.2); }
/* Germany card */
.germany-strip { background: rgba(44,62,80,0.08); border-color: rgba(44,62,80,0.25); }
.germany-strip .cp-num { color: #2c3e50; font-size: 0.9rem; }
.germany-strip .cp-label { color: #4a6072; }
.germany-strip .cp-divider { background: rgba(44,62,80,0.28); }
.germany-features .germany-tag { color: #2c3e50; background: rgba(44,62,80,0.07); border-color: rgba(44,62,80,0.2); }
.germany-cta { background: linear-gradient(135deg, #2c3e50, #3d5a80) !important; }
/* Portugal card */
.portugal-strip { background: rgba(139,0,0,0.08); border-color: rgba(139,0,0,0.25); }
.portugal-strip .cp-num { color: #8B0000; font-size: 0.9rem; }
.portugal-strip .cp-label { color: #7a3a3a; }
.portugal-strip .cp-divider { background: rgba(139,0,0,0.28); }
.portugal-features .portugal-tag { color: #8B0000; background: rgba(139,0,0,0.07); border-color: rgba(139,0,0,0.2); }
.portugal-cta { background: linear-gradient(135deg, #8B0000, #b22222) !important; }
.portugal-btn {
  background: linear-gradient(135deg, #8B0000, #b22222);
  color: #fff;
  box-shadow: 0 4px 20px rgba(139,0,0,0.5);
}
.portugal-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(139,0,0,0.65); }
/* Australia card */
.australia-strip { background: rgba(0,39,78,0.07); border-color: rgba(0,39,78,0.2); }
.australia-strip .cp-num { color: #00274e; font-size: 0.9rem; }
.australia-strip .cp-label { color: #2c4a6e; }
.australia-strip .cp-divider { background: rgba(0,39,78,0.25); }
.australia-features .australia-tag { color: #00274e; background: rgba(0,39,78,0.06); border-color: rgba(0,39,78,0.18); }
.australia-cta { background: linear-gradient(135deg, #00274e, #1a4a8a) !important; }
.australia-btn {
  background: linear-gradient(135deg, #00274e, #c8a951);
  color: #fff;
  box-shadow: 0 4px 20px rgba(0,39,78,0.45);
}
.australia-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,39,78,0.6); }
/* New Zealand card */
.newzealand-strip { background: rgba(0,100,0,0.07); border-color: rgba(0,100,0,0.2); }
.newzealand-strip .cp-num { color: #006400; font-size: 0.9rem; }
.newzealand-strip .cp-label { color: #2a6a2a; }
.newzealand-strip .cp-divider { background: rgba(0,100,0,0.25); }
.newzealand-features .newzealand-tag { color: #006400; background: rgba(0,100,0,0.06); border-color: rgba(0,100,0,0.18); }
.newzealand-cta { background: linear-gradient(135deg, #006400, #004d00) !important; }
/* California card */
.california-strip { background: rgba(139,26,26,0.07); border-color: rgba(139,26,26,0.2); }
.california-strip .cp-num { color: #8B1A1A; font-size: 0.9rem; }
.california-strip .cp-label { color: #6b1414; }
.california-strip .cp-divider { background: rgba(139,26,26,0.25); }
.california-features .california-tag { color: #8B1A1A; background: rgba(139,26,26,0.06); border-color: rgba(139,26,26,0.18); }
.california-cta { background: linear-gradient(135deg, #8B1A1A, #5c0f0f) !important; }
.california-map-cta { background: linear-gradient(135deg, #c9a84c, #9e7a2e) !important; }
/* Loire */
.loire-strip { background: rgba(30,90,50,0.07); border-color: rgba(30,90,50,0.2); }
.loire-strip .cp-num { color: #1e5a32; font-size: 0.9rem; }
.loire-strip .cp-label { color: #1e5a32; }
.loire-strip .cp-divider { background: rgba(30,90,50,0.25); }
.loire-features .loire-tag { color: #1e5a32; background: rgba(30,90,50,0.06); border-color: rgba(30,90,50,0.18); }
.loire-btn {
  background: linear-gradient(135deg, #1e5a32 0%, #2d7a4a 100%);
  color: #fff;
  box-shadow: 0 4px 16px rgba(30,90,50,0.4);
}
.loire-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(30,90,50,0.6); }
/* Champagne card */
.champagne-strip { background: rgba(168,128,28,0.07); border-color: rgba(168,128,28,0.22); }
.champagne-strip .cp-num { color: #A8801C; font-size: 0.9rem; }
.champagne-strip .cp-label { color: #6B500F; }
.champagne-strip .cp-divider { background: rgba(168,128,28,0.25); }
.champagne-features .champagne-tag { color: #A8801C; background: rgba(168,128,28,0.06); border-color: rgba(168,128,28,0.18); }
/* Languedoc card */
.languedoc-strip { background: rgba(156,74,26,0.07); border-color: rgba(156,74,26,0.22); }
.languedoc-strip .cp-num { color: #9C4A1A; font-size: 0.9rem; }
.languedoc-strip .cp-label { color: #5C2A0E; }
.languedoc-strip .cp-divider { background: rgba(156,74,26,0.25); }
.languedoc-features .languedoc-tag { color: #9C4A1A; background: rgba(156,74,26,0.06); border-color: rgba(156,74,26,0.18); }
/* Brandy card */
/* Morocco card */
.morocco-strip { background: rgba(193,39,45,0.07); border-color: rgba(193,39,45,0.22); }
.morocco-strip .cp-num { color: #C1272D; font-size: 0.9rem; }
.morocco-strip .cp-label { color: #5A1014; }
.morocco-strip .cp-divider { background: rgba(193,39,45,0.25); }
.morocco-features .morocco-tag { color: #C1272D; background: rgba(193,39,45,0.06); border-color: rgba(193,39,45,0.25); }

/* Tunisia card */
.tunisia-strip { background: rgba(181,18,27,0.07); border-color: rgba(181,18,27,0.22); }
.tunisia-strip .cp-num { color: #B5121B; font-size: 0.9rem; }
.tunisia-strip .cp-label { color: #4E0A10; }
.tunisia-strip .cp-divider { background: rgba(181,18,27,0.25); }
.tunisia-features .tunisia-tag { color: #B5121B; background: rgba(181,18,27,0.06); border-color: rgba(181,18,27,0.25); }

/* Uruguay card */
.uruguay-strip { background: rgba(31,95,168,0.07); border-color: rgba(31,95,168,0.22); }
.uruguay-strip .cp-num { color: #1F5FA8; font-size: 0.9rem; }
.uruguay-strip .cp-label { color: #13294B; }
.uruguay-strip .cp-divider { background: rgba(31,95,168,0.25); }
.uruguay-features .uruguay-tag { color: #1F5FA8; background: rgba(31,95,168,0.06); border-color: rgba(31,95,168,0.25); }
/* Mexico card */
.mexico-strip { background: rgba(14,107,71,0.07); border-color: rgba(14,107,71,0.22); }
.mexico-strip .cp-num { color: #0E6B47; font-size: 0.9rem; }
.mexico-strip .cp-label { color: #08311F; }
.mexico-strip .cp-divider { background: rgba(14,107,71,0.25); }
.mexico-features .mexico-tag { color: #0E6B47; background: rgba(14,107,71,0.06); border-color: rgba(14,107,71,0.25); }

/* Sommelier card */
.sommelier-strip { background: rgba(107,45,60,0.07); border-color: rgba(107,45,60,0.22); }
.sommelier-strip .cp-num { color: #6B2D3C; font-size: 0.9rem; }
.sommelier-strip .cp-label { color: #3E1520; }
.sommelier-strip .cp-divider { background: rgba(107,45,60,0.25); }
.sommelier-features .sommelier-tag { color: #6B2D3C; background: rgba(107,45,60,0.06); border-color: rgba(107,45,60,0.18); }
/* Diploma card */
.diploma-strip { background: rgba(47,72,88,0.07); border-color: rgba(47,72,88,0.22); }
.diploma-strip .cp-num { color: #2F4858; font-size: 0.9rem; }
.diploma-strip .cp-label { color: #1B2B36; }
.diploma-strip .cp-divider { background: rgba(47,72,88,0.25); }
.diploma-features .diploma-tag { color: #2F4858; background: rgba(47,72,88,0.06); border-color: rgba(47,72,88,0.18); }
.brandy-strip { background: rgba(138,75,20,0.07); border-color: rgba(138,75,20,0.22); }
.brandy-strip .cp-num { color: #8A4B14; font-size: 0.9rem; }
.brandy-strip .cp-label { color: #4A2408; }
.brandy-strip .cp-divider { background: rgba(138,75,20,0.25); }
.brandy-features .brandy-tag { color: #8A4B14; background: rgba(138,75,20,0.06); border-color: rgba(138,75,20,0.18); }
/* Provence card */
.provence-strip { background: rgba(111,90,168,0.07); border-color: rgba(111,90,168,0.22); }
.provence-strip .cp-num { color: #6F5AA8; font-size: 0.9rem; }
.provence-strip .cp-label { color: #3E3166; }
.provence-strip .cp-divider { background: rgba(111,90,168,0.25); }
.provence-features .provence-tag { color: #6F5AA8; background: rgba(111,90,168,0.06); border-color: rgba(111,90,168,0.18); }
.canada-strip { background: rgba(200,16,46,0.07); border-color: rgba(200,16,46,0.22); }
.canada-strip .cp-num { color: #C8102E; font-size: 0.9rem; }
.canada-strip .cp-label { color: #7A0A1C; }
.canada-strip .cp-divider { background: rgba(200,16,46,0.25); }
.canada-features .canada-tag { color: #C8102E; background: rgba(200,16,46,0.06); border-color: rgba(200,16,46,0.18); }
/* Southwest card */
.southwest-strip { background: rgba(75,46,85,0.07); border-color: rgba(75,46,85,0.22); }
.southwest-strip .cp-num { color: #4B2E55; font-size: 0.9rem; }
.southwest-strip .cp-label { color: #2B1533; }
.southwest-strip .cp-divider { background: rgba(75,46,85,0.25); }
.southwest-features .southwest-tag { color: #4B2E55; background: rgba(75,46,85,0.06); border-color: rgba(75,46,85,0.18); }
/* UsOther card */
.usother-strip { background: rgba(31,78,121,0.07); border-color: rgba(31,78,121,0.22); }
.usother-strip .cp-num { color: #1F4E79; font-size: 0.9rem; }
.usother-strip .cp-label { color: #12304D; }
.usother-strip .cp-divider { background: rgba(31,78,121,0.25); }
.usother-features .usother-tag { color: #1F4E79; background: rgba(31,78,121,0.06); border-color: rgba(31,78,121,0.18); }
/* Argentina card */
.argentina-strip { background: rgba(106,44,94,0.07); border-color: rgba(106,44,94,0.22); }
.argentina-strip .cp-num { color: #6A2C5E; font-size: 0.9rem; }
.argentina-strip .cp-label { color: #3F1738; }
.argentina-strip .cp-divider { background: rgba(106,44,94,0.25); }
.argentina-features .argentina-tag { color: #6A2C5E; background: rgba(106,44,94,0.06); border-color: rgba(106,44,94,0.18); }
/* SouthAfrica card */
.southafrica-strip { background: rgba(194,87,26,0.07); border-color: rgba(194,87,26,0.22); }
.southafrica-strip .cp-num { color: #C2571A; font-size: 0.9rem; }
.southafrica-strip .cp-label { color: #7F3510; }
.southafrica-strip .cp-divider { background: rgba(194,87,26,0.25); }
.southafrica-features .southafrica-tag { color: #C2571A; background: rgba(194,87,26,0.06); border-color: rgba(194,87,26,0.18); }
/* Austria card */
.austria-strip { background: rgba(179,32,46,0.07); border-color: rgba(179,32,46,0.22); }
.austria-strip .cp-num { color: #B3202E; font-size: 0.9rem; }
.austria-strip .cp-label { color: #7A1520; }
.austria-strip .cp-divider { background: rgba(179,32,46,0.25); }
.austria-features .austria-tag { color: #B3202E; background: rgba(179,32,46,0.06); border-color: rgba(179,32,46,0.18); }

/* Greece card */
.greece-strip { background: rgba(13,94,175,0.07); border-color: rgba(13,94,175,0.22); }
.greece-strip .cp-num { color: #0D5EAF; font-size: 0.9rem; }
.greece-strip .cp-label { color: #073a73; }
.greece-strip .cp-divider { background: rgba(13,94,175,0.25); }
.greece-features .greece-tag { color: #0D5EAF; background: rgba(13,94,175,0.06); border-color: rgba(13,94,175,0.18); }
/* Rhône card */
.rhone-strip { background: rgba(122,46,92,0.07); border-color: rgba(122,46,92,0.22); }
.rhone-strip .cp-num { color: #7A2E5C; font-size: 0.9rem; }
.rhone-strip .cp-label { color: #4A1738; }
.rhone-strip .cp-divider { background: rgba(122,46,92,0.25); }
.rhone-features .rhone-tag { color: #7A2E5C; background: rgba(122,46,92,0.06); border-color: rgba(122,46,92,0.18); }

/* Hungary card */
.hungary-strip { background: rgba(206,41,57,0.07); border-color: rgba(206,41,57,0.22); }
.hungary-strip .cp-num { color: #ce2939; font-size: 0.9rem; }
.hungary-strip .cp-label { color: #8a1c28; }
.hungary-strip .cp-divider { background: rgba(206,41,57,0.25); }
.hungary-features .hungary-tag { color: #ce2939; background: rgba(206,41,57,0.06); border-color: rgba(206,41,57,0.18); }
.newzealand-btn {
  background: linear-gradient(135deg, #006400, #4caf50);
  color: #fff;
  box-shadow: 0 4px 20px rgba(0,100,0,0.45);
}
.newzealand-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,100,0,0.6); }
.california-btn {
  background: linear-gradient(135deg, #7B1A1A, #e74c3c);
  color: #fff;
  box-shadow: 0 4px 20px rgba(123,26,26,0.45);
}
.california-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(231,76,60,0.6); }
.switzerland-strip { background: rgba(179,32,46,0.07); border-color: rgba(179,32,46,0.22); }
.switzerland-strip .cp-num { color: #B3202E; font-size: 0.9rem; }
.switzerland-strip .cp-label { color: #7d1621; }
.switzerland-strip .cp-divider { background: rgba(179,32,46,0.25); }
.switzerland-features .switzerland-tag { color: #B3202E; background: rgba(179,32,46,0.06); border-color: rgba(179,32,46,0.18); }
.georgia-strip { background: rgba(166,75,42,0.07); border-color: rgba(166,75,42,0.22); }
.georgia-strip .cp-num { color: #A64B2A; font-size: 0.9rem; }
.georgia-strip .cp-label { color: #6E2E18; }
.georgia-strip .cp-divider { background: rgba(166,75,42,0.25); }
.georgia-features .georgia-tag { color: #A64B2A; background: rgba(166,75,42,0.06); border-color: rgba(166,75,42,0.18); }
.easterneurope-strip { background: rgba(95,107,74,0.07); border-color: rgba(95,107,74,0.22); }
.easterneurope-strip .cp-num { color: #5F6B4A; font-size: 0.9rem; }
.easterneurope-strip .cp-label { color: #38422B; }
.easterneurope-strip .cp-divider { background: rgba(95,107,74,0.25); }
.easterneurope-features .easterneurope-tag { color: #5F6B4A; background: rgba(95,107,74,0.06); border-color: rgba(95,107,74,0.18); }
.turkey-strip { background: rgba(176,58,46,0.06); border-color: rgba(176,58,46,0.2); }
.turkey-strip .cp-num { color: #B03A2E; font-size: 0.9rem; }
.turkey-strip .cp-label { color: #6B2018; }
.turkey-strip .cp-divider { background: rgba(176,58,46,0.25); }
.turkey-features .turkey-tag { color: #B03A2E; background: rgba(176,58,46,0.06); border-color: rgba(176,58,46,0.18); }
.hungary-btn {
  background: linear-gradient(135deg, #2e7d32, #1b5e20);
  color: #fff;
  box-shadow: 0 4px 20px rgba(46,125,50,0.45);
}
.hungary-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(46,125,50,0.65); }
/* tier tagline */
.tier-tagline {
  font-size: 0.68rem; color: #7a6060;
  margin: 2px 0 10px;
  font-style: italic;
}
.card-actions { display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap; }
.card-cta {
  flex: 1;
  padding: 12px 20px;
  background: linear-gradient(135deg, #4a1e5e, #6b2d8b);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity .2s, transform .2s;
}
.card-cta:hover { opacity: .85; transform: translateY(-1px); }
.card-info-btn {
  padding: 12px 16px;
  background: rgba(255,255,255,0.06);
  color: #9a8878;
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 10px;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background .2s;
}
.card-info-btn:hover { background: rgba(255,255,255,0.12); }
.card-status {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.72rem;
  font-weight: 600;
  margin-bottom: 20px;
}
.card-status.available { background: rgba(34,197,94,0.15); color: #4ade80; border: 1px solid rgba(34,197,94,0.3); }
.card-status.active { background: rgba(34,197,94,0.15); color: #4ade80; border: 1px solid rgba(34,197,94,0.3); }
.card-status.soon { background: rgba(251,191,36,0.1); color: #fbbf24; border: 1px solid rgba(251,191,36,0.3); }
.card-status.planning { background: rgba(107,114,128,0.15); color: #9ca3af; border: 1px solid rgba(107,114,128,0.3); }
.planning-body { text-align: center; padding: 24px 16px; color: #9a8878; font-size: 0.9rem; line-height: 1.6; }
.planning-body p { margin: 0 0 16px; }
/* ── Bordeaux card pricing CTA ──────────────────────────────────────── */
.card-pricing-cta { padding: 20px 0 8px; }
.cpc-hint { font-size: 0.78rem; color: #8a7860; line-height: 1.6; margin-bottom: 14px; text-align: center; }
.cpc-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
.cpc-btn-free {
  padding: 11px 24px;
  border-radius: 22px;
  border: 1px solid rgba(255,255,255,0.15);
  background: rgba(255,255,255,0.07);
  color: #d0c8b8;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all .2s;
}
.cpc-btn-free:hover { background: rgba(255,255,255,0.13); }
.cpc-btn-plan {
  padding: 11px 24px;
  border-radius: 22px;
  border: 1.5px solid rgba(212,175,55,0.5);
  background: linear-gradient(135deg, rgba(212,175,55,0.1), rgba(212,175,55,0.05));
  color: #d4af37;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all .2s;
}
.cpc-btn-plan:hover { background: rgba(212,175,55,0.18); transform: translateY(-1px); }
.planning-cta { color: #6b7280; font-size: 0.85rem; font-style: italic; }
.card-enter-cta { margin-top: 16px; display: flex; justify-content: flex-end; }
.btn-enter-course {
  padding: 9px 22px;
  border-radius: 20px;
  border: 1.5px solid rgba(212,175,55,0.55);
  background: linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.06));
  color: #d4af37;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  letter-spacing: 0.02em;
}
.btn-enter-course:hover { background: rgba(212,175,55,0.22); transform: translateY(-1px); box-shadow: 0 4px 14px rgba(212,175,55,0.18); }
.card-hero { margin-bottom: 20px; }
.card-icon { font-size: 2.4rem; margin-bottom: 8px; }
.card-region { color: #9a8878; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px; }
.card-title { font-size: 1.5rem; font-weight: 700; color: #f5f0e8; margin: 0 0 10px; }
.card-desc { color: #9a8878; font-size: 0.88rem; line-height: 1.6; }
.course-includes { margin-bottom: 24px; padding: 14px; background: rgba(0,0,0,0.2); border-radius: 10px; }
.include-item { font-size: 0.8rem; color: #c0a888; margin-bottom: 5px; display: flex; align-items: flex-start; gap: 6px; }
.ii-dot { color: #d4af37; font-size: 0.6rem; margin-top: 3px; flex-shrink: 0; }

/* ─── Tier Grid ───────────────────────────────────────────────────────────── */
.tier-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
@media (max-width: 640px) { .tier-grid { grid-template-columns: 1fr; } }

.tier-card {
  background: rgba(0,0,0,0.3);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  padding: 16px;
  position: relative;
  display: flex;
  flex-direction: column;
}
.tier-card.popular { border-color: #d4af37; background: rgba(212,175,55,0.06); }
.popular-tag {
  background: #d4af37;
  color: #0e0406;
  font-size: 0.62rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 8px;
  margin-bottom: 8px;
  display: inline-block;
}
.tier-name { font-size: 0.82rem; font-weight: 600; color: #e8dcc8; margin-bottom: 6px; }
.tier-price { font-size: 1.3rem; font-weight: 800; color: #d4af37; margin-bottom: 12px; }
.tier-list { list-style: none; padding: 0; margin: 0 0 16px; flex: 1; }
.tier-list li { font-size: 0.72rem; padding: 3px 0; display: flex; align-items: flex-start; gap: 5px; }
.tier-list li.ok { color: #a0c878; }
.tier-list li.ok::before { content: '✓'; color: #4ade80; font-weight: 700; }
.tier-list li.no { color: #5a4a4a; }
.tier-list li.no::before { content: '✗'; color: #5a4a4a; }
.tier-btn {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: none;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity .2s;
  margin-top: auto;
}
.tier-btn:hover { opacity: .85; }
.free-btn { background: rgba(255,255,255,0.1); color: #e8dcc8; border: 1px solid rgba(255,255,255,0.2); }
.basic-btn { background: linear-gradient(135deg, #722f37, #9b3a45); color: #fff; }
.premium-btn { background: linear-gradient(135deg, #4a2c6e, #6b3fa0); color: #e8d5ff; }

/* ─── Coming Soon ─────────────────────────────────────────────────────────── */
.coming-soon { opacity: 0.7; }
.coming-soon-overlay {
  margin-top: 24px;
  background: rgba(0,0,0,0.4);
  border: 1px dashed rgba(255,255,255,0.15);
  border-radius: 12px;
  padding: 32px 20px;
  text-align: center;
}
.cs-icon { font-size: 2rem; margin-bottom: 8px; }
.cs-title { color: #e8dcc8; font-weight: 600; margin-bottom: 4px; }
.cs-desc { color: #7a6858; font-size: 0.82rem; margin-bottom: 16px; }
.cs-notify {
  background: rgba(212,175,55,0.12);
  border: 1px solid rgba(212,175,55,0.3);
  color: #d4af37;
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all .2s;
}
.cs-notify:hover { background: rgba(212,175,55,0.2); }

/* ─── Features ────────────────────────────────────────────────────────────── */
.features-section { padding: 80px 0; background: #0e0406; }
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
@media (max-width: 768px) { .features-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .features-grid { grid-template-columns: 1fr; } }
.feature-item {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 12px;
  padding: 24px;
}
.fi-icon { font-size: 2rem; margin-bottom: 12px; }
.feature-item h4 { color: #f5f0e8; font-size: 1rem; margin: 0 0 8px; }
.feature-item p { color: #7a6858; font-size: 0.85rem; line-height: 1.6; margin: 0; }

/* ─── FAQ ─────────────────────────────────────────────────────────────────── */
.faq-section { padding: 80px 0; background: #120508; }
.faq-list { max-width: 700px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; }
.faq-item {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px;
  padding: 16px 20px;
  cursor: pointer;
  transition: border-color .2s;
}
.faq-item:hover { border-color: rgba(212,175,55,0.3); }
.faq-q { display: flex; justify-content: space-between; align-items: center; color: #e8dcc8; font-size: 0.92rem; }
.faq-arrow { color: #7a6858; transition: transform .25s; }
.faq-arrow.open { transform: rotate(180deg); }
.faq-a { color: #9a8878; font-size: 0.85rem; line-height: 1.7; margin-top: 10px; }

/* ─── Footer ──────────────────────────────────────────────────────────────── */
.site-footer { background: #080204; border-top: 1px solid rgba(255,255,255,0.07); padding: 36px 0; }
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
.footer-logo { display: flex; align-items: center; gap: 10px; font-size: 1.4rem; }
.fl-title { color: #9a8878; font-size: 0.85rem; font-weight: 600; }
.fl-copy { color: #4a3a3a; font-size: 0.72rem; }
.footer-links { display: flex; gap: 20px; }
.footer-links a { color: #6a5858; font-size: 0.82rem; text-decoration: none; transition: color .2s; }
.footer-links a:hover { color: #d4af37; }

/* ─── Checkout Overlay ────────────────────────────────────────────────────── */
.checkout-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.8);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}
.checkout-box {
  background: #1a0409;
  border: 1px solid rgba(212,175,55,0.3);
  border-radius: 16px;
  padding: 48px;
  text-align: center;
  color: #e8dcc8;
}
.co-spinner {
  width: 48px;
  height: 48px;
  border: 3px solid rgba(212,175,55,0.2);
  border-top-color: #d4af37;
  border-radius: 50%;
  animation: spin .8s linear infinite;
  margin: 0 auto 20px;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── 課程說明按鈕 ──────────────────────────────────────────── */
.course-detail-btn {
  margin-top: 12px;
  padding: 8px 20px;
  background: rgba(212,175,55,0.12);
  border: 1.5px solid rgba(212,175,55,0.4);
  border-radius: 20px;
  color: #d4af37;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.course-detail-btn:hover { background: rgba(212,175,55,0.22); transform: translateY(-1px); }

/* ── 課程說明 Modal ──────────────────────────────────────────── */
.cm-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.75);
  z-index: 9000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 24px 16px;
  overflow-y: auto;
}
.cm-modal {
  position: relative;
  background: #fff;
  border-radius: 20px;
  max-width: 860px;
  width: 100%;
  padding: 40px;
  color: #1a1a1a;
  box-shadow: 0 24px 80px rgba(0,0,0,0.4);
}
.cm-close {
  position: absolute;
  top: 16px;
  right: 20px;
  background: none;
  border: none;
  font-size: 1.3rem;
  cursor: pointer;
  color: #888;
  line-height: 1;
}
.cm-close:hover { color: #333; }
.cm-header { text-align: center; margin-bottom: 32px; }
.cm-icon { font-size: 3rem; margin-bottom: 8px; }
.cm-title { font-size: 1.6rem; font-weight: 800; color: #2c1810; margin: 0 0 8px; }
.cm-sub { color: #6b5a45; font-size: 0.95rem; margin: 0; }
.cm-section { margin-bottom: 32px; }
.cm-sec-title { font-size: 1.05rem; font-weight: 700; color: #722f37; margin: 0 0 16px; padding-bottom: 8px; border-bottom: 2px solid #f0e8d8; }

/* 四個等級卡片 */
.cm-levels-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.cm-levels-grid-3 { grid-template-columns: repeat(3, 1fr); }
.cm-level { background: #faf7f2; border-radius: 12px; padding: 16px; border: 1px solid #e8e0d4; }
.cm-lv-badge { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 0.72rem; font-weight: 700; background: #722f37; color: #fff; margin-bottom: 6px; }
.cm-lv-badge.lv2 { background: #3b5998; }
.cm-lv-badge.lv3 { background: #1a6b3c; }
.cm-lv-badge.lv4 { background: #7c4f00; }
.cm-lv-name { font-weight: 700; font-size: 0.9rem; color: #2c1810; margin-bottom: 8px; }
.cm-lv-list { margin: 0; padding-left: 14px; font-size: 0.8rem; color: #5a4a3a; line-height: 1.8; }

/* 學習工具格 */
.cm-tools-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.cm-tool { display: flex; flex-direction: column; background: #faf7f2; border-radius: 10px; padding: 14px; border: 1px solid #e8e0d4; gap: 4px; }
.ct-icon { font-size: 1.5rem; }
.ct-name { font-weight: 700; font-size: 0.88rem; color: #2c1810; }
.ct-desc { font-size: 0.78rem; color: #7a6a5a; line-height: 1.5; }

/* 比較表 */
.cm-compare-table { border-radius: 12px; overflow: hidden; border: 1px solid #e8e0d4; }
.cm-compare-header { display: grid; grid-template-columns: 2fr 1.2fr 1.2fr; background: #2c1810; color: #fff; }
.cm-compare-row { display: grid; grid-template-columns: 2fr 1.2fr 1.2fr; border-bottom: 1px solid #f0e8d8; }
.cm-compare-row:last-child { border-bottom: none; }
.cm-compare-row:nth-child(even) { background: #faf7f2; }
.cc-col { padding: 10px 14px; font-size: 0.82rem; display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.cm-compare-header .cc-col { font-weight: 700; font-size: 0.8rem; flex-direction: column; align-items: center; text-align: center; padding: 14px 8px; }
.popular-col { background: rgba(212,175,55,0.25) !important; }
.cc-price { font-size: 0.72rem; opacity: 0.85; font-weight: 400; margin-top: 2px; }
.feature-col { font-weight: 500; color: #3c2a1a; }
.cc-yes { color: #1a6b3c; font-weight: 700; font-size: 1rem; }
.cc-no  { color: #c0392b; font-size: 1rem; }
.cc-note { font-size: 0.72rem; color: #8a7a6a; }

/* CTA */
.cm-cta { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 8px; padding-top: 24px; border-top: 2px solid #f0e8d8; }
.cm-btn { padding: 12px 24px; border-radius: 24px; font-size: 0.9rem; font-weight: 700; cursor: pointer; border: none; transition: all 0.2s; }
.cm-btn.free { background: #f0f0f0; color: #555; }
.cm-btn.free:hover { background: #e0e0e0; }
.cm-btn.basic { background: linear-gradient(135deg, #722f37, #9b4d57); color: #fff; }
.cm-btn.basic:hover { opacity: 0.9; transform: translateY(-1px); }
.cm-btn.premium { background: linear-gradient(135deg, #7c4f00, #d4af37); color: #fff; }
.cm-btn.premium:hover { opacity: 0.9; transform: translateY(-1px); }

@media (max-width: 700px) {
  .cm-modal { padding: 24px 16px; }
  .cm-levels-grid { grid-template-columns: repeat(2, 1fr); }
  .cm-tools-grid { grid-template-columns: repeat(2, 1fr); }
  .cm-compare-header, .cm-compare-row { grid-template-columns: 1.5fr 1fr 1fr; }
  .cc-col { font-size: 0.72rem; padding: 8px 6px; }
}

.cwm-list { margin-top: 18px; }
.cwm-list > summary { cursor: pointer; text-align: center; padding: 10px; font-size: .95rem; opacity: .85; list-style: none; }
.cwm-list > summary::-webkit-details-marker { display: none; }
.cwm-list[open] > summary { margin-bottom: 18px; }
.hero-map { contain: inline-size; overflow-x: hidden; width: 100%; max-width: 980px; min-width: 0; margin: 8px auto 0; text-align: left; white-space: normal; box-sizing: border-box; }
</style>

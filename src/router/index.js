import { createRouter, createWebHistory } from 'vue-router'
import { authState, authInitPromise, authActions } from '../stores/authStore.js'
import { getCourseAccess } from '../lib/purchaseService.js'

// ============================================================
//  訂閱層級功能對照表 (Tier Access Map)
// ============================================================
//  免費 (free)  — 只要註冊即可
//    ✅ 登入、設定
//    ✅ Level 1 課程（永久免費體驗）
//    ✅ 地圖探索 (限 Regional AOC + LeftBank-Medoc AOC 兩個群組)
//    ❌ Level 2~4 課程（需訂閱；例外由優惠碼發放的試用期）
//    ❌ 地圖進階圖層：等高線、地質土壤、氣候熱力
//    ❌ 地圖內「顯示知名酒莊」功能
//    ❌ 互動練習中心 (GameHub)
//    ❌ 品飲筆記本 (TastingNotebook)
//
//  初階付費 (basic) — 訂閱單一產區即完整解鎖該產區
//    ✅ Level 1~4 課程 (全部)
//    ✅ 探索地圖 (全部 AOC 群組)
//    ✅ 地圖進階圖層：等高線、地質土壤、氣候熱力
//    ✅ 地圖內「顯示知名酒莊」功能
//    ✅ 互動練習中心 (全部 4 種互動遊戲)
//    ✅ 品飲筆記本 (TastingNotebook)
//    ❌ 其他產區課程（需另外訂閱，或購買全球產區通行證）
//
//  進階付費 (premium) — 保留給未來多產區/加值方案使用，目前無獨立販售管道
// ============================================================

const routes = [
  // ─── 平台首頁（公開，無需登入）────────────────────────────────────────────
  {
    path: '/',
    name: 'PlatformHome',
    component: () => import('../components/PlatformHome.vue'),
    meta: { public: true }
  },

  // ─── 波爾多課程主頁（原 '/' Home）──────────────────────────────────────────
  {
    path: '/bordeaux',
    name: 'Home',
    component: () => import('../components/bordeaux/LevelSelection.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '波爾多 · 侍酒師的筆記本' }
  },

  // ─── 布根地課程 ─────────────────────────────────────────────────────────────
  {
    path: '/bourgogne',
    name: 'Bourgogne',
    component: () => import('../components/bourgogne/BourgognePage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🍇 布根地 · 侍酒師的筆記本' }
  },

  // ─── 義大利課程 ─────────────────────────────────────────────────────────────
  {
    path: '/italy',
    name: 'Italy',
    component: () => import('../components/italy/ItalyPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🇮🇹 義大利 · 侍酒師的筆記本' }
  },

  // ─── 西班牙探索地圖 ─────────────────────────────────────────────────────────
  {
    path: '/spain',
    name: 'Spain',
    component: () => import('../components/spain/SpainPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🇪🇸 西班牙 · 侍酒師的筆記本' }
  },

  // ─── 德國探索地圖 ───────────────────────────────────────────────────────────
  {
    path: '/germany',
    name: 'Germany',
    component: () => import('../components/germany/GermanyPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🇩🇪 德國 · 侍酒師的筆記本' }
  },

  // ─── 葡萄牙探索地圖 ─────────────────────────────────────────────────────────
  {
    path: '/portugal',
    name: 'Portugal',
    component: () => import('../components/portugal/PortugalPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🇵🇹 葡萄牙 · 侍酒師的筆記本' }
  },

  // ─── 澳洲葡萄酒課程 ─────────────────────────────────────────────────────────
  {
    path: '/australia',
    name: 'Australia',
    component: () => import('../components/australia/AustraliaPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🦘 澳洲 · 侍酒師的筆記本' }
  },

  // ─── 紐西蘭葡萄酒課程 ───────────────────────────────────────────────────────
  {
    path: '/newzealand',
    name: 'NewZealand',
    component: () => import('../components/newzealand/NewZealandPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🥝 紐西蘭 · 侍酒師的筆記本' }
  },

  // ─── 阿爾薩斯葡萄酒課程 ─────────────────────────────────────────────────────
  {
    path: '/alsace',
    name: 'Alsace',
    component: () => import('../components/alsace/AlsacePage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🍇 阿爾薩斯 · 侍酒師的筆記本' }
  },

  // ─── 羅亞爾河谷探索地圖 ──────────────────────────────────────────────────────
  {
    path: '/loire',
    name: 'Loire',
    component: () => import('../components/loire/LoirePage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '� 羅亞爾河谷 · 侍酒師的筆記本' }
  },
  {
    path: '/loire/course',
    name: 'LoireCourse',
    component: () => import('../components/loire/LoireLearningSystem.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🌊 羅亞爾河谷葡萄酒課程 · 侍酒師的筆記本' }
  },

  // ─── 匈牙利葡萄酒產區地圖 ────────────────────────────────────────────────────
  {
    path: '/hungary',
    name: 'Hungary',
    component: () => import('../components/hungary/HungaryPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🇭🇺 匈牙利 · 侍酒師的筆記本' }
  },
  {
    path: '/hungary/course',
    redirect: '/hungary'
  },

  // ─── 希臘葡萄酒課程（框架版）──────────────────────────────────────────────────
  {
    path: '/greece',
    name: 'Greece',
    component: () => import('../components/greece/GreecePage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🇬🇷 希臘 · 侍酒師的筆記本' }
  },
  {
    path: '/greece/course',
    redirect: '/greece'
  },

  // ─── 全球氣泡酒專論（僅管理員、不販售）──────────────────────────────────────────
  {
    path: '/sparkling',
    name: 'Sparkling',
    component: () => import('../components/sparkling/SparklingPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🥂 全球氣泡酒專論 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },
  {
    path: '/sparkling/map',
    name: 'SparklingMap',
    component: () => import('../components/sparkling/SparklingMapPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🥂 全球氣泡酒地圖 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 全球強化酒專論（僅管理員、不販售）──────────────────────────────────────────
  {
    path: '/fortified',
    name: 'Fortified',
    component: () => import('../components/fortified/FortifiedPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🥃 全球強化酒專論 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  {
    path: '/fortified/map',
    name: 'FortifiedMap',
    component: () => import('../components/fortified/FortifiedMapPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🥃 全球強化酒地圖 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 葡萄酒生產 D1 專論（僅管理員、不販售）─────────────────────────────────────
  {
    path: '/d1',
    name: 'D1',
    component: () => import('../components/d1/D1Page.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🍇 葡萄酒生產 D1 專論 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 葡萄酒商業 D2 專論（僅管理員、不販售）─────────────────────────────────────
  {
    path: '/d2',
    name: 'D2',
    component: () => import('../components/d2/D2Page.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '💼 葡萄酒商業 D2 專論 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 瑞士葡萄酒課程（僅管理員、不販售）─────────────────────────────────────────
  {
    path: '/switzerland',
    name: 'Switzerland',
    component: () => import('../components/switzerland/SwissPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🏔️ 瑞士葡萄酒 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 喬治亞葡萄酒課程（僅管理員、不販售）─────────────────────────────────────────
  {
    path: '/georgia',
    name: 'Georgia',
    component: () => import('../components/georgia/GeorgiaPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🏺 喬治亞葡萄酒 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 東歐與巴爾幹葡萄酒課程（僅管理員、不販售）──────────────────────────────────
  {
    path: '/easterneurope',
    name: 'EasternEurope',
    component: () => import('../components/easterneurope/EasterEuropePage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🏔️ 東歐與巴爾幹葡萄酒 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 土耳其葡萄酒課程（僅管理員、不販售）──────────────────────────────────
  {
    path: '/turkey',
    name: 'Turkey',
    component: () => import('../components/turkey/TurkeyPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🇹🇷 土耳其葡萄酒 · 侍酒師的筆記本' } // 永久管理員專屬，不販售
  },

  // ─── 法國隆河葡萄酒課程（框架版，僅管理員可見）──────────────────────────────────
  {
    path: '/rhone',
    name: 'Rhone',
    component: () => import('../components/rhone/RhonePage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🇫🇷 隆河 · 侍酒師的筆記本' } // 公開時移除 requiresAdmin
  },
  {
    path: '/rhone/course',
    redirect: '/rhone'
  },

  // ─── 香檳課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/champagne',
    name: 'Champagne',
    component: () => import('../components/champagne/ChampagnePage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'champagne'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🥂 香檳 · 侍酒師的筆記本' }
  },
  {
    path: '/champagne/course',
    redirect: '/champagne'
  },

  // ─── 朗格多克—魯西永課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/languedoc',
    name: 'Languedoc',
    component: () => import('../components/languedoc/LanguedocPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'languedoc'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🌞 朗格多克—魯西永 · 侍酒師的筆記本' }
  },
  {
    path: '/languedoc/course',
    redirect: '/languedoc'
  },

  // ─── 西南產區課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/southwest',
    name: 'Southwest',
    component: () => import('../components/southwest/SouthwestPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'southwest'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🍇 西南產區 · 侍酒師的筆記本' }
  },
  {
    path: '/southwest/course',
    redirect: '/southwest'
  },

  // ─── 白蘭地課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/brandy',
    name: 'Brandy',
    component: () => import('../components/brandy/BrandyPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'brandy'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🥃 白蘭地 · 侍酒師的筆記本' }
  },
  {
    path: '/brandy/course',
    redirect: '/brandy'
  },

  // ─── Diploma 通論課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/diploma',
    name: 'Diploma',
    component: () => import('../components/diploma/DiplomaPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'diploma'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🎓 Diploma 通論 · 侍酒師的筆記本' }
  },
  {
    path: '/diploma/course',
    redirect: '/diploma'
  },

  // ─── 摩洛哥課程（僅管理員可見）─────────────────────────────
  {
    path: '/morocco',
    name: 'Morocco',
    component: () => import('../components/morocco/MoroccoPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'morocco'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🏜️ 摩洛哥 · 侍酒師的筆記本' }
  },
  {
    path: '/morocco/course',
    redirect: '/morocco'
  },
  // ─── 突尼西亞課程（僅管理員可見）─────────────────────────────
  {
    path: '/tunisia',
    name: 'Tunisia',
    component: () => import('../components/tunisia/TunisiaPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'tunisia'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🏛️ 突尼西亞 · 侍酒師的筆記本' }
  },
  {
    path: '/tunisia/course',
    redirect: '/tunisia'
  },
  // ─── 烏拉圭課程（僅管理員可見）─────────────────────────────
  {
    path: '/uruguay',
    name: 'Uruguay',
    component: () => import('../components/uruguay/UruguayPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'uruguay'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '☀️ 烏拉圭 · 侍酒師的筆記本' }
  },
  {
    path: '/uruguay/course',
    redirect: '/uruguay'
  },
  // ─── 侍酒師實務課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/sommelier',
    name: 'Sommelier',
    component: () => import('../components/sommelier/SommelierPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'sommelier'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🍷 侍酒師實務 · 侍酒師的筆記本' }
  },
  {
    path: '/sommelier/course',
    redirect: '/sommelier'
  },

  // ─── 雞尾酒課程（獨立課程，僅管理員可見）──────────────────────────────────────────
  {
    path: '/cocktails',
    name: 'Cocktails',
    component: () => import('../components/cocktails/CocktailsPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'cocktails'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🍸 雞尾酒 · 侍酒師的筆記本' }
  },
  {
    path: '/cocktails/course',
    redirect: '/cocktails'
  },

  // ─── 普羅旺斯與科西嘉課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/provence',
    name: 'Provence',
    component: () => import('../components/provence/ProvencePage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'provence'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🌿 普羅旺斯與科西嘉 · 侍酒師的筆記本' }
  },
  {
    path: '/provence/course',
    redirect: '/provence'
  },

  // ─── 加拿大課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/canada',
    name: 'Canada',
    component: () => import('../components/canada/CanadaPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'canada'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🍁 加拿大 · 侍酒師的筆記本' }
  },
  {
    path: '/canada/course',
    redirect: '/canada'
  },

  // ─── 美國其他產區課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/usother',
    name: 'UsOther',
    component: () => import('../components/usother/UsOtherPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'usother'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🇺🇸 美國其他產區 · 侍酒師的筆記本' }
  },
  {
    path: '/usother/course',
    redirect: '/usother'
  },

  // ─── 阿根廷課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/argentina',
    name: 'Argentina',
    component: () => import('../components/argentina/ArgentinaPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'argentina'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🇦🇷 阿根廷 · 侍酒師的筆記本' }
  },
  {
    path: '/argentina/course',
    redirect: '/argentina'
  },

  // ─── 智利課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/chile',
    name: 'Chile',
    component: () => import('../components/chile/ChilePage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'chile'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🇨🇱 智利 · 侍酒師的筆記本' }
  },
  {
    path: '/chile/course',
    redirect: '/chile'
  },

  // ─── 南非課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/southafrica',
    name: 'SouthAfrica',
    component: () => import('../components/southafrica/SouthAfricaPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'southafrica'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🌅 南非 · 侍酒師的筆記本' }
  },
  {
    path: '/southafrica/course',
    redirect: '/southafrica'
  },

  // ─── 奧地利課程（框架版，僅管理員可見）──────────────────────────────────────────
  {
    path: '/austria',
    name: 'Austria',
    component: () => import('../components/austria/AustriaPage.vue'),
    // 公開時移除 requiresAdmin（並從 PlatformHome 的 ADMIN_ONLY_COURSES 移除 'austria'）
    meta: { requiresAuth: true, requiresAdmin: true, minimumTier: 'free', title: '🏔️ 奧地利 · 侍酒師的筆記本' }
  },
  {
    path: '/austria/course',
    redirect: '/austria'
  },

  // ─── 加州 AVA 探索地圖 ───────────────────────────────────────────────────────
  {
    path: '/california',
    name: 'California',
    component: () => import('../components/california/CaliforniaPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '加州葡萄酒產區 · 侍酒師的筆記本' }
  },
  // ─── 加州葡萄酒課程 ──────────────────────────────────────────────────────────
  {
    path: '/california/course',
    name: 'CaliforniaCourse',
    component: () => import('../components/california/CaliforniaLearningSystem.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '加州葡萄酒課程 · 侍酒師的筆記本' }
  },

  // ─── 定價方案頁 ──────────────────────────────────────────────────────────────
  {
    path: '/pricing',
    name: 'Pricing',
    component: () => import('../components/PricingPage.vue'),
  },

  {
    path: '/checkout/cart',
    name: 'CheckoutCart',
    component: () => import('../components/CheckoutCartPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free' }
  },

  // ─── 使用者儀表板 ───────────────────────────────────────────────────────────
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../components/UserDashboard.vue'),
    meta: { requiresAuth: true, minimumTier: 'free' }
  },

  // ─── 付款結果頁（Stripe success_url 跳回）────────────────────────────────
  {
    path: '/payment/result',
    name: 'PaymentResult',
    component: () => import('../components/PaymentResult.vue'),
    meta: { requiresAuth: true, minimumTier: 'free' }
  },

  {
    path: '/login',
    name: 'Login',
    component: () => import('../components/Login.vue'),
    meta: { public: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../components/Register.vue'),
    meta: { public: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../components/UserSettings.vue'),
    meta: { requiresAuth: true, minimumTier: 'free' }
  },
  {
    //  Level 1 免費，Level 2~4 需 basic 以上（見下方 beforeEach 的 Learning 特判，依 query.level 動態判斷）
    path: '/learning',
    name: 'Learning',
    component: () => import('../components/bordeaux/LearningSystem.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '📖 波爾多課程 · 侍酒師的筆記本' }
  },
  {
    // 地圖探索：free 以上均可進入 (AOC 群組與圖層由元件內部依 Tier 控管)
    path: '/explore',
    name: 'Explore',
    component: () => import('../components/bordeaux/BordeauxMap.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🗺️ 波爾多地圖 · 侍酒師的筆記本' }
  },
  {
    // 互動練習中心：basic 以上
    path: '/gamehub',
    name: 'GameHub',
    component: () => import('../components/bordeaux/GameHubPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'basic', title: '🎮 互動練習 · 侍酒師的筆記本' }
  },
  {
    // 品飲筆記本：basic 以上
    path: '/notebook',
    name: 'Notebook',
    component: () => import('../components/bordeaux/TastingNotebookPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'basic', title: '📝 品飲筆記 · 侍酒師的筆記本' }
  },
  {
    path: '/upgrade',
    name: 'Upgrade',
    component: () => import('../components/bordeaux/LevelSelection.vue'),
    meta: { public: true }
  },

  // ─── 學員討論區（需登入才能瀏覽與發言）────────────────────────────────────────
  {
    path: '/forum',
    name: 'Forum',
    component: () => import('../components/ForumPage.vue'),
    meta: { requiresAuth: true, minimumTier: 'free' }
  },
  {
    path: '/forum/:id',
    name: 'ForumPost',
    component: () => import('../components/ForumPostDetail.vue'),
    meta: { requiresAuth: true, minimumTier: 'free' }
  },

  // ─── 互動特化 Slide 索引頁 ────────────────────────────────────────────────
  {
    path: '/slides-index',
    name: 'SpecializedSlideIndex',
    component: () => import('../components/SpecializedSlideIndex.vue'),
    meta: { requiresAuth: true, minimumTier: 'free', title: '🎛️ 互動特化 Slide 全覽 · 侍酒師的筆記本' }
  },

  // ─── 管理員後台（需登入且為 admin 角色）────────────────────────────────────
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../components/AdminDashboard.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },

  // ─── 密碼重設（Email 連結回調）─────────────────────────────────────────────
  {
    path: '/reset-password',
    name: 'ResetPassword',
    component: () => import('../components/ResetPassword.vue'),
    meta: { public: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const COURSE_ACCESS_RULES = {
  Home: { courseId: 'bordeaux', minimumTier: 'free' },
  Bourgogne: { courseId: 'bourgogne', minimumTier: 'free' },
  Italy: { courseId: 'italy', minimumTier: 'free' },
  Spain: { courseId: 'spain', minimumTier: 'free' },
  Germany: { courseId: 'germany', minimumTier: 'free' },
  Portugal: { courseId: 'portugal', minimumTier: 'free' },
  Australia: { courseId: 'australia', minimumTier: 'free' },
  NewZealand: { courseId: 'newzealand', minimumTier: 'free' },
  Alsace: { courseId: 'alsace', minimumTier: 'free' },
  Loire: { courseId: 'loire', minimumTier: 'free' },
  LoireCourse: { courseId: 'loire', minimumTier: 'free' },
  Hungary: { courseId: 'hungary', minimumTier: 'free' },
  Greece: { courseId: 'greece', minimumTier: 'free' },
  Rhone: { courseId: 'rhone', minimumTier: 'free' },
  Champagne: { courseId: 'champagne', minimumTier: 'free' },
  Southwest: { courseId: 'southwest', minimumTier: 'free' },
  Brandy: { courseId: 'brandy', minimumTier: 'free' },
  Diploma: { courseId: 'diploma', minimumTier: 'free' },
  Sommelier: { courseId: 'sommelier', minimumTier: 'free' },
  Cocktails: { courseId: 'cocktails', minimumTier: 'free' },
  Morocco: { courseId: 'morocco', minimumTier: 'free' },
  Tunisia: { courseId: 'tunisia', minimumTier: 'free' },
  Uruguay: { courseId: 'uruguay', minimumTier: 'free' },
  Provence: { courseId: 'provence', minimumTier: 'free' },
  Canada: { courseId: 'canada', minimumTier: 'free' },
  Languedoc: { courseId: 'languedoc', minimumTier: 'free' },
  Chile: { courseId: 'chile', minimumTier: 'free' },
  UsOther: { courseId: 'usother', minimumTier: 'free' },
  Argentina: { courseId: 'argentina', minimumTier: 'free' },
  SouthAfrica: { courseId: 'southafrica', minimumTier: 'free' },
  Austria: { courseId: 'austria', minimumTier: 'free' },
  California: { courseId: 'california', minimumTier: 'free' },
  CaliforniaCourse: { courseId: 'california', minimumTier: 'free' },
  Learning: { courseId: 'bordeaux', minimumTier: 'free' },
  Explore: { courseId: 'bordeaux', minimumTier: 'free' },
  GameHub: { courseId: 'bordeaux', minimumTier: 'basic' },
  Notebook: { courseId: 'bordeaux', minimumTier: 'basic' },
  SpecializedSlideIndex: { courseId: 'bordeaux', minimumTier: 'free' }
}

// 訂閱等級的數值權重
export const TIER_WEIGHT = {
  free: 0,
  basic: 1,
  premium: 2
}

// 各等級的升級提示文字
const UPGRADE_MESSAGES = {
  basic: '📚 此功能需要「初階付費」方案\n\nLevel 2~4 課程 + 地圖探索 + 互動練習，立即升級解鎖！',
  premium: '⭐ 此功能需要「進階付費」方案\n\n進階地圖圖層（等高線/地質/氣候）+ 酒莊標記 + 品飲筆記本，解鎖全部學習工具！'
}

router.beforeEach(async (to, from, next) => {
  // 等待 auth 初始化完成 (避免 F5 重整時被誤判為未登入)
  if (authState.loading) {
    await authInitPromise
  }

  const user = authState.user

  // 管理員信箱自動賦予 premium；否則讀 user_metadata
  const isAdmin = authActions.isAdmin?.() || false
  const userTier = authActions.getEffectiveTier()
  const routeRule = COURSE_ACCESS_RULES[to.name]

  // 1. 檢查是否需要登入
  if (to.meta.requiresAuth && !user) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  // 1b. 管理員專屬路由防護
  if (to.meta.requiresAdmin && !isAdmin) {
    console.warn('[權限阻擋] 此路由僅限管理員')
    return next({ name: 'Home' })
  }

  // 2. 課程路由的動態 Tier 判斷
  let requiredTier = routeRule?.minimumTier ?? to.meta.minimumTier
  let accessTier = userTier

  if (routeRule?.courseId && !isAdmin) {
    accessTier = await getCourseAccess(user.id, routeRule.courseId)
  }

  if (to.name === 'Learning') {
    // Level 1 永久免費；Level 2 以上需 basic 訂閱
    const requestedLevel = parseInt(to.query.level) || 1
    requiredTier = requestedLevel === 1 ? 'free' : 'basic'
  }

  // 3. 比對 Tier 權重
  if (requiredTier) {
    const requiredWeight = TIER_WEIGHT[requiredTier]
    const currentWeight = TIER_WEIGHT[accessTier]

    if (currentWeight < requiredWeight) {
      console.warn(`[權限阻擋] 此路由需要 "${requiredTier}"，目前為 "${accessTier}"`)
      const msg = UPGRADE_MESSAGES[requiredTier] || '🔒 此功能為付費訂閱專屬，請升級您的方案解鎖！'
      alert(msg)
      // 退回前一頁；若無前一頁則回首頁
      return next(from.name ? false : { name: 'Home' })
    }
  }

  // 4. 放行
  next()
})

// ── 路由切換後更新瀏覽器標題 ─────────────────────────────────────────────────
const LEVEL_TITLES = {
  1: '📖 L1 波爾多入門',
  2: '📗 L2 波爾多進階',
  3: '📘 L3 波爾多深探',
  4: '📙 L4 波爾多精通',
}

router.afterEach((to) => {
  let title = to.meta.title

  // /learning 依 level query 動態標題
  if (to.name === 'Learning') {
    const level = parseInt(to.query.level) || 1
    title = `${LEVEL_TITLES[level] || `L${level} 課程`} · 侍酒師的筆記本`
  }

  document.title = title || '侍酒師的筆記本 · The Sommelier\'s Notebook'
})

export default router

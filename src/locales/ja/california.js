/**
 * California コース翻訳（日本語）
 */
export default {
  selector: {
    breadcrumbCountry: '新世界・北米',
    tagline: 'カリフォルニアワイン・1976 パリスの審判・154 AVA',
    title: 'カリフォルニアワイン',
    subtitle: 'California Wine · Napa · Sonoma · Cult Wine',
    description: '歴史を塗り替えた1976年パリスの審判から、ナパのカルトワイン、ソノマのピノ、ジンファンデル、自然派ワイン運動まで——新世界ワインの革新的パラダイムを学ぶ。',
    levelTrackTitle: 'コースレベルを選択',
    levelTrackSubtitle: '3段階、入門から CCSW サステナビリティ認証の専門実務まで。',
    heroStats: {
      ava: 'AVA',
      regions: '地理エリア',
      paris: 'パリスの審判',
    },
    progress: {
      start: 'カリフォルニアワインの旅を始めよう',
      complete: '🎉 全コース完了',
      progressText: '{done} / {total} レッスン完了',
      currentStage: '現在のステージ：Level {n}',
      continueLevel: 'Level {n} を続ける',
      startLevel: 'Level {n} を開始',
      restart: '最初からやり直す',
    },
    quickNav: {
      notebookTitle: 'テイスティングノート',
      notebookDesc: 'テイスティング体験を記録',
      progressDesc: '{pct}% 完了・{done} レッスン',
    },
    unlockHint: {
      level2: 'Level 1 完了後にロック解除',
      level3: 'Level 2 完了後にロック解除',
    },
  },

  layout: {
    chapterOverview: 'チャプター一覧',
    chapterDrawer: 'チャプターナビ',
    chapterToggle: '≡ 章',
    progressTitle: '全体の進捗',
    levelLockedTooltip: 'Level {n} 総合テスト合格でロック解除',
    levelTooltip: 'Level {n}',
    completedLabel: '{done}/{total} レッスン完了',
    motivation: '🎯 あと {n} レッスンでこのステージ完了！',
    moduleCount: '{done}/{total} 完了',
    minutes: '{n} 分',
    tagDone: '完了',
    tagStart: '開始 ▶',
  },

  levels: {
    1: {
      title: 'Level 1 — カリフォルニア入門：陽光と多様性',
      description: 'カリフォルニアワインの基礎知識、コア品種、5大エリア、AVA システム、基本的な醸造とフードペアリングを習得。',
      shortTitle: 'CA 入門',
      shortSubtitle: '陽光と多様性',
      shortDesc: '1976 パリスの審判、6大エリア、8大主要品種、フードペアリングと AVA 制度。',
      tags: ['パリスの審判', '6大エリア', '8大品種', 'ペアリング', 'AVA'],
    },
    2: {
      title: 'Level 2 — テロワール深掘り：霧、海、山',
      description: '太平洋の気候と多様な土壌が AVA をどう形成するかを探究。ナパ、ソノマ、サンタバーバラ、パソ・ロブレスを精緻に分析。',
      shortTitle: 'CA 中級',
      shortSubtitle: 'カルトワインとヴィンテージ',
      shortDesc: 'ナパのカルトワイン、1990–2020 ヴィンテージ、Rhône Rangers、自然派ワイン運動。',
      tags: ['ナパカルト', 'ヴィンテージ', 'Rhône Rangers', '自然派ワイン'],
    },
    3: {
      title: 'Level 3 — 専門実務：サステナビリティ・技術・未来',
      description: '専門的なワイン選定能力と業界の俯瞰視点を養う：微気候マスタークラス、サステナビリティ認証、パリスの審判からカルトワインまで、カリフォルニア・ファインダイニングのペアリング実務。',
      shortTitle: 'CA 専門実務',
      shortSubtitle: 'サステナビリティとペアリング',
      shortDesc: '微気候マスタークラス、CCSW 認証、カルトワイン、ファインダイニングのペアリング。',
      tags: ['微気候', 'CCSW', 'カルトワイン', '高級ペアリング'],
    },
  },

  modules: {
    CA1M1: '1.1 カリフォルニアワインを知る：歴史と世界での地位',
    CA1M2: '1.2 カリフォルニア産地の地理と気候',
    CA1M3: '1.3 ナパ・ヴァレー深掘り',
    CA1M4: '1.4 ソノマ・カウンティ深掘り',
    CA1M9: "1.9 California 101 公式スライド補足",
    CA1M10: "1.10 Capstone Level 1 講義補足",
    CA2M1: '2.1 土壌と気候：海洋の影響',
    CA2M2: '2.2 ノースコースト：ナパ＆ソノマ深掘り',
    CA2M3: '2.3 セントラルコースト：サンタバーバラ＆パソ・ロブレス',
    CA2M4: '2.4 醸造工芸と品種の融合',
    CA2M5: '2.5 内陸の谷と南カリフォルニア補足',
    CA2M6: "2.6 Capstone Level 2 講義補足",
    CA3M1: '3.1 マッピングと微気候マスタークラス',
    CA3M2: '3.2 高度な醸造とサステナビリティ',
    CA3M3: '3.3 ビジネス実務とマーケット戦略',
    CA3M4: '3.4 地ワインと地料理：カリフォルニア高級料理実務',
  },

  lessons: {
    'ca-l1-1': {
      title: 'カリフォルニアワインを知る：歴史・地位・パリスの審判',
      description: '1769 年に宣教師が最初のブドウを植えてから、世界を驚愕させた1976 年のパリスの審判まで——カリフォルニアが世界第4位のワイン産地になった歴史と AVA 制度の紹介。',
    },
    'ca-l1-2': {
      title: 'カリフォルニアワイン産地の地理と気候',
      description: '太平洋寒流、海岸山脈、昼夜の温度差——6大エリア（ノースコースト、セントラルコースト、シエラ・フットヒルズ、内陸ヴァレー、南カリフォルニア、ファーノース）の地理的特徴と気候。',
    },
    'ca-l1-3': {
      title: 'ナパ・ヴァレー：17 サブ AVA のカベルネ帝国',
      description: 'カーネロスからカリストガまでの南北テロワール対比、17 のサブ AVA プロファイル、Opus One や Screaming Eagle などの伝説的ワイナリー。',
    },
    'ca-l1-4': {
      title: 'ソノマ・カウンティ：19 AVA の多様な王国',
      description: 'ロシアン・リバー・ヴァレーのピノ・ノワール、ドライ・クリーク・ヴァレーのジンファンデル、アレキサンダー・ヴァレーのカベルネ、99% サステナブル農業認証の環境ストーリー。',
    },
    'ca-l1-9': {
      title: "California 101 公式スライド補足",
      description: "Wine Institute入門スライドの要点：主要な数字、五つの時代区分、山脈とカリフォルニア海流、六つの産地とラベルの補足、Napa／Sonoma／Lodi／Montereyの概要、主要6品種の2020年の郡別面積、サステナビリティ認証。",
    },
    'ca-l1-10': {
      title: "Capstone Level 1 講義補足",
      description: "ブドウ栽培と成熟条件、醸造の流れとブドウ樹の1年、熟成容器とオークの風味、ワイン法とラベル用語、AVAの事実と歴史あるワイナリー5軒、ヴィンテージと主要統計",
    },
    'ca-l2-1': {
      title: '土壌と気候：太平洋霧の力',
      description: '太平洋霧（The Fog）がナパとソノマの気温を調整するメカニズム、沖積平野 vs 火山岩土壌がブドウの風味に与える影響。',
    },
    'ca-l2-2': {
      title: 'ナパ17サブAVA とソノマの多様性',
      description: 'ラザフォード・ダストからスタッグス・リープ・ディストリクトまで、ナパ 17 サブ AVA を完全分析；ソノマ 19 AVA の品種マップ：ロシアン・リバー・ピノ、ドライ・クリーク・ジンファンデル。',
    },
    'ca-l2-3': {
      title: 'サンタバーバラ横谷とパソ・ロブレス石灰岩',
      description: 'サンタバーバラ独特の横谷が涼しい海風を内陸まで運ぶ、サンタ・リタ・ヒルズのピノ伝説；パソ・ロブレスの石灰岩地質と Rhône 品種の絶妙な組み合わせ。',
    },
    'ca-l2-4': {
      title: 'オーク樽芸術、スパークリング工芸、Rhône 品種',
      description: 'フレンチ vs アメリカン樽の風味差、カリフォルニア伝統製法スパークリング（Méthode Champenoise）の工芸、シラー・グルナッシュ・サンジョヴェーゼのカリフォルニア表現。',
    },
    'ca-l2-5': {
      title: '内陸の谷と南カリフォルニア補足',
      description: 'Lodi の7つのサブAVA、サクラメント・バレーとサンホアキン・バレー周縁のAVA、South Coast・Temecula・Ramona の海風と花崗岩のテロワール。',
    },
    'ca-l2-6': {
      title: "Capstone Level 2 講義補足",
      description: "歴史年表と重要人物5人、山脈と河川、気候のスケールと土壌の成因、主要品種の代表産地と生産者",
    },
    'ca-l3-1': {
      title: '微気候マスタークラス：丘陵・谷・AVA 精細分析',
      description: '丘陵 vs 谷底の風味差を研究；ハウェル・マウンテン、ロシアン・リバー・ヴァレーなど特定 AVA のテロワール特徴をインタラクティブマップで分析。',
    },
    'ca-l3-2': {
      title: '高度な醸造技術とカリフォルニア・サステナビリティ認証',
      description: 'カリフォルニア・サステナブル・ワイン栽培同盟（CCSW）規範詳解；カリフォルニアでの自然派ワイン運動の興隆、有機・バイオダイナミック実践事例。',
    },
    'ca-l3-3': {
      title: 'パリスの審判伝説、カルトワイン、ヴィンテージ評価',
      description: '1976 年パリスの審判がワイン史を塗り替えた経緯；Screaming Eagle、Harlan Estate などカルトワイン市場分析；干ばつ、山火事、気候変動がヴィンテージ品質に与える影響。',
    },
    'ca-l3-4': {
      title: 'クロス産地カリフォルニア・ペアリング実務と対比テイスティング',
      description: 'ナパ、ソノマ、サンタバーバラ、パソ・ロブレスを横断するペアリングメニューを設計、異なるスタイルの対比テイスティング設計を含む。',
    },
  },
}

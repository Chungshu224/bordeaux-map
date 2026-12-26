/**
 * 墨西哥小遊戲題庫（產區速答／事實快答／知識閃問）
 * 事實取自課程內容（見 MEXICO_COURSE_FRAMEWORK.md）；各來源不一的規模數字與年份（產量占比、面積、王室禁令年份）不出題。
 * 文字以 { zh, en, ja } 存放，出題時依目前語言取出；判斷對錯用索引，不受語言影響。
 */
import { tx } from '../../locales/mexicoUi/index.js'
import { ZONES, REGION_POINTS } from './pointRef.js'
import { FLASH_QUESTIONS } from './flashData.js'

const t = (zh, en, ja) => ({ zh, en, ja })

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const mc = (stem, answer, distractors, extra = {}) => {
  const options = shuffle([answer, ...distractors])
  return { stem, options, correct: options.indexOf(answer), ...extra }
}

const ZONE_TAG = t('產區 → 分區', 'Region → zone', '産地 → 区分')
const CLUE_TAG = t('線索 → 產區', 'Clue → region', '手がかり → 産地')
const CLUE_HINT = t('這是哪個產區？', 'Which region is this?', 'どの産地ですか？')

const zoneQ = (p, withHint) => {
  const zone = ZONES.find(z => z.key === p.zone)
  return mc(p.name, tx(zone.label), ZONES.filter(z => z !== zone).map(z => tx(z.label)), {
    tag: tx(ZONE_TAG), hint: withHint ? tx(p.hint) : undefined
  })
}
const clueQ = p => mc(tx(p.hint), p.name, shuffle(REGION_POINTS.filter(x => x !== p)).slice(0, 3).map(x => x.name), {
  tag: tx(CLUE_TAG), hint: tx(CLUE_HINT)
})

export function buildRegionQuestions(diff) {
  if (diff === 'easy') return shuffle(REGION_POINTS).map(p => zoneQ(p, true))
  return shuffle(REGION_POINTS.flatMap((p, i) => (i % 2 === 0 ? [zoneQ(p, false), clueQ(p)] : [clueQ(p)])))
}

const R = (stem, answer, distractors, explain, hard = false) => ({ stem, answer, distractors, explain, hard })
const FACTS = [
  R(t('依 2018 年的促進法，「墨西哥葡萄酒」必須？', 'Under the 2018 promotion law, what must "Mexican wine" be?', '2018年の振興法で「メキシコワイン」に必要なのは？'), t('100% 墨西哥葡萄，並在國內發酵與裝瓶', '100% Mexican grapes, fermented and bottled in Mexico', 'メキシコ産ブドウ100%で、国内で発酵・瓶詰め'), [t('至少 85% 墨西哥葡萄', 'At least 85% Mexican grapes', 'メキシコ産ブドウ85%以上'), t('只要在國內裝瓶', 'Simply bottled in Mexico', '国内で瓶詰めするだけ'), t('標示產區名稱', 'Labelled with a region name', '産地名を表示すること')], t('第 3 條的定義。', 'The definition in Article 3.', '第3条の定義です。')),
  R(t('促進法定義的葡萄酒酒精度是？', 'What alcohol range does the promotion law give for wine?', '振興法が定めるワインのアルコール度数は？'), t('8% 到 16%', '8% to 16%', '8〜16%'), [t('5% 到 12%', '5% to 12%', '5〜12%'), t('7% 到 14%', '7% to 14%', '7〜14%'), t('9% 到 18%', '9% to 18%', '9〜18%')], t('第 3 條。', 'Article 3.', '第3条です。')),
  R(t('Casa Madero 的前身是？', 'What was Casa Madero originally?', 'Casa Maderoの前身は？'), t('Hacienda de San Lorenzo', 'The Hacienda de San Lorenzo', 'Hacienda de San Lorenzo'), [t('Bodegas Ferriño', 'Bodegas Ferriño', 'Bodegas Ferriño'), t('Vides de Guadalupe', 'Vides de Guadalupe', 'Vides de Guadalupe'), t('Monte Xanic', 'Monte Xanic', 'Monte Xanic')], t('在 Coahuila 的 Parras。', 'In Parras, Coahuila.', 'CoahuilaのParrasにあります。')),
  R(t('最早引入墨西哥的兩個品種是？', 'Which two grapes were introduced to Mexico first?', 'メキシコに最初に持ち込まれた二品種は？'), t('Misión 與 Criolla', 'Misión and Criolla', 'MisiónとCriolla'), [t('Cabernet Sauvignon 與 Chardonnay', 'Cabernet Sauvignon and Chardonnay', 'Cabernet SauvignonとChardonnay'), t('Tempranillo 與 Nebbiolo', 'Tempranillo and Nebbiolo', 'TempranilloとNebbiolo'), t('Syrah 與 Grenache', 'Syrah and Grenache', 'SyrahとGrenache')], t('即 Listán Prieto 與 Muscat of Alexandria。', 'That is, Listán Prieto and Muscat of Alexandria.', 'Listán PrietoとMuscat of Alexandriaです。')),
  R(t('Querétaro 以哪類酒聞名？', 'What is Querétaro known for?', 'Querétaroで知られるのは？'), t('氣泡酒與白酒', 'Sparkling and white wine', 'スパークリングと白'), [t('加烈酒', 'Fortified wine', '酒精強化ワイン'), t('甜紅酒', 'Sweet red wine', '甘口の赤'), t('白蘭地', 'Brandy', 'ブランデー')], t('葡萄園約 1,500 到 2,000 公尺。', 'Its vineyards sit at about 1,500–2,000 m.', '畑は約1,500〜2,000 mです。')),
  R(t('下列哪一個是 Baja California 的子產區？', 'Which of these is a Baja California sub-region?', 'Baja Californiaのサブリージョンは？'), t('Valle de Guadalupe', 'Valle de Guadalupe', 'Valle de Guadalupe'), [t('Valle de Parras', 'Valle de Parras', 'Valle de Parras'), t('Querétaro', 'Querétaro', 'Querétaro'), t('Hermosillo', 'Hermosillo', 'Hermosillo')], t('其他三個都在本土。', 'The other three are on the mainland.', '他の三つは本土にあります。')),
  R(t('NOM-199-SCFI-2017 由哪個部會發布？', 'Which ministry issued NOM-199-SCFI-2017?', 'NOM-199-SCFI-2017を出した省は？'), t('經濟部（Secretaría de Economía）', 'The Secretaría de Economía', '経済省（Secretaría de Economía）'), [t('農業部', 'The agriculture ministry', '農業省'), t('衛生部', 'The health ministry', '保健省'), t('觀光部', 'The tourism ministry', '観光省')], t('規範酒精飲料的名稱、規格與商業資訊。', 'It covers the names, specifications and commercial information of alcoholic drinks.', '酒類の名称、規格、商業情報を定めます。')),
  R(t('Monte Xanic 在哪一年創立？', 'When was Monte Xanic founded?', 'Monte Xanicの創業年は？'), t('1987 年', '1987', '1987年'), [t('1597 年', '1597', '1597年'), t('1893 年', '1893', '1893年'), t('1974 年', '1974', '1974年')], t('以高品質酒為目標（IWC）。', 'It set out to make premium wine (IWC).', '高品質ワインを目指しました（IWC）。')),
  R(t('Hacienda de San Lorenzo 的土地特許日期是？', 'What is the date of the Hacienda de San Lorenzo land grant?', 'Hacienda de San Lorenzoの土地授与の日付は？'), t('1597 年 8 月 19 日', '19 August 1597', '1597年8月19日'), [t('1521 年 8 月 13 日', '13 August 1521', '1521年8月13日'), t('1626 年 8 月 10 日', '10 August 1626', '1626年8月10日'), t('1893 年 1 月 1 日', '1 January 1893', '1893年1月1日')], t('Casa Madero 官網。', 'From Casa Madero\'s website.', 'Casa Madero公式サイトによります。'), true),
  R(t('誰授予 Lorenzo García 這份土地特許？', 'Who gave Lorenzo García the land grant?', 'Lorenzo Garcíaに土地授与を与えたのは？'), t('總督 Diego Fernández de Velasco', 'Governor Diego Fernández de Velasco', '総督Diego Fernández de Velasco'), [t('Hernán Cortés', 'Hernán Cortés', 'Hernán Cortés'), t('Evaristo Madero', 'Evaristo Madero', 'Evaristo Madero'), t('Eusebio Kino', 'Eusebio Kino', 'Eusebio Kino')], t('准許種葡萄與釀酒。', 'It allowed him to plant vines and make wine.', 'ブドウの植栽とワイン造りを認めました。'), true),
  R(t('Evaristo Madero 在哪一年買下 Hacienda de San Lorenzo？', 'When did Evaristo Madero buy the Hacienda de San Lorenzo?', 'Evaristo MaderoがHacienda de San Lorenzoを買ったのは？'), t('1893 年', '1893', '1893年'), [t('1597 年', '1597', '1597年'), t('1946 年', '1946', '1946年'), t('1974 年', '1974', '1974年')], t('1946 年才以 Casa Madero 之名成立現代公司。', 'The modern company was formed as Casa Madero only in 1946.', 'Casa Maderoとして現在の会社ができたのは1946年です。'), true),
  R(t('Casa Madero 以現名成立現代公司是哪一年？', 'When was the modern company formed as Casa Madero?', 'Casa Maderoとして現在の会社が設立されたのは？'), t('1946 年', '1946', '1946年'), [t('1893 年', '1893', '1893年'), t('1974 年', '1974', '1974年'), t('1987 年', '1987', '1987年')], t('1974 年起轉向以葡萄酒為主。', 'From 1974 it turned mainly to wine.', '1974年からワイン中心に転換しました。'), true),
  R(t('促進法在 DOF 公布的日期是？', 'When was the promotion law published in the DOF?', '振興法がDOFで公布された日付は？'), t('2018 年 5 月 23 日', '23 May 2018', '2018年5月23日'), [t('2017 年 10 月 30 日', '30 October 2017', '2017年10月30日'), t('2017 年 12 月 29 日', '29 December 2017', '2017年12月29日'), t('2019 年 1 月 1 日', '1 January 2019', '2019年1月1日')], t('2017 年 10 月 30 日是 NOM-199 公告的日期。', '30 October 2017 is when NOM-199 was published.', '2017年10月30日はNOM-199の公示日です。'), true),
  R(t('促進法第 9 條設立的是？', 'What does Article 9 of the promotion law create?', '振興法第9条が設けたのは？'), t('諮詢與協調性質的跨部會委員會', 'An inter-ministerial commission for consultation and coordination', '諮問と調整を担う省庁横断の委員会'), [t('原產地名稱委員會', 'A designation-of-origin council', '原産地呼称委員会'), t('葡萄酒交易所', 'A wine exchange', 'ワイン取引所'), t('國家品酒委員會', 'A national tasting panel', '国の試飲委員会')], t('Comisión Intersecretarial de Fomento a la Industria Vitivinícola。', 'The Comisión Intersecretarial de Fomento a la Industria Vitivinícola.', 'Comisión Intersecretarial de Fomento a la Industria Vitivinícolaです。'), true),
  R(t('促進法設立的全國登記叫什麼？', 'What is the national register set up by the promotion law called?', '振興法が設けた全国登録の名称は？'), t('Registro Nacional de Productores Vitivinícolas', 'Registro Nacional de Productores Vitivinícolas', 'Registro Nacional de Productores Vitivinícolas'), [t('Consejo Regulador del Vino', 'Consejo Regulador del Vino', 'Consejo Regulador del Vino'), t('Denominación de Origen Baja California', 'Denominación de Origen Baja California', 'Denominación de Origen Baja California'), t('Padrón de Viñedos Calificados', 'Padrón de Viñedos Calificados', 'Padrón de Viñedos Calificados')], t('對象包括葡萄農、裝瓶、經銷、進口與出口業者。', 'It covers growers, bottlers, distributors, importers and exporters.', '栽培者、瓶詰め、流通、輸入、輸出業者が対象です。'), true),
  R(t('Wine Folly 舉的混釀例子是 Cabernet Sauvignon 混？', 'In Wine Folly\'s blend example, Cabernet Sauvignon goes with?', 'Wine Follyのブレンド例で、Cabernet Sauvignonと合わせるのは？'), t('Grenache 與 Barbera', 'Grenache and Barbera', 'GrenacheとBarbera'), [t('Merlot 與 Cabernet Franc', 'Merlot and Cabernet Franc', 'MerlotとCabernet Franc'), t('Syrah 與 Viognier', 'Syrah and Viognier', 'SyrahとViognier'), t('Tempranillo 與 Graciano', 'Tempranillo and Graciano', 'TempranilloとGraciano')], t('不照歐洲的傳統。', 'It does not follow European tradition.', 'ヨーロッパの伝統に沿っていません。'), true),
  R(t('把葡萄園帶到 Baja 的 Eusebio Kino 屬於哪個修會？', 'Which order did Eusebio Kino, who brought vines to Baja, belong to?', 'Bajaにブドウ畑をもたらしたEusebio Kinoの修道会は？'), t('耶穌會', 'The Jesuits', 'イエズス会'), [t('道明會', 'The Dominicans', 'ドミニコ会'), t('方濟會', 'The Franciscans', 'フランシスコ会'), t('奧斯定會', 'The Augustinians', 'アウグスチノ会')], t('José Llorente 才是道明會士。', 'José Llorente was the Dominican.', 'ドミニコ会士はJosé Llorenteです。'), true)
]

export function buildFactQuestions(diff) {
  const toQ = r => mc(tx(r.stem), tx(r.answer), r.distractors.map(tx), { explain: tx(r.explain) })
  return shuffle(FACTS.filter(r => (diff === 'easy' ? !r.hard : true))).map(toQ)
}

export function buildFlashQuestions(diff) {
  const pool = FLASH_QUESTIONS.filter(q => (diff === 'easy' ? q.level === 1 : q.level === 2))
  return shuffle(pool).map(q => mc(tx(q.q), tx(q.options[q.correct]), q.options.filter((_, i) => i !== q.correct).map(tx), { explain: tx(q.exp) }))
}

export const MEXICO_GAMES = [
  {
    id: 'region', icon: '🗺️', name: t('產區速答', 'Region sprint', '産地スピード回答'),
    desc: t('把產區對上三個分區，或從線索認出產區', 'Match the regions to three zones, or identify them from clues', '産地を三つの区分に結びつけ、手がかりから産地を当てる'),
    tags: [t('產區', 'Regions', '産地'), t('地理', 'Geography', '地理')],
    accent: '#C0392B', accent2: '#E06A5C', gameType: 'mx_region_quiz', bestKey: 'mx_region_best', build: buildRegionQuestions,
    subtitle: t('從 Baja 的谷地到中部高地，分清各產區的位置。', 'From Baja\'s valleys to the central highlands, place each region.', 'Bajaの谷から中部高地まで、各産地の位置を見分けましょう。'),
    difficulties: {
      easy: { name: t('簡單', 'Easy', 'かんたん'), icon: '🥂', desc: t('產區 → 分區', 'Region → zone', '産地 → 区分'), list: [t('附線索', 'With clues', '手がかりつき')], seconds: 12, count: 9 },
      hard: { name: t('困難', 'Hard', 'むずかしい'), icon: '🏆', desc: t('線索 → 產區', 'Clue → region', '手がかり → 産地'), list: [t('從特色認出產區', 'Identify regions from their features', '特徴から産地を当てる'), t('無線索的分區判斷', 'Zones without clues', '手がかりなしの区分')], seconds: 14, count: 13 }
    }
  },
  {
    id: 'facts', icon: '📜', name: t('事實快答', 'Facts sprint', '事実スピード回答'),
    desc: t('歷史年代、品種與 2018 年的促進法', 'Dates in history, grapes and the 2018 promotion law', '歴史の年代、品種、2018年の振興法'),
    tags: [t('歷史', 'History', '歴史'), t('法規', 'Law', '法規')],
    accent: '#0E6B47', accent2: '#3F9A72', gameType: 'mx_facts_quiz', bestKey: 'mx_facts_best', build: buildFactQuestions,
    subtitle: t('題目全部取自課程中標明來源的內容。', 'Every question comes from sourced course content.', '問題はすべて出典を示したコースの内容から。'),
    difficulties: {
      easy: { name: t('簡單', 'Easy', 'かんたん'), icon: '🥂', desc: t('核心事實', 'Core facts', '基本の事実'), list: [t('品種、產區與定義', 'Grapes, regions and definitions', '品種、産地、定義')], seconds: 12, count: 8 },
      hard: { name: t('困難', 'Hard', 'むずかしい'), icon: '🏆', desc: t('日期與條文', 'Dates and articles', '日付と条文'), list: [t('Casa Madero 的年代', 'Casa Madero\'s dates', 'Casa Maderoの年代'), t('促進法的條文', 'Articles of the promotion law', '振興法の条文')], seconds: 12, count: 14 }
    }
  },
  {
    id: 'flash', icon: '⚡', name: t('知識閃問', 'Flash quiz', 'フラッシュクイズ'),
    desc: t('直接取自課程題庫', 'Taken directly from the lesson quizzes', 'レッスンの問題から出題'),
    tags: [t('綜合', 'Review', '総合'), t('課程題庫', 'Lesson quizzes', 'レッスン問題')],
    accent: '#B8902A', accent2: '#E3C567', gameType: 'mx_flash', bestKey: 'mx_flash_best', build: buildFlashQuestions,
    subtitle: t('從殖民歷史、品種到法規，全部取自課程。', 'From colonial history and grapes to the law, all from the course.', '植民地の歴史、品種から法規まで、すべてコースから。'),
    difficulties: {
      easy: { name: t('簡單', 'Easy', 'かんたん'), icon: '🥂', desc: t('單元測驗', 'Lesson quizzes', 'レッスンの問題'), list: [t('歷史、產區、品種、法規', 'History, regions, grapes, law', '歴史、産地、品種、法規')], seconds: 15, count: 10 },
      hard: { name: t('困難', 'Hard', 'むずかしい'), icon: '🏆', desc: t('綜合評量', 'Final assessment', '総合テスト'), list: [t('跨單元的綜合題', 'Questions across all lessons', 'レッスン横断の総合問題')], seconds: 14, count: 10 }
    }
  }
]

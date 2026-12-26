/**
 * 墨西哥地圖的「示意點」：沒有可公開使用的產區邊界資料，也沒有讀到官方的產區劃分，因此以示意點呈現。
 * 位置依谷地或城鎮的大致位置估計，**不是官方邊界**。
 * 分區是教學用的三區，法規沒有這種分區。
 *  - zone：baja Baja California／north 北部（Coahuila、Sonora）／central 中部高地
 *  - kind：region（課內提到的產區）／place（城鎮，parent 為所屬產區）／ref（參考地點）
 *  - hint：不含產區自己的名稱（「線索 → 產區」題型共用）；事實來源同課程（IWC、Wine Folly、Casa Madero 官網）
 */
const t = (zh, en, ja) => ({ zh, en, ja })

export const ZONES = [
  { key: 'baja', label: t('Baja California', 'Baja California', 'Baja California'), color: '#0E6B47' },
  { key: 'north', label: t('北部（Coahuila、Sonora）', 'The north (Coahuila, Sonora)', '北部（Coahuila、Sonora）'), color: '#C0392B' },
  { key: 'central', label: t('中部高地', 'The central highlands', '中部高地'), color: '#B8902A' }
]

export const POINT_NOTES = t(
  '示意點，非官方邊界；位置依谷地或城鎮的大致位置估計，僅供認識名稱與相對位置。',
  'An indicative point, not an official boundary. The position is estimated from the valley or town, to show names and relative positions only.',
  '目安の地点で、公式の境界ではありません。谷や町のおおよその位置から推定したもので、名称と位置関係を知るためのものです。'
)

const P = (id, name, kind, zone, lngLat, hint, extra = {}) => ({ id: `MX-PT-${id}`, name, kind, zone, lngLat, hint, ...extra })

export const POINT_REF = [
  // ── Baja California ──
  P('GUADALUPE', 'Valle de Guadalupe', 'region', 'baja', [-116.58, 32.09],
    t('Ensenada 東北方的谷地，IWC 稱為現代墨西哥葡萄酒的中心；約 1904 年俄羅斯家庭在此落腳', 'A valley north-east of Ensenada that IWC calls the centre of modern Mexican wine. Russian families settled here around 1904', 'Ensenadaの北東の谷で、IWCは現代メキシコワインの中心と呼んでいます。1904年ごろロシア人家族が定住しました'), { easy: true }),
  P('SANTOTOMAS', 'Valle de Santo Tomás', 'region', 'baja', [-116.42, 31.56],
    t('Ensenada 南方的谷地；IWC 說傳教士把葡萄園帶到這裡', 'A valley south of Ensenada. IWC says missionaries brought vineyards here', 'Ensenadaの南の谷で、IWCによると宣教師がブドウ畑をもたらしました')),
  P('SANVICENTE', 'Valle de San Vicente', 'region', 'baja', [-116.26, 31.33],
    t('Wine Folly 列出的 Baja 子產區之一，位在 Ensenada 以南更遠處', 'One of the Baja sub-regions listed by Wine Folly, further south of Ensenada', 'Wine Follyが挙げるBajaのサブリージョンの一つで、Ensenadaのさらに南にあります')),
  P('ENSENADA', 'Ensenada', 'ref', 'baja', [-116.60, 31.87],
    t('Baja 的港口城市；Wine Folly 說每年 8 月的葡萄採收節在這裡與 Guadalupe 谷舉行。不是產區名稱。', 'A Baja port city. Wine Folly says the August harvest festival is held here and in the Guadalupe Valley. Not a region name.', 'Bajaの港町です。Wine Follyによると、毎年8月の収穫祭はここと Guadalupe谷で開かれます。産地名ではありません。')),
  // ── 北部 ──
  P('PARRAS', 'Valle de Parras', 'region', 'north', [-102.18, 25.44],
    t('Coahuila 的谷地，葡萄園海拔近 5,000 英尺；1597 年的土地特許就在這裡', 'A valley in Coahuila with vineyards at nearly 5,000 feet, home to the land grant of 1597', 'Coahuilaの谷で、畑は標高5,000フィート近く。1597年の土地授与の地です'), { easy: true }),
  P('SONORA', 'Sonora', 'region', 'north', [-110.96, 29.07],
    t('與 Baja 隔加利福尼亞灣相望；Hermosillo 一帶的葡萄多做白蘭地', 'Across the Gulf of California from Baja. Grapes from around Hermosillo mostly go to brandy', 'カリフォルニア湾を挟んでBajaの対岸にあり、Hermosillo周辺のブドウは主にブランデーになります'), { easy: true }),
  P('CABORCA', 'Caborca', 'place', 'north', [-112.15, 30.71],
    t('Sonora 的城鎮，葡萄多做葡萄乾（Wine Folly）。', 'A town in Sonora whose grapes mostly become raisins (Wine Folly).', 'Sonoraの町で、ブドウは主にレーズンになります（Wine Folly）。'), { parent: 'Sonora' }),
  // ── 中部高地 ──
  P('QUERETARO', 'Querétaro', 'region', 'central', [-99.90, 20.66],
    t('中部高地，葡萄園約 1,500 到 2,000 公尺，以氣泡酒與白酒聞名', 'In the central highlands, with vineyards at about 1,500–2,000 m, known for sparkling and white wine', '中部高地にあり、畑は約1,500〜2,000 m、スパークリングと白で知られます'), { easy: true }),
  P('AGUASCALIENTES', 'Aguascalientes', 'region', 'central', [-102.29, 21.88],
    t('中部高地的州，IWC 說氣候是半乾燥的大陸性氣候', 'A central highland state that IWC describes as semi-arid and continental', '中部高地の州で、IWCは半乾燥の大陸性気候としています')),
  P('ZACATECAS', 'Zacatecas', 'region', 'central', [-102.57, 22.77],
    t('中部高地的州，Wine Folly 把它和另外三州一起列為中部產區', 'A central highland state that Wine Folly lists with three others as the central region', '中部高地の州で、Wine Follyは他の三州とともに中部の産地に挙げています')),
  P('GUANAJUATO', 'Guanajuato', 'region', 'central', [-100.93, 21.16],
    t('中部高地的州；IWC 提到 Miguel Hidalgo 曾在 Dolores 推廣種葡萄', 'A central highland state. IWC notes that Miguel Hidalgo promoted vine growing in Dolores', '中部高地の州で、IWCはMiguel HidalgoがDoloresでブドウ栽培を奨励したと述べています'))
]

export const REGION_POINTS = POINT_REF.filter(p => p.kind === 'region')

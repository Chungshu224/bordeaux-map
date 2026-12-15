/**
 * SM-L1-6 酒類成本與容量計算
 * 內容取材：CMS Americas 入門課程大綱（2023.8 版）的商業與成本計算項目，並經換算與公式核對；
 * 大綱中兩處筆誤已更正：6 oz 為 177 ml（大綱寫 187 ml）、Gross Profit ＝ 售價 − 成本（大綱順序寫反）。
 * 價格與成本率僅為教學範例，非建議定價。
 */

export const lessonContent = [
  {
    type: 'cover',
    title: "酒類成本與容量計算",
    subtitle: "瓶型、杯量、成本率與定價：侍酒師的數字功夫",
    icon: "🍷",
    background: "linear-gradient(135deg, #6B2D3C 0%, #3E1520 100%)"
  },
  {
    title: "瓶型、酒箱與換算",
    highlights: [
      { id: 1, icon: "🍾", title: "常見瓶型", content: "187 ml（Split／Piccolo）、375 ml（Half）、750 ml（標準瓶）、1 L、1.5 L（Magnum，等於 2 瓶）、Jeroboam（香檳與勃根地為 3 L＝4 瓶；波爾多的 Jeroboam 常指 5 L，各產區定義不同，以酒標容量為準）" },
      { id: 2, icon: "📦", title: "酒箱", content: "標準箱為 12 瓶 × 750 ml＝9 L case；大瓶或高價酒常以 6 瓶或 3 瓶裝。OWC（Original Wooden Case）是酒莊原廠木箱，保存與轉售時有保值意義" },
      { id: 3, icon: "📏", title: "美制盎司換算", content: "1 美制液量盎司（oz）≈ 29.57 ml，所以 750 ml ≈ 25.4 oz；餐飲實務一律以 25 oz 估算每瓶，計算簡單、也保留少許損耗" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">成本計算的第一步：先把容量換算清楚。</p></div>"
  },
  {
    title: "杯量與每瓶杯數",
    highlights: [
      { id: 1, icon: "🥂", title: "杯量對照", content: "2 oz ≈ 60 ml（試飲、甜酒或加烈酒）、4 oz ≈ 118 ml、5 oz ≈ 148 ml（最常見的標準杯量）、6 oz ≈ 177 ml。注意：187 ml 是小瓶規格，不是 6 oz" },
      { id: 2, icon: "🔢", title: "每瓶可倒杯數", content: "每瓶杯數 ＝ 25 oz ÷ 杯量：2 oz → 12.5 杯、4 oz → 約 6 杯、5 oz → 5 杯、6 oz → 約 4 杯。實際出杯數會因倒酒誤差與損耗略少，菜單定價時以整數估算" },
      { id: 3, icon: "🧮", title: "杯量要一致", content: "杯賣的利潤取決於杯量穩定：用量杯或固定倒酒線訓練團隊，倒多 0.5 oz 就等於每瓶少賣約 1 杯" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">杯賣（By The Glass, BTG）的成本，從每瓶有幾杯開始算。</p></div>"
  },
  {
    title: "成本與利潤的術語",
    highlights: [
      { id: 1, icon: "💵", title: "銷售面", content: "BTG（By The Glass）是整杯銷售，BTB（By The Bottle）是整瓶銷售。Revenue 是營收（售價 × 數量）；List Price 是酒單上的售價" },
      { id: 2, icon: "📈", title: "成本面", content: "Bottle Cost 是每瓶進價；Cost of Goods Sold（COGS）是一段期間內賣出商品的成本。Pour Cost 是酒水成本佔酒水銷售額的比率，與 Cost % 同一概念，也用來指單杯成本" },
      { id: 3, icon: "🎯", title: "利潤面", content: "Gross Profit（毛利）＝ 售價 − 成本（營收 − COGS）；Net Profit（淨利）＝ 毛利再扣掉人事、租金等營運費用。Target Cost % 是餐廳預設的目標成本率" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">毛利是賣價減成本，不是成本減賣價。</p></div>"
  },
  {
    title: "庫存與損耗",
    highlights: [
      { id: 1, icon: "📋", title: "Inventory 庫存", content: "庫存是被綁住的資金。盤點期間的用量 ＝ 期初庫存 ＋ 進貨 − 期末庫存；若期間內沒有進貨，就是期初庫存 − 期末庫存" },
      { id: 2, icon: "📉", title: "Spillage 與 Ullage", content: "Spillage 是倒酒、搬運時的溢灑損耗；Ullage 在酒窖指老酒瓶內酒面與瓶塞間的空隙（液面下降），在成本管理常泛指因變質、軟木塞污染、退貨而損失的酒，用語各業者略有差異" },
      { id: 3, icon: "🫗", title: "控管損耗", content: "損耗要記錄：每瓶的退貨、破損與免費招待都要登記，否則實際成本率會高於帳面，卻找不到原因" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">成本控管靠盤點與記錄，而不是靠感覺。</p></div>"
  },
  {
    title: "核心公式",
    highlights: [
      { id: 1, icon: "➗", title: "成本率與定價", content: "Cost % ＝ 進價 ÷ 售價；List Price ＝ 進價 ÷ Target Cost %。例如目標成本率 30%，進價 $18 → 售價 $60" },
      { id: 2, icon: "🏷️", title: "杯成本與單瓶成本", content: "BTG Cost ＝（每瓶進價 ÷ 25 oz）× 杯量；單瓶進價 ＝ 箱價 ÷ 箱內瓶數。（若把「整瓶售價」代入同一公式，得到的是按比例的杯價，不是成本）" },
      { id: 3, icon: "🧾", title: "毛利與備酒量", content: "Gross Profit ＝ 售價 − 成本；活動備酒瓶數 ＝（賓客數 × 每人預估飲用 oz）÷ 25" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">四個公式涵蓋大部分的計算題。</p></div>"
  },
  {
    title: "計算練習（一）",
    highlights: [
      { id: 1, icon: "✏️", title: "練習 1：定價", content: "進價 $18，目標成本率 30%，酒單售價？毛利？　▸ 解：18 ÷ 0.30 ＝ $60；毛利 ＝ 60 − 18 ＝ $42" },
      { id: 2, icon: "✏️", title: "練習 2：成本率", content: "進價 $24，售價 $80，成本率？　▸ 解：24 ÷ 80 ＝ 0.30 ＝ 30%" },
      { id: 3, icon: "✏️", title: "練習 3：杯賣", content: "每瓶進價 $20，杯量 5 oz，目標成本率 25%。杯成本、杯價與每瓶毛利？　▸ 解：杯成本 ＝ 20 ÷ 25 × 5 ＝ $4；杯價 ＝ 4 ÷ 0.25 ＝ $16；每瓶 25 ÷ 5 ＝ 5 杯，營收 ＝ 5 × 16 ＝ $80；毛利 ＝ 80 − 20 ＝ $60" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">照著解題步驟，自己再算一次。</p></div>"
  },
  {
    title: "計算練習（二）",
    highlights: [
      { id: 1, icon: "✏️", title: "練習 4：箱價", content: "一箱 12 瓶，箱價 $360，目標成本率 30%。單瓶進價與售價？　▸ 解：360 ÷ 12 ＝ $30；30 ÷ 0.30 ＝ $100" },
      { id: 2, icon: "✏️", title: "練習 5：備酒量", content: "宴會 90 位賓客，每人預估 10 oz。需要幾瓶？幾箱（12 瓶）？　▸ 解：90 × 10 ＝ 900 oz；900 ÷ 25 ＝ 36 瓶；36 ÷ 12 ＝ 3 箱" },
      { id: 3, icon: "✏️", title: "練習 6：庫存與成本率", content: "期初 48 瓶、進貨 24 瓶、期末 30 瓶，每瓶平均進價 $25，期間酒類營收 $3,500。成本率？　▸ 解：用量 ＝ 48 ＋ 24 − 30 ＝ 42 瓶；COGS ＝ 42 × 25 ＝ $1,050；成本率 ＝ 1,050 ÷ 3,500 ＝ 30%" }
    ],
    content: "<div class=\"content-overview\"><p class=\"lead-text\">考試時寫出算式，即使最後算錯也能拿到過程分。</p></div>"
  },
  {
    component: 'QuizSlide',
    componentProps: {
      slide: {
        title: "🧠 知識檢測",
        isFinalExam: false,
        passScore: 60,
        questions: [
          {
            type: 'single',
            question: "750 ml 的酒，以每杯 5 oz 計，每瓶約可倒幾杯？",
            options: ["A. 4 杯","B. 5 杯","C. 6 杯","D. 7 杯"],
            correct: 1,
            explanation: "25 oz ÷ 5 oz ＝ 5 杯。"
          },
          {
            type: 'single',
            question: "Cost % 的算法是？",
            options: ["A. 售價 ÷ 進價","B. 進價 − 售價","C. 進價 ÷ 售價","D. 毛利 ÷ 進價"],
            correct: 2,
            explanation: "成本率是成本佔售價的比例。"
          },
          {
            type: 'single',
            question: "進價 $27、目標成本率 30%，酒單售價應為？",
            options: ["A. $54","B. $81","C. $120","D. $90"],
            correct: 3,
            explanation: "27 ÷ 0.30 ＝ $90。"
          },
          {
            type: 'single',
            question: "標準 9 L case 是幾瓶 750 ml？",
            options: ["A. 12 瓶","B. 6 瓶","C. 9 瓶","D. 24 瓶"],
            correct: 0,
            explanation: "12 × 0.75 L ＝ 9 L。"
          },
          {
            type: 'single',
            question: "宴會 60 位賓客，每人預估 10 oz，約需幾瓶？",
            options: ["A. 12 瓶","B. 20 瓶","C. 24 瓶","D. 30 瓶"],
            correct: 2,
            explanation: "60 × 10 ＝ 600 oz；600 ÷ 25 ＝ 24 瓶。"
          },
          {
            type: 'single',
            question: "Gross Profit 的正確算法是？",
            options: ["A. 進價 − 售價","B. 售價 − 進價（成本）","C. 售價 × 目標成本率","D. 營運費用 − 營收"],
            correct: 1,
            explanation: "毛利是賣價減成本；再扣營運費用才是淨利。"
          },
          {
            type: 'single',
            question: "期初庫存 36 瓶、進貨 12 瓶、期末庫存 20 瓶，期間用量為？",
            options: ["A. 28 瓶","B. 16 瓶","C. 44 瓶","D. 36 瓶"],
            correct: 0,
            explanation: "36 ＋ 12 − 20 ＝ 28 瓶。"
          }
        ]
      }
    }
  }
]

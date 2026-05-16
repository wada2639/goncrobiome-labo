export type Question = {
  id: number;
  category: string;
  text: string;
};

export type ResultType = {
  type: string;
  label: string;
  range: [number, number];
  description: string;
  advice: string[];
  color: string;
  emoji: string;
};

export const questions: Question[] = [
  // お通じチェック
  { id: 1, category: "お通じチェック", text: "毎日スッキリ出ない" },
  { id: 2, category: "お通じチェック", text: "ゴロゴロお腹になりやすい" },
  { id: 3, category: "お通じチェック", text: "下痢になりやすい" },
  { id: 4, category: "お通じチェック", text: "お腹が張りやすい" },
  // 食生活チェック
  { id: 5, category: "食生活チェック", text: "野菜不足を感じる" },
  { id: 6, category: "食生活チェック", text: "発酵食品をあまり食べない" },
  { id: 7, category: "食生活チェック", text: "甘いものをよく食べる" },
  { id: 8, category: "食生活チェック", text: "コンビニ・外食が多い" },
  // 生活習慣チェック
  { id: 9, category: "生活習慣チェック", text: "睡眠不足気味" },
  { id: 10, category: "生活習慣チェック", text: "ストレスを感じやすい" },
  { id: 11, category: "生活習慣チェック", text: "運動不足" },
  { id: 12, category: "生活習慣チェック", text: "夜更かしが多い" },
  // 体調チェック
  { id: 13, category: "体調チェック", text: "肌荒れしやすい" },
  { id: 14, category: "体調チェック", text: "疲れやすい" },
  { id: 15, category: "体調チェック", text: "集中力が続かない" },
  { id: 16, category: "体調チェック", text: "風邪をひきやすい" },
];

export const categories = ["お通じチェック", "食生活チェック", "生活習慣チェック", "体調チェック"];

export const resultTypes: ResultType[] = [
  {
    type: "excellent",
    label: "腸活優等生タイプ",
    range: [0, 3],
    description:
      "腸内環境は比較的良好です！この調子でキープしていきましょう。引き続き発酵食品や食物繊維を意識した食生活を続けることで、さらに腸内環境が整います。",
    advice: [
      "発酵食品（ヨーグルト・納豆・味噌）を毎日1品",
      "水を1日1.5〜2L意識して飲む",
      "食物繊維を3食でバランスよく",
      "7〜8時間の睡眠をキープ",
      "軽い運動（ウォーキング等）を習慣に",
    ],
    color: "#7EC8A4",
    emoji: "🌟",
  },
  {
    type: "moderate",
    label: "腸バランス乱れタイプ",
    range: [4, 7],
    description:
      "腸内環境が乱れがちです。生活習慣を見直すことで改善できます！まずは食事・睡眠・運動の中で1つ改善することから始めてみましょう。",
    advice: [
      "発酵食品を意識して毎日食べる",
      "食物繊維（野菜・きのこ・海藻）を増やす",
      "甘いもの・加工食品を控える",
      "就寝前スマホをやめて睡眠の質を上げる",
      "毎日10〜20分のウォーキング",
    ],
    color: "#F4A340",
    emoji: "⚡",
  },
  {
    type: "tired",
    label: "腸疲労タイプ",
    range: [8, 16],
    description:
      "腸内環境がかなり疲れている可能性があります。本気の腸活ケアが必要です！まずは食生活の改善と腸に優しい生活習慣から始めましょう。腸活サプリメントの活用もおすすめです。",
    advice: [
      "まずは小麦粉・砂糖・加工食品を1週間減らす",
      "プロバイオティクスサプリを検討する",
      "毎食に発酵食品＋食物繊維を取り入れる",
      "水分をしっかり補給（腸のぜん動運動を助ける）",
      "腸活マッサージ（時計回りのお腹マッサージ）",
    ],
    color: "#E8778A",
    emoji: "🆘",
  },
];

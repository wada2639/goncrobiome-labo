export type Column = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  category: string;
  color: string;
};

export const columns: Column[] = [
  {
    id: "01",
    title: "健康の悩みTOP５",
    subtitle: "今の世の中の\"健康の悩み\"",
    description:
      "現代人が抱える健康の悩みランキング。実は腸内環境が多くの悩みの根本原因になっています。食生活の乱れが腸内環境を悪化させ、炎症・代謝異常を引き起こします。",
    image: "/images/health-worries/現代の健康悩みまとめ㉀.png",
    category: "基礎知識",
    color: "#4BA3C3",
  },
  {
    id: "02",
    title: "腸活ってなに？",
    subtitle: "腸の役割を知ろう",
    description:
      "腸は消化・吸収だけでなく、免疫や神経系にも深く関わる重要な臓器。腸内細菌のバランスが全身の健康を左右します。腸活の基本をわかりやすく解説します。",
    category: "基礎知識",
    color: "#7EC8A4",
  },
  {
    id: "03",
    title: "お通じチェックで健康診断！？",
    subtitle: "毎日のお通じが体の声",
    description:
      "お通じの形・色・頻度を見るだけで腸内環境がわかります。ブリストルスケールを使って、あなたのお通じが理想的かチェックしてみましょう。",
    image: "/images/otsuji/お通じチェック.png",
    category: "セルフチェック",
    color: "#F4A340",
  },
  {
    id: "04",
    title: "最近流行りの腸内検査ってなに？",
    subtitle: "種類と知れること",
    description:
      "腸内フローラ検査が話題です。16S rRNA解析などの最新技術で腸内細菌の種類や割合が判明。検査の種類と、検査でわかることを詳しく解説します。",
    category: "最新情報",
    color: "#9B8EC4",
  },
  {
    id: "05",
    title: "直感を上げるには！？",
    subtitle: "腸は第二の脳",
    description:
      "腸には1億個以上の神経細胞があり「第二の脳」と呼ばれています。腸内環境を整えることで直感力・判断力が高まる最新研究をご紹介します。",
    category: "脳腸相関",
    color: "#E8778A",
  },
  {
    id: "06",
    title: "腸活が最先端のスキンケア！？",
    subtitle: "腸ー皮膚相関",
    description:
      "腸と皮膚は「腸皮膚軸（Gut-Skin Axis）」でつながっています。腸内環境を整えると肌荒れ・ニキビが改善するメカニズムを解説します。",
    category: "腸皮膚相関",
    color: "#E8778A",
  },
  {
    id: "07",
    title: "腸活で体のクリーニング力UP！？",
    subtitle: "腎腸相関",
    description:
      "腸は老廃物の排出に重要な役割を担っています。腸と腎臓の関係「腸腎軸」を理解して、体のデトックス力を高めましょう。",
    category: "腎腸相関",
    color: "#4BA3C3",
  },
  {
    id: "08",
    title: "腸活でお酒に強くなる！？",
    subtitle: "肝腸相関",
    description:
      "肝臓と腸は「腸肝循環」でつながっています。腸内細菌がアルコール代謝に影響することが判明。腸活でお酒との付き合い方が変わるかもしれません。",
    category: "肝腸相関",
    color: "#7EC8A4",
  },
  {
    id: "09",
    title: "腸活でメンタルが変わる！？",
    subtitle: "脳腸相関",
    description:
      "幸せホルモン「セロトニン」の約90%が腸で作られます。腸内環境を整えることでうつ・不安が改善する「脳腸軸（Gut-Brain Axis）」のメカニズムを解説します。",
    category: "脳腸相関",
    color: "#9B8EC4",
  },
  {
    id: "10",
    title: "腸活で体臭が消える！？",
    subtitle: "体臭と腸内環境",
    description:
      "腸内腐敗が進むとインドール・スカトールなど体臭の原因物質が増加します。腸内環境を改善することで体臭が変わるメカニズムを解説します。",
    category: "ライフスタイル",
    color: "#F4A340",
  },
  {
    id: "11",
    title: "腸活サプリメントの選び方",
    subtitle: "プロバイオ・プレバイオ",
    description:
      "プロバイオティクス・プレバイオティクス・シンバイオティクスの違いを解説。自分に合ったサプリメントの選び方をわかりやすくご説明します。",
    category: "実践",
    color: "#7EC8A4",
  },
];

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  src: string;
  alt: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "101",
    name: "コーヒー豆 200g",
    price: 980,
    description: "香り高いブレンド豆。",
    src: "/coffeeBeans.png",
    alt: "コーヒー豆",
  },
  {
    id: "102",
    name: "マグカップ",
    price: 1200,
    description: "毎日使える定番マグ。",
    src: "/mug.png",
    alt: "マグカップ",
  },
  {
    id: "103",
    name: "ドリッパー",
    price: 1500,
    description: "ハンドドリップ用。",
    src: "/coffeeDripper.png",
    alt: "ドリッパー",
  },
  {
    id: "104",
    name: "フィルター 100枚",
    price: 600,
    description: "紙フィルター100枚セット。",
    src: "/coffeeFilter.png",
    alt: "コーヒー豆",
  },
  {
    id: "105",
    name: "ケトル",
    price: 3800,
    description: "注ぎやすい細口ケトル。",
    src: "/kettle.png",
    alt: "ケトル",
  },
  {
    id: "106",
    name: "スケール",
    price: 2400,
    description: "抽出用デジタルスケール。",
    src: "/coffeeScale.png",
    alt: "スケール",
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  // ids の順番を保って返す（見た順に表示したいので）
  const map = new Map(PRODUCTS.map((p) => [p.id, p]));
  return ids.map((id) => map.get(id)).filter(Boolean) as Product[];
}

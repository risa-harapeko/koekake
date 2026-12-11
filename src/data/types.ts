export type Situation = {
  slug: string; // 例："morning"
  label: string; // 例："朝の支度"
  order: number; // ホームでの並び順
};

export type Phrase = {
  id: string; // 例："morning-1"
  situationSlug: string;
  text: string; // 言い換え本文
};

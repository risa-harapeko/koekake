import type { Phrase } from "@/data/types";

export type PickResult = {
  phrase: Phrase;
  shownIds: string[];
};

/**
 * 「ほかの言い方」で出す、次の言い換えを選ぶ（純粋関数）。
 * ルールは requirements.md の「6-1」を参照。
 *
 * @param phrases  その場面の言い換え一覧
 * @param shownIds 画面を開いてから、これまでに出した id（古い順）
 * @param rng      0以上1未満の乱数を返す関数（テストのとき差し替える）
 */
export function getNextPhrase(
  phrases: Phrase[],
  shownIds: string[],
  rng: () => number,
): PickResult | null {
  // 1. 言い換えが空なら null
  if (phrases.length === 0) return null;

  // 6. phrases にない id は無視する。重複は先頭の1つだけ残す
  const knownIds = new Set(phrases.map((p) => p.id));
  const shown = shownIds.filter(
    (id, index) => knownIds.has(id) && shownIds.indexOf(id) === index,
  );

  // 2. 候補 ＝ まだ出していないもの
  let candidates = phrases.filter((p) => !shown.includes(p.id));
  let history = shown;

  // 3. 一巡した場合
  if (candidates.length === 0) {
    // 言い換えが1つだけなら、同じものを返す
    if (phrases.length === 1) {
      return { phrase: phrases[0], shownIds: [phrases[0].id] };
    }
    // 直前に出したものだけ除いて、履歴を「直前の1つだけ」にリセットする
    const last = shown[shown.length - 1];
    candidates = phrases.filter((p) => p.id !== last);
    history = [last];
  }

  // 4. 候補から1つ選ぶ（rng が 1 以上でも範囲外にならないようにする）
  const index = Math.min(Math.floor(rng() * candidates.length), candidates.length - 1);
  const phrase = candidates[index];

  // 5. 選んだ id を末尾に足して返す
  return { phrase, shownIds: [...history, phrase.id] };
}

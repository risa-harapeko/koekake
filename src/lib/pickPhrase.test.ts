import { describe, expect, test } from "vitest";
import type { Phrase } from "@/data/types";
import { getNextPhrase } from "./pickPhrase";

const a: Phrase = { id: "a", situationSlug: "test", text: "あ" };
const b: Phrase = { id: "b", situationSlug: "test", text: "い" };
const c: Phrase = { id: "c", situationSlug: "test", text: "う" };
const abc = [a, b, c];

// 乱数を固定値に差し替える
const rng = (value: number) => () => value;

describe("getNextPhrase", () => {
  test("T1: まだ何も出していない。rng 0 なら最初の a、shownIds は [a]", () => {
    const result = getNextPhrase(abc, [], rng(0));
    expect(result).toEqual({ phrase: a, shownIds: ["a"] });
  });

  test("T2: [a] 済み。候補は b, c で、rng 0.99 なら c", () => {
    const result = getNextPhrase(abc, ["a"], rng(0.99));
    expect(result).toEqual({ phrase: c, shownIds: ["a", "c"] });
  });

  test("T3: [a, b] 済み。残りは c だけなので c", () => {
    const result = getNextPhrase(abc, ["a", "b"], rng(0));
    expect(result).toEqual({ phrase: c, shownIds: ["a", "b", "c"] });
  });

  test("T4: 一巡したあと。直前の c は除いて a、shownIds は [c, a]", () => {
    const result = getNextPhrase(abc, ["a", "b", "c"], rng(0));
    expect(result).toEqual({ phrase: a, shownIds: ["c", "a"] });
  });

  test("T4 補足: 一巡後の候補は、直前以外のすべて（rng 0.99 なら b）", () => {
    const result = getNextPhrase(abc, ["a", "b", "c"], rng(0.99));
    expect(result).toEqual({ phrase: b, shownIds: ["c", "b"] });
  });

  test("T5: 言い換えが1つだけなら、同じものを返す（エラーにしない）", () => {
    const first = getNextPhrase([a], [], rng(0));
    expect(first).toEqual({ phrase: a, shownIds: ["a"] });
    const second = getNextPhrase([a], ["a"], rng(0));
    expect(second).toEqual({ phrase: a, shownIds: ["a"] });
  });

  test("T6: 言い換えが空なら null", () => {
    expect(getNextPhrase([], [], rng(0))).toBeNull();
    expect(getNextPhrase([], ["a"], rng(0))).toBeNull();
  });

  test("T7: 同じ入力・同じ rng なら同じ結果で、入力は書き換わらない", () => {
    const phrases = [a, b, c];
    const shownIds = ["a"];
    const first = getNextPhrase(phrases, shownIds, rng(0.5));
    const second = getNextPhrase(phrases, shownIds, rng(0.5));
    expect(second).toEqual(first);
    expect(phrases).toEqual([a, b, c]);
    expect(shownIds).toEqual(["a"]);
  });

  test("T8: 存在しない id（zzz）が混ざっても無視して、通常どおり動く", () => {
    const result = getNextPhrase(abc, ["zzz", "a"], rng(0.99));
    expect(result).toEqual({ phrase: c, shownIds: ["a", "c"] });
  });

  test("T8 補足: zzz だけが入っていても、最初の1つとして動く", () => {
    const result = getNextPhrase(abc, ["zzz"], rng(0));
    expect(result).toEqual({ phrase: a, shownIds: ["a"] });
  });

  test("rng が 1 を返しても、範囲外にならない", () => {
    const result = getNextPhrase(abc, [], rng(1));
    expect(result?.phrase).toEqual(c);
  });

  test("何度も押し続けても、一巡するまで重複せず、連続で同じものも出ない", () => {
    // 簡単な疑似乱数（毎回同じ並びになる）
    let seed = 12345;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const phrases = [a, b, c, { id: "d", situationSlug: "test", text: "え" }];

    let shownIds: string[] = [];
    const history: string[] = [];
    for (let i = 0; i < 40; i++) {
      const result = getNextPhrase(phrases, shownIds, random);
      expect(result).not.toBeNull();
      shownIds = result!.shownIds;
      history.push(result!.phrase.id);
    }

    // 連続で同じものが出ない
    for (let i = 1; i < history.length; i++) {
      expect(history[i]).not.toBe(history[i - 1]);
    }
    // 最初の4回（一巡）は、すべて違うもの
    expect(new Set(history.slice(0, 4)).size).toBe(4);
  });
});

import { describe, expect, test } from "vitest";
import { phrases } from "./phrases";
import { situations } from "./situations";

describe("初期データ（言い換え）", () => {
  test("すべての言い換えが30文字以内", () => {
    const tooLong = phrases.filter((p) => [...p.text].length > 30);
    expect(tooLong.map((p) => p.id)).toEqual([]);
  });

  test("id が重複しない", () => {
    const ids = phrases.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("situationSlug が、6場面のどれかである", () => {
    expect(situations).toHaveLength(6);
    const slugs = new Set(situations.map((s) => s.slug));
    const unknown = phrases.filter((p) => !slugs.has(p.situationSlug));
    expect(unknown.map((p) => p.id)).toEqual([]);
  });
});

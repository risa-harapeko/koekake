import { describe, expect, test } from "vitest";
import { situations } from "@/data/situations";
import { findSituation, getPhrasesBySituation } from "./findSituation";

describe("findSituation", () => {
  test("既知の slug なら、その場面を返す", () => {
    expect(findSituation("morning")).toEqual({
      slug: "morning",
      label: "朝の支度",
      order: 1,
    });
    expect(findSituation("going-out")?.label).toBe("お出かけ前");
  });

  test.each(["abc", "", "Morning", "MORNING", " morning", "constructor", "__proto__", "toString"])(
    "未知の slug「%s」は undefined",
    (slug) => {
      expect(findSituation(slug)).toBeUndefined();
    },
  );
});

describe("getPhrasesBySituation", () => {
  test("既知の slug なら、その場面の言い換え3つを返す", () => {
    const result = getPhrasesBySituation("morning");
    expect(result.map((p) => p.id)).toEqual(["morning-1", "morning-2", "morning-3"]);
    expect(result.every((p) => p.situationSlug === "morning")).toBe(true);
  });

  test.each(["abc", "", "Morning", "constructor", "__proto__"])(
    "未知の slug「%s」は空の配列",
    (slug) => {
      expect(getPhrasesBySituation(slug)).toEqual([]);
    },
  );

  test("6場面すべてに、言い換えが1つ以上ある（空だと getNextPhrase が null になる）", () => {
    expect(situations).toHaveLength(6);
    for (const s of situations) {
      expect(getPhrasesBySituation(s.slug).length).toBeGreaterThan(0);
    }
  });
});

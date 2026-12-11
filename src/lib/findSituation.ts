import { phrases } from "@/data/phrases";
import { situations } from "@/data/situations";
import type { Phrase, Situation } from "@/data/types";

// slug（URL の一部）から、場面と言い換えを引く。
// `obj[slug]` ではなく配列の find / filter で引くので、
// "constructor" や "__proto__" のような変な slug でも、見つからないだけで済む。

export function findSituation(slug: string): Situation | undefined {
  return situations.find((s) => s.slug === slug);
}

export function getPhrasesBySituation(slug: string): Phrase[] {
  return phrases.filter((p) => p.situationSlug === slug);
}

import type { Situation } from "./types";

export const situations: Situation[] = [
  { slug: "morning", label: "朝の支度", order: 1 },
  { slug: "meal", label: "ごはん", order: 2 },
  { slug: "bath", label: "お風呂", order: 3 },
  { slug: "bedtime", label: "寝る前", order: 4 },
  { slug: "tidy", label: "片付け", order: 5 },
  { slug: "going-out", label: "お出かけ前", order: 6 },
];

import type { Phrase } from "./types";

// 初期データ（たたき台）。文言の最終確認は requirements.md の未決事項。
// 文言ルール：責めない・否定しない／30文字以内／「〜しよう」「〜しようか」の形。
export const phrases: Phrase[] = [
  { id: "morning-1", situationSlug: "morning", text: "あと5分で出るよ。まず何からやる？" },
  { id: "morning-2", situationSlug: "morning", text: "靴下をはいたら、ママとハイタッチしよう" },
  { id: "morning-3", situationSlug: "morning", text: "ママは待ってるよ。準備ができたら教えてね" },
  { id: "meal-1", situationSlug: "meal", text: "ひと口だけ、ためしてみようか" },
  { id: "meal-2", situationSlug: "meal", text: "おなかいっぱいなんだね。ここまでにしようか" },
  { id: "meal-3", situationSlug: "meal", text: "あと3回食べたら、ごちそうさまにしよう" },
  { id: "bath-1", situationSlug: "bath", text: "あと3つ数えたら、お風呂に行こうね" },
  { id: "bath-2", situationSlug: "bath", text: "先に頭にする？ 先に体にする？" },
  { id: "bath-3", situationSlug: "bath", text: "お風呂に入ると気持ちいいよ。いっしょに行こう" },
  { id: "bedtime-1", situationSlug: "bedtime", text: "もう寝る時間だよ。絵本は1冊にしようか" },
  { id: "bedtime-2", situationSlug: "bedtime", text: "ねむくないんだね。目をつぶって、ゴロンしていよう" },
  { id: "bedtime-3", situationSlug: "bedtime", text: "今日がんばったこと、1つ教えてくれる？" },
  { id: "tidy-1", situationSlug: "tidy", text: "おもちゃがおうちに帰る時間だよ。どの子から帰す？" },
  { id: "tidy-2", situationSlug: "tidy", text: "ママも手伝うね。ブロックは任せてもいい？" },
  { id: "tidy-3", situationSlug: "tidy", text: "片付けたら、おやつにしようね" },
  { id: "going-out-1", situationSlug: "going-out", text: "出かける前に、トイレに行っておこう" },
  { id: "going-out-2", situationSlug: "going-out", text: "自分で持つ？ ママが持とうか？" },
  { id: "going-out-3", situationSlug: "going-out", text: "今日はどっちの靴にする？" },
];

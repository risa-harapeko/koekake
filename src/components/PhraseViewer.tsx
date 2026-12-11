"use client";

import { Suspense, use, useState } from "react";
import { browser } from "react-dom";
import type { Phrase } from "@/data/types";
import { getNextPhrase } from "@/lib/pickPhrase";

// 本文のわくと、「ほかの言い方」ボタンの高さ。
// 空のわく（fallback）と本物で同じ大きさにして、表示がずれて動かないようにする。
const TEXT_AREA = "min-h-[12rem]";
const BUTTON_AREA = "h-[72px]";

// 最初の言い換えは「ブラウザの中でだけ」ランダムに選ぶ。
// ・ビルドのときに選ぶと、全員に同じものが固定されてしまう
// ・サーバーとブラウザの両方で選ぶと、表示がずれてエラー（ハイドレーションの不一致）になる
// そこで、サーバー側は空のわくだけ描き、ブラウザの準備ができてから選ぶ。
export function PhraseViewer({ phrases }: { phrases: Phrase[] }) {
  return (
    <Suspense fallback={<PhraseFrame />}>
      <BrowserPhraseViewer phrases={phrases} />
    </Suspense>
  );
}

// サーバーが描く「空のわく」。押せない死んだボタンは見せない（場所だけ確保する）。
function PhraseFrame() {
  return (
    <div className="flex flex-1 flex-col">
      <div className={TEXT_AREA} />
      <div className={`mt-auto ${BUTTON_AREA}`} aria-hidden />
    </div>
  );
}

type Picked = { phrase: Phrase; shownIds: string[] };

function BrowserPhraseViewer({ phrases }: { phrases: Phrase[] }) {
  // 「サーバーでは描かない。ブラウザでだけ描く」という印
  use(browser());

  // 画面を開いたときの最初の1つ。shownIds は画面の state で持ち、保存しない
  const [picked, setPicked] = useState<Picked | null>(() =>
    getNextPhrase(phrases, [], Math.random),
  );

  if (picked === null) return <PhraseFrame />;

  function showAnother(current: Picked) {
    const next = getNextPhrase(phrases, current.shownIds, Math.random);
    if (next) setPicked(next);
  }

  return (
    <div className="flex flex-1 flex-col">
      <p
        aria-live="polite"
        className={`${TEXT_AREA} text-3xl font-bold leading-relaxed`}
      >
        {picked.phrase.text}
      </p>
      <button
        type="button"
        onClick={() => showAnother(picked)}
        className={`mt-auto ${BUTTON_AREA} w-full rounded-2xl bg-emerald-700 px-4 text-xl font-bold text-white active:bg-emerald-800`}
      >
        ほかの言い方
      </button>
    </div>
  );
}

import Link from "next/link";

// 全ページ共通の「ホームに戻る」。位置と見た目はこの部品の中で固定する
// （呼ぶ側は何も指定しない）。ホーム自身には置かない。
export function BackToHomeLink() {
  return (
    <nav aria-label="ページ移動" className="mx-auto w-full max-w-md px-4 pt-4">
      <Link
        href="/"
        className="inline-flex min-h-14 items-center rounded-xl border-2 border-zinc-400 bg-white px-5 text-base font-bold text-zinc-900 active:bg-zinc-100"
      >
        ← ホームに戻る
      </Link>
    </nav>
  );
}

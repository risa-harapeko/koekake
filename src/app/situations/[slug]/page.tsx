import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BackToHomeLink } from "@/components/BackToHomeLink";
import { PhraseViewer } from "@/components/PhraseViewer";
import { situations } from "@/data/situations";
import { findSituation, getPhrasesBySituation } from "@/lib/findSituation";

// 一覧にない slug（存在しない URL）が来たときも、完成したページができるまで待ってから返す。
// こうしないと、1回目だけ中身が空のまま 200 で返ってしまい、404 にならない。
export const ensureStatic = "navigation";

// 6場面のページを、ビルドのときにあらかじめ作っておく
export function generateStaticParams() {
  return situations.map((situation) => ({ slug: situation.slug }));
}

// ここでは params を待たない（URL ごとに違う部分は、下の SituationContent で
// <Suspense> の中に入れる）。こうすると、ページの枠が全リンクで使い回せて、
// ページ移動が速くなる。
export default function SituationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <BackToHomeLink />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-8 pt-6">
        <Suspense fallback={<SituationFallback />}>
          <SituationContent params={params} />
        </Suspense>
      </main>
    </>
  );
}

// 場面名の見出し（h-7）と同じ高さの場所を確保して、中身が入ってもずれないようにする
function SituationFallback() {
  return (
    <>
      <div className="h-7" aria-hidden />
      <div className="mt-4 flex flex-1 flex-col" />
    </>
  );
}

async function SituationContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 存在しない場面は「見つかりません」画面にする
  const situation = findSituation(slug);
  if (!situation) notFound();

  return (
    <>
      <h1 className="h-7 text-lg font-bold text-zinc-600">{situation.label}</h1>
      <div className="mt-4 flex flex-1 flex-col">
        <PhraseViewer phrases={getPhrasesBySituation(slug)} />
      </div>
    </>
  );
}

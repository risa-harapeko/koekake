import { notFound } from "next/navigation";
import { BackToHomeLink } from "@/components/BackToHomeLink";
import { PhraseViewer } from "@/components/PhraseViewer";
import { situations } from "@/data/situations";
import { findSituation, getPhrasesBySituation } from "@/lib/findSituation";

// 一覧にない slug（存在しない URL）が来たときも、完成したページができるまで待ってから返す。
// こうしないと、1回目だけ中身が空のまま 200 で返ってしまい、404 にならない。
export const ensureStatic = "navigation";

// このページは「準備ができるまで待ってから表示してよい」と指定する。
// これがないと next dev が「params を <Suspense> の外で読んでいる」と警告する。
// <Suspense> で包むと、「見つかりません」から戻るときに React のエラー #419 が出る。
export const instant = false;

// 6場面のページを、ビルドのときにあらかじめ作っておく
export function generateStaticParams() {
  return situations.map((situation) => ({ slug: situation.slug }));
}

export default async function SituationPage({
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
      <BackToHomeLink />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-8 pt-6">
        <h1 className="text-lg font-bold text-zinc-600">{situation.label}</h1>
        <div className="mt-4 flex flex-1 flex-col">
          <PhraseViewer phrases={getPhrasesBySituation(slug)} />
        </div>
      </main>
    </>
  );
}

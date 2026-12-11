import Link from "next/link";
import { situations } from "@/data/situations";

export default function Home() {
  const sorted = [...situations].sort((a, b) => a.order - b.order);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8">
      <h1 className="text-2xl font-bold">ひとこと言い換え帳</h1>
      {/* 片手の親指で押せるよう、ボタンは画面の下寄せにする */}
      <ul className="mt-auto flex flex-col gap-3 pt-8">
        {sorted.map((situation) => (
          <li key={situation.slug}>
            <Link
              href={`/situations/${situation.slug}`}
              className="flex min-h-[72px] items-center justify-center rounded-2xl bg-emerald-700 px-4 text-xl font-bold text-white active:bg-emerald-800"
            >
              {situation.label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

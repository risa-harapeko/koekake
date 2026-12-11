import { BackToHomeLink } from "@/components/BackToHomeLink";

export default function NotFound() {
  return (
    <>
      <BackToHomeLink />
      <main className="mx-auto w-full max-w-md px-4 py-10">
        <h1 className="text-2xl font-bold">見つかりませんでした</h1>
      </main>
    </>
  );
}

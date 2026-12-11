# つまずきの記録

## 2026-12-12 場面ページ：存在しない slug が、1回目だけ 200 で返った

- **何が起きたか**：`/situations/abc` のような存在しない URL が、1回目は **200**（本文が空）、2回目以降が 404 になった。ビルドの警告は出なかった。
- **原因**：このプロジェクトは `cacheComponents` と `partialPrefetching` が有効。一覧にない URL は、まず中身のない「App Shell」を 200 で返して、あとから中身を流し込む仕組みになっている。その途中で `notFound()` が動くので、状態コードがすでに 200 になっていた。
- **直し方**：場面ページに `export const ensureStatic = "navigation";` を足した。一覧にない URL は、完成したページができるまで待ってから返すので、1回目から 404 になる（Next.js の資料：`ensureStatic`）。
- **採らなかった案**：`params` を `<Suspense>` の中で待つ形。これだと、存在しない URL が常に 200 になってしまう。
- **確認の仕方**：まだ誰も開いていない slug を、curl で2回続けて開き、1回目の応答コードを見る（2回目だけ見ても気づけない）。

## 2026-12-12 Windows の `next start` で、大文字の slug が正しいページを壊した

- **何が起きたか**：`/situations/Morning`（大文字）を先に開いたあと、`/situations/morning` が 404 になった。
- **原因**：Windows のファイルシステムは大文字・小文字を区別しない。`Morning` の「見つかりません」のキャッシュが、`morning` のキャッシュを上書きした。
- **影響**：ローカルの Windows で `next start` を使うときだけ。大文字・小文字を区別する Linux（Vercel など）では起きない。
- **対策**：Windows で確認するときは、大文字の slug（`Morning` など）を開かない。`npm run build` をやり直せば元に戻る。大文字小文字の区別は、単体テスト（`findSituation.test.ts`）で確認している。

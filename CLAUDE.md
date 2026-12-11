# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 現状

「ひとこと言い換え帳」（イラっとした瞬間に、ママが片手で開いて子どもへの言い換えを見つけるアプリ）。今は `create-next-app` の初期状態で、画面・データ・ロジックはまだない。**要件は `requirements.md` が正**。要件にない機能は勝手に足さない。MVP の範囲は同ファイルの「2. スコープ」を見る。

## コマンド

```
npm run dev          # 開発サーバー
npm run build        # 本番ビルド（generateStaticParams のページもここで作られる）
npm run lint         # ESLint（`next lint` ではなく `eslint`）
npx tsc --noEmit     # 型チェック（npm script はない）
```

- 実装のたびに、`npm test`・lint・build・`tsc` を通してから、1機能ごとにコミットする。
- **Vitest はまだ未導入**（`npm test` は存在しない）。入れるときは、先にユーザーに確認する（ライブラリを足すときのルール）。入れたあとの単体実行は `npx vitest run src/lib/pickPhrase.test.ts` の形。
- 確認用に `npm run start` / `dev` を起動したまま放置しない。Windows では直接 node で起動し、使ったポートを調べて止める。
- 「Yes, and don't ask again for npm *」のような広い許可は選ばない。

## Next.js について

`AGENTS.md` のとおり、このバージョン（Next 16 / React 19 / Tailwind 4）は学習済みの知識と違う可能性がある。Next.js の API を使う前に `node_modules/next/dist/docs/` の該当ガイドを読む。

## 設計の要点（要件書から。複数ファイルをまたぐ決まり）

- **構成**：App Router。ホーム `/` と `/situations/[slug]`（6場面を `generateStaticParams` で事前生成）と、存在しない slug 用の not-found。場面ページ同士は直接つなげず、必ずホーム経由（切り替えタブは付けない）。全ページの左上に同じ見た目の「ホームに戻る」を置く。
- **データは `src/data/` にだけ置く**。型は `Situation { slug, label, order }` と `Phrase { id, situationSlug, text }`。コンポーネントに直接書かない。MVP は18個（6場面×3）で、サーバー・DB・外部通信・画像・外部フォントは使わない。
- **「ほかの言い方」のロジックは `src/lib/pickPhrase.ts` の純粋関数** `getNextPhrase(phrases, shownIds, rng)`。画面から切り離して、Vitest でテストする。仕様とテスト T1〜T8 は要件書「6-1」にある。要点：一巡するまで重複なし。一巡後は直前の1つだけを `shownIds` に残して、連続を避ける。phrases が1つなら同じものを返す。空なら `null`。未知の id は無視する。
- 場面ページの `shownIds` は React の state で持つ。**MVP では保存しない**（localStorage などは v1.0 から）。最初の1つは `getNextPhrase(phrases, [], Math.random)`。
- **文言ルール**：責めない・否定しない（「ダメ」「〜しないで」を避ける）。30文字以内。「〜しよう」「〜しようか」の形。
- **UI の数値**：言い換え本文は 24px 以上。場面ボタンと「ほかの言い方」ボタンは高さ 56px 以上で、画面の下側に寄せる。「ホームに戻る」は例外として、全ページの左上に置く（FR-04）。場面ページの操作は「ほかの言い方」と「ホームに戻る」の2つだけ。画面の言葉は日本語。ログイン・広告・アクセス解析なし。

## 進め方のルール

- 説明は日本語で、専門用語に慣れていない人向けに、たとえ話を使ってやさしく。
- ライブラリを足すときは、先にユーザーに確認する。
- つまずきは `docs/trouble-log.md` に、課題1より楽になった点は `docs/smooth-log.md` に記録する。

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ひとこと言い換え帳",
  description: "イラっとした瞬間に、子どもへの言い換えをすぐ見つけるアプリ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

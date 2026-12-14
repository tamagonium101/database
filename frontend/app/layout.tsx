import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soccer Career Timeline",
  description: "選手のチーム変遷とチームのシーズン別メンバー",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="header">
          <Link href="/">Soccer Career Timeline</Link>
        </header>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}

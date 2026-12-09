import type { Metadata } from "next";
import Link from "next/link";
import { origin, siteName } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(origin), title: { default: siteName, template: `%s | ${siteName}` }, description: "積立・国内株・FXの使い方から証券口座の条件を比較できます。", icons: { icon: "/brand.svg" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>
    <header className="mast"><div><Link className="brand" href="/"><span aria-hidden="true" className="mark"/>{siteName}</Link>
    <nav aria-label="主要メニュー"><Link className="homeButton" href="/">ホーム</Link><Link href="/compare/nisa">NISA</Link><Link href="/cards">カード</Link><Link href="/compare/stocks">国内株</Link><Link href="/compare/fx">FX</Link><Link href="/disclosure">比較の基準</Link></nav></div></header>
    {children}
    <footer className="foot"><div><Link className="brand" href="/">{siteName}</Link><nav aria-label="関連情報"><Link href="/compare/nisa">口座を比較</Link><Link href="/articles">記事一覧</Link><Link href="/shindan">診断一覧</Link><Link href="/about">サイト概要</Link><Link href="/disclosure">広告と比較の基準</Link><Link href="/privacy">プライバシー</Link></nav></div></footer>
  </body></html>;
}

import type { Metadata } from "next";
import Link from "next/link";
import { getOffers } from "@/lib/offers";
import { OfferProvider } from "@/components/OfferLink";
import Measurement from "@/components/Measurement";
import MainNav from "@/components/MainNav";
import { origin, siteName } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(origin), title: { default: siteName, template: `%s | ${siteName}` }, description: "積立・国内株・FXの使い方から証券口座の条件を比較できます。", icons: { icon: "/brand.svg" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const offers = getOffers();
  return <html lang="ja"><head>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4671967144014123" crossOrigin="anonymous" />
  </head><body>
    <header className="mast"><div><Link className="brand" href="/"><span aria-hidden="true" className="mark"/>{siteName}</Link>
    <MainNav/></div>
    {Object.values(offers).some(offer => offer.ad?.placements.length) &&
      <p className="siteAdNotice">当サイトはアフィリエイト広告を利用しています。 <Link href="/disclosure#advertisers">広告掲載先と比較方針</Link></p>}
    </header>
    <OfferProvider value={offers}>{children}</OfferProvider><Measurement/>
    <footer className="foot"><div><Link className="brand" href="/">{siteName}</Link><nav aria-label="関連情報"><Link href="/compare/nisa">口座を比較</Link><Link href="/articles">記事一覧</Link><Link href="/shindan">診断一覧</Link><Link href="/about">サイト概要</Link><Link href="/disclosure">広告と比較の基準</Link><Link href="/privacy">プライバシー</Link></nav></div></footer>
  </body></html>;
}

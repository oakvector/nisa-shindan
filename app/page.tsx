import Image from "next/image";
import Link from "next/link";
import CompareTool from "@/components/CompareTool";
import BrokerPair from "@/components/BrokerPair";
import TopicNav from "@/components/TopicNav";
import { pageMeta, origin, siteName } from "@/lib/seo";

export const metadata = pageMeta(`NISAの証券口座比較とクレカ積立の選び方 | ${siteName}`, "手持ちのカードと積立額からNISAの証券口座を比較。国内株の買付代金とFXの為替差損益も試算し、目的に合う公式の取引条件を確認できます。", "/");

export default function Home() {
  return <main className="editorial home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:siteName,url:origin})}}/>
    <section className="hero">
      <h1>はじめての口座、<br/><span>どう選ぶ？</span></h1>
      <div className="heroDialogue">
        <div className="heroQuestion"><Image src="/mame-bird.webp" width={44} height={44} alt="" /><p><strong>まめ</strong>口座って、どこから比べるの？</p></div>
        <p className="heroSpeech"><strong>ポッケ</strong>いま使っているカードから探してみよう。</p>
      </div>
      <div className="heroPaths"><a className="heroLink" href="#compare">条件から探す ↓</a><a href="#broker-pair">2社を見比べる ↓</a></div>
      <Image className="heroArt" src="/wallet-guide.webp" alt="" width={960} height={640} sizes="(max-width: 650px) 32vw, 48vw" priority />
    </section>
    <div id="compare"><TopicNav selected="nisa"/></div><CompareTool topic="nisa"/>
    <BrokerPair/>
    <section className="reading"><h2>口座選びのヒント</h2>
    <div className="readingGrid"><Link href="/articles/credit-card-tsumitate">クレカ積立の還元条件を読む →</Link><Link href="/compare/stocks">1株と100株の買付代金を比べる →</Link><Link href="/compare/fx">為替が1円動いたときの損失を知る →</Link><Link href="/glossary">投資用語の意味を調べる →</Link></div></section>
  </main>;
}

import Image from "next/image";
import Link from "next/link";
import { NisaComparison, BrokerTable } from "@/components/NisaComparison";
import { pageMeta, origin, siteName } from "@/lib/seo";

export const metadata = pageMeta("証券口座選び診断・NISA対応5社比較 | かぶポッケ", "手持ちのカードや毎月の積立額から証券口座の候補を探せます。登録不要の診断、NISA対応5社の条件表、国内株やFXの試算を無料で利用できます。", "/");
export default function Home() {
  return <main className="editorial home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:siteName,url:origin})}}/>
    <section className="hero">
      <h1>あなたに合う<wbr/><b className="keepWords">証券口座を、</b><br/><span>かんたん比較。</span></h1>
      <div className="heroDialogue"><p>手持ちのカードと毎月の積立額から、NISAの口座候補を探せます。</p><small>登録不要・無料 ／ 証券会社・カード会社の公式情報を参照</small></div>
      <div className="heroPaths"><Link className="heroLink" href="/shindan/style">自分に合う口座を探す →</Link><Link href="/compare/nisa#broker-table">証券会社5社を比較する →</Link></div>
      <Image className="heroArt" src="/wallet-guide.webp" alt="" width={960} height={640} sizes="(max-width: 650px) 32vw, 480px" priority />
    </section>
    <section className="diagnosisIntro"><Image src="/mame-bird.webp" alt="" width={48} height={48}/><div><h2>何を比べればいいか迷ったら</h2><p>カード・積立額・1株取引の3問で、条件に合う口座とその理由がわかります。</p><div className="diagnosisLinks"><Link href="/shindan/style">口座選び診断へ →</Link><Link href="/shindan">ほかの診断を見る</Link></div></div></section>
    <section className="reading"><h2>目的から比較する</h2><div className="readingGrid"><Link href="/compare/nisa">NISA・カード積立を比較する →</Link><Link href="/compare/nisa/cash">カードなしのNISA積立を比べる →</Link><Link href="/compare/stocks">1株・100株の買付代金を比べる →</Link><Link href="/compare/fx">FX口座の取引単位・費用を比べる →</Link><Link href="/compare/crypto">ビットコインを1,000円分買う条件を比べる →</Link></div></section>
    <div id="compare"><NisaComparison compact/></div><details className="homeTable" id="home-table"><summary>5社の比較表を開く</summary><BrokerTable/></details>
    <section className="reading"><h2>口座選びのヒント</h2><div className="readingGrid"><Link href="/articles/credit-card-tsumitate">月1万円のポイントと年会費を比べる →</Link><Link href="/articles/nisa-beginner-choice">はじめてのNISA口座の選び方 →</Link><Link href="/glossary">初心者の投資用語集 →</Link></div></section>
    <p className="note"><Link href="/about">運営・編集方針</Link>　<Link href="/disclosure">比較の基準と広告掲載について</Link></p>
  </main>;
}

import Link from "next/link";
import CardComparison from "@/components/CardComparison";
import { cardBrokers, cards } from "@/data/cards";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("NISAのクレカ積立に使えるカード比較｜年会費と対象証券口座", "5社の積立カードから2枚を選び、年会費・積立額・ポイント条件を比較。対象口座と公式の申込先も確認できます。", "/cards");

export default function CardsPage() {
  return <main className="editorial sectionPage cardPage">
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ カード比較</nav>
    <h1><span>NISAの</span><span>積立カード比較</span></h1>
    <CardComparison />
    <section className="cardDirectory"><h2>証券会社からカードを探す</h2>
      <nav className="brokerJumps" aria-label="証券会社からカードを探す">{cardBrokers.map(b =>
        <a key={b.slug} href={"#" + b.slug}>{b.name}</a>)}</nav>
      {cardBrokers.map(b => <section className="directoryGroup" key={b.slug} id={b.slug}>
        <h3>{b.name}</h3><Link href={"/services/" + b.slug}>口座の特徴 →</Link>
        {cards.filter(c => c.broker === b.slug).map(c => <details className="directoryCard" key={c.name}>
          <summary>{c.name}</summary><div id={"card-" + c.id}>
            <p><strong>本会員の年会費</strong>　{c.fee}</p><p>{c.note}</p>
            {c.name === "dカード" && <a href="https://dcard.docomo.ne.jp/std/info/correction20260901.html">年会費の改定内容</a>}
            <div className="cardActions"><a className="detailsLink" href={c.official}>{c.name}の入会条件（公式） →</a><a href={c.rules}>公式の積立条件</a></div>
          </div></details>)}
      </section>)}
    </section>
    <p className="note">対象は掲載5社の代表的な本人カードです。条件確認日 2026年12月9日。</p>
    <Link className="detailsLink" href="/compare/nisa">手持ちのカードと積立額で口座を探す →</Link>
  </main>;
}

import Link from "next/link";
import GuideBubble from "@/components/GuideBubble";
import { cardBrokers, cards } from "@/data/cards";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("NISAのクレカ積立に使えるカード比較｜年会費と対象証券口座", "楽天カード、三井住友カード（NL）、JCB、dカードなどを証券会社別に比較。年会費、最低積立額、ポイントが付く条件と公式の申込先を確認できます。", "/cards");

export default function CardsPage() {
  return <main className="editorial sectionPage cardPage">
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ カード比較</nav>
    <h1>NISAのクレカ積立、<br/>どのカードが使える？</h1>
    <GuideBubble>もう証券口座を持っている？　会社名をタップすると使えるカードに移動できるよ。年会費と、積立以外にいくら買い物するとポイントが付くかを見てね。</GuideBubble>
    <nav className="brokerJumps" aria-label="証券会社からカードを探す">{cardBrokers.map(broker =>
      <a key={broker.slug} href={"#" + broker.slug}>{broker.name}</a>)}</nav>
    {cardBrokers.map(broker => <section className="cardGroup" key={broker.slug} id={broker.slug}>
      <h2>{broker.name}</h2>
      <p className="note">毎月のカード積立は{broker.minimum === 1000 ? "原則1,000" : "100"}円〜10万円。<Link href={"/services/" + broker.slug}>口座の特徴を見る →</Link></p>
      <div className="cardGrid">{cards.filter(card => card.broker === broker.slug).map(card =>
        <article key={card.name} className="cardProfile"><h3>{card.name}</h3>
          <p className="cardFee">本会員の年会費　<strong>{card.fee}</strong></p>
          <p>{card.note}</p>
          {card.name === "dカード" && <a href="https://dcard.docomo.ne.jp/std/info/correction20260901.html">年会費の改定内容</a>}
          <div className="cardActions"><a className="detailsLink" href={card.official} aria-label={card.name + "の入会条件（公式）"}>カードの入会条件を見る →</a>
            <a href={card.rules} aria-label={card.name + "の積立条件（公式）"}>公式の積立条件</a></div>
        </article>)}</div>
    </section>)}
    <section className="reading"><h2>すでにカードを持っている？</h2>
      <p>月々の予算を入れると、年間の積立元本と条件に合う口座を確認できます。カードの入会、証券口座の開設、積立設定はそれぞれ別の手続きです。</p>
      <Link href="/compare/nisa">手持ちのカードと積立額で口座を探す →</Link></section>
    <p className="note">対象は掲載5社の代表的な本人カードです。最終確認日 2026年12月9日。</p>
  </main>;
}

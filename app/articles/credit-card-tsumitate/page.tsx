import Link from "next/link";
import { cards, cardBrokers } from "@/data/cards";
import { project, formatRange, initialConditions, reviewDate } from "@/lib/rewards";
import { pageMeta } from "@/lib/seo";
import OfferLink from "@/components/OfferLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import GuideBubble from "@/components/GuideBubble";

export const metadata = pageMeta("月1万円のクレカ積立は年何ポイント？ 0％の条件と年会費の損益分岐点", "5社の対象カードを同じ積立額で試算。買い物をしない場合、年間利用条件を満たす場合、年会費のあるカードとの差を具体例で比較します。", "/articles/credit-card-tsumitate");
export default function Page() {
  const example = { ...initialConditions, tenure:"later", fund:"low", annualSpend:"0", monthlySpend:"0" };
  const examples = ["smbc-nl","rakuten","jcb-s","au-pay","d-card"];
  const gold = project("d-gold-u",1000,{...example,amount:"100000"})!;
  const standard = project("d-card",1000,{...example,amount:"100000"})!;
  const difference = gold.annual[0] - standard.annual[0];
  return <main className="editorial detail accountPage"><Breadcrumbs items={[{label:"ホーム",href:"/"},{label:"記事一覧",href:"/articles"},{label:"月1万円のクレカ積立"}]}/>
    <h1>月1万円のクレカ積立は、年間何ポイント？</h1>
    <p>月1万円を12回積み立てると、元本は12万円です。同じ金額でも、積立以外にカードを使わない人と、普段の買い物にも使う人では、付くポイントが変わります。</p>
    <section className="reading"><h2>積立専用にした場合の年間ポイント</h2><p>NISAで同じ対象投信を12回購入し、カードは2年目、積立以外の対象利用は0円と仮定。楽天は代行手数料が年0.4%未満の投信です。期間限定特典を除きます。</p>
    <dl className="facts">{examples.map(id=>{const c=cards.find(c=>c.id===id)!;const b=cardBrokers.find(b=>b.slug===c.broker)!;const r=project(id,b.minimum,example)!;
      return <div key={id}><dt><Link href={"/services/"+c.broker}>{b.name}</Link><small className="block">{c.name}</small></dt><dd><strong>{formatRange(r.annual)} {r.unit}／年</strong><p>{r.condition}</p><a href={c.rules}>公式条件</a></dd></div>;
    })}</dl><Link className="detailsLink" href="/compare/nisa">自分の利用額で再計算する →</Link></section>
    <section><h2>年会費の差を積立だけで補える？</h2><p>通常のdカードとdカード GOLD UでNISAに月10万円を積み立てる例です。通常カードは年{formatRange(standard.annual)}ポイント、GOLD Uは年{formatRange(gold.annual)}ポイントで、差は{difference.toLocaleString("ja-JP")}ポイントです。</p>
    <p>仮に1ポイントを1円で使い切れ、GOLD Uの年会費{gold.fee.toLocaleString("ja-JP")}円が満額かかるなら、積立の差から年会費を引くと年{(difference-gold.fee).toLocaleString("ja-JP")}円相当。月1万円では2枚の基本付与数は同じで、積立による上乗せだけでは年会費を補えません。年会費の優遇やポイントの使い道で結論は変わります。</p>
    <p><a href={cards.find(c=>c.id==="d-gold-u")!.official}>GOLD Uの年会費と優遇条件</a> ／ <Link href="/services/monex-sec">マネックス証券の口座条件</Link></p></section>
    <GuideBubble question="あと少し買い物すれば還元が増えるときは？">増えるポイントと、追加で払う買い物代を別々に見てみよう。普段の買い物だけで条件を満たせるかが出発点だよ。</GuideBubble>
    <section className="reading"><h2>カードを持たずに始める場合</h2><p>NISAは税制上の制度で、クレジットカードは支払い方法のひとつです。カードを作る前に、希望の証券会社で現金決済の投信積立や口座への入金方法を確認できます。</p><Link href="/compare/nisa#broker-table">5社の最低積立額と詳細を見る →</Link></section>
    <p className="note">条件確認日　{reviewDate} ／ <Link href="/how-it-works">試算の根拠と対象範囲</Link></p>
    <p><Link href="/articles/d-card-points">dカードの積立額別シミュレーション</Link> ／ <Link href="/articles/sbi-tsumitate-zero">三井住友カード（NL）で付与が0になる条件</Link></p>
    <OfferLink slug="monex-sec" placement="article"/>
  </main>;
}

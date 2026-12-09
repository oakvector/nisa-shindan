import Link from "next/link";
import ArticleEstimate from "@/components/ArticleEstimate";
import Breadcrumbs from "@/components/Breadcrumbs";
import OfferLink from "@/components/OfferLink";
import { cards, cardBrokers } from "@/data/cards";
import { dCardFeeChange, dCardFeeForBillingMonth } from "@/lib/cardFees";
import { initialConditions, project, formatRange } from "@/lib/rewards";
import { pageMeta } from "@/lib/seo";

const title = "dカードのクレカ積立ポイント計算｜月5万・7万・10万円でどう変わる？";
export const metadata = pageMeta(title,"マネックス証券のNISAで通常のdカードとGOLD Uを使ったときの月別・年間ポイントを試算。段階還元の境目と年会費の改定時期を確認できます。","/articles/d-card-points");

export default function Page() {
  const c = cards.find(c=>c.id==="d-card")!;
  const gold = cards.find(c=>c.id==="d-gold-u")!;
  const broker = cardBrokers.find(b=>b.slug===c.broker)!;
  const future = dCardFeeForBillingMonth(dCardFeeChange.firstPossibleDebit,false,null);
  return <main className="editorial detail"><Breadcrumbs items={[{label:"ホーム",href:"/"},{label:"記事一覧",href:"/articles"},{label:"dカードの積立ポイント計算"}]}/>
    <h1>{title}</h1><p>通常のdカードは、月5万円を超えると超えた分の還元率が変わります。最初の5万円、次の2万円、残りの3万円に分けると、積立額を増やしたときの付与数が見えます。</p>
    <section className="reading"><h2>月額が変わると年間の差はどれくらい？</h2><p>対象投信1本をNISAで同じ条件で12回購入する例です。通常分を比較しています。</p>
    <dl className="facts">{[50000,70000,100000].map(n=>{
      const input={...initialConditions,amount:String(n)};
      const ordinary=project(c.id,broker.minimum,input)!;
      const premium=project(gold.id,broker.minimum,input)!;
      return <div key={n}><dt>月{n/10000}万円</dt><dd>dカードは月{(ordinary.annual[0]/12).toLocaleString("ja-JP")} pt・年{formatRange(ordinary.annual)} pt。GOLD Uは年{formatRange(premium.annual)} pt。</dd></div>;
    })}</dl><p>通常のdカードは5万円まで1.1%、5万円超〜7万円の部分は0.6%、7万円超の部分は0.2%。全額に最後の率を掛けると結果がずれます。</p></section>
    <ArticleEstimate kind="d-card"/>
    <section className="reading"><h2>年会費は「判定が始まる月」と「請求月」を分けて見る</h2>
    <p>通常のdカードは2026年12月時点で年会費無料です。{dCardFeeChange.appliesFrom.replace("-","年")}月以降の対象利用の有無で判定が始まり、初年度は無料。2年目以降は前年度に対象利用があれば無料、なければ{dCardFeeChange.feeWithoutUse.toLocaleString("ja-JP")}円です。最初の請求は2028年2月以降で、利用状況が未定なら想定額は{formatRange(future)}円です。</p>
    <p>GOLD Uは年会費3,300円。年齢・年間の対象利用・対象料金プランのいずれかの条件を満たすと、翌年の請求時に前年分が減算されます。ポイントの試算には、この減算を含めていません。</p>
    <p><a href={c.rules}>マネックス証券のdカード積立条件</a> ／ <a href={dCardFeeChange.source}>dカードの年会費改定</a> ／ <a href={gold.official}>GOLD Uの年会費条件</a> ／ 確認日 2026年12月10日</p>
    <p><Link href="/services/monex-sec">マネックス証券の口座条件</Link> ／ <Link href="/articles/credit-card-tsumitate">年会費を考慮した損益分岐点の例</Link></p>
    <OfferLink slug={broker.slug} placement="article"/></section></main>;
}

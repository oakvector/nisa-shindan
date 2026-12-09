import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import GuideBubble from "@/components/GuideBubble";
import OfferLink from "@/components/OfferLink";
import ArticleEstimate from "@/components/ArticleEstimate";
import { cards, cardBrokers } from "@/data/cards";
import { initialConditions, project, formatRange } from "@/lib/rewards";
import { pageMeta } from "@/lib/seo";

const title = "SBI証券のクレカ積立でポイントが付かないのはなぜ？";
export const metadata = pageMeta(title,"三井住友カード（NL）で積立ポイントが0になる条件を、初年度・再入会・前年10万円の境目で確認。毎月の積立額で試算できます。","/articles/sbi-tsumitate-zero");

export default function Page() {
  const card = cards.find(c=>c.id==="smbc-nl")!;
  const broker = cardBrokers.find(b=>b.slug===card.broker)!;
  const cases = [
    {label:"初めて保有した初年度", tenure:"first", spend:"0"},
    {label:"同一カードを再度保有した初年度", tenure:"rejoin", spend:"0"},
    {label:"2年目以降・前年の対象利用99,999円", tenure:"later", spend:"99999"},
    {label:"2年目以降・前年の対象利用100,000円", tenure:"later", spend:"100000"},
  ];
  return <main className="editorial detail"><Breadcrumbs items={[{label:"ホーム",href:"/"},{label:"記事一覧",href:"/articles"},{label:"SBIの積立ポイントが付かない条件"}]}/>
    <h1>{title}</h1><p>三井住友カード（NL）で積立を続けていても、2年目以降は前年の対象利用が10万円未満だと基本の積立ポイントは0です。証券口座の年間積立額と、カード会社が集計する利用額を分けて確認しましょう。</p>
    <section className="reading"><h2>同じ月5万円でも、いつカードを作ったかで変わる</h2>
    <p>月5万円を同じ条件で12回積み立てたときの通常分です。</p><dl className="facts">{cases.map(c=><div key={c.label}><dt>{c.label}</dt><dd>{formatRange(project(card.id,broker.minimum,{...initialConditions,amount:"50000",tenure:c.tenure,annualSpend:c.spend})!.annual)} Vポイント／年</dd></div>)}</dl></section>
    <GuideBubble question="年60万円も積み立てるのに、10万円の利用条件に届かないの？">積立分は対象利用額に入らないよ。カード会社の集計期間と対象になる支払いを見てみよう。入会初年度の優遇も、過去に同じカードを持っていた場合は対象外だよ。</GuideBubble>
    <ArticleEstimate kind="sbi"/>
    <section className="reading"><h2>付かなかった月を確認する順番</h2><ol className="list-decimal pl-6"><li>対象の買付が行われた月と、カードの加入日を確認します。</li><li>初年度の優遇が初回か、2年目以降なら前年の集計期間中に対象の買い物が10万円に達したかを確認します。</li><li>付与は利用月の翌々月10日頃。付与予定日を過ぎているか、Vポイントの履歴と照合します。</li></ol>
    <p>ゴールド・プラチナなどは条件が異なります。この記事の対象は一般の三井住友カード（NL）です。</p>
    <p><a href={card.rules}>三井住友カードの公式条件・付与時期</a> ／ 確認日 2026年12月10日</p>
    <p><Link href="/services/sbi-sec">SBI証券の積立条件と口座開設手順</Link> ／ <Link href="/articles/credit-card-tsumitate">積立専用カードを5社で比較</Link></p>
    <OfferLink slug={broker.slug} placement="article"/></section></main>;
}

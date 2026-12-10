import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import GuideBubble from "@/components/GuideBubble";
import OfferLink from "@/components/OfferLink";
import BrokerPair from "@/components/BrokerPair";
import { NisaComparison } from "@/components/NisaComparison";
import { cardBrokers } from "@/data/cards";
import { initialConditions, project, formatRange } from "@/lib/rewards";
import { pageMeta } from "@/lib/seo";

const title = "松井証券のJCB積立は自分に合う？ 年間ポイントと1株取引の確認ガイド";
export const metadata = pageMeta(title, "JCB カード S・Wの対象条件、月間ショッピング額による積立ポイントの差、国内株を1株から買いたい場合の選び方を確認できます。", "/articles/matsui-for-beginners");

export default function MatsuiForBeginnersPage() {
  const matsui = cardBrokers.find(b => b.slug === "matsui-sec")!;
  const candidates = [matsui, ...cardBrokers.filter(b => b !== matsui)];
  const example = (spend: string) => formatRange(project("jcb-w",matsui.minimum,{...initialConditions, amount:"10000", monthlySpend:spend})!.annual);
  return <main className="editorial sectionPage">
    <Breadcrumbs items={[{label:"ホーム",href:"/"},{label:"記事一覧",href:"/articles"},{label:"松井証券のJCB積立"}]}/>
    <h1>{title}</h1>
    <p className="intro">松井証券で投資信託を積み立てたいときは、カードの発行元と、積立以外の買い物額を確認しましょう。</p>
    <section className="reading"><h2>手持ちのカードと買い方で確認する3項目</h2>
      <dl className="facts">
        <div><dt>カードは対象？</dt><dd>口座と同じ名義で、JCBが発行する対象のJCBオリジナルシリーズを使います。JCBのロゴだけでは判別できません。<a href="https://support.matsui.co.jp/faq/show/51465">対象券種の一覧 ↗</a></dd></div>
        <div><dt>月1万円なら何ポイント？</dt><dd>JCB カード S・Wで毎月同額を12回積み立てる例では、対象ショッピングが毎月5万円未満なら年{example("49999")}、毎月5万円以上なら年{example("50000")} J-POINTです。<a href="#point-simulator">自分の金額で試算する ↓</a></dd></div>
        <div><dt>国内株も1株から買いたい？</dt><dd>松井証券では国内の単元未満株を新規に1株から買うことはできません。すでに持っている単元未満株には売却や単元までの買増しの手続きがあります。<Link href="/compare/stocks">1株購入に対応する口座を見る →</Link></dd></div>
      </dl>
    </section>
    <GuideBubble question="積立に月5万円使えば、ポイントの条件を満たす？">JCB カード S・Wの5万円は、積立以外の対象ショッピングで数えるよ。条件を満たす月も、ポイントは積立額200円ごとに付くよ。</GuideBubble>
    <NisaComparison slug="matsui-sec"/>
    <section className="reading serviceLinks"><h2>口座を選ぶ前に</h2>
      <p>投資信託には信託報酬などの費用があり、元本割れのおそれがあります。対象カード、積み立てたい投信、取引にかかる費用を確認してから判断しましょう。</p>
      <div className="resultLinks"><OfferLink slug="matsui-sec" placement="article"/><Link href="/services/matsui-sec">口座の特徴・開設手順を確認する →</Link></div>
      <details className="simOptions"><summary>松井証券とほかの1社を同じ月額で比較する</summary><BrokerPair candidates={candidates}/></details>
    </section>
    <section className="reading"><h2>取引条件の出典</h2><p>確認日 <time dateTime="2026-12-11">2026年12月11日</time></p>
      <ul className="sources"><li><a href="https://www.matsui.co.jp/fund/card-investments/rule/">松井証券のクレカ積立取引ルール</a></li><li><a href="https://www.jcb.co.jp/usage/card-tsumitate/index.html">JCBの積立ポイントの付与条件</a></li><li><a href="https://www.matsui.co.jp/stock/domestic/tangen/">松井証券の単元未満株の取引ルール</a></li></ul>
      <Link href="/shindan/style">カードと積立額で口座選び診断へ →</Link>
    </section>
  </main>;
}

import Link from "next/link";
import GuideBubble, { GuideTurn } from "@/components/GuideBubble";
import { cardBrokers, cards } from "@/data/cards";
import { accounts, checkedDate, type AccountKey } from "@/data/accounts";
import { pageMeta, origin } from "@/lib/seo";

import { NisaComparison } from "./NisaComparison";
import { brokerTerms } from "@/data/brokerTerms";
import OfferLink from "./OfferLink";

const accountQuestions: Record<AccountKey, string> = {
  sbi: "積立だけにカードを使っても、ずっとポイントが付くの？",
  rakuten: "楽天カードなら、どの投信でもポイントは同じ？",
  monex: "dカードで月500円から始められる？",
  matsui: "カードにJCBと書いてあれば使えるの？",
  musmart: "手元に三菱UFJカードとau PAY カードがあるよ。どこが違うの？",
  click: "画面に出ている株価が、そのまま用意する金額なの？",
  fxneo: "1,000通貨と1万通貨だと、損失も変わる？",
};

export function accountMeta(id: AccountKey) {
  const account = accounts[id];
  return pageMeta(account.name + (["click","fxneo"].includes(id) ? "の取引条件と口座開設の流れ" : "のNISA・クレカ積立条件と口座開設の流れ"), account.description, "/services/" + account.slug);
}

export default function AccountDetail({ id }: { id: AccountKey }) {
  const account = accounts[id];
  const topic = id === "fxneo" ? "fx" : id === "click" ? "stocks" : "nisa";
  const group = { nisa: "クレカ積立の比較", stocks: "国内株の比較", fx: "FXの損益試算" }[topic];
  const broker = cardBrokers.find(b => b.slug === account.slug);
  const supported = cards.filter(c => c.broker === account.slug);

  const crumbs = [{ name: "ホーム", path: "/" }, { name: group, path: "/compare/" + topic }, { name: account.name, path: "/services/" + account.slug }];
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c,i) => ({ "@type":"ListItem", position:i+1, name:c.name, item:origin+c.path })) };
  return <main className="editorial detail accountPage">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ <Link href={"/compare/" + topic}>{group}</Link> ／ {account.name}</nav>
    <header className="accountHeading"><h1>{account.name}の{broker ? "NISA・クレカ積立条件と口座開設の流れ" : "取引条件と口座開設の流れ"}</h1><p>{account.description}</p><a className="skipToOffer" href="#apply">必要書類と手順へ ↓</a> <OfferLink slug={account.slug} placement="detail_top"/></header>

    {broker && <section className="quickFacts" aria-label="クレカ積立の早見表">
      <div><h2>毎月の積立額</h2><p>{broker.minimum === 1000 ? "原則" : ""}{broker.minimum.toLocaleString("ja-JP")}円〜10万円</p></div>
      <div><h2>対象カードの例</h2><p>{supported.map(c => c.name).join("、")}</p><Link href={id === "rakuten" ? "/cards#card-rakuten" : "/cards#" + broker.slug}>{id === "rakuten" ? "楽天カードの年会費と入会条件を見る →" : "カードの年会費を見る →"}</Link></div>
    </section>}
    <GuideBubble question={accountQuestions[id]}>{account.guide}</GuideBubble>
    {broker && <><section className="reading"><h2>相性がよい条件と注意点</h2><p>{broker.highlight}</p><p>{brokerTerms[broker.slug].odd}。{brokerTerms[broker.slug].cost}。<a href={brokerTerms[broker.slug].url}>国内株の公式条件</a></p><Link href="/compare/nisa#broker-pair">同じ条件でほかの口座と比較する →</Link></section><NisaComparison slug={broker.slug}/></>}
    <section className="workedExample"><h2>{broker ? "積立の具体例" : "取引の具体例"}</h2>
      <GuideBubble question={account.example[0]}>{account.example[1]}</GuideBubble>
    </section>
    <section className="accountQuestions"><h2>取引を始める前に知りたいこと</h2>
      {account.facts.map(([question, answer], i) => <details key={question} open={i === 0}>
        <summary><span className="questionName">まめ</span>{question}</summary>
        <div className="guideChat"><GuideTurn speaker="ポッケ">{answer}</GuideTurn></div>
      </details>)}
    </section>
    <section className="decision" id="apply" aria-labelledby="apply-title">
      <h2 id="apply-title">{id === "fxneo" ? "FXネオの取引条件を確認する" : "口座開設の手順を確認する"}</h2>
      <ol className="openSteps"><li>公式案内で口座の種類を選び、本人情報を入力します。</li><li>マイナンバー確認書類と本人確認書類を用意します。提出できる組み合わせや撮影方法は申込先で確認してください。</li><li>審査後の案内に従ってログインし、取引や積立の設定を行います。</li></ol>
      <GuideBubble question="進む前に何を確認すればいい？">{account.beforeApply}</GuideBubble>
      <p className="note">{id === "fxneo" ? "為替の急変時には、預けた証拠金を上回る損失が生じる場合があります。" : "株式・投資信託には元本割れのリスクがあります。"}</p>
      <OfferLink slug={account.slug} placement="detail_end"/>
    </section>
    <nav className="backChoices" aria-label="比較を続ける"><Link href={"/compare/" + topic}>← {group}に戻る</Link>{broker && <Link href="/compare/nisa#broker-pair">他の証券会社と見比べる →</Link>}</nav>
    <h2>更新履歴</h2><p>2026年12月9日　取引条件の出典と申込み前の確認事項を整理しました。</p>
    <h2>条件の出典</h2><p className="note">確認日 <time dateTime={checkedDate}>2026年12月9日</time></p><ul className="sources">{account.sources.map(([label,url]) => <li key={url}><a href={url}>{label} ↗</a></li>)}</ul>
  </main>;
}

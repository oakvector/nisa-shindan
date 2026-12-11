import Link from "next/link";
import { fxServices, fxChecked } from "@/data/fx";
import GuideBubble from "./GuideBubble";
import OfferLink from "./OfferLink";

export default function FxDetail({slug}: {slug: keyof typeof fxServices}) {
  const account = fxServices[slug];
  const checked = "checked" in account ? account.checked : fxChecked;
  return <main className="editorial sectionPage">
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ <Link href="/compare/fx">FX口座</Link> ／ {account.name}</nav>
    <h1>{account.title}</h1><p className="intro">{account.lead}</p>
    <section className="reading"><h2>米ドルをいくら取引する？</h2>
      <dl className="facts"><div><dt>1,000米ドル</dt><dd>{account.small}</dd></div>
        <div><dt>1万米ドル</dt><dd>{account.large}</dd></div></dl>
      <GuideBubble question="同じ1円の円高で、損失はどう変わる？">米ドルを買った場合、1,000米ドルなら1,000円、1万米ドルなら1万円の為替差損だよ。手数料やスプレッドなどを除いた例だよ。</GuideBubble>
    </section>
    <section className="reading"><h2>注文前に見る費用とリスク</h2>
      <p>{account.fee}</p><p>{account.check}</p>
      <p>スワップポイントは支払いになることがあります。相場の急変時は想定した価格で決済できず、預けた証拠金を超える損失が生じるおそれがあります。</p>
      <OfferLink slug={slug} placement="fx_detail"/>
    </section>
    <section className="reading"><h2>取引条件の出典</h2><p>確認日 <time dateTime={checked}>{checked}</time></p>
      <ul className="sources">{account.sources.map(([name, url]) => <li key={url}><a href={url}>{name} ↗</a></li>)}</ul>
    </section>
  </main>;
}

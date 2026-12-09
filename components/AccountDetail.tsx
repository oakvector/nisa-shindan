import Link from "next/link";
import { accounts, checkedDate, type AccountKey } from "@/data/accounts";
import { pageMeta, origin } from "@/lib/seo";

// Store the advertiser-approved text creative verbatim, including its impression pixel.
// Empty settings deliberately render an ordinary, untracked official link.
const creatives: Record<AccountKey, string | undefined> = {
  musmart: process.env.A8_MUSMART_HTML, matsui: process.env.A8_MATSUI_HTML,
  click: process.env.A8_GMO_STOCK_HTML, fxneo: process.env.A8_GMO_FX_HTML,
};

export function accountMeta(id: AccountKey) {
  const account = accounts[id];
  return pageMeta(account.name + "の口座・申込条件", account.description, "/services/" + account.slug);
}

export default function AccountDetail({ id }: { id: AccountKey }) {
  const account = accounts[id];
  const topic = id === "fxneo" ? "fx" : id === "click" ? "stocks" : "nisa";
  const group = { nisa: "クレカ積立の比較", stocks: "国内株の比較", fx: "FXの損益試算" }[topic];
  const creative = creatives[id]?.trim();
  const crumbs = [{ name: "ホーム", path: "/" }, { name: group, path: "/compare/" + topic }, { name: account.name, path: "/services/" + account.slug }];
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c,i) => ({ "@type":"ListItem", position:i+1, name:c.name, item:origin+c.path })) };
  return <main className="editorial detail">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ <Link href={"/compare/" + topic}>{group}</Link> ／ {account.name}</nav>
    <h1>{account.name}</h1><p className="intro">{account.description}</p>
    <p className="note">条件確認日 <time dateTime={checkedDate}>2026年12月9日</time></p>
    <dl className="facts">{account.facts.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <section className="decision"><h2>口座の条件を公式サイトで確認</h2>
      <p>{id === "fxneo" ? "取引単位・証拠金・スプレッドを確認し、ご自身が負担できる損失の範囲でご判断ください。" : "必要書類と対象サービスを確認してから、お手続きください。株式・投資信託には元本割れのリスクがあります。"}</p>
      {creative ? <aside aria-label="広告"><strong>広告（PR）</strong><div className="creative" dangerouslySetInnerHTML={{__html: creative}} /></aside> :
        <a className="action" href={account.official}>{account.name}の公式サイトへ ↗</a>}
    </section>
    <h2>条件の出典</h2><ul className="sources">{account.sources.map(([label,url]) => <li key={url}><a href={url}>{label} ↗</a></li>)}</ul>
    <Link href={"/compare/" + topic}>← {group}に戻る</Link>
  </main>;
}

import Link from "next/link";
import { notFound } from "next/navigation";
import CompareTool from "@/components/CompareTool";
import FxComparison from "@/components/FxComparison";
import GlossaryText from "@/components/GlossaryText";
import { NisaComparison, BrokerTable } from "@/components/NisaComparison";
import BrokerPair from "@/components/BrokerPair";
import TopicNav from "@/components/TopicNav";
import { topics, type Topic } from "@/data/accounts";
import { origin, pageMeta } from "@/lib/seo";

export function generateStaticParams() { return Object.keys(topics).map(topic => ({ topic })); }
export const dynamicParams = false;

async function readTopic(params: Promise<{ topic: string }>) {
  const { topic } = await params;
  if (!Object.hasOwn(topics, topic)) notFound();
  return topic as Topic;
}
export async function generateMetadata({ params }: PageProps<"/compare/[topic]">) {
  const key = await readTopic(params);
  return pageMeta(topics[key].title, key === "nisa" ? "対象カードと積立額を指定し、5社の年間ポイントの幅・年会費・0％になる条件をグラフと比較表で確認できます。" : topics[key].description, "/compare/" + key);
}

const guides = {
  nisa: { heading: "カード名と発行会社を照合する", text: "同じ国際ブランドでも、提携カードと発行会社のオリジナルカードで積立の対象が異なることがあります。カード裏面の発行元を確かめ、候補の詳細ページから対象券種を照合してください。年間の積立元本は毎月の設定額の12倍で、運用成果やポイントは含みません。", href: "/articles/credit-card-tsumitate", link: "クレカ積立の比較ポイント" },
  stocks: { heading: "1株の注文では約定時刻も確認", text: "例えば1株2,400円の銘柄なら、100株の買付代金は24万円です。1株で注文する場合は少額から試算できますが、同じ銘柄でも単元注文と使える注文方法が異なります。プチ株は注文を受けた時間帯に応じて始値で約定する仕組みです。", href: "/services/musmart-sec", link: "プチ株の対象と取引ルール" },
  fx: { heading: "通貨量を変えて損失額を読む", text: "米ドル買いで1円円高になったとき、1,000通貨なら約1,000円、1万通貨なら約1万円の為替差損です。預けた金額が同じでも保有数量で損失額は変わります。実際の決済額には売値と買値の差なども影響します。", href: "/services/gmo-fxneo", link: "FXネオの取引条件と公式資料" },
};
export default async function Page({ params }: PageProps<"/compare/[topic]">) {
  const key = await readTopic(params);
  const topic = topics[key];
  const guide = guides[key];
  const crumb = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"ホーム",item:origin+"/"},
    {"@type":"ListItem",position:2,name:topic.title,item:origin+"/compare/"+key}
  ]};
  return <main className="editorial sectionPage">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(crumb)}}/>
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ {topic.label}</nav>
    <h1>{topic.title}</h1><p className="intro">{topic.description}</p>
    <TopicNav selected={key}/>
    {key === "nisa" && <p><Link className="detailsLink" href="/compare/nisa/cash">カードを作らずに積み立てるなら、現金積立5社比較へ →</Link></p>}
    {key === "fx" && <FxComparison/>}
    {key === "nisa" ? <><NisaComparison/><BrokerTable/><BrokerPair/></> : <CompareTool topic={key}/>}
    {key === "nisa" && <section className="reading"><h2>試算の条件を詳しく調べる</h2><div className="readingGrid"><Link href="/articles/sbi-tsumitate-zero">SBI証券でポイントが付かないとき</Link><Link href="/articles/d-card-points">dカードで月5万・7万・10万円のポイントを計算</Link></div></section>}
    <section className="reading"><h2>{guide.heading}</h2><p><GlossaryText text={guide.text} /></p><Link href={guide.href}>{guide.link} →</Link>{key === "stocks" && <p><Link href="/shindan/one-share">1株デビュー診断で、自分の確認ポイントを知る →</Link></p>}</section>
    {key === "fx" && <section className="reading"><h2>FX口座別の取引ガイド</h2><Link href="/services/fxtf">FXTF GX-FXの取引単位と建玉連動手数料を読む →</Link></section>}
  </main>;
}

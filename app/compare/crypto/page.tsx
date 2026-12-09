import Link from "next/link";
import CryptoComparison from "@/components/CryptoComparison";
import GuideBubble from "@/components/GuideBubble";
import OfferLink from "@/components/OfferLink";
import TopicNav from "@/components/TopicNav";
import { cryptoChecked, exchanges } from "@/data/crypto";
import { getOffers } from "@/lib/offers";
import { origin, pageMeta } from "@/lib/seo";
import "./crypto.css";

const title = "ビットコインを1,000円分買うなら？ 暗号資産取引所3社を比較";
const path = "/compare/crypto";
export const metadata = pageMeta(title, "GMOコイン・Coincheck・SBI VCトレードのビットコイン現物を比較。予算別に販売所と取引所の最低注文条件を試算し、日本円の出金手数料も確認できます。", path);

export default function CryptoPage() {
  const offers = getOffers();
  const hasAds = exchanges.some(ex => offers[ex.slug]?.ad?.placements.includes("crypto_comparison"));
  const crumb = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"ホーム",item:origin+"/"},
    {"@type":"ListItem",position:2,name:"暗号資産の比較",item:origin+path},
  ]};
  return <main className="editorial sectionPage cryptoPage">
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ 暗号資産の比較</nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(crumb)}}/>
    <header className="cryptoHero"><p>暗号資産の現物取引{hasAds && " ／ 広告（PR）を含みます"}</p><h1>ビットコインを<br/><em>1,000円分</em>買うなら？</h1>
      <p>同じ予算でも、販売所と取引所では注文できる数量が違います。国内3社の最低注文条件と、日本円に戻して出金するときの費用を比べられます。</p>
      <a href="#crypto-budget">予算を選んで比べる ↓</a>
    </header>
    <TopicNav selected="crypto"/>
    <CryptoComparison/>
    <section className="reading"><h2>「販売所」と「取引所」で何が変わる？</h2>
      <GuideBubble question="売買手数料が無料なら、1,000円で買った分はすぐ1,000円で売れる？">販売所では、会社が示す買値と売値に差があるよ。たとえば1 BTCを買う価格が1,000万円、売る価格が980万円なら、1,000円で買った0.0001 BTCを同時点で売ると980円。価格差だけで20円変わるんだ。</GuideBubble>
      <p>この価格差をスプレッドといいます。上の数字は仕組みを示す例です。取引所では、買い手と売り手が出した注文が価格ごとに「板」に並びます。希望の価格や数量で売買が成立するか、別途手数料がかかるかも確認しましょう。</p>
    </section>
    <section className="reading"><h2>日本円の出金手数料と各社の確認先</h2>
      <div className="cryptoCards">{exchanges.map(ex => <article key={ex.slug} id={ex.slug}>
        <h3>{ex.name}</h3><small>暗号資産交換業・関東財務局長 {ex.registration}</small>
        <p><strong>出金時の費用</strong><br/>{ex.withdrawal}</p>
        <div className="cryptoSources">{ex.sources.map(([label,url]) => <a key={url} href={url}>{label}</a>)}</div>
        <OfferLink slug={ex.slug} placement="crypto_comparison"/>
      </article>)}</div>
    </section>
    <section className="reading"><h2>比較対象とリスク</h2>
      <p>金融庁の登録一覧にあり、日本円でのビットコイン現物購入と出金の条件を公式情報で確認できた3社を掲載しています。広告報酬は表示順や試算に使用しません。暗号資産には大きな価格変動があり、売却時に購入額を下回る場合があります。</p>
      <p>条件の確認日 <time dateTime={cryptoChecked}>{cryptoChecked.replace("-", "年").replace("-", "月")}日</time> ／ <a href="https://www.fsa.go.jp/menkyo/menkyoj/kasoutuka.pdf">金融庁の登録一覧</a> ／ <Link href="/disclosure">広告と比較の基準</Link></p>
    </section>
  </main>;
}

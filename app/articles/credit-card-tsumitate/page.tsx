import Link from "next/link";
import GuideBubble from "@/components/GuideBubble";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("クレカ積立のポイント条件の読み方｜月1万円で比較", "月1万円の積立を例に、年会費、普段の買い物額、対象ファンドの違いがポイントにどう影響するかを説明します。", "/articles/credit-card-tsumitate");

export default function Page() {
  return <main className="editorial detail accountPage">
    <nav aria-label="パンくず"><Link href="/">ホーム</Link> ／ <Link href="/articles">記事一覧</Link> ／ クレカ積立</nav>
    <h1>クレカ積立のポイント、月1万円ならどう読む？</h1>
    <GuideBubble question="還元率が0.5％なら、月1万円で毎回50ポイントもらえる？">カードごとに条件があるよ。いつもの買い物額と、積み立てたい投信を手元に置いて見てみよう。</GuideBubble>
    <section className="workedExample"><h2>同じ月1万円でも、付与の条件が違う</h2>
      <p>月1万円の0.5％は50円相当。12回なら600円相当です。これは、毎回対象になり、1ポイントを1円相当で使える場合の概算。積立元本12万円とは別に考えます。</p></section>
    <section><h2>手持ちのカードでは何を確認する？</h2><dl className="facts">
      <div><dt>三井住友カード（NL）</dt><dd>基本の積立還元は初年度0.5％。2年目以降は前年の対象利用が10万円以上かを確認します。毎月1万円を積み立てても、積立分はこの判定に入りません。<br/><a href="https://www.smbc-card.com/nyukai/merit/tsumitate_details_classic.jsp">三井住友カードの適用条件</a></dd></div>
      <div><dt>楽天カード</dt><dd>通常カードでは、ファンドの代行手数料が年率0.4％（税込）未満なら積立額の0.5％、同0.4％以上なら1％が目安です。代行手数料は保有コストの一部なので、還元率と一緒にファンドの信託報酬を確認します。<br/><a href="https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard/list.html">楽天証券のファンド別還元率</a></dd></div>
      <div><dt>JCB カード S・W</dt><dd>松井証券では積立以外の対象ショッピングが月5万円未満の場合、これらのカードの積立分にポイントは付きません。普段の対象利用が月3万円なら、積立額を増やしてもこの条件は満たせません。<br/><a href="https://www.matsui.co.jp/fund/card-investments/rule/">松井証券のカード別の条件</a></dd></div>
    </dl></section>
    <section className="reading"><h2>カードを増やす前に、年会費も引いてみよう</h2>
      <p>仮に積立で年間600円相当が付き、カードの年会費が1,000円なら、積立特典だけで見ると年400円の持ち出しです。すでに持っているカード、新しく作るカードの順に試すと、自分にとっての差額がわかります。</p>
      <div className="readingGrid"><Link href="/compare/nisa#broker-pair">証券会社2社の条件を比べる →</Link><Link href="/cards">5社の対象カードと年会費を見る →</Link></div>
    </section>
  </main>;
}

import { getOffers } from "@/lib/offers";
import GuideBubble from "@/components/GuideBubble";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("広告掲載と比較の基準","かぶポッケの比較対象、表示順、出典、広告リンクの扱いを説明します。","/disclosure");
export default function Page() {
  const advertisers = Object.values(getOffers()).filter(offer => offer.ad?.placements.length);
  return <main className="editorial detail"><h1>広告掲載と比較の基準</h1>
  <GuideBubble question="広告がある口座が先に出るの？">紹介料で並べ替えることはないよ。手持ちのカードや積立額など、選んだ条件に合う口座を表示するよ。</GuideBubble>
  <section id="advertisers"><h2>広告掲載先</h2>
  <p>提携先へのリンクやバナーを経由して口座開設やカード発行などが成立すると、運営者が紹介料を受け取る場合があります。</p>
  {advertisers.length > 0 ? <ul>{advertisers.map(offer => <li key={offer.name}>{offer.name}</li>)}</ul> : <p>現在、提携広告の掲載はありません。</p>}
  </section>
  <h2>掲載対象と順序</h2><p>カード積立では公式資料で対象カードと月額範囲を確認できた5社を掲載しています。カードと積立額が合う候補を表示し、国内株は買付単位で絞り込みます。すべての金融機関を網羅する一覧ではありません。紹介料は表示順や試算結果に影響しません。</p>
  <h2>情報の確認方法</h2><p>各社の取引ルールやFAQを参照し、詳細ページに確認日と出典を掲載します。手数料、対象カード、申込条件は更新されることがあります。手続きの前にリンク先の最新条件をご確認ください。</p>
  <h2>試算と投資リスク</h2><p>試算は入力値を用いた概算です。個別銘柄の推奨や将来の利益を示すものではありません。株式・投資信託は価格変動により元本を割り込むことがあります。FXは証拠金を上回る損失が生じる場合があります。</p></main>;
}

import GuideBubble from "@/components/GuideBubble";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("比較ツールの使い方","カード積立・国内株・FXの試算と口座条件の読み方をご案内します。","/how-it-works");
export default function Guide() {
  return <main className="editorial detail"><h1>比較ツールの使い方</h1>
  <GuideBubble question="最初はどこを押せばいい？">積立なら手持ちのカード、国内株なら買いたい株数、FXなら取引数量。試したいものを下から選んでね。</GuideBubble>
<dl className="facts">
  <div><dt>NISAで積み立てる</dt><dd>毎月の金額と使いたいカードを選ぶと、年間の積立元本と該当口座が表示されます。ポイント進呈には券種や利用金額の条件があります。<br/><Link href="/compare/nisa">カードを選ぶ →</Link></dd></div>
  <div><dt>国内株を買う</dt><dd>想定株価と株数を選び、必要な買付代金を試算します。詳細ページで注文方法を確認できます。<br/><Link href="/compare/stocks">買付代金を試算する →</Link></dd></div>
  <div><dt>FXを調べる</dt><dd>取引数量と為替の値動きを入力します。プラスとマイナスの両方向で試し、損失額を確認してください。<br/><Link href="/compare/fx">為替差損益を試算する →</Link></dd></div></dl>
  <Link href="/shindan">これまでの口座選び診断を利用する →</Link></main>;
}

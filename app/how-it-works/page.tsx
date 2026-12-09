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
  <h2>年間ポイントの計算方法</h2><p>積立額×12が年間元本です。年間ポイントは、各社の付与単位で求めた月のポイント×12。同じ対象投信と利用条件が12回続くと仮定し、買付日や入会周年をまたぐ実績の予測には使いません。詳細条件が未指定なら取り得る幅を表示します。</p>
  <p>年会費とポイントは別の単位です。年会費ありのカードは、年会費÷年間ポイントで、費用を補うのに必要な1ポイントの価値を表示します。個別の交換先、税金、運用損益は試算の対象外です。</p>
  <p><a href="https://www.smbc-card.com/mem/for_sbi/tsumitate/pop/index.jsp">三井住友カードの端数処理</a> ／ <a href="https://info.monex.co.jp/fund/tsumitate/card-tsumitate/dcard/index.html">マネックス証券の区分別計算方法</a></p>
  <h2>候補と表示順</h2><p>比較表は固定順、候補はカード・積立額との一致で絞ります。口座選び診断は、指定したカード、積立の最低額、国内株を1株から買えるかを照合し、条件をすべて満たす候補を比較表と同じ順序で表示します。未定の項目では絞り込みません。</p>
  <Link href="/shindan">これまでの口座選び診断を利用する →</Link></main>;
}

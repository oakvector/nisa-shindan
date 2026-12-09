"use client";

import { useState } from "react";
import Link from "next/link";
import { accounts, type Topic, type AccountKey } from "@/data/accounts";

import GuideBubble from "@/components/GuideBubble";
import { cardBrokers, cards } from "@/data/cards";

const yen = (n: number) => n.toLocaleString("ja-JP") + "円";

function ResultLinks({ slug, name }: { slug: string; name: string }) {
  return <div className="resultLinks">
    <Link className="action" href={"/services/" + slug + "#apply"} aria-label={name + "の申込み前の確認へ"}>申込み前の確認へ →</Link>
    <Link href={"/services/" + slug} aria-label={name + "の特徴を読む"}>口座の特徴を読む</Link>
  </div>;
}

function Candidate({ id, question, note }: { id: AccountKey; question: string; note: string }) {
  const account = accounts[id];
  return <li><h3>{account.name}</h3>
    <GuideBubble question={question}>{note}</GuideBubble>
    <ResultLinks slug={account.slug} name={account.name}/>
  </li>;
}

export default function CompareTool({ topic }: { topic: Topic }) {
  const [amount, setAmount] = useState("10000");
  const [card, setCard] = useState("");
  const [price, setPrice] = useState("2400");
  const [shares, setShares] = useState("1");
  const [units, setUnits] = useState("1000");
  const [move, setMove] = useState("-1");
  const money = Number(amount);
  const cardValid = Number.isInteger(money) && money >= 100 && money <= 100000;
  const stockValid = price.trim() !== "" && Number(price) > 0 && Number(price) <= 10000000;
  const fxValid = move.trim() !== "" && Number.isFinite(Number(move)) && Math.abs(Number(move)) <= 100;
  const matchedBrokers = cardBrokers.filter(broker =>
    money >= broker.minimum && (!card || cards.some(c => c.broker === broker.slug && c.name === card) ||
      (card === "その他の対象JCBオリジナルシリーズ" && broker.slug === "matsui-sec"))
  );

  const selectedCard = cards.find(c => c.name === card);
  const selectedBroker = cardBrokers.find(b => b.slug === selectedCard?.broker);
  return <section className="workbench" aria-label="口座の比較ツール">
    {topic === "nisa" && <>
      <h2>毎月いくら積み立てる？</h2>
      <GuideBubble question={card ? "このカードなら、どの口座で使える？" : "積み立てる口座、何から選べばいい？"}>{selectedCard && selectedBroker ? (cardValid && money < selectedBroker.minimum ? `${selectedCard.name}を使うなら、${selectedBroker.name}では原則月${yen(selectedBroker.minimum)}から。下の金額ボタンで試せるよ。` : `${selectedCard.name}なら、掲載している口座では${selectedBroker.name}で積み立てられるよ。貯まるポイントや年会費は下のカード比較で確認してね。`) : card ? "JCBオリジナルシリーズでも発行会社や券種によって対象が変わるよ。松井証券の対象カード一覧で正式名を確かめてね。" : "まずは財布のカードを選んでみて。まだ決めていなければ「指定なし」のまま、毎月いくら続けられそうか試してみよう。"}</GuideBubble>
      <nav className="chooseCard" aria-label="別の探し方"><Link href="/cards">これからカードを作る →</Link><a href="#broker-pair">口座を2社並べて比べる ↓</a></nav>
      <div className="fields"><label>毎月の積立額（円）<input type="number" min="100" max="100000" step="1" value={amount} onChange={e=>setAmount(e.target.value)} /></label>
      <label>使いたいカード<select value={card} onChange={e=>setCard(e.target.value)}><option value="">指定なし</option>{cards.map(c=><option key={c.name}>{c.name}</option>)}<option>その他の対象JCBオリジナルシリーズ</option></select></label></div>
      <div className="amountPresets" role="group" aria-label="積立額の入力例">{[1000, 10000, 30000].map(n =>
        <button type="button" key={n} aria-pressed={amount === String(n)} onClick={() => setAmount(String(n))}>{yen(n)}</button>)}</div>
      <div>{cardValid ? <>
        <p className="estimate" aria-live="polite">月{yen(money)}なら、年間の積立元本は <strong>{yen(money*12)}</strong><small>同じ金額を12回積み立てた合計。値上がり・値下がりとポイントは含みません。</small></p>
        <h3 className="listTitle" aria-live="polite">この条件で選べる口座 <small>{matchedBrokers.length}社</small></h3>
        <ul className="candidates resultCards">{matchedBrokers.map(broker => <li key={broker.slug}>
          <h3>{broker.name}</h3>
          {!selectedCard && <p className="matchReason">{card || cards.filter(c => c.broker === broker.slug).map(c => c.name).join("・")} ／ 月{yen(money)}で比較</p>}
          <GuideBubble question={selectedCard ? `${selectedCard.name}で月${yen(money)}。ポイントで見ておくことは？` : broker.question}>
            {selectedCard?.pointTip ?? broker.highlight}
          </GuideBubble>
          <ResultLinks slug={broker.slug} name={broker.name}/>
          <Link className="cardConditions" href={selectedCard ? "/cards#card-" + selectedCard.id : "/cards#" + broker.slug}>カードの年会費と積立条件</Link>
        </li>)}</ul>
        {matchedBrokers.length === 0 && <p className="note">このカードでの積立は原則月1,000円からです。金額を変更すると口座の条件を確認できます。</p>}
      </> : <p className="estimate">カード積立の試算は、月100円〜100,000円の整数で比較できます。</p>}</div></>}
    {topic === "stocks" && <>
      <h2>株を買うのにいくら必要？</h2>
      <GuideBubble question="1株と100株、必要なお金はどれくらい違うの？">同じ株価のまま、1株と100株を切り替えてみて。買付代金だけでなく、注文できる銘柄や値段の決まり方にも違いがあるよ。</GuideBubble>
      <div className="fields"><label>想定する1株の価格（円）<input type="number" value={price} min="0.1" max="10000000" step="any" onChange={e=>setPrice(e.target.value)}/></label>
      <label>買いたい株数<select value={shares} onChange={e=>setShares(e.target.value)}><option value="1">1株</option><option value="100">100株</option></select></label></div>
      <div>{stockValid ? <><p className="estimate" aria-live="polite">概算の買付代金 <strong>{yen(Number(price)*Number(shares))}</strong>（手数料等を除く）</p>
      <ul className="candidates resultCards">{shares==="1" ? <><Candidate id="musmart" question="プチ株は今の株価で買えるの？" note="注文は成行でまとめて執行されるよ。注文時刻によって成立するタイミングが変わるので、画面で見た株価と差が出ることがあるよ。"/><Candidate id="sbi" question="100株分の資金がなくても買える？" note="S株なら対象の国内株を1株から買えるよ。最初に、買いたい銘柄がS株の対象か確かめよう。"/><Candidate id="rakuten" question="かぶミニは買うタイミングで費用も変わる？" note="寄付取引のスプレッドはゼロ。リアルタイム取引の価格には0.22％のスプレッドが含まれるよ。"/><Candidate id="monex" question="ワン株を午前中に頼んだら、いつ買える？" note="原則11時30分までの当日分の注文は、午後の取引開始時の価格で成立するよ。希望価格を指定する注文はできないよ。"/></> : <><Candidate id="click" question="100株買うなら、どの口座を使う？" note="国内の現物株には証券取引口座を使うよ。銘柄の売買単位と、NISAで注文したい場合は口座区分も確認してね。"/><Candidate id="musmart" question="100株の注文もプチ株と同じ？" note="単元株とプチ株では注文ルールが違うよ。買いたい銘柄の売買単位に合わせて注文画面を選ぼう。"/></>}</ul></> : <p className="estimate">想定株価には0円を超える1,000万円以下の値を入力してください。</p>}</div></>}
    {topic === "fx" && <>
      <h2>為替が動くと損益はどう変わる？</h2><GuideBubble question="1円の値動きでも、損する金額は変わるの？">米ドルを買ってから円に戻すときの試算だよ。まず値動きを−1円のまま、1,000米ドルと1万米ドルを切り替えてみよう。</GuideBubble>
      <div className="fields"><label>取引数量<select value={units} onChange={e=>setUnits(e.target.value)}><option value="1000">1,000米ドル</option><option value="10000">10,000米ドル</option></select></label>
      <label>1米ドルあたりの値動き（円）<input type="number" step="any" min="-100" max="100" value={move} onChange={e=>setMove(e.target.value)}/></label></div>
      <p aria-live="polite" className="estimate">{fxValid ? <>概算の為替差損益 <strong>{Number(move)>0?"+":""}{yen(Math.round(Number(units)*Number(move)))}</strong></> : "−100円から100円の範囲で値動きを入力してください。"}</p>
      <p className="note">この試算では、<Link className="termLink" href="/glossary/spread">スプレッド</Link>・<Link className="termLink" href="/glossary/swap">スワップポイント</Link>・<Link className="termLink" href="/glossary/slippage">スリッページ</Link>を除いています。為替の急変時には証拠金以上の損失も生じます。FXはNISAの対象外です。</p>
      <ul className="candidates resultCards"><Candidate id="fxneo" question="この損益だけ見れば取引できる？" note="試算は米ドルの値動きによる差額だよ。FXネオではスプレッドや証拠金も確認しよう。急変時には証拠金を超えて損をすることもあるよ。"/></ul></>}
  </section>;
}

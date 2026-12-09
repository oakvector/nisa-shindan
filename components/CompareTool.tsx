"use client";

import { useState } from "react";
import Link from "next/link";
import { accounts, type Topic, type AccountKey } from "@/data/accounts";

import { cardBrokers, cards } from "@/data/cards";

const yen = (n: number) => n.toLocaleString("ja-JP") + "円";

function Candidate({ id, note }: { id: AccountKey; note: string }) {
  const account = accounts[id];
  return <li><div><h3>{account.name}</h3><p>{note}</p></div>
    <Link className="detailsLink" href={"/services/" + account.slug}>条件を見る<span className="sr-only">（{account.name}）</span> <span aria-hidden="true">→</span></Link></li>;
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

  return <section className="workbench" aria-label="口座の比較ツール">
    {topic === "nisa" && <>
      <h2>毎月いくら積み立てる？</h2>
      <p className="chooseCard">これからカードを作る方は、<Link href="/cards">証券会社別にカードと年会費を比較 →</Link></p>
      <div className="fields"><label>毎月の積立額（円）<input type="number" min="100" max="100000" step="1" value={amount} onChange={e=>setAmount(e.target.value)} /></label>
      <label>使いたいカード<select value={card} onChange={e=>setCard(e.target.value)}><option value="">指定なし</option>{cards.map(c=><option key={c.name}>{c.name}</option>)}<option>その他の対象JCBオリジナルシリーズ</option></select></label></div>
      <div aria-live="polite">{cardValid ? <>
        <p className="estimate">月{yen(money)}なら、年間の積立元本は <strong>{yen(money*12)}</strong></p>
        <h3 className="listTitle">この条件で選べる口座 <small>{matchedBrokers.length}社</small></h3>
        <ul className="candidates">{matchedBrokers.map(broker => <li key={broker.slug}>
          <div><h3>{broker.name}</h3><p>{cards.filter(c => c.broker === broker.slug).map(c => c.name).join("・")}{broker.slug === "matsui-sec" ? "など、対象のJCBオリジナルシリーズ" : ""}</p>
            <Link className="cardConditions" href={"/cards#" + broker.slug}>カードの年会費と積立条件</Link></div>
          <Link className="detailsLink" href={"/services/" + broker.slug}>口座の特徴を見る<span className="sr-only">（{broker.name}）</span> →</Link>
        </li>)}</ul>
        {matchedBrokers.length === 0 && <p className="note">このカードでの積立は原則月1,000円からです。金額を変更すると口座の条件を確認できます。</p>}
      </> : <p className="estimate">カード積立の試算は、月100円〜100,000円の整数で比較できます。</p>}</div></>}
    {topic === "stocks" && <>
      <h2>株を買うのにいくら必要？</h2>
      <div className="fields"><label>想定する1株の価格（円）<input type="number" value={price} min="0.1" max="10000000" step="any" onChange={e=>setPrice(e.target.value)}/></label>
      <label>買いたい株数<select value={shares} onChange={e=>setShares(e.target.value)}><option value="1">1株</option><option value="100">100株</option></select></label></div>
      <div aria-live="polite">{stockValid ? <><p className="estimate">概算の買付代金 <strong>{yen(Number(price)*Number(shares))}</strong>（手数料等を除く）</p>
      <ul className="candidates">{shares==="1" ? <Candidate id="musmart" note="プチ株の対象銘柄を1株から。注文時間によって約定のタイミングが変わります。"/> : <><Candidate id="click" note="現物株の単元注文。NISAの取扱銘柄と注文方法を確認できます。"/><Candidate id="musmart" note="単元株とプチ株では注文ルールが異なります。目的に合う注文方法を確認してください。"/></>}</ul></> : <p className="estimate">想定株価には0円を超える1,000万円以下の値を入力してください。</p>}</div></>}
    {topic === "fx" && <>
      <h2>為替が動くと損益はどう変わる？</h2><p>米ドルを買い、円に戻す場合の試算です。マイナスの値動きで損失を確認できます。</p>
      <div className="fields"><label>取引数量<select value={units} onChange={e=>setUnits(e.target.value)}><option value="1000">1,000米ドル</option><option value="10000">10,000米ドル</option></select></label>
      <label>1米ドルあたりの値動き（円）<input type="number" step="any" min="-100" max="100" value={move} onChange={e=>setMove(e.target.value)}/></label></div>
      <p aria-live="polite" className="estimate">{fxValid ? <>概算の為替差損益 <strong>{Number(move)>0?"+":""}{yen(Math.round(Number(units)*Number(move)))}</strong></> : "−100円から100円の範囲で値動きを入力してください。"}</p>
      <p className="note">スプレッド・スワップポイント・スリッページを含まない試算です。為替の急変時には証拠金以上の損失も生じます。FXはNISAの対象外です。</p>
      <ul className="candidates"><Candidate id="fxneo" note="米ドル／円の最小取引数量と、急変時のリスクを公式ルールで確認できます。"/></ul></>}
  </section>;
}

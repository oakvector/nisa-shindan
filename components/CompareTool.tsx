"use client";

import { useState } from "react";
import Link from "next/link";
import { accounts, type Topic, type AccountKey } from "@/data/accounts";

import OfferLink from "./OfferLink";
import GuideBubble from "@/components/GuideBubble";
import { ComparisonTracking, ResultView } from "./ComparisonTracking";

const yen = (n: number) => n.toLocaleString("ja-JP") + "円";

function ResultLinks({ slug, name }: { slug: string; name: string }) {
  return <div className="resultLinks" data-placement="comparison_result"><OfferLink slug={slug} placement="comparison_result"/>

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
  const [price, setPrice] = useState("2400");
  const [shares, setShares] = useState("1");
  const [units, setUnits] = useState("1000");
  const [move, setMove] = useState("-1");
  const stockValid = price.trim() !== "" && Number(price) > 0 && Number(price) <= 10000000;
  const fxValid = move.trim() !== "" && Number.isFinite(Number(move)) && Math.abs(Number(move)) <= 100;
  return <ComparisonTracking><section className="workbench" aria-label="口座の比較ツール">
    {topic === "stocks" && <>
      <h2>株を買うのにいくら必要？</h2>
      <GuideBubble question="1株と100株、必要なお金はどれくらい違うの？">同じ株価のまま、1株と100株を切り替えてみて。買付代金だけでなく、注文できる銘柄や値段の決まり方にも違いがあるよ。</GuideBubble>
      <div className="fields"><label>想定する1株の価格（円）<input type="number" value={price} min="0.1" max="10000000" step="any" onChange={e=>setPrice(e.target.value)}/></label>
      <label>買いたい株数<select value={shares} onChange={e=>setShares(e.target.value)}><option value="1">1株</option><option value="100">100株</option></select></label></div>
      <div>{stockValid ? <><p className="estimate" aria-live="polite">概算の買付代金 <strong>{yen(Number(price)*Number(shares))}</strong>（手数料等を除く）</p>
      <ResultView revision={[topic,price,shares,units,move].join("-")}><span>比較結果</span></ResultView><ul className="candidates resultCards">{shares==="1" ? <><Candidate id="musmart" question="プチ株は今の株価で買えるの？" note="注文は成行でまとめて執行されるよ。注文時刻によって成立するタイミングが変わるので、画面で見た株価と差が出ることがあるよ。"/><Candidate id="sbi" question="100株分の資金がなくても買える？" note="S株なら対象の国内株を1株から買えるよ。最初に、買いたい銘柄がS株の対象か確かめよう。"/><Candidate id="rakuten" question="かぶミニは買うタイミングで費用も変わる？" note="寄付取引のスプレッドはゼロ。リアルタイム取引の価格には0.22％のスプレッドが含まれるよ。"/><Candidate id="monex" question="ワン株を午前中に頼んだら、いつ買える？" note="原則11時30分までの当日分の注文は、午後の取引開始時の価格で成立するよ。希望価格を指定する注文はできないよ。"/></> : <><Candidate id="click" question="100株買うなら、どの口座を使う？" note="国内の現物株には証券取引口座を使うよ。銘柄の売買単位と、NISAで注文したい場合は口座区分も確認してね。"/><Candidate id="musmart" question="100株の注文もプチ株と同じ？" note="単元株とプチ株では注文ルールが違うよ。買いたい銘柄の売買単位に合わせて注文画面を選ぼう。"/></>}</ul></> : <p className="estimate">想定株価には0円を超える1,000万円以下の値を入力してください。</p>}</div></>}
    {topic === "fx" && <>
      <h2>為替が動くと損益はどう変わる？</h2><GuideBubble question="1円の値動きでも、損する金額は変わるの？">米ドルを買ってから円に戻すときの試算だよ。まず値動きを−1円のまま、1,000米ドルと1万米ドルを切り替えてみよう。</GuideBubble>
      <div className="fields"><label>取引数量<select value={units} onChange={e=>setUnits(e.target.value)}><option value="1000">1,000米ドル</option><option value="10000">10,000米ドル</option></select></label>
      <label>1米ドルあたりの値動き（円）<input type="number" step="any" min="-100" max="100" value={move} onChange={e=>setMove(e.target.value)}/></label></div>
      <p aria-live="polite" className="estimate">{fxValid ? <>概算の為替差損益 <strong>{Number(move)>0?"+":""}{yen(Math.round(Number(units)*Number(move)))}</strong></> : "−100円から100円の範囲で値動きを入力してください。"}</p>
      <p className="note">この試算では、<Link className="termLink" href="/glossary/spread">スプレッド</Link>・<Link className="termLink" href="/glossary/swap">スワップポイント</Link>・<Link className="termLink" href="/glossary/slippage">スリッページ</Link>を除いています。為替の急変時には証拠金以上の損失も生じます。FXはNISAの対象外です。</p>
      {fxValid && <><ResultView revision={[units,move].join("-")}><span>比較結果</span></ResultView><ul className="candidates resultCards"><Candidate id="fxneo" question="この損益だけ見れば取引できる？" note="試算は米ドルの値動きによる差額だよ。FXネオではスプレッドや証拠金も確認しよう。急変時には証拠金を超えて損をすることもあるよ。"/></ul></>}</>}
  </section></ComparisonTracking>;
}

"use client";
import { measure } from "@/lib/measurement";
import { saveConditions } from "./useConditions";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { cardBrokers, cards } from "@/data/cards";
import { brokerTerms } from "@/data/brokerTerms";
import type { Answers } from "@/data/diagnoses";
import { brokerProjection, diagnosisConditions } from "@/lib/brokerProjection";
import { formatRange, pointUnits } from "@/lib/rewards";
import ComparisonLink from "./ComparisonLink";
import OfferLink from "./OfferLink";
import BrokerPair from "./BrokerPair";

export default function AccountMatches({answers, children}: {answers:Answers; children:ReactNode}) {
  const card = cards.find(c => c.id === answers.card);
  const amount = answers.amount === "unsure" ? null : Number(answers.amount);
  const [preferred, setPreferred] = useState("");
  const wantOdd = answers.odd === "yes";
  const candidates = cardBrokers.filter(b => (!card || b.slug === card.broker) &&
    (amount === null || amount >= b.minimum) && (!wantOdd || b.slug !== "matsui-sec"));
  const eligibleCards = cards.filter(c => candidates.some(b => b.slug === c.broker));
  const preferences = [...new Set(eligibleCards.map(c => pointUnits[c.id]))];
  const preferredCard = eligibleCards.find(c => pointUnits[c.id] === preferred);
  const input = diagnosisConditions(preferredCard?.id ?? answers.card, answers.amount);
  const matches = preferredCard ? candidates.filter(b => eligibleCards.some(c => c.broker === b.slug && pointUnits[c.id] === preferred)) : candidates;
  const broker = cardBrokers.find(b => b.slug === card?.broker);
  const belowMinimum = broker && amount !== null && amount < broker.minimum;
  const monthlyLabel = amount === null ? "積立額未定" : "月"+amount.toLocaleString("ja-JP")+"円";
  const alternatives: {label:string; next:Answers}[] = [
    belowMinimum
      ? { label:card?.name+"のまま月"+broker.minimum.toLocaleString("ja-JP")+"円で探す", next:{...answers, amount:String(broker.minimum)} }
      : { label:card?.name+"のまま投信積立だけで探す", next:{...answers, odd:"no"} },
    { label:monthlyLabel+"のままカード指定を外す", next:{...answers, card:"none"} },
  ];
  return <>
    <h1>{matches.length ? <>条件に合う口座は<em>{matches.length}社</em>です</> : "この組み合わせに合う口座はありません"}</h1>
    {children}
    <p className="quizLead">掲載5社のうち、このサイトで試算できるカードと口座の組み合わせから、積立額と1株購入の希望に合うものを表示します。</p>
    {candidates.length > 1 && <section className="resultItem">
      <label className="quizCardSelect">もう一つだけ絞るなら、どのポイントを貯めたい？
        <select value={preferred} onChange={e=>setPreferred(e.target.value)}>
          <option value="">こだわらない（候補をすべて見る）</option>
          {preferences.map(unit=><option key={unit}>{unit}</option>)}
        </select>
      </label>
      <p className="quizNote" aria-live="polite">{preferred ? preferred+"に対応する候補は"+matches.length+"社です。対象カードの例を下に表示します。" : "ここまでの回答では"+matches.length+"社が同条件です。"}</p>
      {matches.length > 1 && <details><summary>候補から2社を選んで比較する</summary><BrokerPair key={matches.map(b=>b.slug).join(",")} candidates={matches} conditions={input}/></details>}
    </section>}
    {matches.length === 0 && card && broker && <section className="resultItem"><h2>どの条件を変えると見つかる？</h2>
      <p>{belowMinimum
        ? card.name+"で"+monthlyLabel+"は、"+broker.name+"のカード積立の最低額（原則1銘柄あたり月"+broker.minimum.toLocaleString("ja-JP")+"円）を下回ります。"
        : card.name+"で積み立てられる"+broker.name+"では、国内株の単元未満株は売却のみです。同じ口座で1株から買う希望と両立しません。"}</p>
      <div className="recoveryLinks">{alternatives.map(({label,next}) => <Link key={label} prefetch={false}
        href={"/result?"+new URLSearchParams({v:"2",...next})} onClick={()=>{
          saveConditions(diagnosisConditions(next.card,next.amount));
          measure("diagnosis_refine", {diagnosis_type:"style", placement:"no_match"});
        }}>{label} →</Link>)}</div></section>}
    {matches.map(b => {const trialInput = preferred ? {...input, card:eligibleCards.find(c=>c.broker === b.slug && pointUnits[c.id] === preferred)?.id ?? ""} : input; const trial = brokerProjection(b,trialInput);return <section className="resultItem" key={b.slug}><h2>{b.name}</h2>
      <p>{card ? card.name+"で積立できます。" : "対象カードの積立は"+b.minimum.toLocaleString("ja-JP")+"円から。"}{amount !== null && "月"+amount.toLocaleString("ja-JP")+"円は最低積立額を満たします。"}{wantOdd && "国内株の1株取引："+brokerTerms[b.slug].odd+"。"}</p>
      <p><strong>{trial.result ? formatRange(trial.result.annual)+" "+trial.result.unit+"／年" : "積立額が未定のため年間ポイントは未試算"}</strong></p>
      <p>{card ? "選択カード" : "代表カードの例"}　{trial.card.name} ／ {amount === null ? "月額未定" : "月"+amount.toLocaleString("ja-JP")+"円"}。{trial.result?.condition}</p>
      <p className="quizNote">{card ? card.pointTip : "ポイントを比べるときは、"+b.condition+"を確認しましょう。"}</p>
      <div className="resultLinks"><ComparisonLink input={trialInput} placement="diagnosis_result" href={"/services/"+b.slug}>口座の特徴・注意点を見る →</ComparisonLink><OfferLink slug={b.slug} placement="diagnosis_result"/></div>
    </section>;})}
    <p>年間値は同じ条件で12回購入した試算です。入会年数や買い物額など未回答の条件は範囲で表示します。</p>
    <ComparisonLink className="quizPrimary" input={input}>この条件を比較ツールで詳しく見る →</ComparisonLink>
  </>;
}

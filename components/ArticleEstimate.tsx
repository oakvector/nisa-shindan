"use client";
import { useState } from "react";
import { initialConditions, type Conditions, formatRange, project } from "@/lib/rewards";
import { cards, cardBrokers } from "@/data/cards";
import ComparisonLink from "./ComparisonLink";
import { ComparisonTracking, ResultView } from "./ComparisonTracking";

export default function ArticleEstimate({kind}: {kind:"sbi"|"d-card"}) {
  const isSbi = kind === "sbi";
  const [input,setInput] = useState<Conditions>({...initialConditions, amount:"50000", card:isSbi?"smbc-nl":"d-card",
    tenure:isSbi?"later":"", annualSpend:isSbi?"0":""});
  const card = cards.find(c=>c.id===input.card)!;
  const broker = cardBrokers.find(b=>b.slug===card.broker)!;
  const result = project(card.id,broker.minimum,input);
  function update(key:keyof Conditions,value:string) {setInput(current=>({...current,[key]:value}));}
  return <ComparisonTracking><section className="workbench"><h2>自分の条件で試算する</h2><div className="fields">
    <label>毎月の積立額（円）<input type="number" min={broker.minimum} max="100000" value={input.amount} onChange={e=>update("amount",e.target.value)}/></label>
    {isSbi ? <><label>カードの保有状況<select value={input.tenure} onChange={e=>update("tenure",e.target.value)}><option value="first">初年度（初めて保有）</option><option value="rejoin">初年度（過去にも同じカードを保有）</option><option value="later">2年目以降</option></select></label>
      <label>前年の対象利用（積立以外・円）<input type="number" min="0" value={input.annualSpend} onChange={e=>update("annualSpend",e.target.value)}/></label></> :
      <label>積立カード<select value={card.id} onChange={e=>update("card",e.target.value)}>{cards.filter(c=>["d-card","d-gold-u"].includes(c.id)).map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>}
    </div><div className="amountPresets">{[50000,70000,100000].map(n=><button key={n} data-preset type="button" aria-pressed={String(n)===input.amount} onClick={()=>update("amount",String(n))}>月{n/10000}万円</button>)}</div>
    {result ? <><ResultView revision={JSON.stringify(input)}><p className="estimate" aria-live="polite">年間 <strong>{formatRange(result.annual)}</strong> {result.unit}</p></ResultView>
      <p>{result.condition}</p><p>同条件の12回分。運用損益・キャンペーン・将来の変更は含みません。</p>
      <ComparisonLink input={input} className="detailsLink">この条件で5社を比べる →</ComparisonLink></> :
      <p role="status">積立額は{broker.minimum.toLocaleString("ja-JP")}〜100,000円、対象利用額は0円以上の整数を入力してください。</p>}
    </section></ComparisonTracking>;
}

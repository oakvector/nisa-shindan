"use client";

import { useEffect, useState } from "react";
import { cards, cardBrokers } from "@/data/cards";
import { ComparisonTracking, ResultView } from "./ComparisonTracking";
import GuideBubble from "@/components/GuideBubble";
import GlossaryText from "@/components/GlossaryText";

import { formatRange, monthlyCap, project, reviewDate } from "@/lib/rewards";
import useConditions, { saveConditions } from "./useConditions";
import RewardConditions from "./RewardConditions";

const prompts = [
  { label: "積立額", question: "月いくらから積み立てられるの？" },
  { label: "年会費", question: "カードを持つだけで、いくらかかるの？" },
  { label: "ポイント", question: "ポイントが付く条件って、どう違うの？" },
] as const;

function brokerFor(card: (typeof cards)[number]) {
  return cardBrokers.find(b => b.slug === card.broker)!;
}

export default function CardComparison() {
  const [first, setFirst] = useState(cards[0]);
  const [second, setSecond] = useState(cards[1]);
  const [topic, setTopic] = useState<(typeof prompts)[number]>(prompts[0]);
  useEffect(() => {
    function revealCard() {
      const id = window.location.hash.slice(1);
      if (!id.startsWith("card-")) return;
      const target = document.getElementById(id);
      const details = target?.closest("details");
      if (target && details && !details.open) {
        details.open = true;
        target.scrollIntoView({ block: "start" });
      }
    }
    revealCard();
    window.addEventListener("hashchange", revealCard);
    return () => window.removeEventListener("hashchange", revealCard);
  }, []);

  const input = useConditions();
  const pair = [first, second];
  const ids = pair.map(card => card.id);
  const validAmount = Number.isSafeInteger(Number(input.amount)) && Number(input.amount) >= 100 && Number(input.amount) <= monthlyCap;
  const left = brokerFor(first);
  const right = brokerFor(second);
  const minimum = (n: number) => n === 1000 ? "原則月1,000円" : "月100円";
  let answer;
  if (topic.label === "積立額") {
    answer = left.minimum === right.minimum
      ? `この2枚なら、どちらも${minimum(left.minimum)}から10万円まで。使える証券口座はカード名の下に出ているよ。`
      : `${first.name}は${minimum(left.minimum)}、${second.name}は${minimum(right.minimum)}から。毎月の上限はどちらも10万円だよ。`;
  } else if (topic.label === "年会費") {
    answer = first.fee === "無料" && second.fee === "無料"
      ? "この2枚はどちらも本会員の年会費が無料だよ。次は「ポイント」を押して、いつもの買い物で条件を満たせるか見てみよう。"
      : <>{first.name}は{first.fee}。<br/>{second.name}は{second.fee}。{[first, second].some(c => c.name === "dカード") && "通常のdカードは、2027年1月から前年の対象利用の有無で翌年以降の年会費が変わるよ。"}</>;
  } else {
    answer = <>{[first,second].map(card => <span className="comparisonAnswer" key={card.name}><b>{card.name}</b><GlossaryText text={card.pointTip} /></span>)}</>;
  }

  return <ComparisonTracking><section className="cardStudio" aria-labelledby="compare-cards-title">
    <h2 id="compare-cards-title">気になる2枚を選んでみよう</h2>
    <div className="fields"><label>毎月の積立額（円）<input type="number" min="100" max={monthlyCap} step="1" value={input.amount} onChange={e=>saveConditions({amount:e.target.value})}/></label></div>
    <RewardConditions input={input} sbi={ids.includes("smbc-nl")} rakuten={ids.includes("rakuten")} shopping={ids.some(id=>["monex","jcb-s","jcb-w"].includes(id))}/>
    <p className="note">選んだ2枚で同じ投信を同条件で12回買った場合の年間試算です。未指定の還元条件は幅で表示します。ポイントの交換価値は種類によって異なります。</p>
    <ResultView revision={JSON.stringify([first.id,second.id,input,topic.label])}><div className="cardSlots">{[first,second].map((card,i) => <div className="cardSlot" key={i}>
      <label><span>{i === 0 ? "1枚目" : "2枚目"}のカード</span>
        <select value={card.name} onChange={e => {
          const next = cards.find(c => c.name === e.target.value);
          if (next) (i === 0 ? setFirst : setSecond)(next);
        }}>{cards.map(c => <option key={c.name} disabled={c.name === (i === 0 ? second : first).name}>{c.name}</option>)}</select>
      </label>
      <CardEstimate card={card} input={input} validAmount={validAmount}/>
      <div className="slotLinks"><span>{brokerFor(card).name}</span>
        <a href={"#card-" + card.id} onClick={() => {
          const details = document.getElementById("card-" + card.id)?.closest("details");
          if (details) details.open = true;
        }}>このカードの条件へ ↓</a>
      </div>
    </div>)}</div></ResultView>
    <p className="note">通常分の条件確認日 {reviewDate}。年会費の優遇や将来の請求は各カードの条件をご確認ください。</p>
    <fieldset className="chatTopics"><legend>何を比べる？</legend>{prompts.map(item =>
      <button data-preset key={item.label} type="button" aria-pressed={topic.label === item.label} onClick={() => setTopic(item)}>{item.label}</button>)}</fieldset>
    <div aria-live="polite" aria-atomic="true"><GuideBubble question={topic.question}>{answer}</GuideBubble></div>
  </section></ComparisonTracking>;
}

function CardEstimate({card,input,validAmount}: {
  card: (typeof cards)[number]; input: ReturnType<typeof useConditions>; validAmount: boolean;
}) {
  const minimum = brokerFor(card).minimum;
  const result = project(card.id, minimum, {
    ...input, annualSpend: card.id === "smbc-nl" ? input.annualSpend : "",
    monthlySpend: ["monex","jcb-s","jcb-w"].includes(card.id) ? input.monthlySpend : "",
  });
  return <div className="pairEstimate" aria-live="polite">
    {result ? <><strong>年 {formatRange(result.annual)} {result.unit}</strong><p>{result.condition}</p></> :
      <p>{!input.amount ? "積立額を入力すると試算できます。" : !validAmount ? "積立額は100〜100,000円の整数で入力してください。" : Number(input.amount) < minimum ? "このカードでの積立は原則月"+minimum.toLocaleString("ja-JP")+"円からです。" : "対象利用額は0円以上の整数で入力してください。"}</p>}
    <p>本会員の年会費　{card.fee}</p><a href={card.rules}>公式の還元条件 ↗</a>
  </div>;
}

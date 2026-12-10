"use client";

import ComparisonLink from "./ComparisonLink";
import useConditions from "./useConditions";
import { brokerProjection } from "@/lib/brokerProjection";
import { formatRange, type Conditions } from "@/lib/rewards";
import { brokerTerms } from "@/data/brokerTerms";
import { ComparisonTracking } from "./ComparisonTracking";
import GuideBubble from "@/components/GuideBubble";
import { useState } from "react";
import { cardBrokers, cards } from "@/data/cards";

type Broker = (typeof cardBrokers)[number];
const rows: { label: string; value: (broker: Broker) => string }[] = [
  { label: "対象カードの例", value: b => cards.filter(c => c.broker === b.slug).map(c => c.name).join("、") },
  { label: "毎月の設定額", value: b => (b.minimum === 1000 ? "原則" : "") + b.minimum.toLocaleString("ja-JP") + "円〜10万円" },
  { label: "貯まるポイント", value: b => b.points },
  { label: "還元条件で見るところ", value: b => b.condition },
];

export default function BrokerPair({ candidates = cardBrokers, conditions }: {candidates?: readonly Broker[]; conditions?: Conditions}) {
  const [left, setLeft] = useState<Broker>(candidates[0]);
  const [right, setRight] = useState<Broker>(candidates[1]);
  const saved = useConditions();
  const input = conditions ?? saved;
  const extra: typeof rows = [
    { label: "入力条件での年間ポイント（NISA）", value: b => { const {card:c, result:r} = brokerProjection(b,input); return r ? c.name + "：" + formatRange(r.annual) + " pt／年・年会費" + r.fee.toLocaleString("ja-JP") + "円" : input.amount === "" ? "積立額が未定のため未試算" : "算定対象外"; } },
    { label: "単元未満株と費用", value: b => brokerTerms[b.slug].odd + "。" + brokerTerms[b.slug].cost },
  ];
  return <ComparisonTracking><section className="reading pairSection" id="broker-pair">
    <h2>気になる2社を見比べる</h2>
    <p>口座名を選ぶと、同じ条件で横に並べて読めます。</p>
    <table className="pairTable"><caption className="sr-only">証券口座2社のクレカ積立比較</caption>
      <thead><tr>{[left, right].map((broker, i) => <th scope="col" key={i}>
        <label>{i === 0 ? "左の口座" : "右の口座"}<select value={broker.slug} onChange={event => {
          const next = candidates.find(b => b.slug === event.target.value);
          if (next) (i === 0 ? setLeft : setRight)(next);
        }}>{candidates.map(b => <option key={b.slug} value={b.slug} disabled={b.slug === (i === 0 ? right : left).slug}>{b.name}</option>)}</select></label>
      </th>)}</tr></thead>
      {[...rows,...extra].map(row => <tbody key={row.label}><tr><th scope="rowgroup" colSpan={2}>{row.label}</th></tr>
        <tr><td>{row.value(left)}</td><td>{row.value(right)}</td></tr></tbody>)}
      <tfoot><tr>{[left,right].map(b => <td key={b.slug}><ComparisonLink input={input} href={"/services/" + b.slug} placement={conditions ? "diagnosis_result" : "comparison_pair"}>{b.name}の特徴を読む →</ComparisonLink></td>)}</tr></tfoot>
    </table>
    <GuideBubble question="月500円から始めるなら、この2社で違いはある？">
      {left.minimum === right.minimum
        ? `どちらも月100円からなので、積立額は範囲内だよ。${left.name}なら${left.points}、${right.name}なら${right.points}。次は手持ちのカードが使える方を見てね。`
        : `月500円なら${left.minimum < right.minimum ? left.name : right.name}が設定範囲に入るよ。マネックス証券のカード積立は原則1銘柄1,000円からなんだ。`}
    </GuideBubble>
  </section></ComparisonTracking>;
}

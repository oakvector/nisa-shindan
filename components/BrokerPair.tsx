"use client";

import ComparisonLink from "./ComparisonLink";
import useConditions from "./useConditions";
import { brokerProjection, cardFor } from "@/lib/brokerProjection";
import { formatRange, monthlyCap, type Conditions } from "@/lib/rewards";
import { brokerTerms } from "@/data/brokerTerms";
import { ComparisonTracking } from "./ComparisonTracking";
import { parseYen } from "@/lib/yenInput";
import { useState } from "react";
import { cardBrokers, cards } from "@/data/cards";

type Broker = (typeof cardBrokers)[number];
const detailRows: { label: string; value: (broker: Broker) => string }[] = [
  { label: "貯まるポイント", value: b => b.points },
  { label: "還元条件で見るところ", value: b => b.condition },
];

export default function BrokerPair({ candidates = cardBrokers, conditions }: {candidates?: readonly Broker[]; conditions?: Conditions}) {
  const [left, setLeft] = useState<Broker>(candidates[0]);
  const [right, setRight] = useState<Broker>(candidates[1]);
  const saved = useConditions();
  const input = conditions ?? saved;
  const amount = parseYen(input.amount, 100, monthlyCap);
  const held = cards.find(c => c.id === input.card)?.broker ?? (input.card === "other-jcb" ? "matsui-sec" : undefined);
  const rows: typeof detailRows = [
    { label:amount === null ? "毎月の設定額" : "月"+amount.toLocaleString("ja-JP")+"円で積み立てられる？", value:b => {
      const minimum = (b.slug === "monex-sec" ? "原則1銘柄あたり" : "")+"月"+b.minimum.toLocaleString("ja-JP")+"円から";
      if (amount === null) return minimum+"（上限10万円）";
      return (amount >= b.minimum ? "設定できます。" : "最低額に届きません。")+minimum+"。";
    }},
    { label:held ? "選んだカードの対応" : "対象カードの例", value:b => {
      if (!held) return cards.filter(c => c.broker === b.slug).map(c => c.name).join("、");
      if (held !== b.slug) return "別の対象カードが必要です。例："+cardFor(b.slug,input).name;
      return input.card === "other-jcb" ? "対象のJCBオリジナルシリーズ。券種を公式条件で確認してください。" : "選んだカードで積み立てられます。";
    }},
    { label:"国内株を1株から買える？", value:b => brokerTerms[b.slug].odd+"。"+brokerTerms[b.slug].cost },

    { label: "入力条件での年間ポイント（NISA）", value: b => { const {card:c, result:r} = brokerProjection(b,input); return r ? c.name + "：" + formatRange(r.annual) + " pt／年・年会費" + r.fee.toLocaleString("ja-JP") + "円" : input.amount === "" ? "積立額が未定のため未試算" : "算定対象外"; } },
    ...detailRows,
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
      {rows.map(row => <tbody key={row.label}><tr><th scope="rowgroup" colSpan={2}>{row.label}</th></tr>
        <tr><td>{row.value(left)}</td><td>{row.value(right)}</td></tr></tbody>)}
      <tfoot><tr>{[left,right].map(b => <td key={b.slug}><ComparisonLink input={input} href={"/services/" + b.slug} placement={conditions ? "diagnosis_result" : "comparison_pair"}>{b.name}の特徴を読む →</ComparisonLink></td>)}</tr></tfoot>
    </table>
  </section></ComparisonTracking>;
}

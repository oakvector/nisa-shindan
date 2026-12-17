import { cardBrokers, cards } from "@/data/cards";
import { brokerProjection } from "@/lib/brokerProjection";
import { formatRange, type Conditions } from "@/lib/rewards";

export default function PointChart({input}: {input:Conditions}) {
  const rows = cardBrokers.map(broker => ({broker, ...brokerProjection(broker,input)}));
  const scale = Math.max(1,...rows.map(row => row.result?.annual[1] ?? 0));
  const held = cards.find(c => c.id === input.card)?.broker ?? (input.card === "other-jcb" ? "matsui-sec" : null);
  function list(group: typeof rows) {
    return <ul>{group.map(({broker,card,unknown,result}) => {
      const [low,high] = result?.annual ?? [0,0];
      const tooSmall = Number(input.amount) < broker.minimum;
      const match = !held ? "カード未指定・代表券種" : held === broker.slug ? "手持ちのカードに対応" : "別の対象カードが必要";
      return <li key={broker.slug}><div><b>{broker.name}</b><small>{match}</small></div>
        <span>{unknown ? "その他の対象JCB" : card.name} ／ 年会費 {unknown ? "券種による" : card.fee}</span>
        <strong>{result ? formatRange(result.annual)+" "+result.unit+"／年" : tooSmall ? "積立額が最低額未満" : "券種未特定のため算定不可"}</strong>
        {result && <div className="pointTrack" aria-hidden="true"><i style={{width:low/scale*100+"%"}}/><i className="pointSpread" style={{width:(high-low)/scale*100+"%"}}/></div>}
      </li>;
    })}</ul>;
  }
  return <figure className="pointChart"><figcaption><strong>{held ? "今のカードに対応する口座" : "5社の年間獲得ポイント"}</strong>
    <span>濃い帯は年間ポイントの下限、しま模様は条件次第で増える分です。ポイントの使い道・交換価値は各社で異なります。</span></figcaption>
    {held ? <>
      {list(rows.filter(row => row.broker.slug === held))}
      <details key={input.card} className="otherCards"><summary>別のカードを作る場合も見る（{rows.length-1}社）</summary>
        {list(rows.filter(row => row.broker.slug !== held))}
      </details>
    </> : list(rows)}
  </figure>;
}

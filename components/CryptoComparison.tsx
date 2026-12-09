"use client";

import { useRef, useState } from "react";
import { exchanges, meetsMinimum, minimumLabel } from "@/data/crypto";
import { measure } from "@/lib/measurement";

export default function CryptoComparison() {
  const [budget, setBudget] = useState("1000");
  const [price, setPrice] = useState("10000000");
  const started = useRef(false);
  function changed(field: string) {
    if (!started.current) {
      started.current = true;
      measure("comparison_start", { tool: "crypto" });
    }
    measure("comparison_filter_change", { tool: "crypto", field });
  }
  return <section className="reading cryptoCalc" aria-labelledby="crypto-budget">
    <h2 id="crypto-budget">この予算で最低注文条件に届く？</h2>
    <div className="cryptoInputs">
      <label>購入予算<select value={budget} onChange={e => {setBudget(e.target.value); changed("budget");}}>
        {[100, 500, 1000, 10000, 30000].map(n => <option key={n} value={n}>{n.toLocaleString("ja-JP")}円</option>)}
      </select></label>
      <label>1 BTCの仮の購入価格<select value={price} onChange={e => {setPrice(e.target.value); changed("price");}}>
        {[5000000, 10000000, 20000000].map(n => <option key={n} value={n}>{(n / 10000).toLocaleString("ja-JP")}万円</option>)}
      </select></label>
    </div>
    <p className="note">想定価格を使った試算です。判定はBTCの最低数量と円換算の最低額のみ。実際の価格や取引手数料、注文時の余力は各社でご確認ください。</p>
    <p role="status" className="sr-only">予算{Number(budget).toLocaleString("ja-JP")}円、1 BTCが{Number(price)/10000}万円の試算結果</p>
    <table><caption className="sr-only">各社のビットコイン現物の最低注文条件と予算判定</caption>
      <thead><tr><th scope="col">サービス</th><th scope="col">販売所</th><th scope="col">取引所（板取引）</th></tr></thead>
      <tbody>{exchanges.map(ex => <tr key={ex.slug}><th scope="row"><a href={"#"+ex.slug}>{ex.name}</a></th>
        {([ex.dealer, ex.book]).map((min, i) => { const fits = meetsMinimum(Number(budget), Number(price), min);
          return <td key={i}><strong className={fits ? "cryptoYes" : "cryptoNo"}>{fits ? "条件を満たす" : "最低額に届かず"}</strong><small>{minimumLabel(min)}以上</small></td>;
        })}</tr>)}</tbody>
    </table>
  </section>;
}

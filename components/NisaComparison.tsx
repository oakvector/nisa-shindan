"use client";
import Link from "next/link";
import { useState } from "react";
import { cards, cardBrokers } from "@/data/cards";
import { brokerTerms, type BrokerSlug } from "@/data/brokerTerms";
import { feeBreakEven, formatRange, reviewDate, monthlyCap, type Conditions } from "@/lib/rewards";
import useConditions, { saveConditions } from "./useConditions";
import { ComparisonTracking, ResultView } from "./ComparisonTracking";
import { cardFor, brokerProjection } from "@/lib/brokerProjection";
import PointChart from "./PointChart";
import OfferLink from "./OfferLink";

const yen = (n: number) => n.toLocaleString("ja-JP") + "円";
function ConditionsForm({ input, slug }: { input: Conditions; slug?: BrokerSlug }) {
  const available = slug ? cards.filter(c => c.broker === slug) : cards;
  const matsuiOnly = slug === "matsui-sec";
  const selected = slug && !(input.card === "other-jcb" && slug === "matsui-sec") ? cardFor(slug, input).id : input.card;
  const set = (key: keyof Conditions, value: string) => saveConditions({ [key]: value });
  return <>
    <div className="fields"><label>毎月の積立額（円）<input type="number" min="100" max={monthlyCap} step="1" value={input.amount} onChange={e => set("amount",e.target.value)}/></label>
    <label>積立に使うカード<select aria-label="積立に使うカード" value={selected} onChange={e => set("card",e.target.value)}>
      {!slug && <option value="">指定なし（各社の代表カード）</option>}{available.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}{(!slug || slug === "matsui-sec") && <option value="other-jcb">その他の対象JCBオリジナルシリーズ</option>}
    </select></label></div>
    <div className="amountPresets" aria-label="積立額の例">{[500,1000,10000,30000,50000,70000,100000].map(n => <button data-preset key={n} type="button" aria-pressed={input.amount===String(n)} onClick={() => set("amount",String(n))}>{yen(n)}</button>)}</div>
    <details className="simOptions"><summary>詳しい還元条件を入力する</summary><div className="fields">
      {!matsuiOnly && <><label>三井住友カード（NL）の入会年数<select value={input.tenure} onChange={e=>set("tenure",e.target.value)}><option value="">未指定</option><option value="first">初年度（初めて保有）</option><option value="rejoin">初年度（同じカードを過去に保有）</option><option value="later">2年目以降</option></select></label>
      <label>三井住友カードの前年対象利用（円）<input type="number" min="0" placeholder="未指定" value={input.annualSpend} onChange={e=>set("annualSpend",e.target.value)}/></label></>}
      <label>{matsuiOnly ? "JCBの月間対象ショッピング額（円）" : "JCB・マネックスカードで想定する月間対象利用（円）"}<input type="number" min="0" placeholder="未指定" value={input.monthlySpend} onChange={e=>set("monthlySpend",e.target.value)}/></label>
      {!matsuiOnly && <label>楽天の投信の代行手数料（税込年率）<select value={input.fund} onChange={e=>set("fund",e.target.value)}><option value="">未指定</option><option value="low">0.4%未満</option><option value="high">0.4%以上</option></select></label>}
    </div><p className="note">対象利用は積立以外の買い物です。空欄は未指定、0は利用なしとして計算します。</p></details>
  </>;
}
export function NisaComparison({ slug, compact = false }: { slug?: BrokerSlug; compact?: boolean }) {
  const input = useConditions();
  const [reference, setReference] = useState<BrokerSlug>("sbi-sec");
  const selected = cards.find(c => c.id === input.card);
  const matching = cardBrokers.filter(b => (!slug || slug===b.slug) && (!selected || slug || selected.broker===b.slug) &&
    (input.card !== "other-jcb" || slug || b.slug==="matsui-sec") && Number(input.amount)>=b.minimum);
  const refBroker = cardBrokers.find(b=>b.slug===reference)!;
  const baseline = brokerProjection(refBroker,input).result;
  const m = Number(input.amount);
  const valid = m>=100 && m<=monthlyCap && Number.isInteger(m) && [input.annualSpend,input.monthlySpend].every(v => v==="" || (Number.isSafeInteger(Number(v)) && Number(v)>=0));
  return <ComparisonTracking><section className="workbench" id="point-simulator">
    <h2>{slug ? "この口座での年間ポイント試算" : compact ? "カードと積立額で候補を探す" : "クレカ積立の年間ポイントを試算"}</h2>
    {slug && valid && <p className="note">{input.card === "other-jcb" && slug === "matsui-sec" ? "その他の対象JCBカード" : cardFor(slug,input).name}・月{yen(m)}の条件を表示中</p>}
    <ConditionsForm input={input} slug={slug}/>
    {valid ? <>
      <ResultView revision={JSON.stringify(input)}><p className="estimate" aria-live="polite">年間積立元本 <strong>{yen(m*12)}</strong>　条件に合う口座 {matching.length}社</p></ResultView>
      <p className="note">NISAで同じ投信を同条件で12回購入した場合の通常分。期間限定特典・運用損益を除きます。年会費は確認日時点の条件です。制度改定をまたぐ請求額の予測は含みません。</p>
      {!slug && <PointChart input={input}/>}
      {!compact && !slug && <label className="reference">年間ポイント差の比較元<select value={reference} onChange={e=>setReference(e.target.value as BrokerSlug)}>{cardBrokers.map(b=><option key={b.slug} value={b.slug}>{b.name}</option>)}</select></label>}
      {!matching.length && <p>対象カードの最低積立額に届いていません。金額を変更するか、カードの指定を外して比較できます。</p>}
      <ul className="candidates resultCards">{matching.map(b=>{
        const {card:c, result} = brokerProjection(b,input);
        return <li key={b.slug} data-placement="comparison_result"><h3>{b.name}</h3>
          {result ? <><p>{c.name} ／ {result.unit}</p><p className="metric"><strong>{formatRange(result.annual)}</strong> pt／年</p>
            <p>基本還元 {result.rate}　年会費 {yen(result.fee)}</p>
            <p>{feeBreakEven(result)}</p><details className="simOptions" open={!compact}><summary>適用条件と注意点</summary><p>{result.condition}</p></details>
            {!compact && !slug && b.slug!==reference && <p>{refBroker.name}との差（付与個数） {baseline ? formatRange([result.annual[0]-baseline.annual[1],result.annual[1]-baseline.annual[0]])+" pt／年" : "比較元は対象外"}。ポイントの交換価値は異なります。</p>}
            {c.revision && !compact && <p className="note">条件改定　{c.revision}</p>}
            <a href={c.rules}>公式の還元条件 ↗</a></> : <p>券種を特定できないため算定不可。<a href={c.rules}>公式条件で対象のカードを確認 ↗</a></p>}
          {!slug && <div className="resultLinks"><Link prefetch={false} href={"/services/"+b.slug}>詳細・注意点を読む →</Link><OfferLink slug={b.slug} placement="comparison_result"/></div>}
        </li>;
      })}</ul>
    </> : input.amount === "" ? <p role="status">積立額は未定です。上の金額ボタンを選ぶか、月額を入力すると年間ポイントを試せます。</p> : <p role="status">積立額は月100〜100,000円、対象利用額は0円以上の整数を入力してください。</p>}
    <p className="note">条件確認日　<time dateTime={reviewDate}>{reviewDate}</time>　<Link href="/how-it-works">試算の根拠</Link></p>
    {compact && <Link className="detailsLink" href="/compare/nisa">この条件で還元率と他社との差を詳しく見る →</Link>}
  </section></ComparisonTracking>;
}

export function BrokerTable() {
  const input=useConditions();
  return <section className="reading" id="broker-table"><h2>証券会社5社の一覧比較</h2><p>選んだカードと、それ以外の各社の代表カードで試算します。並び順は固定です。</p>
  <table className="fiveTable"><thead><tr><th>証券会社・カード</th><th>積立額・年間ポイント</th><th>国内株・費用</th><th>詳しく確認</th></tr></thead><tbody>
    {cardBrokers.map(b=>{const {card:c, result:r, unknown}=brokerProjection(b,input);const stock=brokerTerms[b.slug];
      return <tr key={b.slug}><th scope="row">{b.name}<small>{cards.filter(k=>k.broker===b.slug).map(k=>k.name).join("、")}</small></th>
      <td>月{yen(b.minimum)}〜10万円<small>試算券種　{unknown ? "その他の対象JCB" : c.name}</small><b>{r ? formatRange(r.annual)+" pt／年" : input.amount === "" ? "月額未定・未試算" : "算定対象外"}</b>{r && <small>{r.rate} ／ 年会費{yen(r.fee)}</small>}</td>
      <td>NISA対応 ／ {stock.odd}<small>{stock.cost}　<a href={stock.url}>公式条件</a></small></td><td data-placement="comparison_table"><Link prefetch={false} href={"/services/"+b.slug}>口座の詳細 →</Link><OfferLink slug={b.slug} placement="comparison_table"/></td></tr>})}
  </tbody></table></section>;
}

"use client";
import type { Conditions } from "@/lib/rewards";
import { saveConditions } from "./useConditions";

export default function RewardConditions({input, sbi, rakuten, shopping, matsuiOnly = false}: {
  input: Conditions; sbi: boolean; rakuten: boolean; shopping: boolean; matsuiOnly?: boolean;
}) {
  if (!sbi && !rakuten && !shopping) return null;
  const set = (key: keyof Conditions, value: string) => saveConditions({ [key]: value });
  return (
    <details className="simOptions"><summary>詳しい還元条件を入力する</summary><div className="fields">
      {sbi && <><label>三井住友カード（NL）の入会年数<select value={input.tenure} onChange={e=>set("tenure",e.target.value)}><option value="">未指定</option><option value="first">初年度（初めて保有）</option><option value="rejoin">初年度（同じカードを過去に保有）</option><option value="later">2年目以降</option></select></label>
      <label>三井住友カードの前年対象利用（円）<input type="number" min="0" placeholder="未指定" value={input.annualSpend} onChange={e=>set("annualSpend",e.target.value)}/></label></>}
      {shopping && <label>{matsuiOnly ? "JCBの月間対象ショッピング額（円）" : "JCB・マネックスカードで想定する月間対象利用（円）"}<input type="number" min="0" placeholder="未指定" value={input.monthlySpend} onChange={e=>set("monthlySpend",e.target.value)}/></label>}
      {rakuten && <label>楽天の投信の代行手数料（税込年率）<select value={input.fund} onChange={e=>set("fund",e.target.value)}><option value="">未指定</option><option value="low">0.4%未満</option><option value="high">0.4%以上</option></select></label>}
    </div><p className="note">対象利用は積立以外の買い物です。空欄は未指定、0は利用なしとして計算します。</p></details>
  );
}

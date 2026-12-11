import Link from "next/link";
import { accounts } from "@/data/accounts";
import { fxChecked, fxServices } from "@/data/fx";
import OfferLink from "./OfferLink";

export default function FxComparison() {
  const dmm = fxServices["dmm-fx"];
  const gmo = accounts.fxneo;
  const rows = [
    { ...gmo, small: "通常の米ドル／円を0.1取引単位", large: "通常の米ドル／円を1取引単位",
      fee: "通常の取引手数料は0円。自動ロスカット・追加証拠金による強制決済は、米ドル／円の場合1万通貨あたり税込500円。", source: gmo.sources[0][1], placement: "comparison_result" },
    { ...fxServices.jfx, source: fxServices.jfx.sources[0][1], placement: "fx_comparison" },
    { ...dmm, source: dmm.sources[0][1], placement: "fx_comparison" },
  ];
  return <section className="reading" id="fx-accounts">
    <h2>米ドル／円を1,000通貨から取引するには？</h2>
    <p>同じ1,000米ドルでも、注文画面で選ぶ銘柄や入力する数量が違います。個人向け口座の公式条件をそろえて比較しました。</p>
    <p>FXでは、為替が急変すると預けた証拠金を超える損失が生じるおそれがあります。</p>
    <div className="fxAccountGrid">{rows.map(row => <article key={row.slug}>
      <h3>{row.name}</h3>
      <dl><dt>1,000米ドルの注文</dt><dd>{row.small}</dd>
        <dt>1万米ドルの注文</dt><dd>{row.large}</dd>
        <dt>取引にかかる費用</dt><dd>{row.fee}</dd></dl>
      <p><a href={row.source}>取引ルールの出典 ↗</a>　<small>確認日 {"checked" in row ? row.checked : fxChecked}</small></p>
      <div className="resultLinks"><Link href={"/services/"+row.slug}>口座の詳細 →</Link>
        <OfferLink slug={row.slug} placement={row.placement}/></div>
    </article>)}</div>
    <p className="note">各社でスプレッドやスワップポイントが異なるため、同じ数量でも最終的な損益は変わります。</p>
  </section>;
}

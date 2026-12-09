import Link from "next/link";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("かぶポッケについて","掲載対象、情報の出典、比較ツールの対象と編集方針をご案内します。","/about");
export default function About() {
  return <main className="editorial detail"><h1>かぶポッケについて</h1><p className="intro">これから使う口座を、毎月の積立額や注文方法から選ぶための比較サイトです。</p>
  <h2>口座ごとに条件を確かめる</h2><p>カード積立は券種と設定額、国内株は株数と約定のタイミング、FXは通貨量と損益を軸に整理しています。各口座ページに条件の確認日と公式資料を記載します。</p>
  <h2>比較と広告</h2><p>対象は当サイトで条件を確認したサービスです。入力に合う候補を表示し、広告主から受け取る報酬は候補の選定順に使いません。</p>
  <div className="readingGrid reading"><Link href="/how-it-works">比較ツールの使い方 →</Link><Link href="/disclosure">広告と比較の基準 →</Link></div></main>;
}

import Image from "next/image";
import Link from "next/link";
import { quizzes, quizPath } from "@/data/diagnoses";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("NISA・証券口座選びの診断一覧", "カードと積立額から口座を探すほか、申込み準備・積立の続け方・国内株の買い方をそれぞれ3問で整理できます。", "/shindan");

export default function DiagnosisIndex() {
  return <main className="quizShell quizIndex">
    <nav className="quizCrumb" aria-label="パンくず"><Link href="/">ホーム</Link> ／ 診断</nav>
    <section className="quizHero">
      <div><p className="quizKicker">かぶポッケの診断室</p>
        <h1>わたしに合う<br/><em>証券口座は？</em></h1>
        <p>使いたいカード、毎月の積立額、1株取引の希望。<br className="quizDesktop"/>3問で、掲載5社のうち条件に合う口座を確認できます。</p>
        <Link className="quizPrimary" href={quizPath("style")}>口座選び診断をはじめる <span aria-hidden="true">→</span></Link>
        <small>全3問・登録不要</small>
      </div><Image className="quizHeroArt" src="/wallet-guide.webp" alt="案内役のポッケ" width={440} height={294} sizes="(max-width: 600px) 100px, 310px" priority/>
    </section>
    <section className="quizTopics"><h2>いま気になることから選ぶ</h2><div className="quizTiles">{(["failure-safe","continue-style","one-share"] as const).map(id => <Link className={"quizTile theme-"+id} key={id} href={quizPath(id)}>
      <span className="quizIcon" aria-hidden="true">{quizzes[id].icon}</span>
      <h3>{quizzes[id].title}</h3><p>{quizzes[id].teaser}</p><span className="tileAction">3問で確認する <b aria-hidden="true">→</b></span>
    </Link>)}</div></section>
  </main>;
}

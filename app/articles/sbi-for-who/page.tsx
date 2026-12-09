import OfferLink from "@/components/OfferLink";
import GuideBubble from "@/components/GuideBubble";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("SBI証券はどんな人に向いている？", "SBI証券が向いている人の特徴を整理した記事です。総合力、選択肢の広さ、将来の広がりを重視する人向けの特徴がわかります。", "/articles/sbi-for-who");

export default function SbiForWhoPage() {
  const strongPoints = [
    {
      title: "1. 総合力で選びたい人",
      text: "SBI証券は、ひとつの強みだけでなく、全体のバランスや選択肢の広さも見たい人に向きやすい候補です。『とりあえず無難に強いところを見たい』という人にも入りやすいです。",
    },
    {
      title: "2. 将来の広がりも意識したい人",
      text: "今はNISA中心でも、あとから米国株や他の商品に興味が出る人は少なくありません。SBI証券は、今の使い方だけでなく、その先の広がりも少し意識して選びたい人と相性が良いです。",
    },
    {
      title: "3. 還元やクレカ積立も気になる人",
      text: "SBI証券は、総合力だけでなく、クレカ積立やポイント活用の比較でも候補に入りやすいです。『お得さも見たいけれど、それだけで決めたくない』人に向いています。",
    },
  ];

  const maybeNotFit = [
    {
      title: "まずは分かりやすさだけを最優先したい人",
      text: "とにかくシンプルで迷いにくいことを重視するなら、松井証券や楽天証券の方がなじみやすく感じることがあります。",
    },
    {
      title: "楽天ポイントを強く活かしたい人",
      text: "楽天経済圏との相性を一番重視するなら、楽天証券の方が候補に入りやすいです。",
    },
    {
      title: "条件が合う経済圏を最優先したい人",
      text: "au / Ponta など、自分の普段使う経済圏との相性を強く重視するなら、三菱UFJ eスマート証券も比較した方が納得しやすいです。",
    },
  ];

  const breadcrumbs = [
  { label: "ホーム", href: "/" },
  { label: "記事一覧", href: "/articles" },
  { label: "SBI証券はどんな人に向いている？" },
];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <Breadcrumbs items={breadcrumbs} />
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 md:p-10">
          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-700">
            単独理解記事
          </p>

          <h1 className="mb-5 text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl">
            SBI証券は
            <br />
            どんな人に向いている？
          </h1>
          <GuideBubble question="積立と日本株、SBI証券で両方試せる？">カードで投信を積み立てる方法と、対象の国内株をS株で1株から買う方法があるよ。やってみたい方から読んでね。</GuideBubble>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="mb-3 text-sm font-semibold text-slate-950">
              先に結論
            </p>
            <ul className="space-y-2 text-sm leading-7 text-slate-600 sm:text-base">
              <li>・ 総合力や選択肢の広さを重視したい人に向いています。</li>
              <li>・ 今だけでなく、将来の広がりも少し意識したい人と相性が良いです。</li>
              <li>・ 一方で、分かりやすさ最優先や楽天経済圏重視の人は、他社の方が合うことがあります。</li>
            </ul>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          {strongPoints.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8"
            >
              <h2 className="mb-4 text-2xl font-bold text-slate-950">
                {item.title}
              </h2>
              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                {item.text}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <p className="mb-2 text-sm font-semibold text-blue-700">他社も見たい人</p>
          <h2 className="mb-5 text-2xl font-bold text-slate-950">
            こんな人は別の候補も比較した方がいいです
          </h2>

          <div className="grid gap-4 lg:grid-cols-3">
            {maybeNotFit.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="mb-2 font-semibold text-slate-950">{item.title}</h3>
                <p className="text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <p className="mb-2 text-sm font-semibold text-blue-700">迷う人向け</p>
          <h2 className="mb-4 text-2xl font-bold text-slate-950">
            SBI証券が合うか迷うなら、診断で整理するのがおすすめです
          </h2>
          <p className="mb-6 text-sm leading-7 text-slate-600 sm:text-base">
            SBI証券が向くのは、主に「総合力」「選択肢の広さ」「将来の広がり」を重視する人です。
            逆に、始めやすさ重視なのか、お得さ最優先なのかで候補は変わります。
            まだ自分の軸がはっきりしていないなら、先に診断で整理した方が判断しやすいです。
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="/shindan/style"
              className="rounded-xl bg-slate-950 px-6 py-3 text-center font-medium text-white transition hover:opacity-90"
            >
              証券口座選び診断をやってみる
            </a>
            <a
              href="/shindan/failure-safe"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center font-medium text-slate-700 transition hover:bg-slate-100"
            >
              失敗しにくい診断を見る
            </a>
          </div>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <p className="mb-2 text-sm font-semibold text-blue-700">注意</p>
          <h2 className="mb-4 text-2xl font-bold text-slate-950">
            最後は公式サイトで確認してください
          </h2>
          <p className="text-sm leading-7 text-slate-600 sm:text-base">
            本記事は一般的な比較の整理を目的としています。
            実際の条件、取扱商品、ポイント制度、キャンペーンなどは変わることがあるため、
            最終的には必ず各公式サイトをご確認ください。
          </p>
        </section>
      </article>

      <section className="editorial reading"><h2>手持ちのカードで比較する</h2><p>毎月の積立額と対象カードで候補を確認できます。</p><Link href="/compare/nisa">NISAのカード積立を比較する →</Link></section>
    <section className="editorial serviceLinks"><h2>公式の取引条件</h2><OfferLink slug="sbi-sec" placement="article"/> </section>
    </main>
  );
}
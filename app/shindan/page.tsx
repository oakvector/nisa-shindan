import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("証券口座選びの診断一覧", "資産形成スタイル、口座選びの注意点、続けやすさを整理する3つの診断です。", "/shindan");

export default function ShindanIndexPage() {
  const diagnoses = [
    {
      title: "あなたの資産形成スタイル診断",
      description:
        "自分がどんな考え方で口座を選ぶと納得しやすいかを整理する、いちばん基本の診断です。",
      href: "/shindan/style",
      status: "公開中",
      tag: "基本診断",
    },
    {
      title: "NISAで失敗しにくい口座タイプ診断",
      description:
        "避けたい失敗や不安から、自分に合う口座タイプを探す診断です。",
      href: "/shindan/failure-safe",
      status: "公開中",
      tag: "失敗回避",
    },
    {
      title: "あなたに合う続けやすい投資スタイル診断",
      description:
        "無理なく続けやすい投資の形から、相性の良い候補を整理する診断です。",
      href: "/shindan/continue-style",
      status: "公開中",
      tag: "継続重視",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 md:p-10">
          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-700">
            診断一覧
          </p>

          <h1 className="mb-5 text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl">
            目的に合った
            <br />
            <span className="whitespace-nowrap">診断を選ぶ</span>
          </h1>

          <p className="max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            このサイトでは、証券口座選びをひとつの基準だけで決めないために、
            3つの違う切り口から診断できる形にしています。
            まずは今の自分にいちばん近いテーマを選んでください。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {diagnoses.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {item.status}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {item.tag}
                </span>
              </div>

              <h2 className="mb-4 text-2xl font-bold text-slate-950">
                {item.title}
              </h2>

              <p className="mb-6 text-sm leading-7 text-slate-600 sm:text-base">
                {item.description}
              </p>

              <a
                href={item.href}
                className="inline-flex rounded-xl bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
              >
                この診断をはじめる
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <p className="mb-2 text-sm font-semibold text-blue-700">1本目</p>
            <h2 className="mb-4 text-2xl font-bold text-slate-950">
              自分のタイプを知りたい人向け
            </h2>
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              まずは広く、自分がどんな基準で口座を選ぶと納得しやすいかを知りたい人に向いています。
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <p className="mb-2 text-sm font-semibold text-blue-700">2本目</p>
            <h2 className="mb-4 text-2xl font-bold text-slate-950">
              後悔や失敗を減らしたい人向け
            </h2>
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              口座選びで何を避けたいかがはっきりしている人は、この切り口から選ぶと整理しやすいです。
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <p className="mb-2 text-sm font-semibold text-blue-700">3本目</p>
            <h2 className="mb-4 text-2xl font-bold text-slate-950">
              無理なく続けたい人向け
            </h2>
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              続けられるかどうかを一番大事にしたい人は、この診断から入ると相性が見えやすいです。
            </p>
          </div>
        </div>
      </section>

    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20">
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <p className="mb-2 text-sm font-semibold text-blue-700">比較記事もあります</p>
        <h2 className="mb-4 text-2xl font-bold text-slate-950">
        診断の前に記事から整理したい人へ
        </h2>
        <p className="mb-6 text-sm leading-7 text-slate-600 sm:text-base">
        まずは記事で違いをざっくり理解してから診断に進みたい人向けに、
        比較記事も用意しています。
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
        <a
            href="/articles"
            className="rounded-xl bg-slate-950 px-6 py-3 text-center font-medium text-white transition hover:opacity-90"
        >
            記事一覧を見る
        </a>
        <a
            href="/articles/sbi-vs-rakuten"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center font-medium text-slate-700 transition hover:bg-slate-100"
        >
            SBI証券と楽天証券の比較記事を見る
        </a>
        </div>
    </div>
    </section>

    </main>
  );
}
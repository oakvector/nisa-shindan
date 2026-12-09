import GuideBubble from "@/components/GuideBubble";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("プライバシーポリシー", "プライバシーポリシー。口座選びの条件や判断材料を確認できます。", "/privacy");

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-900">
      <section className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold text-blue-600">
          プライバシーポリシー
        </p>

        <h1 className="mb-6 text-3xl font-bold md:text-4xl">
          プライバシーポリシー
        </h1>
        <GuideBubble question="Cookieの設定はどこで変えられる？">使っているブラウザの設定から変更できるよ。サイトで扱う情報と利用目的はこのページにまとめてあるよ。</GuideBubble>
        <div className="space-y-6 text-gray-700">
          <p>
            比較条件は同じタブで引き継ぐためブラウザのセッションストレージに保存します。診断結果を表示するため、回答が結果ページのURLに含まれる場合があります。
          </p>

          <p>
            Google アナリティクスを設定している場合、ページの閲覧、比較や診断の利用、リンクのクリックを計測します。独自イベントに積立額・買い物額・診断回答は含めません。広告の発生・承認はASP側の記録で確認します。
          </p>

          <p>
            Google AdSenseでは、Googleとその広告配信パートナーがCookieを利用し、このサイトや他のサイトの閲覧履歴に応じた広告を表示する場合があります。
            パーソナライズ広告は<a className="underline" href="https://myadcenter.google.com/">Googleの広告設定</a>から無効にできます。
            データの取り扱いは<a className="underline" href="https://policies.google.com/technologies/partner-sites?hl=ja">Googleの説明</a>をご覧ください。
          </p>

          <p>
            本ポリシーの内容は、必要に応じて変更することがあります。
            最新の内容は本ページにて随時ご確認ください。
          </p>
        </div>
      </section>
    </main>
  );
}
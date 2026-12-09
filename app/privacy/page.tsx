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
            本サイトでは、アクセス解析やサイト改善のために、
            閲覧情報や利用状況に関するデータを取得する場合があります。
          </p>

          <p>
            取得した情報は、サイト運営・品質改善・不正防止などの目的で利用し、
            法令に基づく場合を除き、本人の同意なく第三者へ提供することはありません。
          </p>

          <p>
            本サイトでは、広告配信やアクセス解析のためにCookie等を利用する場合があります。
            Cookieの利用を希望しない場合は、ブラウザ設定により無効化することが可能です。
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
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import GuideBubble from "@/components/GuideBubble";
import { cardBrokers } from "@/data/cards";
import { pageMeta } from "@/lib/seo";
import type { BrokerSlug } from "@/data/brokerTerms";

const title = "カードなしでNISAを始めるには？ 5社の現金積立と銀行引落を比較";
export const metadata = pageMeta(title, "証券口座から積み立てる最低額、銀行から自動で資金を移す方法、月500円から始める場合の違いを5社の公式資料で確認できます。", "/compare/nisa/cash");

// 現金積立の下限はクレカ積立と異なる。各リンクはこの支払い方法についての資料。
const cash: Record<BrokerSlug, {minimum:number; deposit:string; bank:string; sources:[string,string][]}> = {
  "sbi-sec": {minimum:100, deposit:"証券総合口座に入金し、積立設定で現金決済を選びます。", bank:"銀行引落サービスを登録すると、積立設定額などを指定銀行から毎月証券口座へ入金できます。引落日と証券口座への入金日を確認しましょう。",
    sources:[["現金決済と積立単位","https://search.sbisec.co.jp/v2/popwin/guide/tool/fund_browser/06_accumulation/accumulation.html"],["銀行引落サービス","https://faq.sbisec.co.jp/answer/5ed0b7f58504de0011d621b0/"]]},
  "rakuten-sec": {minimum:100, deposit:"証券口座に入金し、積立設定の引落方法で「証券口座」を選びます。", bank:"楽天銀行とのマネーブリッジで自動入出金を設定する方法や、対象の金融機関を口座振替登録する方法があります。積立指定日は引落方法で異なります。",
    sources:[["投信積立の概要","https://www.rakuten-sec.co.jp/web/fund/saving/overview.html"],["選べる引落方法","https://www.rakuten-sec.co.jp/web/rfund/guide/sousa/way.html"]]},
  "matsui-sec": {minimum:100, deposit:"総合口座に資金を用意し、投資信託の積立を設定します。", bank:"定期入金は月1万円から。月500円だけ積み立てる場合、定期入金を500円に設定することはできません。あらかじめ口座に入金する方法があります。",
    sources:[["投資信託の最低購入額","https://support.matsui.co.jp/faq/show/11353"],["定期入金の金額と日程","https://support.matsui.co.jp/faq/show/24059"]]},
  "musmart-sec": {minimum:100, deposit:"プレミアム積立（投信）の決済方法で「預り金」を選び、買付資金を用意します。", bank:"口座振替にも対応します。使える金融機関や指定日を確認し、積立を申し込む前に銀行側の手続きを済ませましょう。",
    sources:[["プレミアム積立（投信）","https://kabu.com/item/fund_tsumitate/default.html"],["積立の取引ルール","https://kabu.com/item/fund_tsumitate/rule.html"]]},
  "monex-sec": {minimum:100, deposit:"証券総合取引口座からの毎月つみたては原則100円から。銘柄によって最低額が異なります。", bank:"「銀行de自動つみたて」は月1,000円から。月500円なら、証券口座に入金して毎月つみたてを選ぶ方法があります。",
    sources:[["積立方法別の金額・買付日","https://info.monex.co.jp/fund/beginner/howto-buy-tsumitate.html"]]},
};

export default function Page(){
  return <main className="editorial sectionPage">
    <Breadcrumbs items={[{label:"ホーム",href:"/"},{label:"NISA比較",href:"/compare/nisa"},{label:"カードなしの現金積立"}]}/>
    <h1>{title}</h1>
    <p className="intro">クレジットカードを作らなくても、NISAで投資信託を積み立てられます。まず「毎月いくら買うか」と「どの口座からお金を用意するか」を決めましょう。</p>
    <GuideBubble question="月500円でも、銀行から毎月500円ずつ引き落とせる？">積立の最低額と銀行引落の最低額は別だよ。たとえばマネックス証券は証券口座からなら原則100円からだけど、「銀行de自動つみたて」は1,000円からだよ。</GuideBubble>
    <section className="reading"><h2>5社の現金積立を比較</h2>
      <p>最低額は証券口座の現金から投信を積み立てる場合の1銘柄あたりの目安です。対象ファンドや金融機関によって条件が異なります。確認日 <time dateTime="2026-12-11">2026年12月11日</time>。</p>
      <nav className="brokerJumps" aria-label="証券会社を選ぶ">{cardBrokers.map(b=><a key={b.slug} href={"#"+b.slug}>{b.name}</a>)}</nav>
      <div className="cashCards">{cardBrokers.map(b=>{
        const row=cash[b.slug];
        return <article key={b.slug} id={b.slug}><h3>{b.name}</h3><strong>証券口座からの積立　原則{row.minimum}円から</strong><p>{row.deposit}</p>
          <h4>銀行から自動で入金・引落</h4><p>{row.bank}</p>
          <p className="note">公式資料　{row.sources.map(([label,url])=><a key={url} href={url}>{label} ↗　</a>)}</p>
          <Link href={"/services/"+b.slug} data-placement="cash_comparison">口座の特徴と開設手順を見る →</Link></article>;
      })}</div>
    </section>
    <section className="reading"><h2>初回の買付までに確認すること</h2><ol className="openSteps"><li>つみたて投資枠で購入できる投信か、信託報酬とあわせて確認します。</li><li>積立画面で口座区分をNISAにし、月額・決済方法・初回買付日を設定します。</li><li>初回の引落・入金が買付に間に合うか確認します。銀行側の登録完了前は別途入金が必要になることがあります。</li></ol>
      <p>投資信託には価格変動や元本割れのリスクがあります。</p><Link href="/compare/nisa">カードで積み立てた場合のポイントも比べる →</Link>
    </section>
  </main>;
}

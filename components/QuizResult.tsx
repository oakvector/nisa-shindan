import Link from "next/link";
import { redirect } from "next/navigation";
import { cardBrokers, cards } from "@/data/cards";
import { brokerTerms } from "@/data/brokerTerms";
import { cleanAnswers, quizzes, quizPath, type Answers, type QuizId } from "@/data/diagnoses";
import { brokerProjection, diagnosisConditions } from "@/lib/brokerProjection";
import { formatRange } from "@/lib/rewards";
import ComparisonLink from "./ComparisonLink";
import OfferLink from "./OfferLink";
import "@/app/shindan/quiz.css";

function AccountMatches({answers}: {answers:Answers}) {
  const card = cards.find(c => c.id === answers.card);
  const amount = answers.amount === "unsure" ? null : Number(answers.amount);
  const input = diagnosisConditions(answers.card, answers.amount);
  const wantOdd = answers.odd === "yes";
  const matches = cardBrokers.filter(b => (!card || b.slug === card.broker) &&
    (amount === null || amount >= b.minimum) && (!wantOdd || b.slug !== "matsui-sec"));
  return <>
    <h1>{matches.length ? <>条件に合う口座は<em>{matches.length}社</em>です</> : "この組み合わせに合う口座はありません"}</h1>
    <p className="quizLead">掲載5社のカード積立条件と、国内株の1株購入への対応を照合しました。</p>
    {matches.length === 0 && <section className="resultItem"><h2>どの条件を変えると見つかる？</h2><p>{card?.broker === "matsui-sec" ? "このJCBカードで積立できる松井証券は、単元未満株の売却のみです。積立と1株購入の口座を分けるなら「今は投信積立だけ」で確認できます。" : "このカードに対応するマネックス証券のカード積立は、原則1銘柄1,000円からです。月500円で探すなら、カードを「指定せずに探す」に変えてみてください。"}</p></section>}
    {matches.map(b => {const trial = brokerProjection(b,input);return <section className="resultItem" key={b.slug}><h2>{b.name}</h2>
      <p>{card ? card.name+"で積立できます。" : "対象カードの積立は"+b.minimum.toLocaleString("ja-JP")+"円から。"}{amount !== null && "月"+amount.toLocaleString("ja-JP")+"円は最低積立額を満たします。"}{wantOdd && "国内株は"+brokerTerms[b.slug].odd+"購入できます。"}</p>
      <p><strong>{trial.result ? formatRange(trial.result.annual)+" "+trial.result.unit+"／年" : "積立額が未定のため年間ポイントは未試算"}</strong></p>
      <p>{card ? "選択カード" : "代表カードの例"}　{trial.card.name} ／ {amount === null ? "月額未定" : "月"+amount.toLocaleString("ja-JP")+"円"}。{trial.result?.condition}</p>
      <p className="quizNote">{card ? card.pointTip : "ポイントを比べるときは、"+b.condition+"を確認しましょう。"}</p>
      <div className="resultLinks"><Link data-placement="diagnosis_result" href={"/services/"+b.slug}>口座の特徴・注意点を見る →</Link><OfferLink slug={b.slug} placement="diagnosis_result"/></div>
    </section>;})}
    <p>年間値は同じ条件で12回購入した試算です。入会年数や買い物額など未回答の条件は範囲で表示します。</p>
    <ComparisonLink className="quizPrimary" input={input}>この回答で5社の積立条件・ポイントを比べる →</ComparisonLink>
  </>;
}

type Check = readonly [heading:string, body:string];
function actionList(id:QuizId, a:Answers): {title:string, items:Check[], link:string, href:string} {
  if (id === "failure-safe") {
    const concern:Check = a.concern === "cost" ? ["費用の確認先を決める","株式の取引手数料と、投資信託を保有する間の信託報酬を分けて確認しましょう。"] : a.concern === "card" ? ["カード名と対象券種を照合する","国際ブランドが同じでも、発行会社や券種が違うと積立に使えないことがあります。"] : ["問い合わせ窓口を控える","申込み候補の公式サイトで、手続きの相談方法と受付時間を確認しておきましょう。"];
    return {title:"あなたの申込み前チェックリスト",items:[
      a.account === "new" ? ["開きたい金融機関を決める","NISA口座を利用する金融機関は年ごとに1人1つです。対象商品と使いたいサービスから比べましょう。"] : a.account === "existing" ? ["いまのNISA口座を確認する","金融機関の変更には手続きが必要です。その年にすでに買付がある場合は、その年分の変更はできません。"] : ["すでに口座があるか確認する","銀行や証券会社から届いた開設通知を探しましょう。わからないときは税務署に開設先の確認方法を問い合わせられます。"],
      a.docs === "ready" ? ["カードの有効期限を確認する","マイナンバーカードが有効か、住所と氏名が現在のものかを確かめましょう。"] : ["使える書類の組み合わせを見る","申込先の本人確認ページで、番号確認と本人確認に使える書類を照合しましょう。"],concern],
      link:a.concern === "card" ? "対象カードを見る" : "証券会社ごとの条件を見る",href:a.concern === "card" ? "/cards" : "/compare/nisa"};
  }
  if (id === "continue-style") {
    const amount = Number(a.amount);
    const review = a.review === "pay" ? "収入が入った日" : a.review === "bill" ? "カード明細を開いた日" : "家賃や固定費が変わった月";
    return {title:"あなたの積立・見直しメモ",items:[
      Number.isFinite(amount) ? ["年間の積立元本は"+(amount*12).toLocaleString("ja-JP")+"円","月"+amount.toLocaleString("ja-JP")+"円を12回積み立てた合計です。運用による値動きやポイントは含みません。"] : ["最初は月額を仮置きしてみよう","毎月1,000円なら12回で元本は12,000円。比較ツールで金額を変えて試せます。"],
      a.variation === "steady" ? ["引落日と残高を確認する","毎月の支出と積立日を並べ、引落日に必要な金額を残せるか確認しましょう。"] : a.variation === "variable" ? ["出費の多い月を基準にする","毎月同じ額で困らないか、支出が多かった月に当てはめて確認しましょう。"] : ["1か月分の入出金を確認する","家賃や急な出費に使うお金を取り分けてから、積立に使える金額を考えましょう。"],
      [review+"に見直す","積立額を変えるときは、次回の買付に間に合う設定締切日を確認しましょう。"]],link:"積立額を変えて年間ポイントを試算する",href:"/compare/nisa"};
  }
  return {title:"最初の1株で確認すること",items:[
    a.stock === "known" ? ["希望の銘柄を検索する","取引したい会社の銘柄コードを調べ、証券会社の単元未満株の対象一覧で検索しましょう。"] : ["対象銘柄の一覧から探す","国内株のすべてを1株で買えるとは限りません。証券会社の対象銘柄一覧を入口にしましょう。"],
    a.timing === "now" ? ["リアルタイム注文の対象か見る","楽天証券の「かぶミニ」にはリアルタイム取引があります。取扱銘柄・時間帯と価格差を確認しましょう。"] : ["注文時刻と約定時刻を照合する","たとえばプチ株は、注文時間帯によって価格が決まるタイミングが変わります。注文時に見た価格で買えるとは限りません。"],
    a.cost === "budget" ? ["1株と100株の代金を比べる","例として株価2,400円なら、手数料などを除く買付代金は1株2,400円、100株24万円です。"] : ["手数料と価格差を分けて見る","売買手数料が無料でも、取引方法によっては価格にスプレッド（買値と売値の差）が含まれます。"]],link:"国内株の取引条件を比べる",href:"/compare/stocks"};
}

export default function QuizResult({id, raw}: {id:QuizId, raw:Record<string,unknown>}) {
  const quiz = quizzes[id];
  const answers = cleanAnswers(id,raw);
  if (Object.keys(answers).length !== quiz.questions.length) redirect(quizPath(id));
  const checks = id === "style" ? null : actionList(id,answers);
  return <main className={"quizShell quizResult theme-"+id}>
    <nav className="quizCrumb" aria-label="パンくず"><Link href="/shindan">診断一覧</Link> ／ 診断結果</nav>
    <article className="quizResultPanel"><p className="quizKicker">{quiz.icon} {quiz.title}の結果</p>
    {checks ? <><h1>{checks.title}</h1><ol className="quizChecks">{checks.items.map(([title,body])=><li key={title}><h2>{title}</h2><p>{body}</p></li>)}</ol>
      <Link className="quizPrimary" href={checks.href}>{checks.link} →</Link>
      {id === "failure-safe" && <p className="quizSource"><a href="https://www.fsa.go.jp/policy/nisa2/question/index.html">NISA口座のルールを金融庁のQ&amp;Aで確認 ↗</a></p>}
      {id === "one-share" && <p className="quizSource"><a href={brokerTerms[answers.timing === "now" ? "rakuten-sec" : "musmart-sec"].url}>注文方法・費用を証券会社の公式情報で確認 ↗</a></p>}
    </> : <AccountMatches answers={answers}/>}
    <aside className="quizRecap"><h2>選んだ回答</h2><ul>{quiz.questions.map(q=><li key={q.id}>{q.options.find(([key])=>key===answers[q.id])?.[1]}</li>)}</ul>
      <Link href={quizPath(id)+"?"+new URLSearchParams({edit:"1",...answers})}>← 回答を見直す</Link></aside>
    <Link className="quizEnd" href="/shindan">ほかの診断を見る →</Link></article>
  </main>;
}

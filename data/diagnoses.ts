import { cards } from "./cards";
import { monthlyCap } from "../lib/rewards";
import { parseYen } from "../lib/yenInput";

export type QuizId = "style" | "failure-safe" | "continue-style" | "one-share";
export type Answers = Record<string, string>;
type Option = readonly [string, string];
export type Question = { id: string; title: string; help: string; options: readonly Option[] };
type Quiz = { title: string; teaser: string; description: string; icon: string; questions: readonly Question[] };

const amount: Question = {
  id: "amount", title: "月いくら積み立てて試してみる？",
  help: "金額を選ぶか、自分の予定額を入力してね。",
  options: [["500","月500円"],["1000","月1,000円"],["5000","月5,000円"],["10000","月1万円"],
    ["30000","月3万円"],["50000","月5万円"],[String(monthlyCap),"月10万円"],["unsure","まだ決めていない"]],
};
const card: Question = { id: "card", title: "積立に使いたいカードは？", help: "手元のカードと同じ名前を選んでね。", options: [...cards.map(c => [c.id, c.name] as const), ["none","指定せずに探す"]] };

export const quizzes: Record<QuizId, Quiz> = {
  style: { title: "証券口座選び診断", teaser: "自分の条件に合う口座を探す", description: "カード、毎月の積立額、1株取引の希望をもとに、掲載5社から候補とその理由を確認できます。", icon:"👛", questions: [
    card, amount,
    {id:"odd",title:"同じ口座で国内株を1株から買いたい？",help:"積立と個別株のどちらも使う予定なら、ここで絞れます。",options:[["yes","1株から買いたい"],["no","今は投信積立だけ"],["unsure","どちらでもいい"]]},
  ] },
  "failure-safe": { title:"申込み前の準備診断", teaser:"申し込む前に何を確認すればいい？", description:"NISA口座の開設状況、本人確認書類、手続きで気になることから、自分用の確認リストを作れます。",icon:"📋", questions:[
    {id:"account",title:"NISA口座はもう持っている？",help:"銀行で開いた口座も含めて考えてね。",options:[["new","これから初めて開く"],["existing","すでに持っている"],["unsure","開いたか覚えていない"]]},
    {id:"docs",title:"本人確認に使う書類は準備できそう？",help:"書類の画像や個人情報の入力は必要ありません。",options:[["ready","マイナンバーカードがある"],["other","ほかの書類を使いたい"],["unsure","これから確認する"]]},
    {id:"concern",title:"申し込む前に、もうひとつ確認したいのは？",help:"結果に、選んだ項目の確認先を添えます。",options:[["cost","手数料・保有コスト"],["card","対象カード・積立条件"],["support","困ったときの相談窓口"]]},
  ] },
  "continue-style": {title:"積立の続け方診断",teaser:"最初の金額と見直し方を決める",description:"試したい金額と家計の変動、見直すきっかけを選ぶと、年間元本と設定時の確認事項がわかります。",icon:"🌱",questions:[
    amount,
    {id:"variation",title:"毎月、積立に回せる金額はどう変わる？",help:"ふだんの月だけでなく、出費が重なる月も思い浮かべてね。",options:[["steady","だいたい同じ"],["variable","月によって変わる"],["unknown","まだ把握していない"]]},
    {id:"review",title:"どのタイミングなら設定を見直せそう？",help:"自分の生活の中にある、思い出しやすい日を選んでね。",options:[["pay","給料・収入が入った日"],["bill","カード明細を見る日"],["change","家賃や固定費が変わったとき"]]},
  ] },
  "one-share": {title:"1株デビュー診断",teaser:"最初の1株で見るポイントを知る",description:"銘柄の決まり具合、注文のタイミング、取引費用の疑問から、買う前に確認したいルールを整理します。",icon:"📈",questions:[
    {id:"stock",title:"買ってみたい会社は決まっている？",help:"単元未満株で注文できる銘柄は、サービスごとに異なります。",options:[["known","会社名や銘柄が決まっている"],["search","これから探す"]]},
    {id:"timing",title:"注文するとき、気になるのはどっち？",help:"注文した時刻と価格が決まる時刻は別の場合があります。",options:[["now","その場の価格を見て買いたい"],["later","注文後に価格が決まってもよい"],["unsure","価格の決まり方から知りたい"]]},
    {id:"cost",title:"最初に確かめたい費用は？",help:"選んだ疑問に合わせて、結果に確認先を出します。",options:[["budget","1株と100株に必要な代金"],["fees","手数料とスプレッド"]]},
  ] },
};

export function quizPath(id: QuizId) { return "/shindan/" + id; }
export function resultPath(id: QuizId) { return id === "style" ? "/result" : quizPath(id) + "/result"; }
export function cleanAnswers(id: QuizId, raw: Record<string, unknown>) {
  const answers: Answers = {};
  for (const q of quizzes[id].questions) {
    const v = raw[q.id];
    if (q.id === "amount" && v !== "unsure") {
      const yen = parseYen(v, 100, monthlyCap);
      if (yen !== null) answers[q.id] = String(yen);
    } else if (typeof v === "string" && q.options.some(([key]) => key === v)) answers[q.id] = v;
  }
  return answers;
}

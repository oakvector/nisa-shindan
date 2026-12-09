import { dCardFeeChange } from "@/lib/cardFees";
export const cardBrokers = [
  { slug: "sbi-sec", question: "三井住友カード（NL）を積立専用にしてもいい？", highlight: "2年目以降の基本の積立還元は、前年の対象利用が10万円以上かで決まるよ。積立分はこの10万円には入らないよ。", points: "Vポイント", condition: "三井住友カード（NL）は入会年数と前年の対象利用額", name: "SBI証券", minimum: 100 },
  { slug: "rakuten-sec", question: "楽天カードなら、どの投信を選んでも同じ？", highlight: "貯まるのは楽天ポイント。投信ごとに還元率が違うから、候補の投信の信託報酬も一緒に見てみよう。", points: "楽天ポイント", condition: "積み立てる投信の代行手数料とカードの種類", name: "楽天証券", minimum: 100 },
  { slug: "matsui-sec", question: "JCB カード Wを持っていたら、どこを見る？", highlight: "松井証券で使えるのはJCB発行の対象券種だよ。S・Wの積立ポイントは、普段の対象ショッピングが月5万円に届くかで変わるよ。", points: "J-POINT", condition: "JCBの券種と積立以外の月間ショッピング額", name: "松井証券", minimum: 100 },
  { slug: "musmart-sec", question: "au PAY カードと三菱UFJカード、どっちを使おう？", highlight: "どちらも対象券種があるよ。au PAY カードはPontaポイント、三菱UFJカードはグローバルポイント。普段使う方から見てね。", points: "グローバルポイント／Pontaポイント", condition: "発行会社と券種。au PAYの通常カードは200円で1ポイント", name: "三菱UFJ eスマート証券", minimum: 100 },
  { slug: "monex-sec", question: "dカードとマネックスカード、選ぶ基準は？", highlight: "どちらも原則1銘柄1,000円から。dカードはdポイント、マネックスカードはマネックスポイントが貯まるよ。", points: "dポイント／マネックスポイント", condition: "カードと積立額。マネックスカードは普段の買い物額も影響", name: "マネックス証券", minimum: 1000 },
] as const;

type Card = {
  id: string;
  name: string;
  broker: (typeof cardBrokers)[number]["slug"];
  fee: string;
  note: string;
  pointTip: string;
  official: string;
  rules: string;
  effectiveFrom?: string;
  effectiveThrough?: string;
  revision?: string;
  feeChange?: typeof dCardFeeChange;
};

const matsuiRules = "https://www.matsui.co.jp/fund/card-investments/about/";
const dCardRules = "https://info.monex.co.jp/fund/tsumitate/card-tsumitate/dcard/index.html";

export const cards: Card[] = [
  {
    id: "smbc-nl", name: "三井住友カード（NL）", broker: "sbi-sec", fee: "無料",
    pointTip: "積立分は年間カード利用額に入らないよ。2年目からは前年の対象利用が10万円以上か確かめよう。",
    note: "Vポイントがたまります。入会初年度と2年目以降で条件が異なり、積立額は年間カード利用額の集計対象外です。",
    official: "https://www.smbc-card.com/nyukai/card/numberless.jsp",
    rules: "https://www.smbc-card.com/nyukai/merit/tsumitate_details_classic.jsp",
  },
  {
    id: "rakuten", name: "楽天カード", broker: "rakuten-sec", fee: "無料",
    pointTip: "同じ楽天カードでも、積み立てる投信によって付くポイントが変わるよ。",
    note: "楽天ポイントの進呈率は、積み立てる投資信託の代行手数料によって変わります。家族カードは対象外です。",
    official: "https://www.rakuten-card.co.jp/card/rakuten-card/",
    rules: "https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard/list.html",
  },
  {
    id: "jcb-s", name: "JCB カード S", broker: "matsui-sec", fee: "無料",
    pointTip: "積立以外の対象ショッピングが月5万円未満なら、積立ポイントは付かないよ。",
    note: "JCB発行の本人カードが対象です。積立以外の対象ショッピングが月5万円未満のときは、積立分のポイントは付きません。",
    official: "https://www.jcb.co.jp/ordercard/special/os/lineup.html", rules: matsuiRules,
  },
  {
    id: "jcb-w", name: "JCB カード W", broker: "matsui-sec", fee: "無料",
    pointTip: "JCB カード Wは、積立以外の対象ショッピングが月5万円未満だと積立分のポイントが付かないよ。積立額はその5万円に含まれないよ。",
    note: "新規入会は18〜39歳が対象。通常の買い物と積立ではポイント条件が異なり、積立以外の対象利用が月5万円以上かを確認します。",
    official: "https://www.jcb.co.jp/promotion/ordercard/w/", rules: matsuiRules,
  },
  {
    id: "mufg", name: "三菱UFJカード", broker: "musmart-sec", fee: "無料（掲載の新規募集券種）",
    pointTip: "貯まるのはグローバルポイント。何に交換するかで1ポイントの価値が変わるよ。",
    note: "グローバルポイントがたまります。交換先でポイントの価値が変わります。手持ちのカードは発行会社と正式な券種名を照合してください。",
    official: "https://www.cr.mufg.jp/apply/card/mucard/index.html",
    rules: "https://kabu.com/item/fund/mitsubishi_ufj_card/default.html",
  },
  {
    id: "au-pay", name: "au PAY カード", broker: "musmart-sec", fee: "無料",
    pointTip: "通常カードなら積立200円で1 Pontaポイント。月1万円なら基本分は50ポイントだよ。",
    note: "通常カードは積立200円につき1 Pontaポイント。プリペイドカードは対象外です。ゴールドカードは年会費・還元条件が異なります。",
    official: "https://www.kddi-fs.com/function/basis/",
    rules: "https://kabu.com/item/fund/creditcard/default.html",
  },
  {
    id: "d-card", feeChange:dCardFeeChange, revision: "年会費は2027年1月以降の対象利用で判定。条件未達時の初回請求は2028年2月以降。", name: "dカード", broker: "monex-sec", fee: "無料（2027年1月から条件変更）",
    pointTip: "積立額の区分ごとにdポイントを計算するよ。月にいくら積み立てるか決めてから見てみよう。",
    note: "ポイントは積立額の区分ごとに計算します。年会費は2027年1月から初年度無料、2年目以降は前年度に対象利用がない場合1,650円。請求は2028年2月以降です。",
    official: "https://dcard.docomo.ne.jp/st/dcard_compare_dcar/index.html", rules: dCardRules,
  },
  {
    id: "d-gold-u", name: "dカード GOLD U", broker: "monex-sec", fee: "3,300円（税込）",
    pointTip: "積立分はdポイントの対象だよ。ただし、年会費の優遇で数える年間利用額には積立分は入らないよ。",
    note: "新規入会は18〜29歳（高校生を除く）。前年の年会費を翌年の請求で差し引く優遇には条件があります。年間利用額の判定にマネックス証券の積立は含まれません。",
    official: "https://dcard.docomo.ne.jp/st/dcard_goldu/", rules: dCardRules,
  },
  {
    id: "monex", effectiveFrom: "2026-10-01", revision: "2026年10月買付分から積立以外の対象利用額を判定。", name: "マネックスカード", broker: "monex-sec", fee: "無料",
    pointTip: "積立額に加えて、積立以外のショッピング利用額もポイントの条件になるよ。",
    note: "マネックス証券の口座からカードを申し込みます。2026年10月買付分から、積立以外のショッピング利用額も積立ポイントの判定に使われます。",
    official: "https://info.monex.co.jp/fund/tsumitate/card-tsumitate/monex-card/apply.html",
    rules: "https://info.monex.co.jp/fund/tsumitate/card-tsumitate/monex-card/about.html",
  },
];

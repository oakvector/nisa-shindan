export const cardBrokers = [
  { slug: "sbi-sec", points: "Vポイント", condition: "三井住友カード（NL）は入会年数と前年の対象利用額", name: "SBI証券", minimum: 100 },
  { slug: "rakuten-sec", points: "楽天ポイント", condition: "積み立てる投信の代行手数料とカードの種類", name: "楽天証券", minimum: 100 },
  { slug: "matsui-sec", points: "J-POINT", condition: "JCBの券種と積立以外の月間ショッピング額", name: "松井証券", minimum: 100 },
  { slug: "musmart-sec", points: "グローバルポイント／Pontaポイント", condition: "発行会社と券種。au PAYの通常カードは200円で1ポイント", name: "三菱UFJ eスマート証券", minimum: 100 },
  { slug: "monex-sec", points: "dポイント／マネックスポイント", condition: "カードと積立額。マネックスカードは普段の買い物額も影響", name: "マネックス証券", minimum: 1000 },
] as const;

type Card = {
  name: string;
  broker: (typeof cardBrokers)[number]["slug"];
  fee: string;
  note: string;
  official: string;
  rules: string;
};

const matsuiRules = "https://www.matsui.co.jp/fund/card-investments/about/";
const dCardRules = "https://info.monex.co.jp/fund/tsumitate/card-tsumitate/dcard/about.html";

export const cards: Card[] = [
  {
    name: "三井住友カード（NL）", broker: "sbi-sec", fee: "無料",
    note: "Vポイントがたまります。入会初年度と2年目以降で条件が異なり、積立額は年間カード利用額の集計対象外です。",
    official: "https://www.smbc-card.com/nyukai/card/numberless.jsp",
    rules: "https://www.smbc-card.com/mem/for_sbi/tsumitate/index.jsp",
  },
  {
    name: "楽天カード", broker: "rakuten-sec", fee: "無料",
    note: "楽天ポイントの進呈率は、積み立てる投資信託の代行手数料によって変わります。家族カードは対象外です。",
    official: "https://www.rakuten-card.co.jp/card/rakuten-card/",
    rules: "https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard.html",
  },
  {
    name: "JCB カード S", broker: "matsui-sec", fee: "無料",
    note: "JCB発行の本人カードが対象です。積立以外の対象ショッピングが月5万円未満のときは、積立分のポイントは付きません。",
    official: "https://www.jcb.co.jp/ordercard/special/os/lineup.html", rules: matsuiRules,
  },
  {
    name: "JCB カード W", broker: "matsui-sec", fee: "無料",
    note: "新規入会は18〜39歳が対象。通常の買い物と積立ではポイント条件が異なり、積立以外の対象利用が月5万円以上かを確認します。",
    official: "https://www.jcb.co.jp/promotion/ordercard/w/", rules: matsuiRules,
  },
  {
    name: "三菱UFJカード", broker: "musmart-sec", fee: "無料（掲載の新規募集券種）",
    note: "グローバルポイントがたまります。交換先でポイントの価値が変わります。手持ちのカードは発行会社と正式な券種名を照合してください。",
    official: "https://www.cr.mufg.jp/apply/card/mucard/index.html",
    rules: "https://kabu.com/item/fund/mitsubishi_ufj_card/default.html",
  },
  {
    name: "au PAY カード", broker: "musmart-sec", fee: "無料",
    note: "通常カードは積立200円につき1 Pontaポイント。プリペイドカードは対象外です。ゴールドカードは年会費・還元条件が異なります。",
    official: "https://www.kddi-fs.com/function/basis/",
    rules: "https://kabu.com/item/fund/creditcard/default.html",
  },
  {
    name: "dカード", broker: "monex-sec", fee: "無料（2027年1月から条件変更）",
    note: "ポイントは積立額の区分ごとに計算します。年会費は2027年1月から初年度無料、2年目以降は前年度に対象利用がない場合1,650円。請求は2028年2月以降です。",
    official: "https://dcard.docomo.ne.jp/st/dcard_compare_dcar/index.html", rules: dCardRules,
  },
  {
    name: "dカード GOLD U", broker: "monex-sec", fee: "3,300円（税込）",
    note: "新規入会は18〜29歳（高校生を除く）。前年の年会費を翌年の請求で差し引く優遇には条件があります。年間利用額の判定にマネックス証券の積立は含まれません。",
    official: "https://dcard.docomo.ne.jp/st/dcard_goldu/", rules: dCardRules,
  },
  {
    name: "マネックスカード", broker: "monex-sec", fee: "無料",
    note: "マネックス証券の口座からカードを申し込みます。2026年10月買付分から、積立以外のショッピング利用額も積立ポイントの判定に使われます。",
    official: "https://info.monex.co.jp/fund/tsumitate/card-tsumitate/monex-card/apply.html",
    rules: "https://info.monex.co.jp/fund/tsumitate/card-tsumitate/monex-card/about.html",
  },
];

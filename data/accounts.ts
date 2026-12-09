export type AccountKey = "musmart" | "matsui" | "click" | "fxneo";

type Account = {
  name: string;
  slug: string;
  official: string;
  description: string;
  facts: [string, string][];
  sources: [string, string][];
};

export const accounts: Record<AccountKey, Account> = {
  musmart: {
    name: "三菱UFJ eスマート証券", slug: "musmart-sec", official: "https://kabu.com/",
    description: "対象の三菱UFJカード・au PAY カードでの投信積立と、国内株を1株から買えるプチ株の条件を確認できます。",
    facts: [
      ["カード積立", "対象カードで月100円から10万円。三菱UFJカードとau PAY カードは登録方法が異なります。カードの発行元と券種を確認してください。"],
      ["国内株を少額で買う", "プチ株は対象銘柄を1株から購入できます。成行注文をまとめて執行するため、注文時に画面に出ている価格で買えるとは限りません。"],
      ["申込み前に", "カードの登録とNISA口座の開設はそれぞれ手続きが必要です。積立の初回買付日も確認してください。"],
    ],
    sources: [["三菱UFJカードの対象・積立条件","https://kabu.com/item/fund/mitsubishi_ufj_card/default.html"],["au PAY カードの積立条件","https://kabu.com/item/fund/creditcard/default.html"],["プチ株の注文ルール","https://kabu.com/item/petit/rule.html?mode=pc"]],
  },
  matsui: {
    name: "松井証券", slug: "matsui-sec", official: "https://www.matsui.co.jp/",
    description: "対象のJCBカードでNISAの投信積立を検討する人向けに、積立額とポイントの条件を整理しました。",
    facts: [
      ["使えるカード", "JCBが発行する対象のJCBオリジナルシリーズ個人カードが対象です。カードにJCBのロゴがあるだけでは対象か判断できません。"],
      ["設定できる金額", "月100円から10万円。積立額を決めたら、口座区分と対象ファンドを確認します。"],
      ["ポイントの条件", "カードの種類と普段のショッピング利用額により進呈条件が変わります。積立額だけで還元額を見積もらず、対象の利用明細を確認してください。"],
    ],
    sources: [["松井証券のクレカ積立","https://www.matsui.co.jp/fund/card-investments/about/"],["対象カードとポイントのFAQ","https://support.matsui.co.jp/faq/show/51466"]],
  },
  click: {
    name: "GMOクリック証券", slug: "gmo-click", official: "https://www.click-sec.com/corp/guide/kabu/gembutsu/",
    description: "国内現物株を単元で購入する際の費用、NISAの取扱いと注文方法を確認できます。",
    facts: [
      ["買付単位", "国内上場株式を単元で取引する場合、1株の価格に売買単位を掛けて必要額を確認します。"],
      ["NISAでの取引", "NISA口座の売買手数料は無料です。単元未満株式の売却はコールセンターへの注文になるため、通常の注文方法と区別してください。"],
      ["取引口座の種類", "現物株を目的とする場合は証券取引口座の案内を確認します。FXネオとは別の商品です。"],
    ],
    sources: [["現物株式の取扱い","https://www.click-sec.com/corp/guide/kabu/gembutsu/"],["NISA取引ルール","https://www.click-sec.com/corp/guide/nisa/rule/"]],
  },
  fxneo: {
    name: "GMOクリック証券 FXネオ", slug: "gmo-fxneo", official: "https://www.click-sec.com/corp/guide/fxneo/",
    description: "FXネオの米ドル／円の取引単位と、為替変動による損失例を確認できます。",
    facts: [
      ["米ドル／円の取引単位", "個人口座の米ドル／円は1,000通貨から。通貨ペアによって最小数量が異なります。"],
      ["値動きと損失", "米ドルを1,000通貨買った場合、1ドルにつき1円の下落で概算1,000円の損失です。売りから始めた場合は損益の方向が逆になります。"],
      ["実際のコスト", "売値と買値には差があります。スワップポイントの支払いもあり得ます。急変時には預けた証拠金を上回る損失が生じることがあります。"],
    ],
    sources: [["FXネオの個人向け取引ルール","https://www.click-sec.com/corp/guide/fxneo/rule/index.html"],["金融庁によるFXのリスク説明","https://www.fsa.go.jp/ordinary/iwagai/"]],
  },
};

export const cardChoices = [
  { name: "三菱UFJカード（対象券種）", account: "musmart" },
  { name: "au PAY カード", account: "musmart" },
  { name: "JCBオリジナルシリーズ（対象券種）", account: "matsui" },
] as const;

export const topics = {
  nisa: { label: "NISAで積立", title: "NISAのクレカ積立をカード別に比較", description: "毎月の積立額と手持ちのカードから、三菱UFJ eスマート証券と松井証券の対象カード・設定額・ポイント条件を比較できます。" },
  stocks: { label: "国内株を買う", title: "国内株の買い方を1株・100株で比較", description: "株価と株数から買付代金を試算し、プチ株と単元株の注文方法、約定タイミングの違いを確認できます。" },
  fx: { label: "FXを調べる", title: "FXの取引単位と為替差損益を試算", description: "米ドル／円を買った場合の値動きと取引数量から為替差損益を試算。FXネオの取引単位と損失リスクを確認できます。" },
} as const;
export type Topic = keyof typeof topics;
export const checkedDate = "2026-12-09";

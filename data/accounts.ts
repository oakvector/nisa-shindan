export type AccountKey = "sbi" | "rakuten" | "monex" | "musmart" | "matsui" | "click" | "fxneo";

type Account = {
  name: string;
  slug: string;
  official: string;
  description: string;
  guide: string;
  example: [string, string];
  facts: [string, string][];
  sources: [string, string][];
};

export const accounts: Record<AccountKey, Account> = {
  sbi: {
    name: "SBI証券", slug: "sbi-sec", official: "https://www.sbisec.co.jp/",
    description: "三井住友カード（NL）の積立条件と、S株で国内株を1株から買う方法。",
    guide: "三井住友カード（NL）は入会何年目かな？　2年目からは、前年の買い物でいくら使ったかを見てみよう。",
    example: ["カードを積立だけに使うと？", "三井住友カード（NL）の基本の積立還元は入会初年度0.5％。2年目以降は前年の対象利用が10万円以上なら0.5％、未満なら付与なしです。月1万円を12回積み立てても、その12万円は利用条件の集計に入りません。"],
    facts: [
      ["投信を積み立てる", "対象カードで月100円〜10万円。カードを登録したら、ファンド・金額・預り区分を設定します。"],
      ["個別株を買う", "S株なら対象の国内株を1株から売買できます。投資信託の積立とは別の注文です。"],
    ],
    sources: [["三井住友カードの積立設定","https://www.smbc-card.com/mem/for_sbi/tsumitate/index.jsp"],["三井住友カード（NL）のポイント条件","https://www.smbc-card.com/nyukai/merit/tsumitate_details_classic.jsp"],["SBI証券のNISA国内株取引ガイド","https://www.sbisec.co.jp/ETGate/?OutSide=on&_ControlID=WPLETmgR001Control&burl=search_nisa&cat1=nisa&cat2=nisa&dir=nisa&file=nisa_trade_02.html&getFlg=on"]],
  },
  rakuten: {
    name: "楽天証券", slug: "rakuten-sec", official: "https://www.rakuten-sec.co.jp/",
    description: "楽天カードの投信積立と、かぶミニで1株を注文するときの費用。",
    guide: "楽天カードを持っていたら、積み立てたい投信の名前で還元率を調べてみよう。同じカードでも投信によって変わるよ。",
    example: ["通常の楽天カードで月1万円積み立てると？", "代行手数料が年率0.4％（税込）未満の対象ファンドなら0.5％で月50ポイント、同0.4％以上なら1％で月100ポイントが目安です。代行手数料は投信を保有している間にかかる信託報酬の一部。ポイントと一緒に信託報酬全体も比べましょう。"],
    facts: [
      ["投信を積み立てる", "本人名義の対象楽天カードで月100円〜10万円。複数の投信を設定するときは合計額で判定します。"],
      ["個別株を買う", "かぶミニは対象の国内株を1株から買えるサービス。寄付取引にはスプレッドがなく、リアルタイム取引には0.22％のスプレッドがあります。"],
    ],
    sources: [["楽天カード決済の対象・上限","https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard.html"],["ファンド別のポイント還元率","https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard/list.html"],["かぶミニの手数料・スプレッド","https://www.rakuten-sec.co.jp/web/domestic/ols/commission/"]],
  },
  monex: {
    name: "マネックス証券", slug: "monex-sec", official: "https://www.monex.co.jp/",
    description: "dカード・マネックスカードの投信積立と、ワン株の注文時間。",
    guide: "dカードで積み立てたい人は最低額も見てね。マネックス証券では、原則として投信1本につき月1,000円からだよ。",
    example: ["月500円と月1,000円でどう変わる？", "dカード積立は原則1銘柄につき1,000円以上。月500円では設定できません。月1,000円を同じ投信に12回積み立てると、年間の元本は12,000円です。最低額はファンドにより異なります。"],
    facts: [
      ["カードを選ぶ", "dカードはdポイント、マネックスカードはマネックスポイントが対象。マネックスカードは積立以外の買い物の利用額でも付与条件が変わります。"],
      ["個別株を買う", "ワン株は1株から成行で注文できます。当日分の締切は原則11時30分で、原則として午後の取引開始時の価格で成立します。"],
    ],
    sources: [["dカード積立の対象と設定額","https://info.monex.co.jp/fund/tsumitate/card-tsumitate/dcard/about.html"],["マネックスカードの積立条件","https://info.monex.co.jp/fund/tsumitate/card-tsumitate/monex-card/index.html"],["ワン株の注文ルール","https://info.monex.co.jp/wankabu/rule.html"]],
  },
  musmart: {
    guide: "三菱UFJカードとau PAY カード、どちらを使う？　同じ証券口座でも、カードによって貯まるポイントが変わるよ。",
    example: ["au PAY カードで月1万円なら？", "通常カードの基本分は200円につき1 Pontaポイント。月1万円の対象買付なら50ポイント、12回同条件なら600ポイントです。ゴールドや通信プランの上乗せは含みません。"],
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
    guide: "手持ちのカードに「JCB」と書いてある？　次は発行会社と券種名を見てみよう。松井で使えるのはJCBが発行する対象カードだよ。",
    example: ["JCB カード Wで月1万円積み立てると？", "積立以外の対象ショッピングが月3万円なら、積立分のJ-POINTは付きません。月5万円以上なら積立分も付与対象です。積立の1万円はショッピングの判定額に入りません。"],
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
    guide: "買いたい銘柄の売買単位を見てみよう。「100株」なら、画面の株価を100倍すると注文の規模がわかるよ。",
    example: ["株価2,400円の銘柄を100株買ったら？", "買付代金の目安は24万円。約定後に株価が2,300円になると評価額は23万円で、差額はマイナス1万円です。いずれも手数料等を除いた例です。"],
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
    guide: "まず米ドルを1,000通貨買う例で、円高になったときの損失を見てみよう。取引数量を10倍にすると値動きの影響も10倍になるよ。",
    example: ["1ドル150円で買い、149円で売ると？", "1,000米ドルの買いなら差損は約1,000円、1万米ドルなら約1万円です。スプレッドなどを除いた例で、損失はこの金額より大きくなることがあります。"],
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

export const topics = {
  nisa: { label: "NISAで積立", title: "NISAのクレカ積立をカード別に比較", description: "毎月の積立額と手持ちのカードから、掲載5社の対象カード・設定額・ポイント条件を比較できます。" },
  stocks: { label: "国内株を買う", title: "国内株の買い方を1株・100株で比較", description: "株価と株数から買付代金を試算し、プチ株と単元株の注文方法、約定タイミングの違いを確認できます。" },
  fx: { label: "FXを調べる", title: "FXの取引単位と為替差損益を試算", description: "米ドル／円を買った場合の値動きと取引数量から為替差損益を試算。FXネオの取引単位と損失リスクを確認できます。" },
} as const;
export type Topic = keyof typeof topics;
export const checkedDate = "2026-12-09";

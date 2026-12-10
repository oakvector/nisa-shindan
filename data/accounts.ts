export type AccountKey = "sbi" | "rakuten" | "monex" | "musmart" | "matsui" | "click" | "fxneo";

type Account = {
  name: string;
  slug: string;
  official: string;
  description: string;
  guide: string;
  example: [string, string];
  beforeApply: string;
  facts: [string, string][];
  sources: [string, string][];
};

export const accounts: Record<AccountKey, Account> = {
  sbi: {
    name: "SBI証券", slug: "sbi-sec", official: "https://www.sbisec.co.jp/ETGate/WPLETmgR001Control?OutSide=on&burl=search_home&cat1=home&cat2=service&dir=service&file=home_sogoaccountflow_kojin.html&getFlg=on",
    description: "三井住友カード（NL）の積立条件と、S株で国内株を1株から買う方法。",
    guide: "三井住友カード（NL）は入会何年目かな？　2年目からは、前年の買い物でいくら使ったかを見てみよう。",
    example: ["カードを積立だけに使うと？", "三井住友カード（NL）の基本の積立還元は入会初年度0.5％。2年目以降は前年の対象利用が10万円以上なら0.5％、未満なら付与なしだよ。毎月1万円ずつ積み立てても、積立分の12万円は利用条件には入らないんだ。"],
    beforeApply: "三井住友カード（NL）の積立を使うなら、カードの入会年数と前年の対象利用額を先に確かめよう。準備できたらSBI証券の口座開設手順へ進めるよ。",
    facts: [
      ["投信の積立はどう設定するの？","対象のカードを登録して、積み立てる投信・金額・預り区分を選ぶよ。月100円〜10万円の範囲で設定できるよ。"],
      ["好きな会社の株を1株だけ買える？","S株の対象銘柄なら1株から買えるよ。カードで投信を積み立てる手続きと、国内株の注文は別だよ。"],
    ],
    sources: [["三井住友カードの積立設定","https://www.smbc-card.com/mem/for_sbi/tsumitate/index.jsp"],["三井住友カード（NL）のポイント条件","https://www.smbc-card.com/nyukai/merit/tsumitate_details_classic.jsp"],["SBI証券のNISA国内株取引ガイド","https://www.sbisec.co.jp/ETGate/?OutSide=on&_ControlID=WPLETmgR001Control&burl=search_nisa&cat1=nisa&cat2=nisa&dir=nisa&file=nisa_trade_02.html&getFlg=on"]],
  },
  rakuten: {
    name: "楽天証券", slug: "rakuten-sec", official: "https://www.rakuten-sec.co.jp/web/account-flow/",
    description: "楽天カードの投信積立と、かぶミニで1株を注文するときの費用。",
    guide: "楽天カードを持っていたら、積み立てたい投信の名前で還元率を調べてみよう。同じカードでも投信によって変わるよ。",
    example: ["通常の楽天カードで月1万円積み立てると？", "代行手数料が年率0.4％（税込）未満の対象ファンドなら0.5％で月50ポイント、同0.4％以上なら1％で月100ポイントが目安だよ。代行手数料は投信を保有している間にかかる信託報酬の一部。ポイントと一緒に信託報酬全体も比べてね。"],
    beforeApply: "使いたい楽天カードの名義と、積み立てたい投信の条件を見たら、楽天証券の本人確認方法を確かめよう。",
    facts: [
      ["投信を2本選んだら、限度額も2倍？","毎月の上限10万円は合計で数えるよ。本人名義の対象楽天カードで、月100円から積立できるよ。"],
      ["かぶミニはいつ注文しても費用が同じ？","寄付取引にはスプレッドがなく、リアルタイム取引には0.22％のスプレッドがあるよ。どの方法で1株を買うか見てね。"],
    ],
    sources: [["楽天カード決済の対象・上限","https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard.html"],["ファンド別のポイント還元率","https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard/list.html"],["かぶミニの手数料・スプレッド","https://www.rakuten-sec.co.jp/web/domestic/ols/commission/"]],
  },
  monex: {
    name: "マネックス証券", slug: "monex-sec", official: "https://info.monex.co.jp/account/flow.html",
    description: "dカード・マネックスカードの投信積立と、ワン株の注文時間。",
    guide: "dカードで積み立てたい人は最低額も見てね。マネックス証券では、原則として投信1本につき月1,000円からだよ。",
    example: ["月500円と月1,000円でどう変わる？", "dカード積立は原則1銘柄につき1,000円以上。月500円だと原則の最低額に届かないね。月1,000円を同じ投信に12回積み立てると、年間の元本は12,000円だよ。ファンドごとの最低額も確認してね。"],
    beforeApply: "dカードかマネックスカードかを決めて、毎月の金額が対象になるか確認しよう。公式案内ではオンラインと郵送の手順を選べるよ。",
    facts: [
      ["dカードとマネックスカード、何が違う？","dカードはdポイント、マネックスカードはマネックスポイント。マネックスカードは積立以外の買い物額でも積立ポイントの条件が変わるよ。"],
      ["ワン株は画面に出ている値段で買える？","1株から成行で注文できるよ。当日分は原則11時30分までに受け付け、午後の取引開始時の価格で成立するのが基本だよ。"],
    ],
    sources: [["dカード積立の対象と設定額","https://info.monex.co.jp/fund/tsumitate/card-tsumitate/dcard/about.html"],["マネックスカードの積立条件","https://info.monex.co.jp/fund/tsumitate/card-tsumitate/monex-card/index.html"],["ワン株の注文ルール","https://info.monex.co.jp/wankabu/rule.html"]],
  },
  musmart: {
    guide: "三菱UFJカードとau PAY カード、どちらを使う？　同じ証券口座でも、カードによって貯まるポイントが変わるよ。",
    example: ["au PAY カードで月1万円なら？", "通常カードの基本分は200円につき1 Pontaポイント。月1万円の対象買付なら50ポイント、同じ条件で12回なら600ポイントだよ。ゴールドや通信プランの上乗せは含めていないよ。"],
    name: "三菱UFJ eスマート証券", slug: "musmart-sec", official: "https://kabu.com/apply/flow/default.html",
    description: "対象の三菱UFJカード・au PAY カードでの投信積立と、国内株を1株から買えるプチ株の条件を確認できます。",
    beforeApply: "カードはもう持っている？　積立に使える券種を確認したら、証券口座を開くための本人確認書類を見てみよう。",
    facts: [
      ["カード積立は何を先に登録するの？","対象の三菱UFJカードかau PAY カードを用意してね。月100円〜10万円で設定できるけれど、登録方法はカードごとに違うよ。"],
      ["プチ株なら1株だけでも買える？","対象銘柄なら買えるよ。注文は成行でまとめて執行されるので、注文画面で見た価格とは変わることがあるよ。"],
      ["口座とカードを用意したら積立は始まる？","NISA口座の手続きとカードの登録はそれぞれ必要だよ。投信・金額を設定したあと、初回の買付日も確認してね。"],
    ],
    sources: [["三菱UFJカードの対象・積立条件","https://kabu.com/item/fund/mitsubishi_ufj_card/default.html"],["au PAY カードの積立条件","https://kabu.com/item/fund/creditcard/default.html"],["プチ株の注文ルール","https://kabu.com/item/petit/rule.html?mode=pc"]],
  },
  matsui: {
    guide: "手持ちのカードに「JCB」と書いてある？　次は発行会社と券種名を見てみよう。松井で使えるのはJCBが発行する対象カードだよ。",
    example: ["JCB カード Wで月1万円積み立てると？", "積立以外の対象ショッピングが月3万円なら、積立分のJ-POINTは付かないよ。月5万円以上なら積立分も対象になるよ。積立の1万円は、判定する買い物額に足せないんだ。"],
    name: "松井証券", slug: "matsui-sec", official: "https://www.matsui.co.jp/apply/personal-account/",
    description: "対象のJCBカードでNISAの投信積立を検討する人向けに、積立額とポイントの条件を整理しました。",
    beforeApply: "カードの発行会社と券種を確認できたら、松井証券で本人確認の方法を選ぼう。オンラインと郵送の手順が見られるよ。",
    facts: [
      ["JCBのロゴがあれば登録できる？","カード名と発行会社を見てね。JCBが発行する対象のオリジナルシリーズの本人カードなら積立に使えるよ。"],
      ["月1,000円でも始められる？","月100円〜10万円で設定できるよ。NISAで積み立てるなら、対象の投信と口座区分も確認してね。"],
      ["積立額を増やせばポイント条件も満たせる？","JCB カード S・Wでは積立以外の対象ショッピング額を見るよ。普段の利用が月5万円に届くか、利用明細を確認してね。"],
    ],
    sources: [["松井証券のクレカ積立","https://www.matsui.co.jp/fund/card-investments/about/"],["対象カードとポイントのFAQ","https://support.matsui.co.jp/faq/show/51466"]],
  },
  click: {
    guide: "買いたい銘柄の売買単位を見てみよう。「100株」なら、画面の株価を100倍すると注文の規模がわかるよ。",
    example: ["株価2,400円の銘柄を100株買ったら？", "買付代金の目安は24万円。約定後に株価が2,300円になると評価額は23万円で、差額はマイナス1万円だよ。ここでは手数料などを除いているよ。"],
    name: "GMOクリック証券", slug: "gmo-click", official: "https://www.click-sec.com/corp/kouza/entry/",
    description: "国内現物株を単元で購入する際の費用、NISAの取扱いと注文方法を確認できます。",
    beforeApply: "現物株を買いたいなら「証券取引口座」だよ。本人確認に使う書類と口座の種類を確認してから進もう。",
    facts: [
      ["1株の値段がわかったら、いくら用意する？","株価にその銘柄の売買単位を掛けてみよう。100株単位なら、株価の100倍が買付代金の目安だよ。"],
      ["NISAで単元未満株を売りたいときは？","NISA口座の売買手数料は無料だよ。単元未満株の売却はコールセンターへの注文になるので、通常の売り注文とは窓口が違うよ。"],
      ["日本株を買うならどの口座？","国内の現物株には証券取引口座を使うよ。公式の案内で「証券取引口座」を選んでね。"],
    ],
    sources: [["現物株式の取扱い","https://www.click-sec.com/corp/guide/kabu/gembutsu/"],["NISA取引ルール","https://www.click-sec.com/corp/guide/nisa/rule/"]],
  },
  fxneo: {
    guide: "まず米ドルを1,000通貨買う例で、円高になったときの損失を見てみよう。取引数量を10倍にすると値動きの影響も10倍になるよ。",
    example: ["1ドル150円で買い、149円で売ると？", "1,000米ドルの買いなら差損は約1,000円、1万米ドルなら約1万円の差損だよ。スプレッドなどを含めていないし、損失はこの金額より大きくなることもあるよ。"],
    name: "GMOクリック証券 FXネオ", slug: "gmo-fxneo", official: "https://www.click-sec.com/corp/guide/fxneo/",
    description: "FXネオの米ドル／円の取引単位と、為替変動による損失例を確認できます。",
    beforeApply: "FXネオを選ぶ前に、取引単位、必要な証拠金、急変時の損失を確認してね。FXはNISAの対象外だよ。",
    facts: [
      ["米ドル／円はどのくらいの数量から？","個人口座では1,000米ドルから。ほかの通貨ペアも同じとは限らないので、取引ルールで最小数量を見てね。"],
      ["ドルを買って1円円高になったら？","1,000米ドルなら為替差損は概算1,000円。売りから始めたときは損益の方向が逆になるよ。"],
      ["試算の損失だけ用意しておけばいい？","売値と買値の差やスワップポイントの支払いもあるよ。相場が急変すると預けた証拠金より大きな損失が出ることがあるよ。"],
    ],
    sources: [["FXネオの個人向け取引ルール","https://www.click-sec.com/corp/guide/fxneo/rule/index.html"],["金融庁によるFXのリスク説明","https://www.fsa.go.jp/ordinary/iwagai/"]],
  },
};

export const topics = {
  nisa: { label: "NISAで積立", title: "NISAのクレカ積立をカード別に比較", description: "毎月の積立額と手持ちのカードから、掲載5社の対象カード・設定額・ポイント条件を比較できます。" },
  stocks: { label: "国内株を買う", title: "国内株の買い方を1株・100株で比較", description: "株価と株数から買付代金を試算し、プチ株と単元株の注文方法、約定タイミングの違いを確認できます。" },
  fx: { label: "FXを調べる", title: "FX口座を比較｜米ドル／円の取引単位と費用", description: "DMM FXとGMOクリック証券 FXネオで、1,000米ドルを取引する際の注文単位や費用を比較。米ドル買いの為替差損益も試算できます。" },
} as const;
export type Topic = keyof typeof topics;
export const checkedDate = "2026-12-09";

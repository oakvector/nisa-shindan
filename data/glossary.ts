import type { TermSlug } from "./termNames";

export const groups = {
  invest: { name: "NISA・投資信託", path: "/compare/nisa", action: "NISA口座を比べる" },
  card: { name: "クレカ積立", path: "/cards", action: "積立に使えるカードを比べる" },
  stocks: { name: "国内株・注文", path: "/compare/stocks", action: "1株と100株の買付代金を試算する" },
  fx: { name: "FX", path: "/compare/fx", action: "為替が動いたときの損益を試算する" },
} as const;

export const sources = {
  jpxOpen: { name: "日本取引所グループ「寄り付き」", url: "https://www.jpx.co.jp/glossary/ya/455.html" },
  ffajSlip: { name: "金融先物取引業協会「取引スキーム」", url: "https://www.ffaj.or.jp/learning/?p=13" },
  fsaNisa: { name: "金融庁「NISAを知る」", url: "https://www.fsa.go.jp/policy/nisa2/know/index.html" },
  fsaInvest: { name: "金融庁「資産形成の基本」", url: "https://www.fsa.go.jp/policy/nisa2/invest/index.html" },
  rakCard: { name: "楽天証券「クレカ積立」", url: "https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard.html" },
  rakFee: { name: "楽天証券「楽天カードクレジット決済のポイント還元率」", url: "https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard/list.html" },
  fundFee: { name: "りそな銀行「投資信託の費用を教えて」", url: "https://www.resonabank.co.jp/kojin/toshin/iroha/5.html" },
  jpxOdd: { name: "日本取引所グループ「単元未満株式」", url: "https://www.jpx.co.jp/glossary/ta/288.html" },
  jpxMarket: { name: "日本取引所グループ「成行注文」", url: "https://www.jpx.co.jp/glossary/na/334.html" },
  jpxLimit: { name: "日本取引所グループ「指値注文」", url: "https://www.jpx.co.jp/glossary/sa/174.html" },
  jpxTrade: { name: "日本取引所グループ「売買成立の方法」", url: "https://www.jpx.co.jp/equities/trading/domestic/04.html" },
  ffajSpread: { name: "金融先物取引業協会「スプレッド、手数料について」", url: "https://www.ffaj.or.jp/learning/?p=23" },
  fsaFx: { name: "金融庁「いわゆる外国為替証拠金取引について」", url: "https://www.fsa.go.jp/ordinary/iwagai/" },
} as const;

type Term = {
  slug: TermSlug;
  reading: string;
  group: keyof typeof groups;
  definition: string;
  example: string;
  tip: string;
  source: keyof typeof sources;
};

export const terms: Term[] = [
  {
    slug: "nisa", reading: "にーさ", group: "invest",
    definition: "対象の投資で得た売却益や、一定の配当・分配金に税金がかからなくなる制度です。",
    example: "1万円で買った対象の投資信託を1万2,000円で売ると、NISA口座では利益の2,000円が非課税になります。費用は省いた例です。",
    tip: "同じ証券会社でも課税口座での買付は別扱いです。注文画面の口座区分と、使う投資枠を確認しましょう。",
    source: "fsaNisa",
  },
  {
    slug: "card-investing", reading: "くれかつみたて", group: "card",
    definition: "投資信託を定期的に買い付けるときに、代金をクレジットカードで支払う方法です。",
    example: "毎月5,000円を設定すると、買付日にはその金額分の投資信託を購入し、カードの支払日に代金が引き落とされます。",
    tip: "手元のカードの正式名称と発行会社を確認しましょう。同じ国際ブランドでも、使える証券会社やポイントの条件は異なります。",
    source: "rakCard",
  },
  {
    slug: "fund", reading: "とうししんたく", group: "invest",
    definition: "多くの人から集めたお金をひとまとめにし、運用会社が株式や債券などに投資する商品です。「投信」とも呼びます。",
    example: "世界の株式に投資する投信を1本買うと、その商品を通じて複数の国の企業に投資できます。組み入れる国や会社は商品ごとに違います。",
    tip: "商品名が似ていても中身は違います。購入前に「交付目論見書」の投資対象、リスク、費用の欄を見比べましょう。",
    source: "fsaInvest",
  },
  {
    slug: "principal", reading: "がんぽん", group: "invest",
    definition: "運用するために自分が出したお金です。運用で増えた利益は含みません。",
    example: "毎月1万円を3回積み立てた場合、元本は3万円です。その時点の評価額が2万8,000円なら、元本を2,000円下回っています。",
    tip: "比較ツールの積立額は自分が出す予定のお金です。投資信託の将来の受取額は値動きによって変わります。",
    source: "fsaInvest",
  },
  {
    slug: "trust-fee", reading: "しんたくほうしゅう", group: "invest",
    definition: "投資信託を持っている間に、運用や管理のために継続してかかる費用です。「運用管理費用」とも呼びます。",
    example: "保有額が1年間ずっと10万円で年率0.2％なら、費用の目安は年間約200円です。実際には日々の資産額で変わります。",
    tip: "ファンドの資産から日々差し引かれ、基準価額に反映されます。カードのポイントと比較する際は、購入時だけでなく保有中の費用にも注目しましょう。",
    source: "fundFee",
  },
  {
    slug: "distribution-fee", reading: "だいこうてすうりょう", group: "card",
    definition: "投資信託の信託報酬のうち、販売会社が受け取る部分です。クレカ積立ではポイント付与条件に使われることがあります。",
    example: "楽天カードで積み立てる場合、楽天証券の還元率の表では、カードの種類に加えて買いたいファンドの代行手数料も確認します。",
    tip: "信託報酬に含まれる費用なので、コスト計算で二重に足す必要はありません。還元率だけで商品を選ぶと、保有コストの差を見落としやすくなります。",
    source: "rakFee",
  },
  {
    slug: "odd-lot", reading: "たんげんみまんかぶ", group: "stocks",
    definition: "会社が定める株式の売買単位である「1単元」に満たない株数のことです。",
    example: "1単元が100株の銘柄を1株だけ買うと、その1株は単元未満株です。株価が2,000円なら、手数料などを除いた買付代金は2,000円です。",
    tip: "1株から注文できるサービスでも、対象銘柄、注文できる時間、価格の決まり方は異なります。買いたい銘柄で確認しましょう。",
    source: "jpxOdd",
  },
  {
    slug: "market-order", reading: "なりゆきちゅうもん", group: "stocks",
    definition: "いくらで買うか・売るかを指定せずに出す注文です。成立する価格は注文後に決まります。",
    example: "直前の株価が1,000円でも、成行で買おうとしたときの売り注文が1,010円なら、その値段で成立することがあります。",
    tip: "単元未満株のサービスでは注文をまとめて執行する場合があります。注文ボタンを押した時刻と、価格が決まる時刻を分けて確認しましょう。",
    source: "jpxMarket",
  },
  {
    slug: "limit-order", reading: "さしねちゅうもん", group: "stocks",
    definition: "買うときは上限、売るときは下限の価格を自分で指定する注文です。",
    example: "1,000円の買い指値なら、1,000円以下で条件が合ったときに買えます。売り手が現れないまま、有効期限を迎えることもあります。",
    tip: "価格が指値に達しても、先に並んだ注文の数量などで成立しない場合があります。取引画面で注文の有効期限と状況を確認しましょう。",
    source: "jpxLimit",
  },
  {
    slug: "execution", reading: "やくじょう", group: "stocks",
    definition: "出した買い注文や売り注文が成立することです。実際に決まった値段を「約定価格」と呼びます。",
    example: "10株の買い注文を出し、取引履歴に「約定数量3株」と表示されたら、その時点で買えたのは3株です。残りの注文状況も確認します。",
    tip: "注文を受け付けた通知と、売買が成立した通知は別です。お金と株式を受け渡す日については「受渡日」の欄を見ましょう。",
    source: "jpxTrade",
  },
  {
    slug: "spread", reading: "すぷれっど", group: "fx",
    definition: "FXでは、その時点で自分が買える値段と売れる値段の差です。価格に含まれる取引コストになります。",
    example: "1ドルの買値が150.02円、売値が150.00円なら差は2銭です。この価格で1,000ドルを買ってすぐに売ると、差額は20円です。",
    tip: "値動きが大きいときには差が広がることがあります。国内株のサービスで使われる「スプレッド」は、基準価格への上乗せ・差し引きなど、各社の定義を確認しましょう。",
    source: "ffajSpread",
  },
  {
    slug: "margin", reading: "しょうこきん", group: "fx",
    definition: "FXで取引をするために、担保として預けるお金です。取引した通貨の総額とは異なります。",
    example: "必要な証拠金率が4％という条件なら、取引額50万円に必要な証拠金は2万円です。これは取引を始めるのに必要な額を示す計算です。",
    tip: "相場が急変すると、預けた証拠金を超える損失が出ることがあります。最低限必要な額と、自分が負担できる損失は分けて考えましょう。",
    source: "fsaFx",
  },
  {
    slug: "opening", reading: "よりつき", group: "stocks",
    definition: "市場が開いてから、その銘柄で最初の売買が成立することです。「寄付」とも書き、そのときに付いた価格を「始値」と呼びます。",
    example: "前日の取引が1,000円で終わった銘柄でも、翌朝に最初に売買が成立した価格が1,020円なら、その日の始値は1,020円です。",
    tip: "1株取引の説明に「後場の寄付」とあれば、午後の取引で最初に付いた価格が基準です。受付の締切と、午前・午後のどちらの価格を使うかを確認しましょう。",
    source: "jpxOpen",
  },
  {
    slug: "slippage", reading: "すりっぺーじ", group: "fx",
    definition: "注文したときに見ていた価格と、実際に取引が成立した価格とのずれです。自分に有利な方向にも不利な方向にも生じます。",
    example: "画面の買値が1ドル150.00円のときに注文し、150.03円で1,000ドル買えた場合、想定より買付額が30円増えます。",
    tip: "スプレッドは同じ時点の売値と買値の差です。注文から成立までの間に生じる価格のずれは、注文履歴の約定価格で確認しましょう。",
    source: "ffajSlip",
  },
  {
    slug: "leverage", reading: "ればれっじ", group: "fx",
    definition: "預けた資金に対してどれだけの金額を取引するかを表す倍率です。",
    example: "資金10万円で50万円分の通貨を取引すると5倍です。通貨の価格が1％下がった場合、買い持ちなら損失は約5,000円で、資金の約5％に相当します。費用は省いた例です。",
    tip: "同じ資金でも取引数量を増やすと、同じ値動きによる損益が大きくなります。比較ページでは数量を変えながら、円単位の損失を確認できます。",
    source: "fsaFx",
  },
  {
    slug: "swap", reading: "すわっぷぽいんと", group: "fx",
    definition: "FXで通貨の組み合わせを日をまたいで保有したときに生じる、金利差などに基づく調整額です。",
    example: "同じ通貨ペアでも、買い持ちと売り持ちでは受け取り・支払いの向きや金額が異なります。取引会社のカレンダーで保有方向と付与日数を見ます。",
    tip: "付与額は変動し、受け取りが支払いに変わることもあります。受け取れた日でも、為替差損がそれを上回ることがあります。",
    source: "fsaFx",
  },
];

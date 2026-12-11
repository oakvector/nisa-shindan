# かぶポッケ

NISAのカード積立、国内株の買付代金、FXの為替差損益を比較するNext.jsサイトです。公開先は https://kabupokke.com です。

## 開発と検証

`npm ci` で依存関係を復元し、`npm run dev` で起動します。`npm run lint` と `npm run build` で検証できます。既存記事や診断のURLも利用できます。

## 広告素材と運営情報

松井証券は `lib/offers.ts` に、かぶポッケで承認されたA8プログラムと発行素材002を登録しています。`A8_PROGRAM_REVIEWS` の `matsui` を指定するとその設定が優先されます。掲載終了時は `"matsui":{"status":"ended"}` を設定して再ビルドすると通常の公式リンクに戻ります。

公開先 kabupokke.com について提携承認・掲載箇所・掲載期限を確認した案件を、サーバー側の環境変数 `A8_PROGRAM_REVIEWS`（サービスIDをキーとするJSONオブジェクト）に登録します。サービスIDは `data/accounts.ts` のキーです。案件ごとの項目は以下です。

| 項目 | 用途 |
| --- | --- |
| status / enabled | pending・approved・ended と有効フラグ |
| programId / checked | A8の案件IDと最終確認日 |
| placements | comparison_result・comparison_table・detail_top・detail_end・diagnosis_result・article のうち掲載可能な場所 |
| conversion / reward | ASP画面で確認した成果条件と報酬。サーバー内の運営用 |

発行されたテキスト広告HTML（リンク先・文言・計測画像を含む）は従来の `A8_MUSMART_HTML`、`A8_MATSUI_HTML`、`A8_GMO_STOCK_HTML`、`A8_GMO_FX_HTML` に登録します。他のサービスは `A8_SBI_HTML`、`A8_RAKUTEN_HTML`、`A8_MONEX_HTML` で指定できます。発行素材に nofollow または sponsored のrelがあるものをそのまま利用します。条件を満たさない場所はデータに登録した通常の公式URLを表示します。掲載条件変更・終了時は設定を変更し再ビルドします。

[A8の素材掲載方法](https://support.a8.net/a8/as/faq/manual/how_to_post.php) ／ [消費者庁の広告表示Q&A](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/) ／ [金融庁の監督指針](https://www.fsa.go.jp/common/law/guide/kinyushohin.pdf)

暗号資産比較の掲載箇所は `crypto_comparison` です。Coincheck（`coincheck`）とSBI VCトレード（`sbi-vc`）はA8、GMOコイン（`gmo-coin`）は `ACCESSTRADE_PROGRAM_REVIEWS` で管理します。承認済みの素材を設定する変数は、それぞれ `A8_COINCHECK_HTML`、`A8_SBI_VC_HTML`、`ACCESSTRADE_GMO_COIN_HTML` です。

カード入会リンクは `card_directory` で管理します。例として三井住友カード（NL）のキーは `card-smbc-nl`。A8は `A8_PROGRAM_REVIEWS` と `A8_CARD_SMBC_NL_HTML`、アクセストレードは同形式の `ACCESSTRADE_PROGRAM_REVIEWS` と `ACCESSTRADE_CARD_SMBC_NL_HTML` を使います。提携先がテキストリンクの自由掲載を明示的に許可している場合は、素材HTMLの代わりに審査レコードの `directUrl` へ支給されたHTTPS URLをそのまま指定できます。直接URLにはPR表示と `rel="sponsored nofollow"` が付きます。支給素材の指定がある案件は原文HTMLを使います。未承認・停止・掲載箇所が不一致の場合は公式リンクです。設定後は本番環境で再ビルドしてください。

TGの楽天カード（MID 1396・素材444）はカード一覧の楽天カード欄用です。SID 396662のURL変更が承認され、登録URLが `https://kabupokke.com/` になったことを確認してから、`lib/offers.ts` の `rakutenTgReview.enabled` を有効にして確認日を更新し、再ビルドします。

## 比較データ

`data/cards.ts` が対象カード・公式条件・年会費案内、`data/brokerTerms.ts` が1株取引の条件、`lib/rewards.ts` が月別の付与単位・利用条件・確認日です。2026-12-09に掲載9券種を照合。マネックスカードの利用額条件は2026年10月買付分から。通常のdカードの年会費改定は2027年1月以降の利用が判定対象、課金は2028年2月以降です。発表日、適用日、終了日がある特典を区別し、1年分の予測に期間限定の最大還元率を使いません。

更新時は公式資料を再確認し、期間・付与単位・適用例を修正して `npm test` を実行します。差分監視を将来導入する場合も変更候補を運営者が確認してから反映します。

## GA4

`NEXT_PUBLIC_GA4_ID` に対象プロパティの測定IDを設定してビルドします。未設定ならGoogleタグは読み込みません。診断回答を含むURLの自動送信を避けるため、このウェブストリームの拡張計測（履歴・フォーム・離脱クリック等）をオフにし、サイトの明示イベントを使います。

比較開始は各ツールの初回条件操作、条件変更は操作ごと、結果表示は結果が画面内に入ったときに記録します。診断は初回回答と有効な送信で記録します。リンククリックの service_id、placement、program_id（広告のみ）、link_type と page_type で経路を区別できます。Tag Assistantでデバッグ接続し、DebugViewで動作1回につき対応イベント1回であることを確認します。

自然検索セッションを対象に、比較利用率（開始セッション／訪問セッション）、診断完了率（完了／開始）、詳細遷移率、広告クリック率を確認します。発生・承認・承認報酬はA8レポートを同じ対象期間・案件単位で照合。訪問者あたり収益は同期間の承認報酬／訪問者数です。クリックだけで個人単位の成果や検索流入に帰属する報酬を断定できません。

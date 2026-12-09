# かぶポッケ

NISAのカード積立、国内株の買付代金、FXの為替差損益を比較するNext.jsサイトです。公開先は https://nisa-shindan.vercel.app です。

## 開発と検証

`npm ci` で依存関係を復元し、`npm run dev` で起動します。`npm run lint` と `npm run build` で検証できます。既存記事や診断のURLも利用できます。

## 広告素材の反映

詳細ページはサーバー側で広告素材を読み込みます。各案件の承認後に「NISA向け証券口座診断」用として発行されたテキスト広告のHTMLを、下表の本番環境変数に登録して再ビルドします。広告主の掲載条件、リンク先、計測タグを含む素材を確認してください。環境変数には信頼できるA8発行素材だけを入れます。未設定のページは通常の公式リンクを表示します。

| 掲載ページ | 環境変数 |
| --- | --- |
| /services/musmart-sec | A8_MUSMART_HTML |
| /services/matsui-sec | A8_MATSUI_HTML |
| /services/gmo-click | A8_GMO_STOCK_HTML |
| /services/gmo-fxneo | A8_GMO_FX_HTML |

比較情報と出典は `data/accounts.ts` にあります。参照元の変更時は該当する表示項目と確認日も更新します。

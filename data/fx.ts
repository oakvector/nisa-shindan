export const fxChecked = "2026-12-10";

export const fxServices = {
  "dmm-fx": {
    name: "DMM FX", slug: "dmm-fx", official: "https://fx.dmm.com/fx/",
    title: "DMM FXの米ドル／円ミニと通常通貨ペアの違い",
    lead: "同じ米ドル／円でも、注文する通貨ペアによって1Lotの数量が変わります。",
    small: "米ドル／円ミニ（USM/JPY）を1Lot",
    large: "通常の米ドル／円（USD/JPY）を1Lot",
    fee: "取引手数料は無料。売値と買値にはスプレッドがあります。",
    check: "注文前に通貨ペア名と数量を一緒に確認しましょう。ミニで1Lot買う場合と、通常の通貨ペアで1Lot買う場合とでは、値動きによる損益に10倍の差があります。",
    sources: [["サービス概要・取引手数料", "https://fx.dmm.com/fx/service/outline/"], ["ミニ通貨ペアとラージ通貨ペア", "https://fx.dmm.com/fx/service/lineup/mini-large/"]],
  },
  jfx: {
    name: "JFX（MATRIX TRADER）", slug: "jfx", official: "https://www.jfx.co.jp/", checked: "2026-12-11",
    title: "JFXのMATRIX TRADERは何通貨から？ 米ドル／円の注文数量と費用",
    lead: "JFXの本口座「MATRIX TRADER」で米ドル／円を注文するとき、1Lotが何ドルに当たるか、取引前に確認できます。",
    small: "米ドル／円を1Lot", large: "米ドル／円を10Lot",
    fee: "取引手数料とロスカット手数料は0円。売値と買値にはスプレッドがあります。",
    check: "ここでの数量は本口座の米ドル／円の例です。通貨ペアによって1Lotの数量は異なります。注文時には通貨ペア名とLot数を一緒に確認しましょう。",
    sources: [["MATRIX TRADERの取引ルール", "https://www.jfx.co.jp/trading_rule/index.html"], ["通貨ペアごとのスプレッド", "https://www.jfx.co.jp/trading_rule/spread_list/index.html"]],
  },
  fxtf: {
    name: "FXTF", slug: "fxtf", official: "https://www.fxtrade.co.jp/",
    title: "FXTF GX-FXの取引単位と建玉連動手数料",
    lead: "FXTFの個人向けGX-FXで米ドル／円を注文する場合の数量と、取引にかかる費用を確認できます。",
    small: "米ドル／円を0.1ロット", large: "米ドル／円を1ロット",
    fee: "スプレッドに加え、建玉の保有状況や新規注文の数量に応じて建玉連動手数料がかかる場合があります。",
    check: "建玉とは、まだ決済していない取引のことです。同じ通貨ペアを同じ方向に買い増す場合は、すでに持っている数量も手数料の判定に関わります。注文前に取引説明書の手数料表を確認しましょう。",
    sources: [["個人向けGX-FX取引説明書・手数料表（PDF）", "https://www.fxtrade.co.jp/doc/gx_fx_covenant.pdf"], ["GX-FXのスプレッド・スワップ", "https://www.fxtrade.co.jp/timespreadgx/"]],
  },
} as const;

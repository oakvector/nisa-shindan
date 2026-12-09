type Minimum = { btc: number; yen: number };
type Exchange = {
  name: string;
  slug: string;
  official: string;
  registration: string;
  dealer: Minimum;
  book: Minimum;
  withdrawal: string;
  sources: [string, string][];
};

export const cryptoChecked = "2026-12-10";
export const exchanges: Exchange[] = [
  {
    name: "GMOコイン", slug: "gmo-coin", official: "https://coin.z.com/jp/",
    registration: "第00006号", dealer: { btc: 0.000001, yen: 0 }, book: { btc: 0.00001, yen: 0 },
    withdrawal: "通常の出金は無料。大口出金は400円。",
    sources: [
      ["販売所の注文ルール", "https://coin.z.com/jp/corp/product/info/spot/"],
      ["取引所の注文ルール", "https://coin.z.com/jp/corp/product/info/exchange/"],
      ["手数料", "https://coin.z.com/jp/corp/guide/fees/"],
    ],
  },
  {
    name: "Coincheck", slug: "coincheck", official: "https://coincheck.com/ja/",
    registration: "第00014号", dealer: { btc: 0, yen: 500 }, book: { btc: 0.001, yen: 500 },
    withdrawal: "日本円の出金は1回407円。",
    sources: [
      ["販売所の注文ルール", "https://faq.coincheck.com/answer/6886c19819ba80a66bfdc917/"],
      ["取引所の注文ルール", "https://faq.coincheck.com/answer/687f631987e2e0e20860c083/"],
      ["手数料", "https://coincheck.com/ja/info/fee"],
    ],
  },
  {
    name: "SBI VCトレード", slug: "sbi-vc", official: "https://www.sbivc.co.jp/",
    registration: "第00011号", dealer: { btc: 0.00000001, yen: 0 }, book: { btc: 0.00000001, yen: 0 },
    withdrawal: "日本円の出金手数料は無料。",
    sources: [
      ["現物の取引条件", "https://www.sbivc.co.jp/services/service-overview"],
      ["手数料", "https://www.sbivc.co.jp/services/fee"],
    ],
  },
];

export function minimumLabel({ btc, yen }: Minimum) {
  return [btc && btc.toFixed(8).replace(/0+$/, "") + " BTC", yen && yen + "円相当"].filter(Boolean).join(" かつ ");
}

export function meetsMinimum(budget: number, price: number, minimum: Minimum) {
  const satoshisPerBtc = 100_000_000;
  const minimumSatoshis = Math.round(minimum.btc * satoshisPerBtc);
  return budget >= minimum.yen && budget * satoshisPerBtc >= price * minimumSatoshis;
}

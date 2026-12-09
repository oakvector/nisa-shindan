export const termNames = {
  "nisa": "NISA",
  "card-investing": "クレカ積立",
  "fund": "投資信託",
  "principal": "元本",
  "trust-fee": "信託報酬",
  "distribution-fee": "代行手数料",
  "odd-lot": "単元未満株",
  "market-order": "成行注文",
  "limit-order": "指値注文",
  "execution": "約定",
  "spread": "スプレッド",
  "margin": "証拠金",
  "leverage": "レバレッジ",
  "swap": "スワップポイント",
  "opening": "寄り付き",
  "slippage": "スリッページ"
} as const;

export type TermSlug = keyof typeof termNames;

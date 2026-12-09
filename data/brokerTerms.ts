import type { cardBrokers } from "./cards";
export type BrokerSlug = (typeof cardBrokers)[number]["slug"];
export const brokerTerms = {
  "sbi-sec": { card: "smbc-nl", odd: "S株で1株から", cost: "国内株は電子交付設定などの無料条件を確認", url: "https://www.sbisec.co.jp/ETGate/?OutSide=on&_ControlID=WPLETmgR001Control&burl=search_domestic&cat1=domestic&cat2=spot&dir=spot&file=domestic_spot_02.html&getFlg=on" },
  "rakuten-sec": { card: "rakuten", odd: "かぶミニで1株から", cost: "売買手数料無料。リアルタイム取引はスプレッド0.22%、寄付取引は0%", url: "https://www.rakuten-sec.co.jp/web/domestic/ols/commission/" },
  "matsui-sec": { card: "jcb-s", odd: "単元未満株は売却のみ", cost: "NISAで保有する単元未満株の売却手数料は無料", url: "https://support.matsui.co.jp/faq/show/1688" },
  "musmart-sec": { card: "au-pay", odd: "プチ株で1株から", cost: "プチ株のネット売買手数料は無料", url: "https://kabu.com/item/petit/rule.html" },
  "monex-sec": { card: "d-card", odd: "ワン株で1株から", cost: "NISAのワン株はネット売買手数料無料", url: "https://info.monex.co.jp/nisa/feefree.html" },
} satisfies Record<BrokerSlug, { card: string; odd: string; cost: string; url: string }>;

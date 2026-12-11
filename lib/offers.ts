import "server-only";
import { accounts, type AccountKey } from "@/data/accounts";
import { cards } from "@/data/cards";
import { exchanges } from "@/data/crypto";
import { fxServices, fxChecked } from "@/data/fx";
import type { PublicOffer } from "@/components/OfferLink";

type Review = {
  status?: "pending" | "approved" | "ended";
  enabled?: boolean;
  programId?: string;
  placements?: string[];
  directUrl?: string;
  checked?: string;
  conversion?: string;
  reward?: string;
};
const legacyKeys: Partial<Record<AccountKey, string>> = {
  matsui: "A8_MATSUI_HTML", musmart: "A8_MUSMART_HTML", click: "A8_GMO_STOCK_HTML", fxneo: "A8_GMO_FX_HTML",
};

const matsuiProgram = "s00000018318001";
const matsuiReview: Review = {
  status: "approved", enabled: true, programId: matsuiProgram, checked: "2026-12-10",
  placements: ["comparison_result", "comparison_table", "detail_top", "detail_end", "diagnosis_result", "article"],
};
// A8のかぶポッケ用テキスト素材002。文言・計測画像を含めて発行されたまま掲載する。
const matsuiCreative = `<a href="https://px.a8.net/svt/ejp?a8mat=4BIML4+E97O8I+3XCC+5YRHE" rel="nofollow">◆松井証券◆</a>
<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BIML4+E97O8I+3XCC+5YRHE" alt="">`;

const rakutenTgProgram = "1396";
const rakutenTgReview: Review = {
  status: "approved", enabled: false, programId: rakutenTgProgram, placements: ["card_directory"], checked: "2026-12-11",
};
// TG素材444（非還元サイト用）。SID 396662のドメイン変更承認後に有効化する。
const rakutenTgCreative = `<!-- TG-Affiliate Banner Space -->
<a href="https://ad2.trafficgate.net/t/r/444/1396/317407_396662" target="_blank" rel="nofollow">
  <img src="https://srv2.trafficgate.net/t/b/444/1396/317407_396662" />
</a>
<!-- /TG-Affiliate Banner Space -->`;

const fxAds = {
  jfx: { programId: "s00000010019001", placements: ["fx_comparison", "fx_detail"],
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4BINDF+7YDIR6+25B2+5YRHE" rel="nofollow">MATRIX TRADER</a>
<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BINDF+7YDIR6+25B2+5YRHE" alt="">` },
  "dmm-fx": { programId: "s00000008903001", placements: ["fx_comparison", "fx_detail"],
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4BINDF+76E5BM+1WP2+69WPU" rel="nofollow">【PR】【DMM FX】について詳しくはこちら</a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BINDF+76E5BM+1WP2+69WPU" alt="">` },
  // 他社比較には広告主の事前承認が必要。素材001は単独のGX-FX解説で使用。
  fxtf: { programId: "s00000019746001", placements: ["fx_detail"],
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4BINDF+7VECQA+48D0+5YJRM" rel="nofollow">FX・KO・CFD はじめるなら FXTF</a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BINDF+7VECQA+48D0+5YJRM" alt="">` },
};

function readReviews(raw?: string, defaults: Record<string, Review> = {}): Record<string, Review> {
  try {
    const reviews = JSON.parse(raw ?? "{}");
    return reviews && typeof reviews === "object" && !Array.isArray(reviews) ? { ...defaults, ...reviews } : {};
  } catch { return {}; }
}

export function getOffers(): Record<string, PublicOffer> {
  const fxReviews = Object.fromEntries(Object.entries(fxAds).map(([slug, ad]) =>
    [slug, { status: "approved", enabled: true, programId: ad.programId, placements: ad.placements, checked: slug === "jfx" ? fxServices.jfx.checked : fxChecked }]));
  const a8 = readReviews(process.env.A8_PROGRAM_REVIEWS, { matsui: matsuiReview, ...fxReviews });
  const accessTrade = readReviews(process.env.ACCESSTRADE_PROGRAM_REVIEWS);
  const entries: {account: {slug: string; name: string; official: string}; review?: Review; html?: string}[] = Object.entries(accounts).map(([key, account]) => ({
    account, review: a8[key], html: process.env[legacyKeys[key as AccountKey] ?? ("A8_" + key.toUpperCase() + "_HTML")] ??
      (key === "matsui" && a8[key]?.programId === matsuiProgram && !a8[key].directUrl ? matsuiCreative : undefined),
  }));
  for (const account of Object.values(fxServices)) {
    const review = a8[account.slug];
    const issued = fxAds[account.slug];
    const configured = process.env["A8_" + account.slug.replaceAll("-", "_").toUpperCase() + "_HTML"];
    entries.push({account, review, html: configured ?? (review?.programId === issued.programId && !review.directUrl ? issued.html : undefined)});
  }
  for (const card of cards) {
    const slug = "card-" + card.id;
    if (card.id === "rakuten" && a8[slug]?.status !== "approved" && accessTrade[slug]?.status !== "approved") {
      entries.push({ account: { slug, name: card.name, official: card.official }, review: rakutenTgReview, html: rakutenTgCreative });
      continue;
    }
    const useAt = a8[slug]?.status !== "approved" && accessTrade[slug]?.status === "approved";
    const prefix = useAt ? "ACCESSTRADE" : "A8";
    entries.push({account:{slug, name:card.name, official:card.official}, review:(useAt ? accessTrade : a8)[slug],
      html:process.env[prefix + "_CARD_" + card.id.replaceAll("-", "_").toUpperCase() + "_HTML"]});
  }
  for (const account of exchanges) {
    const isAccessTrade = account.slug === "gmo-coin";
    const prefix = isAccessTrade ? "ACCESSTRADE" : "A8";
    const key = account.slug.replaceAll("-", "_").toUpperCase();
    entries.push({account, review: (isAccessTrade ? accessTrade : a8)[account.slug], html: process.env[prefix + "_" + key + "_HTML"]});
  }
  return Object.fromEntries(entries.map(({account, review, html}) => {
    const tags = html?.match(/<a\b[^>]*>/gi) ?? [];
    const tagged = tags.length > 0 && tags.every(tag => {
      const rel = tag.match(/\srel=["']([^"']*)["']/i)?.[1].toLowerCase().split(/\s+/) ?? [];
      return rel.includes("sponsored") || rel.includes("nofollow");
    });
    const approved = review?.status === "approved" && review.enabled === true && typeof review.programId === "string" && review.programId.trim() &&
      typeof review.checked === "string" && /^\d{4}-\d{2}-\d{2}$/.test(review.checked) &&
      Array.isArray(review.placements);
    const offer: PublicOffer = { name: account.name, official: account.official };
    if (approved && tagged && html) offer.ad = { html, program: review.programId!, placements: review.placements! };
    else if (approved && !html && typeof review.directUrl === "string" && /^https:\/\//i.test(review.directUrl) && URL.canParse(review.directUrl)) {
      offer.ad = { url:review.directUrl, program:review.programId!, placements:review.placements! };
    }
    return [account.slug, offer];
  }));
}

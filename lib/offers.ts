import "server-only";
import { accounts, type AccountKey } from "@/data/accounts";
import { cards } from "@/data/cards";
import { exchanges } from "@/data/crypto";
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

function readReviews(raw?: string, defaults: Record<string, Review> = {}): Record<string, Review> {
  try {
    const reviews = JSON.parse(raw ?? "{}");
    return reviews && typeof reviews === "object" && !Array.isArray(reviews) ? { ...defaults, ...reviews } : {};
  } catch { return {}; }
}

export function getOffers(): Record<string, PublicOffer> {
  const a8 = readReviews(process.env.A8_PROGRAM_REVIEWS, { matsui: matsuiReview });
  const accessTrade = readReviews(process.env.ACCESSTRADE_PROGRAM_REVIEWS);
  const entries: {account: {slug: string; name: string; official: string}; review?: Review; html?: string}[] = Object.entries(accounts).map(([key, account]) => ({
    account, review: a8[key], html: process.env[legacyKeys[key as AccountKey] ?? ("A8_" + key.toUpperCase() + "_HTML")] ??
      (key === "matsui" && a8[key]?.programId === matsuiProgram && !a8[key].directUrl ? matsuiCreative : undefined),
  }));
  for (const card of cards) {
    const slug = "card-" + card.id;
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

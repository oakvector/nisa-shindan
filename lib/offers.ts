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

function readReviews(raw?: string): Record<string, Review> {
  try { return JSON.parse(raw || "{}") ?? {}; } catch { return {}; }
}

export function getOffers(): Record<string, PublicOffer> {
  const a8 = readReviews(process.env.A8_PROGRAM_REVIEWS);
  const accessTrade = readReviews(process.env.ACCESSTRADE_PROGRAM_REVIEWS);
  const entries: {account: {slug: string; name: string; official: string}; review?: Review; html?: string}[] = Object.entries(accounts).map(([key, account]) => ({
    account, review: a8[key], html: process.env[legacyKeys[key as AccountKey] ?? ("A8_" + key.toUpperCase() + "_HTML")],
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

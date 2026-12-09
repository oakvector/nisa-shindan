import "server-only";
import { accounts, type AccountKey } from "@/data/accounts";
import type { PublicOffer } from "@/components/OfferLink";

type Review = {
  status?: "pending" | "approved" | "ended";
  enabled?: boolean;
  programId?: string;
  placements?: string[];
  checked?: string;
  conversion?: string;
  reward?: string;
};
const legacyKeys: Partial<Record<AccountKey, string>> = {
  matsui: "A8_MATSUI_HTML", musmart: "A8_MUSMART_HTML", click: "A8_GMO_STOCK_HTML", fxneo: "A8_GMO_FX_HTML",
};

export function getOffers(): Record<string, PublicOffer> {
  let reviews: Partial<Record<AccountKey, Review>> = {};
  try { reviews = JSON.parse(process.env.A8_PROGRAM_REVIEWS || "{}") ?? {}; } catch { /* Invalid configuration falls back to official links. */ }
  return Object.fromEntries(Object.entries(accounts).map(([key, account]) => {
    const review = reviews[key as AccountKey];
    const html = process.env[legacyKeys[key as AccountKey] ?? ("A8_" + key.toUpperCase() + "_HTML")];
    const tag = html?.match(/<a\b[^>]*>/i)?.[0];
    const rel = tag?.match(/\srel=["']([^"']*)["']/i)?.[1].split(/\s+/);
    const approved = review?.status === "approved" && review.enabled === true && typeof review.programId === "string" && review.programId.trim() &&
      typeof review.checked === "string" && /^\d{4}-\d{2}-\d{2}$/.test(review.checked) &&
      Array.isArray(review.placements) && tag && rel?.some(token => token === "sponsored" || token === "nofollow");
    const offer: PublicOffer = { name: account.name, official: account.official };
    if (approved && html) offer.ad = { html, program: review.programId!, placements: review.placements! };
    return [account.slug, offer];
  }));
}

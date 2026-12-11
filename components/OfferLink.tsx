"use client";
import { createContext, useContext } from "react";

export type PublicOffer = { name: string; official: string; ad?: { html?: string; url?: string; program: string; placements: string[] } };
const Offers = createContext<Record<string, PublicOffer>>({});
export const OfferProvider = Offers.Provider;

export default function OfferLink({ slug, placement }: { slug: string; placement: string }) {
  const offer = useContext(Offers)[slug];
  if (!offer) return null;
  const ad = offer.ad;
  if (ad?.placements.includes(placement)) {
    const embeddedPR = ad.html && />\s*【PR】/i.test(ad.html);
    return <span className="offerUnit" data-service={slug} data-placement={placement} data-program={ad.program} data-kind="affiliate">
      {ad.html
        ? <span className="creative" data-add-pr={embeddedPR ? undefined : "true"} dangerouslySetInnerHTML={{ __html: ad.html }} />
        : <a className="officialAction" href={ad.url} rel="sponsored nofollow">【PR】{offer.name}の条件を確認</a>}
    </span>;
  }
  return <a className="officialAction" data-service={slug} data-placement={placement} data-kind="official" href={offer.official}>{offer.name}{slug.startsWith("card-") ? "の入会条件を確認" : "で条件を確認"}（公式）</a>;
}

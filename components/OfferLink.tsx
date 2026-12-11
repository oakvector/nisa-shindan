"use client";
import { createContext, useContext } from "react";

export type PublicOffer = { name: string; official: string; ad?: { html?: string; url?: string; program: string; placements: string[] } };
const Offers = createContext<Record<string, PublicOffer>>({});
export const OfferProvider = Offers.Provider;

export default function OfferLink({ slug, placement }: { slug: string; placement: string }) {
  const offer = useContext(Offers)[slug];
  if (!offer) return null;
  const ad = offer.ad;
  const activeAd = ad?.placements.includes(placement) ? ad : undefined;
  if (activeAd?.html) {
    return <span className="offerUnit" data-service={slug} data-placement={placement} data-program={activeAd.program} data-kind="affiliate">
      <span className="creative" dangerouslySetInnerHTML={{ __html: activeAd.html }} />
    </span>;
  }
  return <a className="officialAction" data-service={slug} data-placement={placement}
    data-kind={activeAd ? "affiliate" : "official"} data-program={activeAd?.program}
    href={activeAd?.url ?? offer.official} rel={activeAd ? "sponsored nofollow" : undefined}>
    {offer.name}の公式サイトへ
  </a>;
}

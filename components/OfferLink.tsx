"use client";
import { createContext, useContext } from "react";

export type PublicOffer = { name: string; official: string; ad?: { html?: string; url?: string; program: string; placements: string[] } };
const Offers = createContext<Record<string, PublicOffer>>({});
export const OfferProvider = Offers.Provider;

export default function OfferLink({ slug, placement, showName = false }: { slug: string; placement: string; showName?: boolean }) {
  const offer = useContext(Offers)[slug];
  if (!offer) return null;
  const ad = offer.ad;
  const activeAd = ad?.placements.includes(placement) ? ad : undefined;
  if (activeAd?.html) {
    return <span className="offerUnit" data-service={slug} data-placement={placement} data-program={activeAd.program} data-kind="affiliate">
      <span className="creative" dangerouslySetInnerHTML={{ __html: activeAd.html }} />
    </span>;
  }
  const label = offer.name + "の公式サイトへ";
  return <a className="officialAction" aria-label={label} data-service={slug} data-placement={placement}
    data-kind={activeAd ? "affiliate" : "official"} data-program={activeAd?.program}
    href={activeAd?.url ?? offer.official} rel={activeAd ? "sponsored nofollow" : undefined}>
    {showName ? label : "公式サイトへ"}
  </a>;
}

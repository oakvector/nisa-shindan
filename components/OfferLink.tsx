"use client";
import { createContext, useContext } from "react";

export type PublicOffer = { name: string; official: string; ad?: { html: string; program: string; placements: string[] } };
const Offers = createContext<Record<string, PublicOffer>>({});
export const OfferProvider = Offers.Provider;

export default function OfferLink({ slug, placement }: { slug: string; placement: string }) {
  const offer = useContext(Offers)[slug];
  if (!offer) return null;
  const ad = offer.ad;
  if (ad?.placements.includes(placement)) return <span className="offerUnit" data-service={slug} data-placement={placement} data-program={ad.program} data-kind="affiliate">
    <small>広告（PR）</small><span className="creative" dangerouslySetInnerHTML={{ __html: ad.html }} />
  </span>;
  return <a className="officialAction" data-service={slug} data-placement={placement} data-kind="official" href={offer.official}>{offer.name}で条件を確認（公式）↗</a>;
}

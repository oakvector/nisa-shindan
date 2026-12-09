import { cardBrokers, cards } from "@/data/cards";
import { brokerTerms, type BrokerSlug } from "@/data/brokerTerms";
import { initialConditions, project, type Conditions } from "./rewards";

export function cardFor(slug: BrokerSlug, input: Conditions) {
  return cards.find(c => c.broker === slug && c.id === input.card) ?? cards.find(c => c.id === brokerTerms[slug].card)!;
}

export function brokerProjection(broker: typeof cardBrokers[number], input: Conditions) {
  const card = cardFor(broker.slug, input);
  const unknown = input.card === "other-jcb" && broker.slug === "matsui-sec";
  return {card, unknown, result: unknown ? null : project(card.id, broker.minimum, input)};
}

export function diagnosisConditions(card: string, amount: string): Conditions {
  return {...initialConditions, card:card === "none" ? "" : card, amount:amount === "unsure" ? "" : amount};
}

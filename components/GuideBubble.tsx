import Image from "next/image";
import type { ReactNode } from "react";
import GlossaryText from "./GlossaryText";

export function GuideTurn({ speaker, children }: { speaker: "まめ" | "ポッケ"; children: ReactNode }) {
  const reader = speaker === "まめ";
  return <span className={"guideBubble " + (reader ? "readerTurn" : "walletTurn")}>
    <span className="guideFace">{reader
      ? <Image src="/mame-bird.webp" alt="" width={64} height={64} />
      : <Image src="/wallet-guide.webp" alt="" width={112} height={75} sizes="112px" />}</span>
    <span className="speech"><strong className="speaker">{speaker}</strong><span className="utterance">{typeof children === "string" ? <GlossaryText text={children} /> : children}</span></span>
  </span>;
}

export default function GuideBubble({ question, children }: { question: string; children: ReactNode }) {
  return <div className="guideChat">
    <GuideTurn speaker="まめ">{question}</GuideTurn>
    <GuideTurn speaker="ポッケ">{children}</GuideTurn>
  </div>;
}

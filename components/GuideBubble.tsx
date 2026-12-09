import Image from "next/image";
import type { ReactNode } from "react";

export default function GuideBubble({ question, children }: { question: string; children: ReactNode }) {
  return <div className="guideChat">
    <div className="guideBubble readerTurn">
      <span className="guideFace"><Image src="/mame-bird.webp" alt="" width={64} height={64} /></span>
      <p><strong className="speaker">まめ</strong>{question}</p>
    </div>
    <div className="guideBubble walletTurn">
      <span className="guideFace"><Image src="/wallet-guide.webp" alt="" width={112} height={75} sizes="112px" /></span>
      <p><strong className="speaker">ポッケ</strong>{children}</p>
    </div>
  </div>;
}

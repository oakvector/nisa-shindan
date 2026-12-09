import Image from "next/image";
import type { ReactNode } from "react";

export default function GuideBubble({ children }: { children: ReactNode }) {
  return <div className="guideBubble">
    <span className="guideFace"><Image src="/wallet-guide.webp" alt="" width={112} height={75} sizes="112px" /></span>
    <p>{children}</p>
  </div>;
}

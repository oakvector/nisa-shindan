import type { Metadata } from "next";

export const siteName = "かぶポッケ";
export const origin = "https://nisa-shindan.vercel.app";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: "website", locale: "ja_JP", siteName, title, description, url: path, images: ["/wallet-guide.webp"] },
    twitter: { card: "summary_large_image", title, description, images: ["/wallet-guide.webp"] },
  };
}

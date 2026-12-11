"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "ホーム" },
  { href: "/compare/nisa", label: "NISA" },
  { href: "/shindan", label: "診断" },
  { href: "/cards", label: "カード" },
  { href: "/compare/stocks", label: "国内株" },
  { href: "/compare/fx", label: "FX" },
  { href: "/compare/crypto", label: "暗号資産" },
  { href: "/glossary", label: "用語集" },
  { href: "/disclosure", label: "比較の基準" },
];

function sectionFor(path: string) {
  if (path === "/shindan" || path === "/result" || path.startsWith("/shindan/")) return "/shindan";
  if (path.startsWith("/glossary/")) return "/glossary";
  if (path === "/services/gmo-click") return "/compare/stocks";
  if (["/services/gmo-fxneo", "/services/dmm-fx", "/services/fxtf", "/services/jfx"].includes(path)) return "/compare/fx";
  if (path === "/compare/nisa/cash") return "/compare/nisa";
  if (path === "/articles/credit-card-tsumitate") return "/cards";
  if (path.startsWith("/services/") || path.startsWith("/articles/")) return "/compare/nisa";
  return path;
}

export default function MainNav() {
  const path = usePathname();
  const section = sectionFor(path);
  return <nav aria-label="主要メニュー">{items.map(({ href, label }) =>
    <Link key={href} href={href} aria-current={href === section ? (path === href ? "page" : "location") : undefined}>{label}</Link>
  )}</nav>;
}

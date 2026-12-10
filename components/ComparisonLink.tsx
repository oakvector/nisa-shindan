"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { saveConditions } from "./useConditions";
import type { Conditions } from "@/lib/rewards";

export default function ComparisonLink({input, children, className, href = "/compare/nisa#point-simulator", placement}: {
  input: Partial<Conditions>; children: ReactNode; className?: string; href?: string; placement?: string;
}) {
  return <Link href={href} data-placement={placement} className={className} onClick={()=>saveConditions(input)}>{children}</Link>;
}

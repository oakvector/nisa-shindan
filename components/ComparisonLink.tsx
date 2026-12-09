"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { saveConditions } from "./useConditions";
import type { Conditions } from "@/lib/rewards";

export default function ComparisonLink({input, children, className}: {input:Conditions; children:ReactNode; className?:string}) {
  return <Link href="/compare/nisa#point-simulator" className={className} onClick={()=>saveConditions(input)}>{children}</Link>;
}

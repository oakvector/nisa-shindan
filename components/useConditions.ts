"use client";
import { useMemo, useSyncExternalStore } from "react";
import { initialConditions, type Conditions } from "@/lib/rewards";
import { cards } from "@/data/cards";

const key = "kabupokke:comparison:1";
let fallback = "";
function read() { try { return sessionStorage.getItem(key) ?? fallback; } catch { return fallback; } }
function decode(raw: string): Conditions {
  try {
    const data = JSON.parse(raw);
    const next = { ...initialConditions };
    for (const k of Object.keys(next) as (keyof Conditions)[]) if (typeof data?.[k] === "string") next[k] = data[k];
    if (!cards.some(c => c.id === next.card) && next.card !== "other-jcb") next.card = "";
    return next;
  } catch { return initialConditions; }
}
export function saveConditions(patch: Partial<Conditions>) {
  fallback = JSON.stringify({ ...decode(read()), ...patch });
  try { sessionStorage.setItem(key, fallback); } catch { /* In-memory fallback. */ }
  window.dispatchEvent(new Event(key));
}
function subscribe(fn: () => void) { window.addEventListener(key, fn); return () => window.removeEventListener(key, fn); }
export default function useConditions() {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => decode(raw), [raw]);
}

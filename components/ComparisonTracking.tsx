"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { measure } from "@/lib/measurement";

export function ComparisonTracking({ children }: { children: ReactNode }) {
  const started = useRef(false);
  function change() {
    if (!started.current) { measure("comparison_start"); started.current = true; }
    measure("comparison_filter_change");
  }
  return <div onChange={change} onClick={e => {
    if (e.target instanceof Element && e.target.closest("button[data-preset]")) change();
  }}>{children}</div>;
}
export function ResultView({ children, revision }: { children: ReactNode; revision: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && last.current !== revision) { measure("comparison_result_view"); last.current = revision; }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [revision]);
  return <div ref={ref}>{children}</div>;
}

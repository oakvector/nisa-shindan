type EventName = "comparison_start" | "comparison_filter_change" | "comparison_result_view" | "diagnosis_start" | "diagnosis_refine" | "diagnosis_complete" | "service_detail_click" | "affiliate_click" | "official_link_click" | "page_view";
export const measurementId = process.env.NEXT_PUBLIC_GA4_ID;
export const canMeasure = /^G-[A-Z0-9]+$/.test(measurementId ?? "");
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}
export function measure(event: EventName, fields: Record<string, string> = {}) {
  if (!canMeasure || typeof window === "undefined") return;
  window.dataLayer ??= [];
  window.gtag ??= function () { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  const path = location.pathname;
  const section = path.split("/")[1];
  const pageType = path === "/" ? "home" : path.endsWith("/result") ? "result" : section;
  const referrer = document.referrer ? new URL(document.referrer).origin : "";
  window.gtag("event", event, { ...fields, page_type: pageType, page_location: location.origin + path, page_referrer: referrer });
}

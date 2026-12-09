"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { canMeasure, measure, measurementId } from "@/lib/measurement";

export default function Measurement() {
  const path = usePathname();
  const previous = useRef("");
  useEffect(() => {
    if (!canMeasure) return;
    if (!window.gtag) {
      window.dataLayer ??= [];
      window.gtag = function () { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
      window.gtag("js", new Date());
    }
    if (previous.current !== path) {
      window.gtag("config", measurementId, { send_page_view: false, page_location: location.origin + path,
        page_referrer: document.referrer ? new URL(document.referrer).origin : "", allow_google_signals: false });
      measure("page_view");
      previous.current = path;
    }
    let started = false;
    let completed = false;
    const isDiagnosis = path.startsWith("/shindan/") && !path.endsWith("/result");
    function filter(e: Event) {
      const el = e.target;
      if (!(el instanceof Element)) return;
      if (isDiagnosis && el.closest("form") && !started) { started = true; measure("diagnosis_start"); }
    }
    function complete(e: Event) {
      if (isDiagnosis && !completed && (e.target as HTMLFormElement).checkValidity()) {
        completed = true;
        measure("diagnosis_complete");
      }
    }
    function click(e: MouseEvent) {
      const a = e.target instanceof Element && e.target.closest("a");
      if (!a) return;
      const owner = a.closest<HTMLElement>("[data-kind]");
      if (owner) {
        const { kind, service, placement, program } = owner.dataset;
        measure(kind === "affiliate" ? "affiliate_click" : "official_link_click", {
          service_id: service!, placement: placement!, link_type: kind!, ...(program ? {program_id: program} : {}),
        });
      } else if (a.origin === location.origin && a.pathname.startsWith("/services/")) {
        measure("service_detail_click", { service_id: a.pathname.split("/")[2], placement: a.closest<HTMLElement>("[data-placement]")?.dataset.placement ?? "content" });
      }
    }
    document.addEventListener("click", click, true);
    document.addEventListener("change", filter, true);
    document.addEventListener("submit", complete, true);
    return () => {
      document.removeEventListener("click", click, true);
      document.removeEventListener("change", filter, true);
      document.removeEventListener("submit", complete, true);
    };
  }, [path]);
  return canMeasure ? <Script id="ga4" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} /> : null;
}

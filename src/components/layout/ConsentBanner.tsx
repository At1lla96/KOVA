"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { CLARITY_ID, loadAnalyticsIfConsented } from "@/lib/analytics";
import {
  isPrivacySignalActive,
  readConsent,
  writeConsent,
  type ConsentState,
} from "@/lib/consent";

/**
 * Only renders when an analytics tracker (NEXT_PUBLIC_CLARITY_ID) is actually
 * configured — never shows fake cookie-consent theater when zero trackers exist.
 */
export function ConsentBanner() {
  const { locale } = useLocale();
  const [status, setStatus] = useState<ConsentState>("denied");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!CLARITY_ID) return;
    queueMicrotask(() => {
      const current = readConsent();
      setStatus(current);
      setMounted(true);
      if (current === "granted") {
        loadAnalyticsIfConsented(true);
      }
    });
  }, []);

  if (!CLARITY_ID || !mounted || status !== "unset" || isPrivacySignalActive()) {
    return null;
  }

  const choose = (choice: "granted" | "denied") => {
    writeConsent(choice);
    setStatus(choice);
    loadAnalyticsIfConsented(choice === "granted");
  };

  return (
    <div
      role="dialog"
      aria-label={locale === "ro" ? "Preferințe cookie-uri" : "Cookie preferences"}
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-2xl rounded-2xl border border-black/15 bg-[#FFFFFF] p-5 shadow-2xl"
    >
      <p className="text-sm leading-relaxed text-[#141311]">
        {locale === "ro"
          ? "Folosim statistici de utilizare doar dacă îți dai acordul explicit. Câmpurile sensibile sunt mascate automat. "
          : "We only load usage analytics if you explicitly opt in. Sensitive form fields are automatically masked. "}
        <Link href="/legal/cookies" className="underline">
          {locale === "ro" ? "Detalii cookie-uri" : "Cookie details"}
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="btn-tactile h-10 rounded-full bg-[#141311] px-5 text-xs font-medium text-white"
        >
          {locale === "ro" ? "Acceptă" : "Accept"}
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="btn-tactile h-10 rounded-full border border-black/20 px-5 text-xs font-medium text-[#141311]"
        >
          {locale === "ro" ? "Refuză" : "Decline"}
        </button>
      </div>
    </div>
  );
}

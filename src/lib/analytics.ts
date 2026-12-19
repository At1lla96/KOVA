/**
 * Consent-gated analytics loader.
 * Zero analytics or session replay scripts ever load unless:
 *  1) NEXT_PUBLIC_CLARITY_ID is explicitly configured in environment, AND
 *  2) The visitor has actively opted in (GPC/DNT always honored as denied).
 */
const RAW_CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() ?? "";
const CLARITY_ID_RE = /^[a-zA-Z0-9_-]{4,32}$/;
export const CLARITY_ID = CLARITY_ID_RE.test(RAW_CLARITY_ID)
  ? RAW_CLARITY_ID
  : "";

let loaded = false;

export function loadAnalyticsIfConsented(granted: boolean) {
  if (typeof window === "undefined" || !CLARITY_ID) return;

  const w = window as unknown as {
    clarity?: (...args: unknown[]) => void;
  };

  if (!granted) {
    if (typeof w.clarity === "function") {
      w.clarity("consent", false);
    }
    return;
  }

  if (loaded) {
    if (typeof w.clarity === "function") {
      w.clarity("consent", true);
    }
    return;
  }

  loaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "strict-origin-when-cross-origin";
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
  document.head.appendChild(script);
}

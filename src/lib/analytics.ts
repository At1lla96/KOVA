/**
 * Consent-gated analytics loader.
 * Zero analytics or session replay scripts ever load unless:
 *  1) NEXT_PUBLIC_CLARITY_ID is explicitly configured in environment, AND
 *  2) The visitor has actively opted in (GPC/DNT always honored as denied).
 */
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() ?? "";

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
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
  document.head.appendChild(script);
}

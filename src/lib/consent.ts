export type ConsentState = "granted" | "denied" | "unset";

const CONSENT_KEY = "kova-consent-v1";

export function isPrivacySignalActive(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || navigator.doNotTrack === "1";
}

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  if (isPrivacySignalActive()) return "denied";
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return "unset";
    const parsed = JSON.parse(raw) as { status?: string };
    if (parsed.status === "granted" || parsed.status === "denied") {
      return parsed.status;
    }
  } catch {
    // ignore storage errors
  }
  return "unset";
}

export function writeConsent(status: "granted" | "denied") {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ status, updatedAt: new Date().toISOString() })
    );
  } catch {
    // ignore storage errors
  }
}

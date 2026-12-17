export type TrackedEvent =
  | "contact_form_submit"
  | "whatsapp_click"
  | "email_click"
  | "phone_click"
  | "cta_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = "quinova-analytics-consent";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(value: "accepted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function readAnalyticsConsent(): "accepted" | "declined" | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "accepted" || val === "declined") return val;
    return null;
  } catch {
    return null;
  }
}

export function trackEvent(
  eventName: TrackedEvent,
  params?: Record<string, string>,
): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params ?? {});
    }
    if (typeof window.clarity === "function") {
      window.clarity("event", eventName);
    }
  } catch {
    // Analytics should never interrupt UI interactions
  }
}

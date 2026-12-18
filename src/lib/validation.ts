import type { Locale } from "@/types/store";

export type CheckoutFormValues = {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  county: string;
  postalCode: string;
  acceptTerms: boolean;
  notes: string;
};

export type CheckoutErrors = Partial<Record<keyof CheckoutFormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(\+40|0)\s?[0-9\s-]{8,12}$/;
const POSTAL_RO_RE = /^\d{6}$/;

export function validateEmail(email: string, locale: Locale): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return locale === "ro"
      ? "Adresa de email este obligatorie."
      : "Email address is required.";
  }
  if (!EMAIL_RE.test(trimmed)) {
    return locale === "ro"
      ? "Introdu o adresă de email validă."
      : "Enter a valid email address.";
  }
  return null;
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
  locale: Locale
): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (values.fullName.trim().length < 3) {
    errors.fullName =
      locale === "ro"
        ? "Introdu numele complet (minimum 3 caractere)."
        : "Enter your full name (at least 3 characters).";
  }

  const emailErr = validateEmail(values.email, locale);
  if (emailErr) errors.email = emailErr;

  if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone =
      locale === "ro"
        ? "Introdu un număr de telefon valid (ex. +40 722 000 000)."
        : "Enter a valid phone number (e.g. +40 722 000 000).";
  }

  if (values.street.trim().length < 5) {
    errors.street =
      locale === "ro"
        ? "Introdu strada și numărul."
        : "Enter street name and number.";
  }

  if (values.city.trim().length < 2) {
    errors.city =
      locale === "ro" ? "Introdu localitatea." : "Enter your city.";
  }

  if (!values.county.trim()) {
    errors.county =
      locale === "ro" ? "Selectează județul." : "Select your county.";
  }

  if (!POSTAL_RO_RE.test(values.postalCode.trim())) {
    errors.postalCode =
      locale === "ro"
        ? "Codul poștal trebuie să conțină exact 6 cifre."
        : "Postal code must contain exactly 6 digits.";
  }

  if (!values.acceptTerms) {
    errors.acceptTerms =
      locale === "ro"
        ? "Confirmă că înțelegi că aceasta este o comandă demonstrativă."
        : "Please confirm you understand this is a simulated demo order.";
  }

  return errors;
}

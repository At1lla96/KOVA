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
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

export function sanitizeTextInput(value: string, maxLength: number): string {
  return value.replace(CONTROL_CHARS_RE, "").trim().slice(0, maxLength);
}

export function validateEmail(email: string, locale: Locale): string | null {
  const trimmed = sanitizeTextInput(email, 254);
  if (!trimmed) {
    return locale === "ro"
      ? "Adresa de email este obligatorie."
      : "Email address is required.";
  }
  if (trimmed.length > 254 || !EMAIL_RE.test(trimmed)) {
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
  const fullName = sanitizeTextInput(values.fullName, 120);
  const street = sanitizeTextInput(values.street, 200);
  const city = sanitizeTextInput(values.city, 100);
  const county = sanitizeTextInput(values.county, 60);
  const notes = sanitizeTextInput(values.notes, 500);

  if (fullName.length < 3 || values.fullName.trim().length > 120) {
    errors.fullName =
      locale === "ro"
        ? "Introdu numele complet (3–120 caractere)."
        : "Enter your full name (3–120 characters).";
  }

  const emailErr = validateEmail(values.email, locale);
  if (emailErr) errors.email = emailErr;

  if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone =
      locale === "ro"
        ? "Introdu un număr de telefon valid (ex. +40 722 000 000)."
        : "Enter a valid phone number (e.g. +40 722 000 000).";
  }

  if (street.length < 5 || values.street.trim().length > 200) {
    errors.street =
      locale === "ro"
        ? "Introdu strada și numărul (5–200 caractere)."
        : "Enter street name and number (5–200 characters).";
  }

  if (city.length < 2 || values.city.trim().length > 100) {
    errors.city =
      locale === "ro"
        ? "Introdu localitatea (2–100 caractere)."
        : "Enter your city (2–100 characters).";
  }

  if (!county) {
    errors.county =
      locale === "ro" ? "Selectează județul." : "Select your county.";
  }

  if (!POSTAL_RO_RE.test(values.postalCode.trim())) {
    errors.postalCode =
      locale === "ro"
        ? "Codul poștal trebuie să conțină exact 6 cifre."
        : "Postal code must contain exactly 6 digits.";
  }

  if (notes.length < values.notes.trim().length && values.notes.trim().length > 500) {
    errors.notes =
      locale === "ro"
        ? "Observațiile pot avea cel mult 500 de caractere."
        : "Notes must be at most 500 characters.";
  }

  if (!values.acceptTerms) {
    errors.acceptTerms =
      locale === "ro"
        ? "Acceptă Termenii și Condițiile și Politica de Confidențialitate pentru a continua."
        : "Please accept the Terms & Conditions and Privacy Policy to continue.";
  }

  return errors;
}

import type { Dict } from "@/lib/i18n";

export type DemoValues = {
  clinicName: string;
  clinicType: string;
  practitioners: string;
  currentSystem: string;
  interests: string[];
  timing: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  consent: boolean;
};

export type DemoErrors = Partial<Record<keyof DemoValues, string>>;

export const emptyDemo: DemoValues = {
  clinicName: "",
  clinicType: "",
  practitioners: "",
  currentSystem: "",
  interests: [],
  timing: "",
  name: "",
  role: "",
  email: "",
  phone: "",
  consent: false,
};

/** Fields validated on each step, in the order they appear (used to focus the first error). */
export const stepFields: Array<Array<keyof DemoValues>> = [
  ["clinicName", "clinicType", "practitioners"],
  ["interests", "timing"],
  ["name", "role", "email", "phone", "consent"],
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Icelandic numbers are 7 digits; allow spaces, dashes and an optional +354.
const PHONE = /^(\+354)?\s?\d{3}[\s-]?\d{4}$/;

/** Pure validation for one step. Returns only the errors for that step's fields. */
export function validateStep(step: number, v: DemoValues, e: Dict["demo"]["errors"]): DemoErrors {
  const errors: DemoErrors = {};
  if (step === 0) {
    if (!v.clinicName.trim()) errors.clinicName = e.required;
    if (!v.clinicType) errors.clinicType = e.choose;
    const n = Number(v.practitioners);
    if (!v.practitioners || !Number.isInteger(n) || n < 1 || n > 500) errors.practitioners = e.number;
  }
  if (step === 1) {
    if (v.interests.length === 0) errors.interests = e.interests;
    if (!v.timing) errors.timing = e.choose;
  }
  if (step === 2) {
    if (!v.name.trim()) errors.name = e.required;
    if (!v.role) errors.role = e.choose;
    if (!EMAIL.test(v.email.trim())) errors.email = e.email;
    if (v.phone.trim() && !PHONE.test(v.phone.trim())) errors.phone = e.phone;
    if (!v.consent) errors.consent = e.consent;
  }
  return errors;
}

/**
 * Stand-in for the real API (no backend in this prototype). Waits like a slow clinic network,
 * then fails for emails ending in @fail.test so the error state can be shown on demand.
 */
export async function submitDemoRequest(v: DemoValues): Promise<{ id: string }> {
  await new Promise((r) => setTimeout(r, 1600));
  if (v.email.trim().toLowerCase().endsWith("@fail.test")) throw new Error("Network error");
  return { id: `DEMO-${Date.now().toString(36).toUpperCase()}` };
}

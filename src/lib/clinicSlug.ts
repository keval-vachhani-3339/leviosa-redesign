/**
 * Turns a clinic name into its subdomain guess: "Sýnistofa Þórs" → "synistofathors".
 * Icelandic letters without an ASCII base (þ, ð, æ) are transliterated; accents are dropped.
 * Assumption to confirm with Leviosa: subdomains are lowercase ASCII without separators.
 */
export function clinicSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/þ/g, "th")
    .replace(/ð/g, "d")
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

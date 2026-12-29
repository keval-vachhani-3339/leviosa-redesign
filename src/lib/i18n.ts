import { is, type Dict } from "@/content/is";
import { en } from "@/content/en";

export const locales = ["is", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "is";

const dictionaries: Record<Locale, Dict> = { is, en };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

/** Replaces {name} placeholders: fill("Step {current}", { current: 2 }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}

export type { Dict };

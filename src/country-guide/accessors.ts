// Runtime accessors for per-country guide content.
//
// The guide payloads ship as `./data/<ISO2>.json` (one file per country) and are loaded
// on demand, mirroring the maps module's `getCountryTopology()` lazy-load pattern so the
// package stays tree-shakeable — only the requested country's JSON is pulled into a bundle.

import type { CountryGuideObject } from "./country-guide-types.js";

/**
 * Dynamically load a country's guide by ISO alpha-2 code (case-insensitive).
 * @example
 * const pt = await getCountryGuide("PT");
 * console.log(pt.country); // "Portugal"
 */
export async function getCountryGuide(
  countryCode: string,
): Promise<CountryGuideObject> {
  const code = countryCode.toUpperCase();
  const mod: unknown = await import(`./data/${code}.json`);
  return ((mod as { default?: CountryGuideObject }).default ??
    (mod as CountryGuideObject)) as CountryGuideObject;
}

/**
 * Bundler-resolvable path to a country's guide JSON, for consumers that prefer to wire
 * their own dynamic require/import instead of calling {@link getCountryGuide}.
 * @example
 * const path = getCountryGuidePath("PT"); // "national-metadata/country-guide/data/PT.json"
 */
export function getCountryGuidePath(countryCode: string): string {
  return `national-metadata/country-guide/data/${countryCode.toUpperCase()}.json`;
}

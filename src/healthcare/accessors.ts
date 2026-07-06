import type { CountryHealthcareData } from "./stats-types.js";
import type {
  CountryHealthcareSystem,
  HealthcareHash,
} from "./systems-types.js";
import systemsData from "./data/systems.json";

/**
 * The full narrative healthcare-system dataset, keyed by ISO 3166-1 alpha-2 code.
 * Shipped as a single JSON (consumed as a whole by the app's healthcare page, and
 * read/written whole by the `healthcare:update` enrichment workflow).
 */
export const healthcare_systems = systemsData as unknown as HealthcareHash;

/** All narrative healthcare-system entries (whole-hash consumers). */
export function getAllHealthcareSystems(): HealthcareHash {
  return healthcare_systems;
}

/** Look up one country's narrative healthcare system by ISO-2 code. */
export function getCountryHealthcareSystem(
  countryCode: string,
): CountryHealthcareSystem | undefined {
  return healthcare_systems[countryCode.toUpperCase()];
}

/**
 * Lazily load one country's WHO statistical time-series by ISO-2 code.
 * Mirrors the maps/guide accessors: an internal per-country dynamic JSON import,
 * resolved by bundlers (Turbopack/webpack). Returns undefined if absent.
 */
export async function getCountryHealthcareStats(
  countryCode: string,
): Promise<CountryHealthcareData | undefined> {
  const code = countryCode.toUpperCase();
  try {
    const mod: unknown = await import(`./data/stats/${code}.json`);
    return ((mod as { default?: CountryHealthcareData }).default ??
      (mod as CountryHealthcareData)) as CountryHealthcareData;
  } catch {
    return undefined;
  }
}

/** Bundler-resolvable path to a country's WHO stats JSON (for tooling/refresh scripts). */
export function getCountryHealthcareStatsPath(countryCode: string): string {
  return `national-metadata/healthcare/data/stats/${countryCode.toUpperCase()}.json`;
}

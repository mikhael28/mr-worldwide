// Immigration data + accessors.
//
// Ships the full immigration dataset (keyed by ISO 3166-1 alpha-2) as JSON so the
// expatria-mastra enrichment workflow (`immigration:update`) can write it directly,
// and re-exports the program/documentation types. Consumers import the whole record,
// exactly as the app has always done with the former `immigration_programs.json`.

import type { Immigration, ImmigrationDocumentation } from "./programs.js";
import programsData from "./programs-data.json";

/** The full immigration dataset, keyed by ISO 3166-1 alpha-2 country code. */
export const immigration_programs = programsData as unknown as Immigration;

/** Look up a single country's immigration documentation by ISO-2 code. */
export function getImmigrationPrograms(
  countryCode: string,
): ImmigrationDocumentation | undefined {
  return immigration_programs[countryCode.toUpperCase()];
}

// Re-export the immigration program & documentation types (the shape of the data).
export * from "./programs.js";

// Aggregate entry point for the country-guide section types.
//
// Each section also has its own subpath export (e.g. `national-metadata/country-guide/banking-data`)
// so callers can pull in a single section's sub-interfaces without name collisions.
//
// Note: both `internet-data` and `language-data` declare an interface named `Language`.
// This aggregate re-exports the language-section `Language` as the canonical one; the
// internet-section variant is available via the `./internet-data` subpath.

export type { CountryGuideObject } from "./country-guide-types.js";

export type { BankingData, Bank } from "./banking-data.js";
export type { CuisineData } from "./cuisine-data.js";
export type { CulturalEvents } from "./cultural-data.js";
export type { EducationSystem } from "./education-data.js";
export type { Employment } from "./employment-data.js";
export type { Etiquette } from "./etiquette-data.js";
export type { Internet } from "./internet-data.js";
export type { Language } from "./language-data.js";
export type { Marriage } from "./marriage-data.js";
export type { NewsMedia } from "./media-data.js";
export type { MeetupsData } from "./meetups-data.js";
export type { RealEstate } from "./real_estate-data.js";
export type { Transportation } from "./transportation-data.js";
export type { Weather } from "./weather-data.js";

export type { ContentLink, LegalNote } from "./generic-types.js";

// Runtime accessors: lazy-load a country's guide content JSON by ISO alpha-2 code.
export { getCountryGuide, getCountryGuidePath } from "./accessors.js";

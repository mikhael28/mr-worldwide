// Healthcare data + types.
//
// Two datasets:
//  - WHO statistical time-series (per-country JSON, lazy-loaded)      → stats-types + getCountryHealthcareStats
//  - narrative healthcare-system data (single JSON, whole-hash)       → systems-types + getAllHealthcareSystems
export * from "./stats-types.js";
export * from "./systems-types.js";
export {
  healthcare_systems,
  getAllHealthcareSystems,
  getCountryHealthcareSystem,
  getCountryHealthcareStats,
  getCountryHealthcareStatsPath,
} from "./accessors.js";

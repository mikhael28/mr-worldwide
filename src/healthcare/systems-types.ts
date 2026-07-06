// Narrative healthcare-system types.
//
// Describes how each country's healthcare system works for expats/retirees:
// system model, coverage rules, costs, quality metrics, private insurance.
// This is the shape the expatria-mastra `healthcare:update` workflow generates,
// and the shape rendered by the app's healthcare page (`country_healthcare_hash`).

// Enums for categorizing different aspects of healthcare systems
export enum HealthcareSystemModel {
  BISMARCK = "BISMARCK",
  BEVERIDGE = "BEVERIDGE",
  NATIONAL_HEALTH_INSURANCE = "NATIONAL_HEALTH_INSURANCE",
  PRIVATE = "PRIVATE",
  HYBRID = "HYBRID",
}

export enum CoverageLevel {
  NONE = "NONE",
  BASIC = "BASIC",
  COMPREHENSIVE = "COMPREHENSIVE",
  UNIVERSAL = "UNIVERSAL",
}

export enum WaitingPeriod {
  NONE = "NONE",
  SHORT = "SHORT", // < 3 months
  MEDIUM = "MEDIUM", // 3-6 months
  LONG = "LONG", // > 6 months
}

// Interface for describing costs of different healthcare services
export interface HealthcareCosts {
  primaryCareVisit: {
    publicSystem: number; // Average cost in USD
    privateSystem: number;
  };
  specialistVisit: {
    publicSystem: number;
    privateSystem: number;
  };
  hospitalStay: {
    publicSystem: number; // Per day
    privateSystem: number;
  };
  annualInsurancePremium: {
    public: number;
    privatePlans: {
      basic: number;
      comprehensive: number;
    };
  };
  prescriptionDrugs: {
    coverageLevel: CoverageLevel;
    averageOutOfPocketPercentage: number;
  };
}

// Interface for describing coverage rules for different groups
export interface CoverageRules {
  citizens: {
    coverageLevel: CoverageLevel;
    waitingPeriod: WaitingPeriod;
    restrictions?: string[];
  };
  permanentResidents: {
    coverageLevel: CoverageLevel;
    waitingPeriod: WaitingPeriod;
    restrictions?: string[];
  };
  temporaryResidents: {
    coverageLevel: CoverageLevel;
    waitingPeriod: WaitingPeriod;
    minimumVisaLength?: number; // in months
    restrictions?: string[];
  };
  tourists: {
    coverageLevel: CoverageLevel;
    waitingPeriod: WaitingPeriod;
    restrictions?: string[];
  };
}

// Main interface for country healthcare system data
export interface CountryHealthcareSystem {
  country: string;
  twoDigitCode: string;
  systemModel: HealthcareSystemModel;
  universalHealthcare: boolean;
  manuallyVerified: boolean;
  notes: string[];
  coverage: CoverageRules;
  costs: HealthcareCosts;
  qualityMetrics: {
    doctorsPerCapita: number; // per 1000 people
    hospitalBedsPerCapita: number; // per 1000 people
    averageWaitTimes: {
      primaryCare: number; // in days
      specialists: number;
      surgeries: number;
    };
    who_ranking?: number;
  };
  privateInsurance: {
    marketShare: number; // percentage of population with private insurance
    majorProviders: string[];
    requirementForExpats: boolean;
  };
  additionalInfo: {
    languageRequirements?: string[];
    majorHospitalCities: string[];
    specializedTreatmentAvailability?: string[];
  };
}

/** The full narrative healthcare-system dataset, keyed by ISO 3166-1 alpha-2 code. */
export interface HealthcareHash {
  [countryCode: string]: CountryHealthcareSystem;
}

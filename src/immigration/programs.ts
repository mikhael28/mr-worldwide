// Immigration program & documentation types.
//
// These describe the shape of the per-country immigration data
// (see the web app's `immigration_programs.json`, keyed by ISO country code).
// They are the contract the AI enrichment workflows in expatria-mastra target.

/** Canonical list of document identifiers a program may require. */
export const document_types = [
  "passport",
  "bank_statement",
  "birth_certificate",
  "medical_documents",
  "visa_application",
  "resume",
  "curriculum_vitae",
  "cover_letter",
  "criminal_background_check",
  "medical_clearance_check",
  "passport_photos",

  "proof_of_funds",
  "proof_of_insurance",
  "proof_of_local_insurance",
  "proof_of_accommodation",
  "proof_of_relationship",
  "proof_of_visa_sponsorship",
  "proof_of_employment",
  "proof_of_education",
  "proof_of_income",
  "proof_of_passive_income",
  "proof_of_language_proficiency",
  "proof_of_ties_to_home_country",
  "proof_of_marital_status",
  "proof_of_local_marital_status",
  "proof_of_dependents",
  "proof_of_travel_history",
  "proof_of_intended_purpose_of_visit",
  "proof_of_financial_status",
  "proof_of_residence",
  "proof_of_citizenship",
  "proof_of_legal_status",
  "proof_of_intended_place_of_stay",
  "proof_of_intended_employment",
  "proof_of_intended_study",
  "proof_of_intended_business",
  "proof_of_intended_research",
  "proof_of_intended_family_reunification",
  "proof_of_intended_medical_treatment",
  "proof_of_intended_transit",
  "proof_of_intended_travel",
  "proof_of_intended_volunteering",
  "proof_of_intended_tourism",
  "proof_of_intended_event",

  "proof_of_professional_certification",
  "proof_of_professional_license",
  "proof_of_professional_accomplishments",
  "proof_of_previous_employment",

  "spousal_birth_certificate",
  "proof_of_immigrant_country_medical_insurance",
  "biography",
  "university_transcript",
  // optional
  "optional_name_change_certificate",
  "optional_marriage_certificate",
  "optional_dependent_birth_certificate",

  "employer_business_certificate",
  "employer_shareholders_list",
  "employer_vat_certificate",
  "employer_proof_of_witholding_tax",
  "employer_proof_of_social_security_payment",
  "employer_proof_of_employment",
  "employer_annual_report",
  "employer_list_of_shareholders",
  "employer_supporting_financial_documents",
  "employer_business_plan",
  "proof_of_accelerator_admission",

  // company
  "company_list_of_shareholders",
  "company_annual_report",
  "company_supporting_financial_documents",
] as const;

/** A document identifier drawn from {@link document_types}. */
export type DocumentType = (typeof document_types)[number];

export interface InformationalLink {
  title: string;
  description?: string;
  url: string;
  iframe?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
  url?: string;
}

export interface CoreNationalDocument {
  id: string;
  title: string;
  url: string | undefined;
  description: string | undefined;
  iframe: boolean | undefined;
}

export interface ImmigrationProgram {
  id: string;
  verified: boolean;
  featured: boolean;
  review_comment: string | undefined;
  needs_review: boolean;
  program_name: string;
  program_summary?: string;
  program_link_iframe?: boolean | undefined;
  program_link: string | undefined;
  last_updated: string;
  type: string;
  // optional categories
  language_test?: boolean;
  length_of_stay?: string | undefined;
  years_until_permanent_residence?: number;
  years_until_citizenship?: number;
  // employment based things
  points_based?: boolean | undefined;
  points_calculator?: string | undefined;
  minimum_points?: number | undefined;

  // investment information
  income_requirement?: number;
  investment_requirement?: number;
  requirement_currency_in_usd?: boolean;
  visa_fee?: number;

  // this needs to be refactored into something else, like an array of strings
  notes?: string[];
  age_limit?: number;
  minimum_age?: number;
  required_core_national_documents?: string[];
  documents?: any[];
  core_documents?: any[];
}

export interface ImmigrationDocumentation {
  office: string;
  id: string;
  country: string;
  slug: string;
  core_national_documents: CoreNationalDocument[];
  faqs: FAQ[];
  informational_links: InformationalLink[];
  office_link: string;
  programs: ImmigrationProgram[];
  descent?: boolean;
  investment?: boolean;
  naturalization?: boolean;
  marriage?: boolean;
  recognizes_dual_nationality?: boolean;
  offshore_banking_reputation?: boolean;
}

/** The full immigration dataset, keyed by ISO 3166-1 alpha-2 country code. */
export type Immigration = {
  [countryCode: string]: ImmigrationDocumentation;
};

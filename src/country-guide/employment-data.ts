import { LegalNote } from "./generic-types";

interface WorkPermit {
  required: boolean;
  validity_period: string;
  application_process: string[];
  requirements: string[];
  processing_time: string;
  cost: string;
  renewal_process?: string[];
  linked_to_employer: boolean;
  legal_notes: LegalNote[];
}

interface VisaType {
  name: string;
  purpose: string;
  eligibility: string[];
  duration: string;
  extendable: boolean;
  extension_duration?: string;
  work_rights: string;
  can_lead_to_permanent_residency: boolean;
  legal_notes: LegalNote[];
}

interface TaxInformation {
  tax_residency_rules: string[];
  income_tax_rates: string;
  tax_year: string;
  filing_deadlines: string | string[];
  tax_treaties: string[];
  special_expat_provisions?: string[];
  double_taxation_agreements: string[];
  legal_notes: LegalNote[];
}

interface SocialSecurity {
  required_for_foreigners: boolean;
  benefits_available: string[];
  contribution_rates: string;
  exemptions?: string[];
  legal_notes: LegalNote[];
}

interface FreelanceWork {
  permitted: boolean;
  visa_requirements: string[];
  business_registration_required: boolean;
  registration_process?: string[];
  taxation: string;
  legal_notes: LegalNote[];
}

interface DigitalNomadProvisions {
  specific_visa_available: boolean;
  visa_name?: string;
  requirements?: string[];
  duration?: string;
  tax_implications?: string;
  legal_notes: LegalNote[];
}

interface EmploymentRights {
  minimum_wage: string;
  working_hours: string;
  overtime_regulations: string;
  paid_leave_entitlement: string;
  maternity_paternity_leave: string;
  termination_rules: string;
  legal_notes: LegalNote[];
}

interface BusinessStartup {
  foreigner_restrictions: string[];
  company_types: string[];
  minimum_capital_requirements: string;
  foreign_ownership_limits?: string;
  legal_notes: LegalNote[];
}

export interface Employment {
  country?: string;
  summary: string;
  foreigners_can_work: boolean;
  foreigners_can_work_without_restrictions: boolean;
  work_permit: WorkPermit;
  visa_types: VisaType[];
  tax_information: TaxInformation;
  social_security: SocialSecurity;
  freelance_work: FreelanceWork;
  digital_nomad_provisions: DigitalNomadProvisions;
  employment_rights: EmploymentRights;
  business_startup: BusinessStartup;
  legal_notes: LegalNote[];
}
export interface CountryEmploymentGuide {
  country: string;
  last_updated: string;
  employment: Employment;
}

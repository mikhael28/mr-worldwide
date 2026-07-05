import { LegalNote } from "./generic-types";

export interface Bank {
  name: string;
  international: boolean;
  english_support: boolean;
  website: string;
  expat_friendly_score: number; // 1-10 rating
  mobile_app_available: boolean;
  mobile_app_english: boolean;
  minimum_balance_requirements?: {
    savings: number;
    checking: number;
    currency: string;
  };
  account_types: string[];
  document_requirements: string[];
  branches_in_expat_areas: string[];
  services: {
    online_banking: boolean;
    international_transfers: boolean;
    multi_currency_accounts: boolean;
    atm_network_size: string; // "Small", "Medium", "Large"
    debit_card: boolean;
    credit_card_for_foreigners: boolean;
  };
  fees: {
    account_maintenance?: number;
    international_transfer_outgoing?: number;
    international_transfer_incoming?: number;
    atm_withdrawal_domestic?: number;
    atm_withdrawal_international?: number;
    currency: string;
  };
  locations: {
    headquarters: string;
    branch_locator_url?: string;
  };
  legal_notes: LegalNote[];
}

interface VisaRequirement {
  visa_type: string;
  eligible_for_accounts: string[];
  additional_documents: string[];
}

interface LanguageBarriers {
  english_widely_spoken_in_banks: boolean;
  translation_services_available: boolean;
  recommended_phrases: {
    phrase: string;
    translation: string;
    pronunciation?: string;
  }[];
}

interface TaxImplications {
  local_taxes_for_foreigners: boolean;
  tax_treaties: string[];
  reporting_requirements: string[];
}

export interface BankingData {
  country_code: string;
  country: string;
  summary: string;
  foreign_banks_allowed: boolean;
  foreign_currency_accounts_allowed: boolean;
  typical_opening_timeframe: string;
  online_account_opening_available: boolean;
  visa_requirements: VisaRequirement[];
  required_documents: string[];
  tax_implications: TaxImplications;
  language_barriers: LanguageBarriers;
  banking_culture_notes: string[];
  legal_notes: LegalNote[];
  banks: Bank[];
}

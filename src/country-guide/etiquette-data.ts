import { LegalNote } from "./generic-types";

interface SocialCustom {
  context: string;
  practices: string[];
  importance_level: "Essential" | "Important" | "Good to know" | string;
  regional_variations?: {
    region: string;
    variation: string;
  }[];
}

interface TabooOrOffense {
  description: string;
  severity: "Mild" | "Moderate" | "Severe" | string;
  context: string;
  recommendation: string;
}

interface BusinessEtiquette {
  meeting_customs: string[];
  gift_giving: string[];
  negotiation_style: string[];
  business_card_etiquette: string[];
  dress_code: string;
}

interface DiningEtiquette {
  table_manners: string[];
  common_dishes: string[];
  dining_customs: string[];
  tipping_practices: string;
}

interface VerbalCommunication {
  common_phrases: {
    phrase: string;
    pronunciation: string;
    meaning: string;
    context: string;
  }[];
  honorifics: string[];
  tone_and_volume: string;
  taboo_topics: string[];
}

interface NonverbalCommunication {
  gestures: {
    description: string;
    meaning: string;
    appropriate_use: string;
    avoid?: boolean;
  }[];
  personal_space: string;
  touching: string;
  eye_contact: string;
}

interface ReligiousPractices {
  major_religions: string[];
  common_practices: string[];
  holy_sites_etiquette: string[];
  religious_holidays: {
    name: string;
    date_or_period: string;
    significance: string;
    public_observances: string;
  }[];
}

interface DressCode {
  everyday: string;
  business: string;
  religious_sites: string;
  beaches_and_tourist_areas: string;
  regional_variations?: {
    region: string;
    specific_guidance: string;
  }[];
}

export interface Etiquette {
  country: string;
  summary: string;
  social_customs: SocialCustom[];
  taboos_and_offenses: TabooOrOffense[];
  business_etiquette: BusinessEtiquette;
  dining_etiquette: DiningEtiquette;
  verbal_communication: VerbalCommunication;
  nonverbal_communication: NonverbalCommunication;
  religious_practices: ReligiousPractices;
  dress_code: DressCode;
  tipping_culture: string;
  gift_giving: string[];
  public_behavior: string[];
  home_visit_customs: string[];
  regional_differences?: {
    region: string;
    notable_differences: string[];
  }[];
  legal_notes: LegalNote[];
}

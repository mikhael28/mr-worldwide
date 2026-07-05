import { ContentLink, LegalNote } from "./generic-types";

export interface Platform {
  name: string;
  type: "online" | "offline" | "hybrid" | string;
  description: string;
  url?: string;
  popularity_score?: number;
  language_requirements?: string[];
  typical_demographics?: string;
  cost?: string;
}

export interface RegularEvent {
  name: string;
  frequency: string;
  description: string;
  typical_attendance: string;
  links?: ContentLink[];
  platforms?: string[];
  neighborhoods?: string[];
  entry_requirements?: string;
  cost_range?: string;
}

export interface Community {
  name: string;
  focus: string[];
  size: string;
  established: string;
  description: string;
  membership_requirements?: string;
  typical_activities?: string[];
  links: ContentLink[];
  platforms?: string[];
  language_requirements?: string[];
}

export interface KeyOrganization {
  name: string;
  type: string;
  description: string;
  links?: ContentLink[];
}

export interface IndustryNetwork {
  name: string;
  industry: string;
  description: string;
  key_organizations: KeyOrganization[];
  regular_events?: RegularEvent[];
  employment_opportunities?: boolean;
  entry_difficulty?: string;
}

export interface SocialNorms {
  key_differences: string[];
  etiquette_tips: string[];
  common_misconceptions: string[];
  friendship_formation: string;
  business_networking: string;
}

export interface LocationInfo {
  city: string;
  description: string;
  popular_areas: string[];
  expat_density: string;
  safety_considerations?: string;
  transportation_tips?: string;
}

export interface LanguageExchange {
  description: string;
  options: string[];
  platforms: string[];
}

export interface SpecializedGroup {
  communities: Community[];
  activities: string[];
  considerations: string[];
}

export interface MeetupsData {
  summary: string;
  legal_notes: LegalNote[];
  popular_digital_platforms: Platform[];
  popular_physical_venues: Platform[];
  regular_events: RegularEvent[];
  expat_communities: Community[];
  local_communities: Community[];
  industry_networks: IndustryNetwork[];
  social_cultural_context: SocialNorms;
  city_specific_info: LocationInfo[];
  seasonal_considerations?: string[];
  language_exchange_opportunities?: LanguageExchange;
  retirement_specific?: SpecializedGroup;
  family_friendly?: SpecializedGroup;
}

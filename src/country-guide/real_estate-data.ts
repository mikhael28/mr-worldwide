import { ContentLink, LegalNote } from "./generic-types";

interface Location {
  name: string;
  description: string;
  average_price_per_sqm: number;
  currency: string;
  popular_with_expats: boolean;
  safety_rating: number; // 1-10
  amenities: string[];
  proximity_to_services: {
    hospitals: boolean;
    international_schools: boolean;
    shopping_centers: boolean;
    public_transportation: boolean;
  };
}

interface PropertyType {
  type: string; // e.g., "Condo", "Villa", "House"
  typical_size_range: string;
  average_price_range: string;
  notes: string[];
  suitable_for: string[];
  restrictions_for_foreigners: string[];
}

interface VisaRequirement {
  visa_type: string;
  duration: string;
  requirements: string[];
  allows_property_purchase: boolean;
  allows_work: boolean;
  renewable: boolean;
  notes: string[];
}

interface TaxInfo {
  property_tax_rate: number;
  capital_gains_tax: number;
  rental_income_tax: number;
  stamp_duty: number;
  inheritance_tax: number;
  notes: string[];
}

export interface RealEstatePartner {
  name: string;
  website: string;
  contact: string;
  email: string;
  phone: string;
  legal_notes: LegalNote[];
  image_url: string;
  specializes_in: string[];
  languages_spoken: string[];
  years_in_business: number;
  client_reviews: {
    rating: number;
    count: number;
  };
}

export interface RealEstate {
  country: string;
  summary: string;
  foreigners_can_buy_land: boolean;
  foreigners_can_buy_property: boolean;
  foreigners_can_rent_out_property: boolean;
  foreign_corporations_can_buy_land: boolean;
  foreign_corporations_can_buy_property: boolean;
  leasehold_options: {
    available: boolean;
    typical_terms: string[];
    renewal_options: string[];
    notes: string[];
  };
  legal_notes: LegalNote[];
  property_types: PropertyType[];
  popular_locations: Location[];
  purchase_process: {
    steps: string[];
    typical_timeframe: string;
    required_documents: string[];
    closing_costs: {
      description: string;
      approximate_percentage: number;
    }[];
  };
  financing_options: {
    foreign_mortgages_available: boolean;
    typical_down_payment: string;
    interest_rates: string;
    term_lengths: string[];
    notes: string[];
  };
  visa_requirements: VisaRequirement[];
  tax_information: TaxInfo;
  real_estate_partners: RealEstatePartner[];
  currency: string;
  language_barriers: {
    level: "high" | "medium" | "low" | string;
    common_challenges: string[];
    tips: string[];
  };
  additional_resources: ContentLink[];
}

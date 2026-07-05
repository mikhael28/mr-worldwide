import { ContentLink, LegalNote } from "./generic-types";

export interface SeasonalInfo {
  name: string;
  months: string[];
  temperature: {
    average_high_celsius: number;
    average_low_celsius: number;
    average_high_fahrenheit: number;
    average_low_fahrenheit: number;
  };
  precipitation: {
    average_mm: number;
    rainy_days: number;
  };
  humidity: {
    average_percent: number;
    morning_percent: number;
    evening_percent: number;
  };
  description: string;
  expat_considerations: string[];
}

interface AirQualityInfo {
  annual_average_aqi: number;
  seasonal_variations: {
    season: string;
    average_aqi: number;
    primary_pollutants: string[];
  }[];
  health_impacts: string[];
  best_regions: string[];
  worst_regions: string[];
}

interface NaturalDisasterInfo {
  type: string;
  frequency: string;
  risk_level: "Low" | "Moderate" | "High" | "Extreme" | string;
  affected_regions: string[];
  typical_season: string[];
  preparation_tips: string[];
  emergency_resources: ContentLink[];
}

interface RegionalVariation {
  region: string;
  cities: string[];
  climate_type: string;
  description: string;
  expat_popularity: number; // 1-10 scale
  notable_differences: string[];
}

export interface Weather {
  summary: string;
  climate_classification: string;
  seasons: SeasonalInfo[];
  air_quality: AirQualityInfo;
  humidity_overview: string;
  natural_disasters: NaturalDisasterInfo[];
  regional_variations: RegionalVariation[];
  best_times_to_visit: string[];
  best_regions_for_expats: {
    preference: string;
    regions: string[];
    why: string;
  }[];
  clothing_recommendations: {
    season: string;
    essentials: string[];
    optional: string[];
  }[];
  health_considerations: string[];
  legal_notes: LegalNote[];
}

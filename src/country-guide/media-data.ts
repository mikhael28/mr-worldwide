import { ContentLink, LegalNote } from "./generic-types";

export interface MediaOutlet {
  name: string;
  type: "newspaper" | "television" | "radio" | "online" | "magazine" | string;
  language: string[];
  website: string;
  description: string;
  coverage: "national" | "regional" | "local" | "international" | string;
  ownership: string;
  political_leaning?:
    | "left"
    | "center-left"
    | "center"
    | "center-right"
    | "right"
    | "neutral"
    | "state-owned"
    | string;
  subscription_info?: {
    has_paywall: boolean;
    price_info?: string;
    foreign_subscription_available?: boolean;
  };
  expat_relevance: number; // Scale 1-10 of how relevant this outlet is for expats
  available_platforms?: string[]; // Apps, print delivery, etc.
  english_section?: boolean;
}

interface LocalMediaByRegion {
  region_name: string;
  description: string;
  local_outlets: MediaOutlet[];
}

export interface NewsMedia {
  summary: string;
  media_landscape_overview: string;
  press_freedom_info: {
    rating: string;
    description: string;
    source: string;
  };
  major_national_outlets: MediaOutlet[];
  english_language_outlets: MediaOutlet[];
  local_media_by_region: LocalMediaByRegion[];
  expat_focused_media: MediaOutlet[];
  digital_news_platforms: {
    social_media_news_sources: MediaOutlet[];
    news_aggregators: MediaOutlet[];
    expat_forums: ContentLink[];
  };
  media_consumption_tips: string[];
  legal_notes: LegalNote[];
}

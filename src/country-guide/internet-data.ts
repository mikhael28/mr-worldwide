import { ContentLink, LegalNote } from "./generic-types";

export interface MediaItem {
  url: string;
  type: "image" | "video" | string;
  caption?: string;
  alt?: string;
}

export interface Language {
  name: string;
  code: string;
  support_level: "full" | "partial" | "auto-translation" | "community" | string;
  notes?: string;
}

export interface AppWebsite {
  name: string;
  type: "app" | "website" | "both" | string;
  description: string;
  languages: Language[];
  platforms?: string[];
  pricing_model: "free" | "freemium" | "paid" | "subscription" | string;
  pricing_details?: string;
  popularity_score: number;
  user_base_description: string;
  local_alternatives?: AppWebsite[];
  international_alternatives?: AppWebsite[];
  links: {
    website?: string;
    app_store?: string;
    play_store?: string;
    other?: ContentLink[];
  };
  media?: MediaItem[];
  legal_considerations?: string[];
}

interface Category {
  name: string;
  description: string;
  apps_websites: AppWebsite[];
}

export interface Internet {
  country: string;
  summary: string;
  introduction: string;
  categories: Category[];
  digital_landscape: {
    internet_penetration: string;
    mobile_usage: string;
    popular_devices: string[];
    connectivity_notes: string[];
  };
  legal_notes: LegalNote[];
  cultural_notes: string[];
  recent_trends: string[];
  expert_recommendations: string[];
}

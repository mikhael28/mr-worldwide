import { LegalNote } from "./generic-types";

export interface Event {
  name: string;
  local_name?: string;
  description: string;
  date: {
    fixed_date?: string | null;
    lunar_date?: string | null;
    date_description: string;
  };
  is_public_holiday: boolean;
  duration_days: number;
  significance: string;
  typical_activities: string[];
  locations: {
    nationwide: boolean;
    specific_regions?: string[];
    main_celebration_locations?: string[];
  };
  expat_participation: {
    level: "observer" | "partial" | "full" | string;
    considerations: string[];
  };
  images?: string[];
}

export interface CulturalEvents {
  country: string;
  summary: string;
  calendar_system: {
    primary: string;
    secondary?: string | null;
    offset?: number;
  };
  public_holidays: Event[];
  major_festivals: Event[];
  regional_celebrations: Event[];
  religious_observances: Event[];
  legal_notes: LegalNote[];
}

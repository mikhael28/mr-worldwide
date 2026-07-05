export interface ContentLink {
  label?: string;
  url: string;
  title?: string;
  description?: string;
}

export interface LegalNote {
  note?: string;
  source?: string;
  title?: string;
  content?: string[];
  links?: ContentLink[];
  sub_content?: LegalNote[];
  importance?: "critical" | "important" | "informational" | string; // Helps prioritize information
  last_updated?: string; // Date of last verification
}

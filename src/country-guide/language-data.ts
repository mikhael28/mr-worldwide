import { ContentLink, LegalNote } from "./generic-types";

export type LanguageDifficulty =
  | "Very Easy"
  | "Easy"
  | "Moderate"
  | "Difficult"
  | "Very Difficult"
  | string;

interface Dialect {
  name: string;
  regions: string[];
  speakers: string;
  description: string;
}

interface LearningResource {
  type: "App" | "Website" | "Book" | "Course" | "Community" | "Other" | string;
  name: string;
  description: string;
  link?: ContentLink;
  cost?: string;
  bestFor?: string[];
}

export interface Language {
  summary: string;
  official: boolean;
  name: {
    english: string;
    native: string;
    nativeScript?: string;
  };
  iso639Code: string;
  scriptType: string;
  writingDirection: "LTR" | "RTL" | string;
  difficulty: LanguageDifficulty;
  difficultyReasoning: string[];
  percentageOfSpeakers: number;
  useInBusiness: string;
  useInTourism: string;
  keyPhrases: {
    phrase: string;
    pronunciation: string;
    meaning: string;
  }[];
  majorDialects: Dialect[];
  otherSpokenLanguages: {
    name: string;
    percentage: number;
    regions?: string[];
    usefulnessForExpats: string;
  }[];
  learningResources: LearningResource[];
  legal_notes: LegalNote[];
}

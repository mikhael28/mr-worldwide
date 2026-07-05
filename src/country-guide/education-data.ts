import { LegalNote } from "./generic-types";

export interface SchoolType {
  name: string;
  description: string;
  curriculum: string[];
  language_of_instruction: string[];
  age_range: string;
  fees_range: string;
  admission_requirements: string[];
  availability: string;
  notable_examples?: string[];
}

export interface HigherEducation {
  university_types: {
    name: string;
    description: string;
    notable_examples?: string[];
  }[];
  international_programs: string[];
  admission_requirements: string[];
  visa_information: string;
  scholarship_opportunities?: string[];
}

export interface SchoolCalendar {
  academic_year: string;
  terms: string[];
  major_holidays: string[];
}

export interface CurriculumOverview {
  national_curriculum: string;
  international_curricula: string[];
  language_requirements: string;
  examination_systems: string[];
}

export interface SpecialEducation {
  services_available: string[];
  schools: string[];
  legal_rights: string;
}

export interface EducationSystem {
  summary: string;
  structure: {
    levels: string[];
    compulsory_education: string;
    progression_path: string;
  };
  school_types: SchoolType[];
  curriculum: CurriculumOverview;
  calendar: SchoolCalendar;
  higher_education: HigherEducation;
  special_education: SpecialEducation;
  language_considerations: string[];
  registration_process: string[];
  costs_and_funding: {
    tuition_ranges: string[];
    additional_costs: string[];
    financial_aid_options?: string[];
  };
  accreditation_information: string[];
  legal_notes: LegalNote[];
}

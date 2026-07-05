import { LegalNote } from "./generic-types";

export type DocumentRequirement = {
  name: string;
  description: string;
  for_foreigner: boolean;
  for_thai: boolean;
  authentication_needed: boolean;
  translation_needed: boolean;
  expiration_period?: string;
};

export type ProcessStep = {
  name: string;
  description: string;
  estimated_time: string;
  estimated_cost?: string;
  location: string;
  documents_needed: string[];
};

type MarriageProcess = {
  steps: ProcessStep[];
  total_estimated_time: string;
  total_estimated_cost: string;
};

export type Marriage = {
  summary: string;
  legal_notes: LegalNote[];
  can_naturalize: boolean;
  naturalization_period?: string;
  naturalization_requirements?: string[];
  dual_citizenship_allowed: boolean;
  recognition_abroad: string;
  required_documents: DocumentRequirement[];
  marriage_registration_process: MarriageProcess;
  religious_vs_civil: {
    civil_required: boolean;
    recognized_religious_ceremonies: string[];
    notes: string;
  };
  prenuptial_agreement: {
    available: boolean;
    requirements: string[];
    notes: string;
  };
  property_rights: {
    joint_property: string;
    separate_property: string;
    inheritance: string;
  };
  visa_implications: {
    marriage_visa_available: boolean;
    visa_type: string;
    duration: string;
    extension_options: string[];
    work_permission: boolean;
    requirements: string[];
  };
  divorce_information: {
    process: string;
    grounds: string[];
    property_division: string;
    child_custody: string;
  };
};

import { ContentLink, LegalNote } from "./generic-types";

interface PublicTransportSystem {
  name: string;
  type: "train" | "metro" | "bus" | "boat" | "tram" | "other" | string;
  coverage: string[];
  operatingHours: string;
  paymentOptions: string[];
  fareEstimates: {
    basic: string;
    premium?: string;
    daily?: string;
    monthly?: string;
  };
  accessibility: string;
  apps: ContentLink[];
  websiteLinks: ContentLink[];
  tips: string[];
}

interface RideHailingService {
  name: string;
  availability: string[];
  paymentOptions: string[];
  averageCost: string;
  apps: ContentLink[];
  requirementsForUse: string[];
  tips: string[];
}

interface DrivingInfo {
  drivingSide: "left" | "right";
  licenseRequirements: {
    tourists: string[];
    residents: string[];
    internationalPermit: boolean;
  };
  roadConditions: string;
  trafficLevels: string;
  parkingAvailability: string;
  fuelCost: string;
  rentalOptions: {
    companies: string[];
    averageCosts: string;
    insuranceRequirements: string;
  };
  tips: string[];
}

interface IntercityTravel {
  options: {
    type: string;
    routes: string[];
    bookingOptions: ContentLink[];
    averageCost: string;
    comfort: string;
    duration: string;
  }[];
  tips: string[];
}

export interface Transportation {
  country: string;
  summary: string;
  majorCities: {
    name: string;
    transportationQuality: string;
    uniqueFeatures?: string[];
  }[];
  publicTransportation: PublicTransportSystem[];
  rideHailingServices: RideHailingService[];
  drivingInfo: DrivingInfo;
  intercityTravel: IntercityTravel;
  forExpats: {
    recommendedOptions: string[];
    costEfficiency: string;
    safetyTips: string[];
    accessibilityNotes: string;
  };
  seasonalConsiderations: string[];
  legal_notes: LegalNote[];
}

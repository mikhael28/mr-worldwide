import { BankingData } from "./banking-data";
import { CuisineData } from "./cuisine-data";
import { CulturalEvents } from "./cultural-data";
import { EducationSystem } from "./education-data";
import { Employment } from "./employment-data";
import { Etiquette } from "./etiquette-data";
import { Internet } from "./internet-data";
import { Language } from "./language-data";
import { Marriage } from "./marriage-data";
import { NewsMedia } from "./media-data";
import { MeetupsData } from "./meetups-data";
import { RealEstate } from "./real_estate-data";
import { Transportation } from "./transportation-data";
import { Weather } from "./weather-data";

export interface CountryGuideObject {
  country_code: string;
  country: string;
  banking: BankingData;
  cuisine: CuisineData;
  cultural: CulturalEvents;
  education: EducationSystem;
  employment: Employment;
  etiquette: Etiquette;
  internet: Internet;
  language: Language;
  marriage: Marriage;
  media: NewsMedia;
  meetups: MeetupsData;
  real_estate: RealEstate;
  transportation: Transportation;
  weather: Weather;
}

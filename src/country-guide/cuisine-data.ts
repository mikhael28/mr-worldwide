export interface RegionalCuisine {
  region: string;
  description: string;
  signature_dishes: Array<{
    name: string;
    description: string;
    typical_price_range: string;
    spice_level?: string;
    dietary_notes?: string[];
    image_url?: string;
  }>;
}

export interface DietaryConsideration {
  type: string;
  description: string;
  common_options: string[];
  challenges: string[];
  tips: string[];
}

export interface FoodSafety {
  general_tips: string[];
  street_food_guidance: string[];
  water_safety: string;
  common_issues: string[];
  emergency_contacts?: {
    hospitals: string[];
    poison_control?: string;
  };
}

export interface ForeignFood {
  cuisine_type: string;
  availability: string;
  price_comparison: string;
  notable_restaurants?: Array<{
    name: string;
    location: string;
    price_range: string;
    description?: string;
  }>;
}

export interface LocalMarket {
  name: string;
  location: string;
  specialty?: string;
  operating_hours?: string;
}

export interface GroceryShopping {
  supermarket_chains: string[];
  local_markets: LocalMarket[];
  imported_goods_availability: string;
  cost_comparison: string;
  online_options?: string[];
}

export interface DiningEtiquette {
  customs: string[];
  tipping_practices: string;
  table_manners: string[];
  cultural_notes: string[];
}

export interface SeasonalSpecialty {
  season: string;
  foods: string[];
}

export interface CookingClass {
  name: string;
  location: string;
  focus: string;
  price_range: string;
  languages_offered: string[];
}

interface CostOfLiving {
  budget_meal: string;
  mid_range_meal: string;
  high_end_meal: string;
  grocery_comparison: string;
}

export interface CuisineData {
  summary: string;
  cost_of_living: CostOfLiving;
  regional_cuisines: RegionalCuisine[];
  staple_ingredients: string[];
  common_cooking_methods: string[];
  dietary_considerations: DietaryConsideration[];
  food_safety: FoodSafety;
  foreign_food_availability: ForeignFood[];
  grocery_shopping: GroceryShopping;
  dining_etiquette: DiningEtiquette;
  seasonal_specialties?: SeasonalSpecialty[];
  cooking_classes?: CookingClass[];
  food_delivery_services?: string[];
}

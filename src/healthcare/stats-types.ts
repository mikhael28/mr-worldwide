// Type for individual country data combining health statistics and expenditure data
export type CountryHealthcareData = {
  // Country identifier
  country: string;
  
  // Optional fields as specified
  ilo_2014?: ILO;
  out_of_pocket_ppp?: YearlyData;
  domestic_private_health_expenditure_ppp?: YearlyData;
  uhc_service_coverage_index?: YearlyData;
  
  // WHO health statistics (using existing CountryHealthData interface)
  who_health_statistics?: CountryHealthData;
  who_health_expenditures?: CountryHealthExpenditureData;
};

// Main interface for the entire healthcare dataset
export interface HealthcareDataAll {
  [countryCode: string]: CountryHealthcareData;
}

// Type for accessing specific healthcare metrics
export type HealthcareMetric = keyof CountryHealthcareData;

// Type guard to check if a key is a valid healthcare metric
export function isHealthcareMetric(key: string): key is HealthcareMetric {
  return key in ({} as CountryHealthcareData);
}

// Base data structure for health metrics
export interface HealthMetric {
  value: number;
  year: number;
  comments: string | null;
}

export interface ILO {
  value: number;
  year: number;
}

// Country health data interface
export interface CountryHealthData {
  // Required keys (present in all countries)
  tuberculosis_incidence_100k: HealthMetric;
  // Optional keys (missing in some countries)
  antibiotic_percentage_aware?: HealthMetric; // Present in 28.1% of countries
  average_core_capacity_scores?: HealthMetric; // Present in 98.0% of countries
  coverage_percentage_alcohol_use_disorder?: HealthMetric; // Present in 8.4% of countries
  coverage_percentage_drug_disorder_treatment?: HealthMetric; // Present in 8.4% of countries
  dentists_per_10000?: HealthMetric; // Present in 96.6% of countries
  doctors_per_10000?: HealthMetric; // Present in 97.5% of countries
  dtp_immunization_rates?: HealthMetric; // Present in 99.5% of countries
  ecoli_third_generation_percentage?: HealthMetric; // Present in 37.9% of countries
  gge_percentage?: HealthMetric; // Present in 96.6% of countries
  hepatitis_b_antigen_prevalence?: HealthMetric; // Present in 99.0% of countries
  hpv_vaccine_15_year_girls_percentage?: HealthMetric; // Present in 59.6% of countries
  hypertension_percentage?: HealthMetric; // Present in 99.0% of countries
  malaria_incidence_per_1000?: HealthMetric; // Present in 56.2% of countries
  maternal_mortality_ratio_per_1000?: HealthMetric; // Present in 94.6% of countries
  measles_vaccination_rate?: HealthMetric; // Present in 95.6% of countries
  mortality_rate_WASH_100k?: HealthMetric; // Present in 93.6% of countries
  mortality_rate_homicide_100k?: HealthMetric; // Present in 94.6% of countries
  mortality_rate_unintentional_poisoning_100k?: HealthMetric; // Present in 94.6% of countries
  neonatal_mortality_rate_1000?: HealthMetric; // Present in 99.5% of countries
  new_hiv_infections_rate_1000_uninfected?: HealthMetric; // Present in 66.5% of countries
  number_polio_cases?: HealthMetric; // Present in 99.0% of countries
  nurse_per_10000?: HealthMetric; // Present in 99.5% of countries
  obesity_rate?: HealthMetric; // Present in 99.0% of countries
  percentage_antibiotic_resistant_staph?: HealthMetric; // Present in 38.4% of countries
  pharmacists_per_10000?: HealthMetric; // Present in 92.1% of countries
  pmi_fine_particulate_matter?: HealthMetric; // Present in 98.5% of countries
  pneumococcal_conjugate_3rd_dose_1_year_olds?: HealthMetric; // Present in 79.8% of countries
  pollution_mortality?: HealthMetric; // Present in 93.6% of countries
  population_percentage_sanitation_service?: HealthMetric; // Present in 65.0% of countries
  population_with_household_expenditures_on_health_1000?: HealthMetric; // Present in 66.5% of countries
  population_with_household_expenditures_on_health_2500?: HealthMetric; // Present in 65.5% of countries
  prevalance_wasting_children_under_5?: HealthMetric; // Present in 63.1% of countries
  prevalence_of_anaemia_in_women_of_reproductive_age_15_49?: HealthMetric; // Present in 98.0% of countries
  prevalence_of_obesity_in_children_and_adolescents_5_19?: HealthMetric; // Present in 99.0% of countries
  prevalence_of_underweight_in_children_under_5?: HealthMetric; // Present in 81.8% of countries
  prevalence_stunting_children_under_5?: HealthMetric; // Present in 81.3% of countries
  probability_death_disease?: HealthMetric; // Present in 94.6% of countries
  proportion_health_facilities_essential_affordable?: HealthMetric; // Present in 8.4% of countries
  proportion_of_births_attended_by_skilled_health_personnel?: HealthMetric; // Present in 88.7% of countries
  proportion_of_ever_partnered_women_and_girls_aged_15_49_subjected_to_physical_and_sexual_violence?: HealthMetric; // Present in 80.3% of countries
  proportion_of_ever_partnered_women_and_girls_aged_15_49_subjected_to_physical_and_sexual_violence_lifetime?: HealthMetric; // Present in 77.8% of countries
  proportion_of_population_using_safely_managed_drinking_water_services?: HealthMetric; // Present in 62.1% of countries
  proportion_of_population_with_primary_reliance_on_clean_fuels_and_technology?: HealthMetric; // Present in 98.0% of countries
  proportion_population_access_hand_washing?: HealthMetric; // Present in 42.9% of countries
  proportion_safely_treated_wastewater_flows?: HealthMetric; // Present in 67.5% of countries
  proportion_women_reproductive_medicine?: HealthMetric; // Present in 55.2% of countries
  reported_number_people_requiring_interventions_against_ntds?: HealthMetric; // Present in 99.0% of countries
  road_traffic_mortality_rate_100k?: HealthMetric; // Present in 99.5% of countries
  suicide_mortality_rate_100k?: HealthMetric; // Present in 94.6% of countries
  tobacco_usage_rate?: HealthMetric; // Present in 84.7% of countries
  total_alcohol_per_capita_15_years_consumption?: HealthMetric; // Present in 96.6% of countries
  total_net_official_development_assistance?: HealthMetric; // Present in 69.5% of countries
  uhc_service_coverage_index?: HealthMetric; // Present in 99.0% of countries
  under_five_mortality_per_1000_births?: HealthMetric; // Present in 99.5% of countries
  water_development_assistance_millions?: HealthMetric; // Present in 70.0% of countries
}

// Root WHO health data structure
export interface WHOHealthData {
  [countryCode: string]: CountryHealthData;
}

let key_names = {
  "che_percentage_gdp": "Current Health Expenditure (CHE) as % Gross Domestic Product (GDP)",
  "che_per_capita_usd": "Current Health Expenditure (CHE) per Capita in US$",
  "hk_percentage_gdp": "Health Capital Expenditure (HK) % Gross Domestic Product (GDP)",
  "che_domestic_public_percentage_gdp": "Capital Health Expenditure (Domestic Public) as % Gross Domestic Product (GDP)",
  "current_health_expenditure": "Current Health Expenditure (CHE)",
  "gghe_d": "Domestic General Government Health Expenditure (GGHE-D)",
  "pvt_d": "Domestic Private Health Expenditure (PVT-D)",
  "ext": "External Health Expenditure (EXT)",
  "dom_percentage_che": "Domestic Health Expenditure (DOM) as % of Current Health Expenditure (CHE)",
  "gghe_d_percentage_che": "Domestic General Government Health Expenditure (GGHE-D) as % Current Health Expenditure (CHE)",
  "pvt_d_percentage_che": "Domestic Private Health Expenditure (PVT-D) as % Current Health Expenditure (CHE)",
  "oops_percentage_che": "Out-of-pocket (OOPS) as % of Current Health Expenditure (CHE)",
  "voluntary_prepayments_percentage_che": "Voluntary Prepayments as % of Current Health Expenditure (CHE)",
  "ext_percentage_che": "External Health Expenditure (EXT) as % of Current Health Expenditure (CHE)",
  "gghe_d_percentage_gge": "Domestic General Government Health Expenditure (GGHE-D) as % General Government Expenditure (GGE)",
  "gghe_d_per_capita_usd": "Domestic General Government Health Expenditure (GGHE-D) per Capita in US$",
  "pvt_d_per_capita_usd": "Domestic Private Health Expenditure (PVT-D) per Capita in US$",
  "oops_per_capita_usd": "Out-of-Pocket Expenditure (OOPS) per Capita in US$",
  "ext_per_capita_usd": "External Health Expenditure (EXT) per Capita in US$",
  "tran_percentage_shi": "Government Subsidy to Social Health Insurance (TRAN) as % of Social Health Insurance (SHI)",
  "shi_se_percentage_shi": "Self-Employed Contributions to Social Health Insurance (SHI-SE) as % of Social Health Insurance (SHI)",
  "cfa_percentage_che": "Compulsory Financing Arrangements (CFA) as % of Current Health Expenditure (CHE)",
  "gfa_percentage_che": "Government Financing Arrangements (GFA) as % of Currrent Health Expenditure (CHE)",
  "chi_percentage_che": "Compulsory Health Insurance (CHI) as % of Current Health Expenditure (CHE)",
  "shi_percentage_che": "Social Health Insurance (SHI) as % of Current Health Expenditure (CHE)",
  "chi_pvt_percentage_che": "Compulsory Private Health Insurance (CHI-PVT) as % of Current Health Expenditure (CHE)",
  "vfa_percentage_che": "Voluntary Financing Arrangements (VFA) as % of Current Health Expenditure (CHE)",
  "vhi_percentage_che": "Voluntary Health Insurance (VHI) as % of Current Health Expenditure (CHE)",
  "row_percentage_che": "Rest of the World (RoW) as % of Current Health Expenditure (CHE)",
  "phc_expenditure_per_capita_usd": "Primary Health Care (PHC) Expenditure per Capita in US$",
  "phc_expenditure_percentage_che": "Primary Health Care (PHC) Expenditure as % Current Health Expenditure (CHE)",
  "expenditure_immunization_percentage_che": "Expenditure on Immunization Programmes as % Current Health Expenditure (CHE)",
  "expenditure_infectious_parasitic_percentage_che": "Expenditure on Infectious and Parasitic Diseases as % of Current Health Expenditure (CHE)",
  "expenditure_std_percentage_che": "Expenditure on HIV/AIDS and Sexually Transmitted Diseases (STDs) as % of Current Health Expenditure (CHE)",
  "expenditure_tb_percentage_che": "Expenditure on Tuberculosis (TB) as % of Current Health Expenditure (CHE)",
  "expenditure_malaria_percentage_che": "Expenditure on Malaria as % of Current Health Expenditure (CHE)",
  "expenditure_ntd_percentage_che": "Expenditure on Neglected Tropical Diseases (NTDs) as % of Current Health Expenditure (CHE)",
  "expenditure_reproductive_health_percentage_che": "Expenditure on Reproductive Health as % of Current Health Expenditure (CHE)",
  "expenditure_maternal_conditions_percentage_che": "Expenditure on Maternal Conditions as % of Current Health Expenditure (CHE)",
  "expenditure_perinatal_conditions_percentage_che": "Expenditure on Perinatal Conditions as % of Current Health Expenditure (CHE)",
  "expenditure_nutrition_percentage_che": "Expenditure on Nutritional Deficiencies as % of Current Health Expenditure (CHE)",
  "expenditure_ncd_percentage_che": "Expenditure on Noncommunicable Diseases (NCDs) as % of Current Health Expenditure (CHE)",
  "expenditures_injuries_percentage_che": "Expenditure on Injuries as % of Current Health Expenditure (CHE)",
  "expenditure_other_percentage_che": "Expenditure on other and unspecified diseases/conditions (n.e.c.) as % of Current Health Expenditure (CHE)",
  "expenditure_covid_percentage_che": "Expenditure on COVID as % Current Health Expenditure (CHE)",
  "expenditure_covid_per_capita_usd": "Expenditure on COVID-19 per Capita in US$",
  "covid_spending_percentage_gghe_d": "Domestic General Government Expenditure on COVID-19 as % of Domestic General Government Expenditure on Health (GGHE-D)",
  "gge_percentage_gdp": "General Government Expenditure (GGE) as % Gross Domestic Product (GDP)",
  "gge_d_percentage_gdp": "Domestic General Government Expenditure (GGHE-D) as % Gross Domestic Product (GDP)",
  "gdp_per_capita_usd": "Gross Domestic Product (GDP) per Capita in US$",
  "che_by_revenues_health_care_financing_schemes": "Current health expenditure by revenues of health care financing schemes",
  "BREAK": "FROM PERCENTAGES",
  "tranfers_from_government_revenues": "Transfers from government revenues",
  "internal_transfers_and_grants": "Internal transfers and grants",
  "transfers_by_government_on_behalf_of_specific_groups": "Transfers by government on behalf of specific groups",
  
  "subsidies": "Subsidies",
  "other_transfers_from_government_domestic_revenue": "Other transfers from government domestic revenue",
  "transfers_distributed_by_government_from_foreign_origin": "Transfers distributed by government from foreign origin",
  "social_insurance_contributions": "Social insurance contributions",
  "social_insurance_contributions_from_employees": "Social insurance contributions from employees",
  "social_insurance_contributions_from_employers": "Social insurance contributions from employers",
  "social_insurance_contributions_from_self_employed": "Social insurance contributions from self-employed",
  "other_social_insurance_contributions": "Other social insurance contributions",
  "compulsory_prepayment_other_and_unspecified_than_fs_3": "Compulsory prepayment (Other, and unspecified, than FS.3)",
  "voluntary_prepayment": "Voluntary prepayment",
  "other_domestic_revenues_nec": "Other domestic revenues nec",
  "other_revenues_from_households_nec": "Other revenues from households nec",
  "other_revenues_from_corporations_nec": "Other revenues from corporations nec",
  "other_revenues_from_npish_nec": "Other revenues from NPISH nec",
  "unspecified_other_domestic_revenues_nec": "Unspecified other domestic revenues (nec)",
  "direct_foreign_transfers": "Direct foreign transfers",
  "unspecified_revenues_of_health_care_financing_schemes_nec": "Unspecified revenues of health care financing schemes (nec)",
  "current_health_expenditure_by_financing_schemes": "Current health expenditure by financing schemes",
  "government_schemes_and_compulsory_contributory_health_care_financing_schemes": "Government schemes and compulsory contributory health care financing schemes",
  "government_schemes": "Government schemes",
  "compulsory_contributory_health_insurance_schemes": "Compulsory contributory health insurance schemes",
  "social_health_insurance_schemes": "Social health insurance schemes",
  "compulsory_private_insurance_schemes": "Compulsory private insurance schemes",
  "unspecified_compulsory_contributory_health_insurance_schemes_nec": "Unspecified compulsory contributory health insurance schemes (nec)",
  "compulsory_medical_saving_accounts_cmsa": "Compulsory Medical Saving Accounts (CMSA)",
  "unspecified_government_schemes_and_compulsory_contributory_schemes_nec": "Unspecified government schemes and compulsory contributory schemes (nec)",
  "voluntary_health_care_payment_schemes": "Voluntary health care payment schemes",
  "voluntary_health_insurance_schemes": "Voluntary health insurance schemes",
  "npish_financing_schemes_including_development_agencies": "NPISH financing schemes (including development agencies)",
  "enterprise_financing_schemes": "Enterprise financing schemes",
  "unspecified_voluntary_health_care_payment_schemes_nec": "Unspecified voluntary health care payment schemes (nec)",
  "household_out_of_pocket_payments_oops": "Household out-of-pocket payments (OOPS)",
  "rest_of_the_world_financing_schemes_non_resident": "Rest of the world financing schemes (non-resident)",
  "unspecified_financing_schemes_nec": "Unspecified financing schemes (nec)",
  "current_health_expenditure_by_health_care_functions": "Current health expenditure by Health Care Functions",
  "curative_care": "Curative care",
  "inpatient_curative_care": "Inpatient curative care",
  "day_curative_care": "Day curative care",
  "outpatient_curative_care": "Outpatient curative care",
  "general_outpatient_curative_care": "General outpatient curative care",
  "dental_outpatient_curative_care": "Dental outpatient curative care",
  "specialised_outpatient_curative_care": "Specialised outpatient curative care",
  "other_outpatient_curative_care_specialized_paramedical_outpatient_curative_care": "Other outpatient curative care (specialized paramedical outpatient curative care)",
  "unspecified_outpatient_curative_care_nec": "Unspecified outpatient curative care (nec)",
  "home_based_curative_care": "Home-based curative care",
  "unspecified_curative_care_nec": "Unspecified curative care (nec)",
  "rehabilitative_care": "Rehabilitative care",
  "inpatient_rehabilitative_care": "Inpatient rehabilitative care",
  "day_rehabilitative_care": "Day rehabilitative care",
  "outpatient_rehabilitative_care": "Outpatient rehabilitative care",
  "home_based_rehabilitative_care": "Home-based rehabilitative care",
  "long_term_care_health": "Long-term care (health)",
  "inpatient_long_term_care_health": "Inpatient long-term care (health)",
  "day_long_term_care_health": "Day long-term care (health)",
  "outpatient_long_term_care_health": "Outpatient long-term care (health)",
  "home_based_long_term_care_health": "Home-based long-term care (health)",
  "unspecified_long_term_care_nec": "Unspecified long-term care (nec)",
  "ancillary_services_non_specified_by_function": "Ancillary services (non-specified by function)",
  "laboratory_services": "Laboratory services",
  "imaging_services": "Imaging services",
  "patient_transportation": "Patient transportation",
  "medical_goods_non_specified_by_function": "Medical goods (non-specified by function)",
  "pharmaceuticals_and_other_medical_durable_goods": "Pharmaceuticals and Other medical durable goods",
  "prescribed_medicines": "Prescribed medicines",
  "over_the_counter_medicines": "Over-the-counter medicines",
  "other_medical_non_durable_goods": "Other medical non-durable goods",
  "therapeutic_appliances_and_other_medical_goods": "Therapeutic appliances and Other medical goods",
  "unspecified_medical_goods_nec": "Unspecified medical goods (nec)",
  "preventive_care": "Preventive care",
  "information_education_and_counseling_iec_programmes": "Information, education and counseling (IEC) programmes",
  "immunization_programmes": "Immunization Programmes",
  "early_disease_detection_programmes": "Early disease detection programmes",
  "healthy_condition_monitoring_programmes": "Healthy condition monitoring programmes",
  "epidemiological_surveillance_and_risk_and_disease_control_programmes": "Epidemiological surveillance and risk and disease control programmes",
  "preparing_for_disaster_and_emergency_response_programmes": "Preparing for disaster and emergency response programmes",
  "unspecified_preventive_care_nec": "Unspecified preventive care (nec)",
  "governance_and_health_system_and_financing_administration": "Governance, and health system and financing administration",
  "governance_and_health_system_administration": "Governance and Health system administration",
  "administration_of_health_financing": "Administration of health financing",
  "unspecified_governance_and_health_system_and_financing_administration_nec": "Unspecified governance, and health system and financing administration (nec)",
  "other_health_care_services_not_elsewhere_classified_nec": "Other health care services not elsewhere classified (nec)",
  "current_health_expenditure_by_diseases_and_conditions": "Current health expenditure by Diseases and Conditions",
  "infectious_and_parasitic_diseases": "Infectious and Parasitic Diseases",
  "hiv_aids_and_other_sexually_transmitted_diseases_stds": "HIV/AIDS and Other Sexually Transmitted Diseases (STDs)",
  "tuberculosis_tb": "Tuberculosis (TB)",
  "malaria": "Malaria",
  "neglected_tropical_diseases_ntds": "Neglected Tropical Diseases (NTDs)",
  "disease_from_coronavirus_sars_cov_2_covid_19": "Disease from coronavirus SARS-CoV-2 (COVID-19)",
  "reproductive_health": "Reproductive Health",
  "maternal_conditions": "Maternal Conditions",
  "perinatal_conditions": "Perinatal Conditions",
  "unspecified_reproductive_health_conditions_nec": "Unspecified reproductive health conditions (nec)",
  "nutritional_deficiencies": "Nutritional Deficiencies",
  "noncommunicable_diseases_ncds": "Noncommunicable Diseases (NCDs)",
  "injuries": "Injuries",
  "other_and_unspecified_diseases_and_conditions_nec": "Other and unspecified Diseases and Conditions (nec)",
  "special_reporting_items_to_track_covid_19_spending_within_che": "Special reporting items to track COVID-19 spending within CHE",
  "covid_19_related_treatment": "COVID-19 related treatment",
  "covid_19_testing_and_contract_tracing": "COVID-19 testing and contract tracing",
  "covid_19_vaccination": "COVID-19 vaccination",
  "covid_19_medical_goods": "COVID-19 medical goods",
  "other_covid_19_health_care_spending_incl_in_che": "Other COVID-19 health care spending (incl. in CHE)",
  "domestic_general_government_expenditure_on_special_reporting_items_to_track_covid_19_spending_within_che": "Domestic General Government Expenditure on special reporting items to track COVID-19 spending within CHE",
  "less_than_five_year_old_population_5_y": "Less than five-year-old population (< 5-y)",
  "current_health_expenditure_by_health_care_providers": "Current health expenditure by health care providers",
  "hospitals": "Hospitals",
  "general_hospitals": "General hospitals",
  "mental_health_hospitals": "Mental health hospitals",
  "specialised_hospitals_other_than_mental_health_hospitals": "Specialised hospitals (Other than mental health hospitals)",
  "unspecified_hospitals_nec": "Unspecified hospitals (nec)",
  "residential_long_term_care_facilities": "Residential long-term care facilities",
  "long_term_nursing_care_facilities": "Long-term nursing care facilities",
  "mental_health_and_substance_abuse_facilities": "Mental health and substance abuse facilities",
  "other_residential_long_term_care_facilities": "Other residential long-term care facilities",
  "providers_of_ambulatory_health_care": "Providers of ambulatory health care",
  "medical_practices": "Medical practices",
  "dental_practice": "Dental practice",
  "other_health_care_practitioners": "Other health care practitioners",
  "ambulatory_health_care_centres": "Ambulatory health care centres",
  "providers_of_home_health_care_services": "Providers of home health care services",
  "unspecified_providers_of_ambulatory_health_care_nec": "Unspecified providers of ambulatory health care (nec)",
  "providers_of_ancillary_services": "Providers of ancillary services",
  "providers_of_patient_transportation_and_emergency_rescue": "Providers of patient transportation and emergency rescue",
  "medical_and_diagnostic_laboratories": "Medical and diagnostic laboratories",
  "other_providers_of_ancillary_services": "Other providers of ancillary services",
  "retailers_and_other_providers_of_medical_goods": "Retailers and Other providers of medical goods",
  "pharmacies": "Pharmacies",
  "retail_sellers_and_other_suppliers_of_durable_medical_goods_and_medical_appliances": "Retail sellers and Other suppliers of durable medical goods and medical appliances",
  "all_other_miscellaneous_sellers_and_other_suppliers_of_pharmaceuticals_and_medical_goods": "All Other miscellaneous sellers and Other suppliers of pharmaceuticals and medical goods",
  "providers_of_preventive_care": "Providers of preventive care",
  "providers_of_health_care_system_administration_and_financing": "Providers of health care system administration and financing",
  "government_health_administration_agencies": "Government health administration agencies",
  "social_health_insurance_agencies": "Social health insurance agencies",
  "private_health_insurance_administration_agencies": "Private health insurance administration agencies",
  "other_administration_agencies": "Other administration agencies",
  "rest_of_economy": "Rest of economy",
  "households_as_providers_of_home_health_care": "Households as providers of home health care",
  "all_other_industries_as_secondary_providers_of_health_care": "All Other industries as secondary providers of health care",
  "rest_of_the_world": "Rest of the world",
  "unspecified_health_care_providers_nec": "Unspecified health care providers (nec)",
  "capital_health_expenditure": "Capital health expenditure",
  "capital_health_expenditure_domestic_public": "Capital Health Expenditure (Domestic Public)",
  "capital_health_expenditure_domestic_private": "Capital Health Expenditure (Domestic Private)",
  "gross_domestic_product_gdp": "Gross Domestic Product (GDP)",
  "final_consumption_expenditure_of_households_and_profit_institutions_serving_households_pfc": "Final consumption expenditure of Households and profit institutions serving households (PFC)",
  "general_government_expenditure_gge": "General government expenditure (GGE)",
  "purchasing_power_parity_ncu_per_int": "Purchasing Power Parity (NCU per Int$)",
  "exchange_rate_ncu_per_us": "Exchange Rate  (NCU per US$)",
  "gross_domestic_product_price_index_2022100": "Gross domestic product - Price index (2022=100)",
  "population_in_thousands": "Population (in thousands)"
}

/**
 * TypeScript interface for WHO National Health Accounts (NHA) expenditure data
 * Generated from who-nha-expenditures.json structure and key names from who-nha-expenditure-types.ts
 */

// Yearly data type for health expenditure metrics
export interface YearlyData {
  [year: string]: number | null;
}

// Individual country health expenditure data
export interface CountryHealthExpenditureData {
  // Basic health expenditure metrics
  che_percentage_gdp?: YearlyData; // Current Health Expenditure (CHE) as % Gross Domestic Product (GDP)
  che_per_capita_usd?: YearlyData; // Current Health Expenditure (CHE) per Capita in US$
  hk_percentage_gdp?: YearlyData; // Health Capital Expenditure (HK) % Gross Domestic Product (GDP)
  che_domestic_public_percentage_gdp?: YearlyData; // Capital Health Expenditure (Domestic Public) as % Gross Domestic Product (GDP)
  current_health_expenditure?: YearlyData; // Current Health Expenditure (CHE)
  
  // Government and private expenditure
  gghe_d?: YearlyData; // Domestic General Government Health Expenditure (GGHE-D)
  pvt_d?: YearlyData; // Domestic Private Health Expenditure (PVT-D)
  ext?: YearlyData; // External Health Expenditure (EXT)

  domestic_general_government_health_expenditure_gghe_d_as_gross_domestic_product_gdp?: YearlyData;
  
  // Percentage breakdowns of CHE
  dom_percentage_che?: YearlyData; // Domestic Health Expenditure (DOM) as % of Current Health Expenditure (CHE)
  gghe_d_percentage_che?: YearlyData; // Domestic General Government Health Expenditure (GGHE-D) as % Current Health Expenditure (CHE)
  pvt_d_percentage_che?: YearlyData; // Domestic Private Health Expenditure (PVT-D) as % Current Health Expenditure (CHE)
  oops_percentage_che?: YearlyData; // Out-of-pocket (OOPS) as % of Current Health Expenditure (CHE)
  voluntary_prepayments_percentage_che?: YearlyData; // Voluntary Prepayments as % of Current Health Expenditure (CHE)
  ext_percentage_che?: YearlyData; // External Health Expenditure (EXT) as % of Current Health Expenditure (CHE)
  
  // Government expenditure metrics
  gghe_d_percentage_gge?: YearlyData; // Domestic General Government Health Expenditure (GGHE-D) as % General Government Expenditure (GGE)
  gghe_d_per_capita_usd?: YearlyData; // Domestic General Government Health Expenditure (GGHE-D) per Capita in US$
  pvt_d_per_capita_usd?: YearlyData; // Domestic Private Health Expenditure (PVT-D) per Capita in US$
  oops_per_capita_usd?: YearlyData; // Out-of-Pocket Expenditure (OOPS) per Capita in US$
  ext_per_capita_usd?: YearlyData; // External Health Expenditure (EXT) per Capita in US$
  
  // Social and insurance metrics
  tran_percentage_shi?: YearlyData; // Government Subsidy to Social Health Insurance (TRAN) as % of Social Health Insurance (SHI)
  shi_se_percentage_shi?: YearlyData; // Self-Employed Contributions to Social Health Insurance (SHI-SE) as % of Social Health Insurance (SHI)
  
  // Financing arrangements
  cfa_percentage_che?: YearlyData; // Compulsory Financing Arrangements (CFA) as % of Current Health Expenditure (CHE)
  gfa_percentage_che?: YearlyData; // Government Financing Arrangements (GFA) as % of Currrent Health Expenditure (CHE)
  chi_percentage_che?: YearlyData; // Compulsory Health Insurance (CHI) as % of Current Health Expenditure (CHE)
  shi_percentage_che?: YearlyData; // Social Health Insurance (SHI) as % of Current Health Expenditure (CHE)
  chi_pvt_percentage_che?: YearlyData; // Compulsory Private Health Insurance (CHI-PVT) as % of Current Health Expenditure (CHE)
  vfa_percentage_che?: YearlyData; // Voluntary Financing Arrangements (VFA) as % of Current Health Expenditure (CHE)
  vhi_percentage_che?: YearlyData; // Voluntary Health Insurance (VHI) as % of Current Health Expenditure (CHE)
  row_percentage_che?: YearlyData; // Rest of the World (RoW) as % of Current Health Expenditure (CHE)
  
  // Primary health care and disease-specific expenditures
  phc_expenditure_per_capita_usd?: YearlyData; // Primary Health Care (PHC) Expenditure per Capita in US$
  phc_expenditure_percentage_che?: YearlyData; // Primary Health Care (PHC) Expenditure as % Current Health Expenditure (CHE)
  expenditure_immunization_percentage_che?: YearlyData; // Expenditure on Immunization Programmes as % Current Health Expenditure (CHE)
  expenditure_infectious_parasitic_percentage_che?: YearlyData; // Expenditure on Infectious and Parasitic Diseases as % of Current Health Expenditure (CHE)
  expenditure_std_percentage_che?: YearlyData; // Expenditure on HIV/AIDS and Sexually Transmitted Diseases (STDs) as % of Current Health Expenditure (CHE)
  expenditure_tb_percentage_che?: YearlyData; // Expenditure on Tuberculosis (TB) as % of Current Health Expenditure (CHE)
  expenditure_malaria_percentage_che?: YearlyData; // Expenditure on Malaria as % of Current Health Expenditure (CHE)
  expenditure_ntd_percentage_che?: YearlyData; // Expenditure on Neglected Tropical Diseases (NTDs) as % of Current Health Expenditure (CHE)
  expenditure_reproductive_health_percentage_che?: YearlyData; // Expenditure on Reproductive Health as % of Current Health Expenditure (CHE)
  expenditure_maternal_conditions_percentage_che?: YearlyData; // Expenditure on Maternal Conditions as % of Current Health Expenditure (CHE)
  expenditure_perinatal_conditions_percentage_che?: YearlyData; // Expenditure on Perinatal Conditions as % of Current Health Expenditure (CHE)
  expenditure_nutrition_percentage_che?: YearlyData; // Expenditure on Nutritional Deficiencies as % of Current Health Expenditure (CHE)
  expenditure_ncd_percentage_che?: YearlyData; // Expenditure on Noncommunicable Diseases (NCDs) as % of Current Health Expenditure (CHE)
  expenditures_injuries_percentage_che?: YearlyData; // Expenditure on Injuries as % of Current Health Expenditure (CHE)
  expenditure_other_percentage_che?: YearlyData; // Expenditure on other and unspecified diseases/conditions (n.e.c.) as % of Current Health Expenditure (CHE)
  
  // COVID-19 specific expenditures
  expenditure_covid_percentage_che?: YearlyData; // Expenditure on COVID as % Current Health Expenditure (CHE)
  expenditure_covid_per_capita_usd?: YearlyData; // Expenditure on COVID-19 per Capita in US$
  covid_spending_percentage_gghe_d?: YearlyData; // Domestic General Government Expenditure on COVID-19 as % of Domestic General Government Expenditure on Health (GGHE-D)
  
  // Economic context metrics
  gge_percentage_gdp?: YearlyData; // General Government Expenditure (GGE) as % Gross Domestic Product (GDP)
  gge_d_percentage_gdp?: YearlyData; // Domestic General Government Expenditure (GGHE-D) as % Gross Domestic Product (GDP)
  gdp_per_capita_usd?: YearlyData; // Gross Domestic Product (GDP) per Capita in US$
  
  // Health care financing schemes (revenues)
  che_by_revenues_health_care_financing_schemes?: YearlyData; // Current health expenditure by revenues of health care financing schemes
  transfers_from_government_revenues?: YearlyData; // Transfers from government revenues
  internal_transfers_and_grants?: YearlyData; // Internal transfers and grants
  transfers_by_government_on_behalf_of_specific_groups?: YearlyData; // Transfers by government on behalf of specific groups
  subsidies?: YearlyData; // Subsidies
  other_transfers_from_government_domestic_revenue?: YearlyData; // Other transfers from government domestic revenue
  transfers_distributed_by_government_from_foreign_origin?: YearlyData; // Transfers distributed by government from foreign origin
  
  // Social insurance contributions
  social_insurance_contributions?: YearlyData; // Social insurance contributions
  social_insurance_contributions_from_employees?: YearlyData; // Social insurance contributions from employees
  social_insurance_contributions_from_employers?: YearlyData; // Social insurance contributions from employers
  social_insurance_contributions_from_self_employed?: YearlyData; // Social insurance contributions from self-employed
  other_social_insurance_contributions?: YearlyData; // Other social insurance contributions
  
  // Other prepayments and revenues
  compulsory_prepayment_other_and_unspecified_than_fs_3?: YearlyData; // Compulsory prepayment (Other, and unspecified, than FS.3)
  voluntary_prepayment?: YearlyData; // Voluntary prepayment
  other_domestic_revenues_nec?: YearlyData; // Other domestic revenues nec
  other_revenues_from_households_nec?: YearlyData; // Other revenues from households nec
  other_revenues_from_corporations_nec?: YearlyData; // Other revenues from corporations nec
  other_revenues_from_npish_nec?: YearlyData; // Other revenues from NPISH nec
  unspecified_other_domestic_revenues_nec?: YearlyData; // Unspecified other domestic revenues (nec)
  direct_foreign_transfers?: YearlyData; // Direct foreign transfers
  unspecified_revenues_of_health_care_financing_schemes_nec?: YearlyData; // Unspecified revenues of health care financing schemes (nec)
  
  // Health care financing schemes
  current_health_expenditure_by_financing_schemes?: YearlyData; // Current health expenditure by financing schemes
  government_schemes_and_compulsory_contributory_health_care_financing_schemes?: YearlyData; // Government schemes and compulsory contributory health care financing schemes
  government_schemes?: YearlyData; // Government schemes
  compulsory_contributory_health_insurance_schemes?: YearlyData; // Compulsory contributory health insurance schemes
  social_health_insurance_schemes?: YearlyData; // Social health insurance schemes
  compulsory_private_insurance_schemes?: YearlyData; // Compulsory private insurance schemes
  unspecified_compulsory_contributory_health_insurance_schemes_nec?: YearlyData; // Unspecified compulsory contributory health insurance schemes (nec)
  compulsory_medical_saving_accounts_cmsa?: YearlyData; // Compulsory Medical Saving Accounts (CMSA)
  unspecified_government_schemes_and_compulsory_contributory_schemes_nec?: YearlyData; // Unspecified government schemes and compulsory contributory schemes (nec)
  
  // Voluntary health care payment schemes
  voluntary_health_care_payment_schemes?: YearlyData; // Voluntary health care payment schemes
  voluntary_health_insurance_schemes?: YearlyData; // Voluntary health insurance schemes
  npish_financing_schemes_including_development_agencies?: YearlyData; // NPISH financing schemes (including development agencies)
  enterprise_financing_schemes?: YearlyData; // Enterprise financing schemes
  unspecified_voluntary_health_care_payment_schemes_nec?: YearlyData; // Unspecified voluntary health care payment schemes (nec)
  household_out_of_pocket_payments_oops?: YearlyData; // Household out-of-pocket payments (OOPS)
  rest_of_the_world_financing_schemes_non_resident?: YearlyData; // Rest of the world financing schemes (non-resident)
  unspecified_financing_schemes_nec?: YearlyData; // Unspecified financing schemes (nec)
  
  // Health care functions
  current_health_expenditure_by_health_care_functions?: YearlyData; // Current health expenditure by Health Care Functions
  curative_care?: YearlyData; // Curative care
  inpatient_curative_care?: YearlyData; // Inpatient curative care
  day_curative_care?: YearlyData; // Day curative care
  outpatient_curative_care?: YearlyData; // Outpatient curative care
  general_outpatient_curative_care?: YearlyData; // General outpatient curative care
  dental_outpatient_curative_care?: YearlyData; // Dental outpatient curative care
  specialised_outpatient_curative_care?: YearlyData; // Specialised outpatient curative care
  other_outpatient_curative_care_specialized_paramedical_outpatient_curative_care?: YearlyData; // Other outpatient curative care (specialized paramedical outpatient curative care)
  unspecified_outpatient_curative_care_nec?: YearlyData; // Unspecified outpatient curative care (nec)
  home_based_curative_care?: YearlyData; // Home-based curative care
  unspecified_curative_care_nec?: YearlyData; // Unspecified curative care (nec)
  
  // Rehabilitative and long-term care
  rehabilitative_care?: YearlyData; // Rehabilitative care
  inpatient_rehabilitative_care?: YearlyData; // Inpatient rehabilitative care
  day_rehabilitative_care?: YearlyData; // Day rehabilitative care
  outpatient_rehabilitative_care?: YearlyData; // Outpatient rehabilitative care
  home_based_rehabilitative_care?: YearlyData; // Home-based rehabilitative care
  long_term_care_health?: YearlyData; // Long-term care (health)
  inpatient_long_term_care_health?: YearlyData; // Inpatient long-term care (health)
  day_long_term_care_health?: YearlyData; // Day long-term care (health)
  outpatient_long_term_care_health?: YearlyData; // Outpatient long-term care (health)
  home_based_long_term_care_health?: YearlyData; // Home-based long-term care (health)
  unspecified_long_term_care_nec?: YearlyData; // Unspecified long-term care (nec)
  
  // Ancillary services and medical goods
  ancillary_services_non_specified_by_function?: YearlyData; // Ancillary services (non-specified by function)
  laboratory_services?: YearlyData; // Laboratory services
  imaging_services?: YearlyData; // Imaging services
  patient_transportation?: YearlyData; // Patient transportation
  medical_goods_non_specified_by_function?: YearlyData; // Medical goods (non-specified by function)
  pharmaceuticals_and_other_medical_durable_goods?: YearlyData; // Pharmaceuticals and Other medical durable goods
  prescribed_medicines?: YearlyData; // Prescribed medicines
  over_the_counter_medicines?: YearlyData; // Over-the-counter medicines
  other_medical_non_durable_goods?: YearlyData; // Other medical non-durable goods
  therapeutic_appliances_and_other_medical_goods?: YearlyData; // Therapeutic appliances and Other medical goods
  unspecified_medical_goods_nec?: YearlyData; // Unspecified medical goods (nec)
  
  // Preventive care
  preventive_care?: YearlyData; // Preventive care
  information_education_and_counseling_iec_programmes?: YearlyData; // Information, education and counseling (IEC) programmes
  immunization_programmes?: YearlyData; // Immunization Programmes
  early_disease_detection_programmes?: YearlyData; // Early disease detection programmes
  healthy_condition_monitoring_programmes?: YearlyData; // Healthy condition monitoring programmes
  epidemiological_surveillance_and_risk_and_disease_control_programmes?: YearlyData; // Epidemiological surveillance and risk and disease control programmes
  preparing_for_disaster_and_emergency_response_programmes?: YearlyData; // Preparing for disaster and emergency response programmes
  unspecified_preventive_care_nec?: YearlyData; // Unspecified preventive care (nec)
  
  // Governance and administration
  governance_and_health_system_and_financing_administration?: YearlyData; // Governance, and health system and financing administration
  governance_and_health_system_administration?: YearlyData; // Governance and Health system administration
  administration_of_health_financing?: YearlyData; // Administration of health financing
  unspecified_governance_and_health_system_and_financing_administration_nec?: YearlyData; // Unspecified governance, and health system and financing administration (nec)
  other_health_care_services_not_elsewhere_classified_nec?: YearlyData; // Other health care services not elsewhere classified (nec)
  
  // Disease and condition expenditures
  current_health_expenditure_by_diseases_and_conditions?: YearlyData; // Current health expenditure by Diseases and Conditions
  infectious_and_parasitic_diseases?: YearlyData; // Infectious and Parasitic Diseases
  hiv_aids_and_other_sexually_transmitted_diseases_stds?: YearlyData; // HIV/AIDS and Other Sexually Transmitted Diseases (STDs)
  tuberculosis_tb?: YearlyData; // Tuberculosis (TB)
  malaria?: YearlyData; // Malaria
  neglected_tropical_diseases_ntds?: YearlyData; // Neglected Tropical Diseases (NTDs)
  disease_from_coronavirus_sars_cov_2_covid_19?: YearlyData; // Disease from coronavirus SARS-CoV-2 (COVID-19)
  reproductive_health?: YearlyData; // Reproductive Health
  maternal_conditions?: YearlyData; // Maternal Conditions
  perinatal_conditions?: YearlyData; // Perinatal Conditions
  unspecified_reproductive_health_conditions_nec?: YearlyData; // Unspecified reproductive health conditions (nec)
  nutritional_deficiencies?: YearlyData; // Nutritional Deficiencies
  noncommunicable_diseases_ncds?: YearlyData; // Noncommunicable Diseases (NCDs)
  injuries?: YearlyData; // Injuries
  other_and_unspecified_diseases_and_conditions_nec?: YearlyData; // Other and unspecified Diseases and Conditions (nec)
  
  // COVID-19 special reporting
  special_reporting_items_to_track_covid_19_spending_within_che?: YearlyData; // Special reporting items to track COVID-19 spending within CHE
  covid_19_related_treatment?: YearlyData; // COVID-19 related treatment
  covid_19_testing_and_contract_tracing?: YearlyData; // COVID-19 testing and contract tracing
  covid_19_vaccination?: YearlyData; // COVID-19 vaccination
  covid_19_medical_goods?: YearlyData; // COVID-19 medical goods
  other_covid_19_health_care_spending_incl_in_che?: YearlyData; // Other COVID-19 health care spending (incl. in CHE)
  domestic_general_government_expenditure_on_special_reporting_items_to_track_covid_19_spending_within_che?: YearlyData; // Domestic General Government Expenditure on special reporting items to track COVID-19 spending within CHE
  
  // Demographics
  less_than_five_year_old_population_5_y?: YearlyData; // Less than five-year-old population (< 5-y)
  
  // Health care providers
  current_health_expenditure_by_health_care_providers?: YearlyData; // Current health expenditure by health care providers
  hospitals?: YearlyData; // Hospitals
  general_hospitals?: YearlyData; // General hospitals
  mental_health_hospitals?: YearlyData; // Mental health hospitals
  specialised_hospitals_other_than_mental_health_hospitals?: YearlyData; // Specialised hospitals (Other than mental health hospitals)
  unspecified_hospitals_nec?: YearlyData; // Unspecified hospitals (nec)
  residential_long_term_care_facilities?: YearlyData; // Residential long-term care facilities
  long_term_nursing_care_facilities?: YearlyData; // Long-term nursing care facilities
  mental_health_and_substance_abuse_facilities?: YearlyData; // Mental health and substance abuse facilities
  other_residential_long_term_care_facilities?: YearlyData; // Other residential long-term care facilities
  
  // Ambulatory care providers
  providers_of_ambulatory_health_care?: YearlyData; // Providers of ambulatory health care
  medical_practices?: YearlyData; // Medical practices
  dental_practice?: YearlyData; // Dental practice
  other_health_care_practitioners?: YearlyData; // Other health care practitioners
  ambulatory_health_care_centres?: YearlyData; // Ambulatory health care centres
  providers_of_home_health_care_services?: YearlyData; // Providers of home health care services
  unspecified_providers_of_ambulatory_health_care_nec?: YearlyData; // Unspecified providers of ambulatory health care (nec)
  
  // Ancillary service providers
  providers_of_ancillary_services?: YearlyData; // Providers of ancillary services
  providers_of_patient_transportation_and_emergency_rescue?: YearlyData; // Providers of patient transportation and emergency rescue
  medical_and_diagnostic_laboratories?: YearlyData; // Medical and diagnostic laboratories
  other_providers_of_ancillary_services?: YearlyData; // Other providers of ancillary services
  
  // Retailers and other providers
  retailers_and_other_providers_of_medical_goods?: YearlyData; // Retailers and Other providers of medical goods
  pharmacies?: YearlyData; // Pharmacies
  retail_sellers_and_other_suppliers_of_durable_medical_goods_and_medical_appliances?: YearlyData; // Retail sellers and Other suppliers of durable medical goods and medical appliances
  all_other_miscellaneous_sellers_and_other_suppliers_of_pharmaceuticals_and_medical_goods?: YearlyData; // All Other miscellaneous sellers and Other suppliers of pharmaceuticals and medical goods
  providers_of_preventive_care?: YearlyData; // Providers of preventive care
  
  // Administration providers
  providers_of_health_care_system_administration_and_financing?: YearlyData; // Providers of health care system administration and financing
  government_health_administration_agencies?: YearlyData; // Government health administration agencies
  social_health_insurance_agencies?: YearlyData; // Social health insurance agencies
  private_health_insurance_administration_agencies?: YearlyData; // Private health insurance administration agencies
  other_administration_agencies?: YearlyData; // Other administration agencies
  
  // Rest of economy and world
  rest_of_economy?: YearlyData; // Rest of economy
  households_as_providers_of_home_health_care?: YearlyData; // Households as providers of home health care
  all_other_industries_as_secondary_providers_of_health_care?: YearlyData; // All Other industries as secondary providers of health care
  rest_of_the_world?: YearlyData; // Rest of the world
  unspecified_health_care_providers_nec?: YearlyData; // Unspecified health care providers (nec)
  
  // Capital expenditure
  capital_health_expenditure?: YearlyData; // Capital health expenditure
  capital_health_expenditure_domestic_public?: YearlyData; // Capital Health Expenditure (Domestic Public)
  capital_health_expenditure_domestic_private?: YearlyData; // Capital Health Expenditure (Domestic Private)
  
  // Economic indicators
  gross_domestic_product_gdp?: YearlyData; // Gross Domestic Product (GDP)
  final_consumption_expenditure_of_households_and_profit_institutions_serving_households_pfc?: YearlyData; // Final consumption expenditure of Households and profit institutions serving households (PFC)
  general_government_expenditure_gge?: YearlyData; // General government expenditure (GGE)
  purchasing_power_parity_ncu_per_int?: YearlyData; // Purchasing Power Parity (NCU per Int$)
  exchange_rate_ncu_per_us?: YearlyData; // Exchange Rate  (NCU per US$)
  gross_domestic_product_price_index_2022100?: YearlyData; // Gross domestic product - Price index (2022=100)
  population_in_thousands?: YearlyData; // Population (in thousands)
}

// Main interface for the entire WHO NHA expenditure dataset
export interface WHONHAExpenditureData {
  [countryName: string]: CountryHealthExpenditureData;
}

// Helper type for accessing specific metrics
export type HealthExpenditureMetric = keyof CountryHealthExpenditureData;

// Type guard to check if a key is a valid health expenditure metric
export function isHealthExpenditureMetric(key: string): key is HealthExpenditureMetric {
  return key in ({} as CountryHealthExpenditureData);
}

// Helper function to get available years for a country's metric
export function getAvailableYears(countryData: CountryHealthExpenditureData, metric: HealthExpenditureMetric): string[] {
  const metricData = countryData[metric];
  if (!metricData) return [];
  return Object.keys(metricData).filter(year => metricData[year] !== null);
}

// Helper function to get metric value for a specific country, metric, and year
export function getMetricValue(
  data: WHONHAExpenditureData, 
  country: string, 
  metric: HealthExpenditureMetric, 
  year: string
): number | null {
  return data[country]?.[metric]?.[year] ?? null;
}


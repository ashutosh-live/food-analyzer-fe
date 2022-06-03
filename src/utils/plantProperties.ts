export interface PhysicoChemical {
  id: number;
  plantId: number;
  plantPartId: number;
  meltingFreezingPoint?: string;
  boilingPoint?: string;
  pka?: string;
  phMaximumConcentration?: string;
  ec?: string;
  moisture?: string;
  coefficent_of_expansion?: string;
  porosity?: string;
  density?: string;
  flammability?: string;
  thermalStability?: string;
  viscosity?: string;
  gelificationEmulsification?: string;
  crystallization?: string;
  adhesiveStrength?: string;
  cohesiveStrength?: string;
  leaveningPower?: string;
  micMlcMicrobial?: string;
  oxidation?: string;
  compressiveStrength?: string;
  tensileStrength?: string;
  shearResistance?: string;
  impact?: string;
  others?: string;
}

export const PHYSICO_CHEMICAL_PROPERTIES = [
  {
    ID: 'melting_freezing_point',
    Label: 'Melting Freezing Point',
    Type: 'textarea',
  },
  {
    ID: 'boiling_point',
    Label: 'Boiling Point',
    Type: 'textarea',
  },
  {
    ID: 'pka',
    Label: 'PKA',
    Type: 'textarea',
  },
  {
    ID: 'ph_maximum_concentration',
    Label: 'Ph Maximum Concentration',
    Type: 'textarea',
  },
  {
    ID: 'ec',
    Label: 'EC',
    Type: 'textarea',
  },
  {
    ID: 'moisture',
    Label: 'Moisture',
    Type: 'textarea',
  },
  {
    ID: 'coefficent_of_expansion',
    Label: 'Coefficent Of Expansion',
    Type: 'textarea',
  },
  {
    ID: 'porosity',
    Label: 'Porosity',
    Type: 'textarea',
  },
  {
    ID: 'density',
    Label: 'Density',
    Type: 'textarea',
  },
  {
    ID: 'flammability',
    Label: 'Flammability',
    Type: 'textarea',
  },
  {
    ID: 'thermal_stability',
    Label: 'Thermal Stability',
    Type: 'textarea',
  },
  {
    ID: 'viscosity',
    Label: 'Ciscosity',
    Type: 'textarea',
  },
  {
    ID: 'gelification_emulsification',
    Label: 'Gelification Emulsification',
    Type: 'textarea',
  },
  {
    ID: 'crystallization',
    Label: 'Crystallization',
    Type: 'textarea',
  },
  {
    ID: 'adhesive_strength',
    Label: 'Adhesive Strength',
    Type: 'number',
  },
  {
    ID: 'cohesive_strength',
    Label: 'Cohesive Strength',
    Type: 'number',
  },
  {
    ID: 'leavening_power',
    Label: 'Leavening Power',
    Type: 'textarea',
  },
  {
    ID: 'mic_mlc_microbial',
    Label: 'Mic Mlc Microbial',
    Type: 'textarea',
  },
  {
    ID: 'oxidation',
    Label: 'Oxidation',
    Type: 'textarea',
  },
  {
    ID: 'compressive_strength',
    Label: 'Compressive Strength',
    Type: 'textarea',
  },
  {
    ID: 'tensile_strength',
    Label: 'Tensile Strength',
    Type: 'textarea',
  },
  {
    ID: 'shear_resistance',
    Label: 'Shear Resistance',
    Type: 'textarea',
  },
  {
    ID: 'impact',
    Label: 'Impact',
    Type: 'textarea',
  },
  {
    ID: 'others',
    Label: 'Others',
    Type: 'textarea',
  },
];
export const ORGANOLETIC_SENSORY_PROPERTIES = [
  {
    ID: 'form_shape_size  ',
    Label: 'Form Shape Size',
    Type: 'textarea',
  },
  {
    ID: 'taste_purge_trap',
    Label: 'Taste Purge Trap',
    Type: 'textarea',
  },
  {
    ID: 'smell',
    Label: 'Smell',
    Type: 'textarea',
  },
  {
    ID: 'sound',
    Label: 'Sound',
    Type: 'textarea',
  },
  {
    ID: 'color_appearance',
    Label: 'Color Appearance',
    Type: 'textarea',
  },
  {
    ID: 'juiciness',
    Label: 'Juiciness',
    Type: 'number',
  },
  {
    ID: 'greasiness',
    Label: 'Greasiness',
    Type: 'number',
  },
  {
    ID: 'texture',
    Label: 'Texture',
    Type: 'number',
  },
  {
    ID: 'hardness',
    Label: 'Hardness',
    Type: 'number',
  },
  {
    ID: 'plasticity',
    Label: 'Plasticity',
    Type: 'number',
  },
  {
    ID: 'elasticity',
    Label: 'Elasticity',
    Type: 'number',
  },
];
export const NUTRIONAL_PROPERTIES = [
  {
    ID: 'calories  ',
    Label: 'Calories',
    Type: 'textarea',
  },
  {
    ID: 'proteins',
    Label: 'Proteins',
    Type: 'textarea',
  },
  {
    ID: 'net_carbohydrates',
    Label: 'Net Carbohydrates',
    Type: 'textarea',
  },
  {
    ID: 'free_sugars',
    Label: 'Free Sugars',
    Type: 'textarea',
  },
  {
    ID: 'sodium',
    Label: 'Sodium',
    Type: 'textarea',
  },
  {
    ID: 'total_fats',
    Label: 'Total Fats',
    Type: 'textarea',
  },
  {
    ID: 'saturated_fats',
    Label: 'Saturated Fats',
    Type: 'textarea',
  },
  {
    ID: 'mono_insaturated_fats',
    Label: 'Mono Insaturated Fats',
    Type: 'textarea',
  },
  {
    ID: 'poly_insaturated_fats',
    Label: 'Poly Insaturated Fats',
    Type: 'textarea',
  },
  {
    ID: 'trans_fats',
    Label: 'Trans Fats',
    Type: 'textarea',
  },
  {
    ID: 'cholesterol',
    Label: 'Cholesterol',
    Type: 'textarea',
  },
  {
    ID: 'total_fiber',
    Label: 'Poly Insaturated Fats',
    Type: 'textarea',
  },
  {
    ID: 'soluble_fiber',
    Label: 'Soluble Fiber',
    Type: 'textarea',
  },
  {
    ID: 'vitamins',
    Label: 'Vitamins',
    Type: 'textarea',
  },
  {
    ID: 'minerals',
    Label: 'Minerals',
    Type: 'textarea',
  },
];
export const SUSTAINABILITIES_PROPERTIES = [
  {
    ID: 'zone_availability  ',
    Label: 'Zone Availability',
    Type: 'textarea',
  },
  {
    ID: 'land_consumption',
    Label: 'Land Consumption',
    Type: 'textarea',
  },
  {
    ID: 'water_consumption',
    Label: 'Water Consumption',
    Type: 'textarea',
  },
  {
    ID: 'energy_consumption',
    Label: 'Energy Consumption',
    Type: 'textarea',
  },
  {
    ID: 'time_consumption',
    Label: 'Time Consumption',
    Type: 'textarea',
  },
  {
    ID: 'carbon_footprint',
    Label: 'Carbon Footprint',
    Type: 'textarea',
  },
  {
    ID: 'social_concerns',
    Label: 'Social Concerns',
    Type: 'textarea',
  },
  {
    ID: 'social_concerns_explanation',
    Label: 'Social Concerns Explanation',
    Type: 'textarea',
  },
  {
    ID: 'Sources_of_info',
    Label: 'Sources Of Information',
    Type: 'textarea',
  },
];
export const AYURVEDAS_PROPERTIES = [
  {
    ID: 'rasa',
    Label: 'Rasa',
    Type: 'textarea',
  },
  {
    ID: 'guna',
    Label: 'Guna',
    Type: 'textarea',
  },
  {
    ID: 'dosha',
    Label: 'Dosha',
    Type: 'textarea',
  },
  {
    ID: 'panchabuta',
    Label: 'Panchabuta',
    Type: 'textarea',
  },
  {
    ID: 'temperature',
    Label: 'Temperature',
    Type: 'textarea',
  },
];
export const TOXICITY_PROPERTIES = [
  {
    ID: 'toxicity',
    Label: 'Toxicity',
    Type: 'textarea',
  },
  {
    ID: 'health_related_concern',
    Label: 'Health Related Concern',
    Type: 'textarea',
  },
  {
    ID: 'explanation',
    Label: 'Explanation',
    Type: 'textarea',
  },
];

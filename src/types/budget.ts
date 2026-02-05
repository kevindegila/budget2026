/**
 * Types pour les données budgétaires
 */

export interface BudgetAnnuel {
  ae: number;  // Autorisations d'Engagement
  cp: number;  // Crédits de Paiement
}

export interface Ressources {
  interieures: number;
  exterieures: number;
  emprunts: number;
  dons: number;
}

export interface DepensesParNature {
  personnel: number;
  biens_services: number;
  transferts: number;
  investissements: number;
}

export interface Programme {
  code: string;
  nom: string;
  budget_2026: number;
  objectif: string;
  actions: string[];
}

export interface Indicateur {
  nom: string;
  valeur_reference: number;
  cible_2026: number;
  cible_2028: number;
  unite: string;
}

export interface ProjetMajeur {
  nom: string;
  budget: number;
  description: string;
  localisation?: string;
}

export interface Effectifs {
  "2025": number;
  "2026": number;
  "2027": number;
  "2028": number;
}

export interface Ministere {
  code: string;
  nom_complet: string;
  budget: {
    "2025": BudgetAnnuel;
    "2026": BudgetAnnuel;
    "2027": BudgetAnnuel;
    "2028": BudgetAnnuel;
  };
  ressources: Ressources;
  depenses_par_nature: DepensesParNature;
  programmes: Programme[];
  indicateurs_cles: Indicateur[];
  projets_majeurs: ProjetMajeur[];
  effectifs: Effectifs;
}

export interface BudgetData {
  metadata: {
    titre: string;
    source: string;
    annee_reference: number;
    date_extraction: string;
    devise: string;
  };
  ministeres: Ministere[];
}

// Types pour les visualisations
export interface TreemapData {
  name: string;
  value: number;
  code: string;
  color: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface SankeyNode {
  name: string;
}

export interface SankeyLink {
  source: number;
  target: number;
  value: number;
}

export interface MapRegion {
  code: string;
  nom: string;
  budget_total: number;
  projets: ProjetMajeur[];
  centroid: [number, number];
}

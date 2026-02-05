/**
 * Utilitaires de formatage pour le site Budget Bénin
 */

/**
 * Formate un montant en FCFA avec séparateurs de milliers
 * @param amount - Montant en FCFA
 * @param short - Si true, affiche en milliards/millions
 */
export function formatCFA(amount: number, short: boolean = false): string {
  if (short) {
    // Toujours afficher en milliards (Mds)
    if (amount >= 1_000_000_000) {
      const mds = amount / 1_000_000_000;
      // Pour les très grands nombres, formater avec séparateur de milliers
      if (mds >= 1000) {
        return `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(mds)} Mds`;
      }
      return `${mds.toFixed(1)} Mds`;
    }
    if (amount >= 1_000_000) {
      return `${(amount / 1_000_000).toFixed(1)} M`;
    }
  }
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
}

/**
 * Formate un pourcentage
 */
export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Calcule l'évolution en pourcentage
 */
export function calculateEvolution(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Couleurs par secteur
 */
export const sectorColors: Record<string, string> = {
  education: '#3B82F6',      // Bleu
  sante: '#10B981',          // Vert
  agriculture: '#84CC16',    // Vert lime
  infrastructure: '#F59E0B', // Orange
  securite: '#EF4444',       // Rouge
  economie: '#8B5CF6',       // Violet
  social: '#EC4899',         // Rose
  culture: '#06B6D4',        // Cyan
  gouvernance: '#6B7280',    // Gris
};

/**
 * Mapping des codes ministères vers leurs catégories
 */
export const ministereCategoriesMap: Record<string, string> = {
  // Codes numériques
  '022': 'education',  // MEMP
  '020': 'education',  // MESRS
  '021': 'education',  // MESTFP
  // Codes alphabétiques
  MEMP: 'education',
  MESRS: 'education',
  MESTFP: 'education',
  MS: 'sante',
  MASM: 'social',
  MSPORTS: 'culture',
  MTCA: 'culture',
  MEF: 'economie',
  MIC: 'economie',
  MPMEPE: 'economie',
  MEEM: 'infrastructure',
  MND: 'economie',
  MAEP: 'agriculture',
  MAE: 'gouvernance',
  MDN: 'securite',
  MISP: 'securite',
  MJL: 'gouvernance',
  MDC: 'gouvernance',
  MDGL: 'gouvernance',
  MCVT: 'infrastructure',
  MTFP: 'gouvernance',
};

/**
 * Noms complets des ministères
 */
export const ministereNoms: Record<string, string> = {
  // Codes numériques
  '022': "Enseignement Maternel et Primaire",
  '020': "Enseignement Supérieur et Recherche",
  '021': "Enseignement Secondaire et Formation Prof.",
  // Codes alphabétiques
  MEMP: "Enseignement Maternel et Primaire",
  MESRS: "Enseignement Supérieur et Recherche",
  MESTFP: "Enseignement Secondaire et Formation Prof.",
  MS: "Santé",
  MASM: "Affaires Sociales et Microfinance",
  MSPORTS: "Sports",
  MTCA: "Tourisme, Culture et Arts",
  MTFP: "Travail et Fonction Publique",
  MEF: "Économie et Finances",
  MIC: "Industrie et Commerce",
  MPMEPE: "PME et Promotion de l'Emploi",
  MEEM: "Énergie, Eau et Mines",
  MND: "Numérique et Digitalisation",
  MAEP: "Agriculture, Élevage et Pêche",
  MAE: "Affaires Étrangères",
  MDN: "Défense Nationale",
  MISP: "Intérieur et Sécurité Publique",
  MJL: "Justice et Législation",
  MDC: "Décentralisation",
  MDGL: "Décentralisation et Gouvernance Locale",
  MCVT: "Cadre de Vie et Transports",
};

/**
 * Noms courts pour l'affichage (treemap, graphiques)
 */
export const ministereNomsShort: Record<string, string> = {
  // Codes numériques - Education
  '022': "MEMP",      // Maternel & Primaire
  '020': "MESRS",     // Supérieur & Recherche
  '021': "MESTFP",    // Secondaire & Formation
  // Codes alphabétiques
  MEMP: "MEMP",
  MESRS: "MESRS",
  MESTFP: "MESTFP",
  MS: "MS",
  MASM: "MASM",
  MSPORTS: "MSPORTS",
  MTCA: "MTCA",
  MTFP: "MTFP",
  MEF: "MEF",
  MIC: "MIC",
  MPMEPE: "MPMEPE",
  MEEM: "MEEM",
  MND: "MND",
  MAEP: "MAEP",
  MAE: "MAE",
  MDN: "MDN",
  MISP: "MISP",
  MJL: "MJL",
  MDC: "MDC",
  MDGL: "MDGL",
  MCVT: "MCVT",
};

/**
 * Obtient le nom court d'un ministère pour l'affichage
 */
export function getMinistryShortName(code: string): string {
  return ministereNomsShort[code] || code;
}

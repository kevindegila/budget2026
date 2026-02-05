'use client';

import React, { useState, useMemo } from 'react';
import { formatCFA } from '@/utils/formatters';

// Données de base 2026
const BASE = {
  pib: 15_545_900_000_000,
  recettes: 2_645_976_000_000,
  depenses: 3_065_133_000_000,
  deficit: 419_157_000_000,
  dette: 7_850_000_000_000, // ~50.5% du PIB
  croissance: 7.5,
  inflation: 2.0,
  population: 13_500_000,
  pressionFiscale: 14.4,
};

// Profils citoyens avec leurs besoins spécifiques
const PROFILS_CITOYENS = [
  {
    id: 'parent',
    nom: 'Parent d\'élève',
    icon: '👨‍👩‍👧‍👦',
    description: 'Famille avec 3 enfants scolarisés',
    membres: 5,
    secteursPrioritaires: ['education', 'sante', 'social'],
    metriques: {
      enfantsScolarises: 3,
      coutScolariteAnnuel: 45_000, // Par enfant
      visitesSanteAnnuelles: 8,
    },
  },
  {
    id: 'agriculteur',
    nom: 'Agriculteur',
    icon: '👨‍🌾',
    description: 'Exploitant agricole de 2 hectares',
    membres: 6,
    secteursPrioritaires: ['agriculture', 'infrastructure', 'social'],
    metriques: {
      hectares: 2,
      subventionParHa: 50_000,
      besoinsRoutes: true,
    },
  },
  {
    id: 'commercant',
    nom: 'Commerçant(e)',
    icon: '🏪',
    description: 'Petit commerce au marché',
    membres: 4,
    secteursPrioritaires: ['infrastructure', 'securite', 'social'],
    metriques: {
      impotsMensuels: 15_000,
      besoinsElectricite: true,
    },
  },
  {
    id: 'etudiant',
    nom: 'Étudiant(e)',
    icon: '🎓',
    description: 'Étudiant à l\'université',
    membres: 1,
    secteursPrioritaires: ['education', 'infrastructure', 'social'],
    metriques: {
      bourseMensuelle: 25_000,
      fraisUniversitaires: 50_000,
    },
  },
  {
    id: 'retraite',
    nom: 'Retraité(e)',
    icon: '👴',
    description: 'Ancien fonctionnaire',
    membres: 2,
    secteursPrioritaires: ['sante', 'social', 'securite'],
    metriques: {
      pensionMensuelle: 85_000,
      visitesSanteAnnuelles: 12,
    },
  },
];

// Secteurs avec impacts concrets
const SECTEURS = [
  {
    id: 'education',
    nom: 'Éducation',
    budget: 609_583_000_000,
    icon: '📚',
    color: 'blue',
    impacts: {
      unitCost: 500_000_000, // Coût d'une école
      unitName: 'écoles',
      teacherCost: 3_000_000, // Salaire annuel enseignant
      teacherName: 'enseignants',
      multiplier: 1.8, // Impact sur la croissance future
    },
    description: 'Chaque milliard investi = 2 écoles ou 333 enseignants',
  },
  {
    id: 'sante',
    nom: 'Santé',
    budget: 198_055_000_000,
    icon: '🏥',
    color: 'green',
    impacts: {
      unitCost: 2_000_000_000, // Coût d'un centre de santé
      unitName: 'centres de santé',
      teacherCost: 4_000_000, // Salaire personnel soignant
      teacherName: 'soignants',
      multiplier: 1.5,
    },
    description: 'Chaque milliard = 1 centre de santé ou 250 soignants',
  },
  {
    id: 'infrastructure',
    nom: 'Infrastructures',
    budget: 757_247_000_000,
    icon: '🛣️',
    color: 'orange',
    impacts: {
      unitCost: 1_500_000_000, // Coût par km de route bitumée
      unitName: 'km de routes',
      teacherCost: 50_000_000_000, // Coût d'un pont
      teacherName: 'ponts',
      multiplier: 2.2,
    },
    description: 'Chaque 1.5 milliard = 1 km de route bitumée',
  },
  {
    id: 'agriculture',
    nom: 'Agriculture',
    budget: 147_458_000_000,
    icon: '🌾',
    color: 'lime',
    impacts: {
      unitCost: 100_000_000, // Coût aménagement périmètre irrigué (ha)
      unitName: 'hectares irrigués',
      teacherCost: 500_000, // Subvention par agriculteur
      teacherName: 'agriculteurs soutenus',
      multiplier: 1.6,
    },
    description: 'Chaque milliard = 10 ha irrigués ou 2000 agriculteurs aidés',
  },
  {
    id: 'securite',
    nom: 'Sécurité & Défense',
    budget: 238_526_000_000,
    icon: '🛡️',
    color: 'red',
    impacts: {
      unitCost: 1_000_000_000, // Coût commissariat
      unitName: 'commissariats',
      teacherCost: 2_500_000, // Salaire agent
      teacherName: 'agents recrutés',
      multiplier: 1.2,
    },
    description: 'Chaque milliard = 1 commissariat ou 400 agents',
  },
  {
    id: 'social',
    nom: 'Protection sociale',
    budget: 147_414_000_000,
    icon: '🤝',
    color: 'pink',
    impacts: {
      unitCost: 50_000, // Aide par bénéficiaire
      unitName: 'familles aidées',
      teacherCost: 100_000, // Microcrédit moyen
      teacherName: 'microcrédits accordés',
      multiplier: 1.4,
    },
    description: 'Chaque milliard = 20 000 familles aidées',
  },
];

// Scénarios prédéfinis
const SCENARIOS: Array<{
  id: string;
  nom: string;
  description: string;
  icon: string;
  adjustments: Record<string, number>;
  pressionFiscale: number;
  croissance: number;
}> = [
  {
    id: 'actuel',
    nom: 'Budget actuel 2026',
    description: 'Le budget tel que voté par l\'Assemblée Nationale',
    icon: '📋',
    adjustments: {},
    pressionFiscale: 14.4,
    croissance: 7.5,
  },
  {
    id: 'social',
    nom: 'Priorité sociale',
    description: 'Focus sur l\'éducation, la santé et la protection sociale',
    icon: '❤️',
    adjustments: { education: 20, sante: 25, social: 30, infrastructure: -10, securite: -5 },
    pressionFiscale: 15.5,
    croissance: 7.0,
  },
  {
    id: 'croissance',
    nom: 'Priorité croissance',
    description: 'Investissements massifs dans les infrastructures',
    icon: '🚀',
    adjustments: { infrastructure: 30, agriculture: 20, education: 5, sante: -5, social: -10 },
    pressionFiscale: 14.4,
    croissance: 8.5,
  },
  {
    id: 'austerite',
    nom: 'Austérité',
    description: 'Réduction des dépenses pour diminuer le déficit',
    icon: '📉',
    adjustments: { education: -10, sante: -10, infrastructure: -15, social: -15, securite: -5, agriculture: -10 },
    pressionFiscale: 13.5,
    croissance: 5.5,
  },
  {
    id: 'crise',
    nom: 'Scénario de crise',
    description: 'Que se passe-t-il si l\'économie ralentit fortement ?',
    icon: '⚠️',
    adjustments: { education: -5, sante: 10, social: 20, infrastructure: -20 },
    pressionFiscale: 13.0,
    croissance: 3.0,
  },
  {
    id: 'ideal',
    nom: 'Scénario optimiste',
    description: 'Forte croissance permettant plus d\'investissements',
    icon: '🌟',
    adjustments: { education: 15, sante: 15, infrastructure: 20, agriculture: 15, social: 10 },
    pressionFiscale: 16.0,
    croissance: 10.0,
  },
];

export default function SimulateurPage() {
  const [adjustments, setAdjustments] = useState<Record<string, number>>({});
  const [pressionFiscale, setPressionFiscale] = useState(14.4);
  const [croissance, setCroissance] = useState(7.5);
  const [selectedScenario, setSelectedScenario] = useState('actuel');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [projectionYears, setProjectionYears] = useState(5);
  const [selectedProfil, setSelectedProfil] = useState('parent');

  // Appliquer un scénario
  const applyScenario = (scenarioId: string) => {
    const scenario = SCENARIOS.find(s => s.id === scenarioId);
    if (scenario) {
      setSelectedScenario(scenarioId);
      setAdjustments(scenario.adjustments);
      setPressionFiscale(scenario.pressionFiscale);
      setCroissance(scenario.croissance);
    }
  };

  // Calculs de simulation
  const simulation = useMemo(() => {
    const years: Array<{
      annee: number;
      pib: number;
      recettes: number;
      depenses: number;
      deficit: number;
      deficitPib: number;
      dette: number;
      dettePib: number;
      secteurs: any[];
      croissanceEffective: number;
    }> = [];
    let pibCumule = BASE.pib;
    let detteCumulee = BASE.dette;
    let deficitCumule = 0;

    for (let i = 0; i < projectionYears; i++) {
      const annee = 2026 + i;

      // Croissance du PIB (décroissante si déficit trop élevé)
      const facteurDette = detteCumulee / pibCumule > 0.7 ? 0.9 : 1;
      const croissanceEffective = i === 0 ? croissance : croissance * facteurDette * (1 - i * 0.05);
      pibCumule = pibCumule * (1 + Math.max(croissanceEffective, 1) / 100);

      // Recettes
      const recettes = pibCumule * (pressionFiscale / 100) * (1 + i * 0.02); // légère amélioration collecte

      // Dépenses par secteur
      let depensesTotal = 0;
      const secteursAnnee = SECTEURS.map(secteur => {
        const adj = (adjustments[secteur.id] || 0) / 100;
        const budgetBase = secteur.budget * (1 + i * 0.03); // inflation
        const budget = budgetBase * (1 + adj);
        depensesTotal += budget;

        // Calcul des impacts concrets
        const variation = budget - secteur.budget;
        const unitsGained = Math.floor(variation / secteur.impacts.unitCost);
        const personnelGained = Math.floor(variation / secteur.impacts.teacherCost);

        return {
          ...secteur,
          budget,
          variation,
          unitsGained,
          personnelGained,
        };
      });

      // Autres dépenses (non sectorielles)
      const autresDepenses = (BASE.depenses - SECTEURS.reduce((s, sec) => s + sec.budget, 0)) * (1 + i * 0.03);
      depensesTotal += autresDepenses;

      // Déficit et dette
      const deficit = depensesTotal - recettes;
      deficitCumule += deficit;
      detteCumulee += deficit;
      const deficitPib = (deficit / pibCumule) * 100;
      const dettePib = (detteCumulee / pibCumule) * 100;

      years.push({
        annee,
        pib: pibCumule,
        recettes,
        depenses: depensesTotal,
        deficit,
        deficitPib,
        dette: detteCumulee,
        dettePib,
        secteurs: secteursAnnee,
        croissanceEffective,
      });
    }

    // Impacts cumulés sur la période
    const impactsCumules = SECTEURS.map(secteur => {
      const totalVariation = years.reduce((sum, y) => {
        const s = y.secteurs.find(sec => sec.id === secteur.id);
        return sum + (s?.variation || 0);
      }, 0);
      return {
        ...secteur,
        totalVariation,
        unitsTotal: Math.floor(Math.abs(totalVariation) / secteur.impacts.unitCost),
        personnelTotal: Math.floor(Math.abs(totalVariation) / secteur.impacts.teacherCost),
        isPositive: totalVariation >= 0,
      };
    });

    // Analyse de soutenabilité
    const dernierAn = years[years.length - 1];
    const alertes = [];

    if (dernierAn.deficitPib > 3) {
      alertes.push({ type: 'danger', message: `Déficit de ${dernierAn.deficitPib.toFixed(1)}% du PIB en ${dernierAn.annee} (seuil UEMOA: 3%)` });
    }
    if (dernierAn.dettePib > 70) {
      alertes.push({ type: 'danger', message: `Dette de ${dernierAn.dettePib.toFixed(1)}% du PIB en ${dernierAn.annee} (seuil UEMOA: 70%)` });
    }
    if (dernierAn.dettePib > 60 && dernierAn.dettePib <= 70) {
      alertes.push({ type: 'warning', message: `Dette à surveiller: ${dernierAn.dettePib.toFixed(1)}% du PIB` });
    }
    if (dernierAn.croissanceEffective < 4) {
      alertes.push({ type: 'warning', message: `Croissance faible: ${dernierAn.croissanceEffective.toFixed(1)}% en ${dernierAn.annee}` });
    }

    // Suggestions intelligentes
    const suggestions = [];
    if (dernierAn.deficitPib > 3) {
      suggestions.push('Augmentez la pression fiscale ou réduisez certaines dépenses pour respecter les critères UEMOA.');
    }
    if ((adjustments.education || 0) < 0) {
      suggestions.push('Attention: réduire l\'éducation peut affecter la croissance future et le capital humain.');
    }
    if ((adjustments.infrastructure || 0) > 25 && (adjustments.social || 0) < 0) {
      suggestions.push('Un déséquilibre infrastructures/social peut créer des tensions sociales malgré la croissance.');
    }
    if (pressionFiscale > 16) {
      suggestions.push('Une pression fiscale élevée peut freiner l\'activité économique et l\'investissement privé.');
    }
    if (dernierAn.dettePib > 55 && dernierAn.dettePib < 70) {
      suggestions.push('La dette augmente. Envisagez de réduire le déficit pour stabiliser le ratio dette/PIB.');
    }

    return {
      years,
      impactsCumules,
      alertes,
      suggestions,
      estSoutenable: dernierAn.deficitPib <= 3 && dernierAn.dettePib <= 70,
    };
  }, [adjustments, pressionFiscale, croissance, projectionYears]);

  const dernierAn = simulation.years[simulation.years.length - 1];
  const premierAn = simulation.years[0];

  // Calcul de l'impact par citoyen
  const impactCitoyen = useMemo(() => {
    const profil = PROFILS_CITOYENS.find(p => p.id === selectedProfil) || PROFILS_CITOYENS[0];
    const depensesAnnee = premierAn.depenses;

    // Calculs par habitant
    const parHabitant = depensesAnnee / BASE.population;
    const parFamille = parHabitant * profil.membres;
    const parJour = parHabitant / 365;
    const parMois = parHabitant / 12;

    // Répartition par secteur pour ce citoyen
    const secteursCitoyen = SECTEURS.map(secteur => {
      const budgetSecteur = secteur.budget * (1 + (adjustments[secteur.id] || 0) / 100);
      const partParHabitant = budgetSecteur / BASE.population;
      const estPrioritaire = profil.secteursPrioritaires.includes(secteur.id);

      return {
        ...secteur,
        budgetTotal: budgetSecteur,
        partParHabitant,
        partParFamille: partParHabitant * profil.membres,
        estPrioritaire,
      };
    }).sort((a, b) => (b.estPrioritaire ? 1 : 0) - (a.estPrioritaire ? 1 : 0));

    // Impacts concrets selon le profil
    const impactsConcrets: { label: string; valeur: string; evolution: string; icon: string }[] = [];

    if (profil.id === 'parent') {
      const budgetEduc = SECTEURS.find(s => s.id === 'education')!.budget * (1 + (adjustments.education || 0) / 100);
      const parEnfant = (budgetEduc / BASE.population) * 0.3; // 30% pour scolarisés
      impactsConcrets.push({
        label: 'Budget éducation par enfant',
        valeur: formatCFA(parEnfant * 3, false), // 3 enfants
        evolution: `${adjustments.education || 0 > 0 ? '+' : ''}${adjustments.education || 0}%`,
        icon: '📚',
      });

      const budgetSante = SECTEURS.find(s => s.id === 'sante')!.budget * (1 + (adjustments.sante || 0) / 100);
      const parVisite = budgetSante / (BASE.population * 4); // 4 visites/an moyenne
      impactsConcrets.push({
        label: 'Subvention santé (8 visites/an)',
        valeur: formatCFA(parVisite * 8, false),
        evolution: `${adjustments.sante || 0 > 0 ? '+' : ''}${adjustments.sante || 0}%`,
        icon: '🏥',
      });
    }

    if (profil.id === 'agriculteur') {
      const budgetAgri = SECTEURS.find(s => s.id === 'agriculture')!.budget * (1 + (adjustments.agriculture || 0) / 100);
      const parAgriculteur = budgetAgri / 1_500_000; // ~1.5M agriculteurs
      impactsConcrets.push({
        label: 'Appui par agriculteur',
        valeur: formatCFA(parAgriculteur, false),
        evolution: `${adjustments.agriculture || 0 > 0 ? '+' : ''}${adjustments.agriculture || 0}%`,
        icon: '🌾',
      });

      const budgetInfra = SECTEURS.find(s => s.id === 'infrastructure')!.budget * (1 + (adjustments.infrastructure || 0) / 100);
      const kmRoutes = budgetInfra / 1_500_000_000 * 0.3; // 30% pour routes rurales
      impactsConcrets.push({
        label: 'Km de pistes rurales',
        valeur: `${Math.round(kmRoutes)} km`,
        evolution: `${adjustments.infrastructure || 0 > 0 ? '+' : ''}${adjustments.infrastructure || 0}%`,
        icon: '🛣️',
      });
    }

    if (profil.id === 'commercant') {
      const budgetSecu = SECTEURS.find(s => s.id === 'securite')!.budget * (1 + (adjustments.securite || 0) / 100);
      const commissariats = Math.round(budgetSecu / 1_000_000_000 * 0.1);
      impactsConcrets.push({
        label: 'Nouveaux commissariats',
        valeur: `${commissariats}`,
        evolution: `${adjustments.securite || 0 > 0 ? '+' : ''}${adjustments.securite || 0}%`,
        icon: '🛡️',
      });

      const budgetInfra = SECTEURS.find(s => s.id === 'infrastructure')!.budget * (1 + (adjustments.infrastructure || 0) / 100);
      impactsConcrets.push({
        label: 'Investissement marchés/électricité',
        valeur: formatCFA(budgetInfra * 0.05 / 500_000, false), // Par commerçant
        evolution: `${adjustments.infrastructure || 0 > 0 ? '+' : ''}${adjustments.infrastructure || 0}%`,
        icon: '💡',
      });
    }

    if (profil.id === 'etudiant') {
      const budgetEduc = SECTEURS.find(s => s.id === 'education')!.budget * (1 + (adjustments.education || 0) / 100);
      const parEtudiant = budgetEduc * 0.15 / 150_000; // 15% supérieur, 150k étudiants
      impactsConcrets.push({
        label: 'Budget par étudiant',
        valeur: formatCFA(parEtudiant, false),
        evolution: `${adjustments.education || 0 > 0 ? '+' : ''}${adjustments.education || 0}%`,
        icon: '🎓',
      });

      const budgetSocial = SECTEURS.find(s => s.id === 'social')!.budget * (1 + (adjustments.social || 0) / 100);
      const bourses = budgetSocial * 0.05 / 50_000; // 5% pour bourses, 50k boursiers
      impactsConcrets.push({
        label: 'Bourse moyenne annuelle',
        valeur: formatCFA(bourses, false),
        evolution: `${adjustments.social || 0 > 0 ? '+' : ''}${adjustments.social || 0}%`,
        icon: '💰',
      });
    }

    if (profil.id === 'retraite') {
      const budgetSante = SECTEURS.find(s => s.id === 'sante')!.budget * (1 + (adjustments.sante || 0) / 100);
      const parVisite = budgetSante / (BASE.population * 4);
      impactsConcrets.push({
        label: 'Subvention santé (12 visites/an)',
        valeur: formatCFA(parVisite * 12, false),
        evolution: `${adjustments.sante || 0 > 0 ? '+' : ''}${adjustments.sante || 0}%`,
        icon: '🏥',
      });

      const budgetSocial = SECTEURS.find(s => s.id === 'social')!.budget * (1 + (adjustments.social || 0) / 100);
      impactsConcrets.push({
        label: 'Protection sociale seniors',
        valeur: formatCFA(budgetSocial * 0.2 / 800_000, false), // 20% pour seniors, 800k seniors
        evolution: `${adjustments.social || 0 > 0 ? '+' : ''}${adjustments.social || 0}%`,
        icon: '🤝',
      });
    }

    return {
      profil,
      parHabitant,
      parFamille,
      parJour,
      parMois,
      secteursCitoyen,
      impactsConcrets,
    };
  }, [selectedProfil, adjustments, premierAn.depenses]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-900">
            🎛️ Simulateur de Budget Intelligent
          </h1>
          <p className="text-gray-600 mt-2">
            Explorez différents scénarios budgétaires et voyez leur impact sur 5 ans
          </p>
        </div>

        {/* Scénarios prédéfinis */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">📊 Choisir un scénario</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {SCENARIOS.map(scenario => (
              <button
                key={scenario.id}
                onClick={() => applyScenario(scenario.id)}
                className={`p-4 rounded-xl text-left transition-all ${
                  selectedScenario === scenario.id
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-900'
                }`}
              >
                <span className="text-2xl block mb-2">{scenario.icon}</span>
                <span className="font-medium text-sm block">{scenario.nom}</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4">
            {SCENARIOS.find(s => s.id === selectedScenario)?.description}
          </p>
        </div>

        {/* Section Impact par citoyen */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl shadow-sm p-6 mb-8 border border-purple-200">
          <h2 className="text-lg font-bold text-gray-900 mb-4">👤 Votre part du budget</h2>

          {/* Sélection du profil */}
          <div className="flex flex-wrap gap-2 mb-6">
            {PROFILS_CITOYENS.map(profil => (
              <button
                key={profil.id}
                onClick={() => setSelectedProfil(profil.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedProfil === profil.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-purple-100 border border-gray-200'
                }`}
              >
                {profil.icon} {profil.nom}
              </button>
            ))}
          </div>

          {/* Résumé du profil */}
          <div className="bg-white rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">{impactCitoyen.profil.icon}</span>
              <div>
                <h3 className="font-bold text-gray-900">{impactCitoyen.profil.nom}</h3>
                <p className="text-sm text-gray-500">{impactCitoyen.profil.description}</p>
              </div>
            </div>

            {/* Chiffres clés personnalisés */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="bg-purple-50 rounded-lg p-3 text-center">
                <p className="text-xs text-purple-600 mb-1">Par habitant/an</p>
                <p className="text-xl font-bold text-purple-800">{formatCFA(impactCitoyen.parHabitant, true)}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <p className="text-xs text-blue-600 mb-1">Pour votre famille</p>
                <p className="text-xl font-bold text-blue-800">{formatCFA(impactCitoyen.parFamille, true)}</p>
                <p className="text-xs text-blue-500">{impactCitoyen.profil.membres} personnes</p>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <p className="text-xs text-green-600 mb-1">Par mois</p>
                <p className="text-xl font-bold text-green-800">{formatCFA(impactCitoyen.parMois, true)}</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 text-center">
                <p className="text-xs text-amber-600 mb-1">Par jour</p>
                <p className="text-xl font-bold text-amber-800">{formatCFA(impactCitoyen.parJour, false)}</p>
              </div>
            </div>
          </div>

          {/* Impacts concrets selon le profil */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {impactCitoyen.impactsConcrets.map((impact, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{impact.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{impact.label}</p>
                    <p className="text-xs text-gray-500">Variation: {impact.evolution}</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-gray-900">{impact.valeur}</span>
              </div>
            ))}
          </div>

          {/* Répartition pour ce profil */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Répartition de votre part par secteur</h3>
            <div className="space-y-2">
              {impactCitoyen.secteursCitoyen.slice(0, 6).map(secteur => {
                const pct = (secteur.partParHabitant / impactCitoyen.parHabitant) * 100;
                return (
                  <div key={secteur.id} className="flex items-center gap-2">
                    <span className="w-6">{secteur.icon}</span>
                    <span className="w-28 text-sm text-gray-700">{secteur.nom}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-4 overflow-hidden">
                      <div
                        className={`h-full ${secteur.estPrioritaire ? 'bg-purple-500' : 'bg-gray-400'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-20 text-right text-sm font-medium">
                      {formatCFA(secteur.partParHabitant, true)}
                    </span>
                    {secteur.estPrioritaire && (
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">Prioritaire</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Message pédagogique */}
          <div className="mt-6 p-4 bg-white rounded-lg border-l-4 border-purple-500">
            <p className="text-sm text-gray-700">
              <strong>Ce que cela signifie :</strong> En tant que <strong>{impactCitoyen.profil.nom.toLowerCase()}</strong>,
              l&apos;État investit <strong>{formatCFA(impactCitoyen.parFamille, true)}</strong> par an pour votre famille
              de {impactCitoyen.profil.membres} personnes. Cet argent finance les routes, les écoles, les hôpitaux
              et les services publics que vous utilisez quotidiennement.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne gauche : Paramètres */}
          <div className="lg:col-span-2 space-y-6">
            {/* Paramètres macro */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-900">⚙️ Paramètres économiques</h2>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  {showAdvanced ? 'Masquer' : 'Afficher'} les détails
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pression fiscale
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="10"
                      max="20"
                      step="0.5"
                      value={pressionFiscale}
                      onChange={(e) => {
                        setPressionFiscale(parseFloat(e.target.value));
                        setSelectedScenario('custom');
                      }}
                      className="flex-1"
                    />
                    <span className="text-lg font-bold text-blue-600 w-14">{pressionFiscale}%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Croissance PIB
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="1"
                      max="12"
                      step="0.5"
                      value={croissance}
                      onChange={(e) => {
                        setCroissance(parseFloat(e.target.value));
                        setSelectedScenario('custom');
                      }}
                      className="flex-1"
                    />
                    <span className="text-lg font-bold text-green-600 w-14">{croissance}%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Projection
                  </label>
                  <select
                    value={projectionYears}
                    onChange={(e) => setProjectionYears(parseInt(e.target.value))}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value={3}>3 ans (2026-2028)</option>
                    <option value={5}>5 ans (2026-2030)</option>
                    <option value={10}>10 ans (2026-2035)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Ajustements sectoriels */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">💰 Ajuster par secteur</h2>

              <div className="space-y-4">
                {SECTEURS.map(secteur => {
                  const adj = adjustments[secteur.id] || 0;
                  const impact = simulation.impactsCumules.find(i => i.id === secteur.id);

                  return (
                    <div key={secteur.id} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{secteur.icon}</span>
                          <div>
                            <span className="font-medium text-gray-900">{secteur.nom}</span>
                            <p className="text-xs text-gray-500">Base: {formatCFA(secteur.budget, true)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-xl font-bold ${
                            adj > 0 ? 'text-green-600' : adj < 0 ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {adj > 0 ? '+' : ''}{adj}%
                          </span>
                          {showAdvanced && impact && (
                            <p className="text-xs text-gray-500">
                              {impact.isPositive ? '+' : '-'}{impact.unitsTotal} {secteur.impacts.unitName}
                            </p>
                          )}
                        </div>
                      </div>
                      <input
                        type="range"
                        min="-30"
                        max="50"
                        step="5"
                        value={adj}
                        onChange={(e) => {
                          setAdjustments({ ...adjustments, [secteur.id]: parseInt(e.target.value) });
                          setSelectedScenario('custom');
                        }}
                        className="w-full"
                      />
                      {showAdvanced && (
                        <p className="text-xs text-gray-400 mt-1">{secteur.description}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Graphique d'évolution */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">📈 Évolution sur {projectionYears} ans</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-500 border-b">
                      <th className="text-left py-2">Année</th>
                      <th className="text-right py-2">PIB</th>
                      <th className="text-right py-2">Recettes</th>
                      <th className="text-right py-2">Dépenses</th>
                      <th className="text-right py-2">Déficit/PIB</th>
                      <th className="text-right py-2">Dette/PIB</th>
                    </tr>
                  </thead>
                  <tbody>
                    {simulation.years.map((year, idx) => (
                      <tr key={year.annee} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                        <td className="py-2 font-medium">{year.annee}</td>
                        <td className="text-right">{formatCFA(year.pib, true)}</td>
                        <td className="text-right text-green-600">{formatCFA(year.recettes, true)}</td>
                        <td className="text-right text-red-600">{formatCFA(year.depenses, true)}</td>
                        <td className={`text-right font-medium ${year.deficitPib > 3 ? 'text-red-600' : 'text-gray-900'}`}>
                          {year.deficitPib.toFixed(1)}%
                        </td>
                        <td className={`text-right font-medium ${year.dettePib > 70 ? 'text-red-600' : year.dettePib > 60 ? 'text-amber-600' : 'text-gray-900'}`}>
                          {year.dettePib.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Barre visuelle dette */}
              <div className="mt-6">
                <p className="text-sm text-gray-600 mb-2">Trajectoire de la dette (% du PIB)</p>
                <div className="h-8 bg-gray-200 rounded-full overflow-hidden flex">
                  {simulation.years.map((year, idx) => (
                    <div
                      key={year.annee}
                      className={`h-full flex items-center justify-center text-xs text-white font-medium ${
                        year.dettePib > 70 ? 'bg-red-500' :
                        year.dettePib > 60 ? 'bg-amber-500' :
                        year.dettePib > 50 ? 'bg-blue-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${100 / simulation.years.length}%` }}
                    >
                      {year.dettePib.toFixed(0)}%
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>2026</span>
                  <span className="text-red-500">Seuil UEMOA: 70%</span>
                  <span>{2025 + projectionYears}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite : Résultats */}
          <div className="space-y-6">
            {/* Indicateur principal */}
            <div className={`rounded-xl p-6 ${
              simulation.estSoutenable ? 'bg-green-50 border-2 border-green-300' : 'bg-red-50 border-2 border-red-300'
            }`}>
              <div className="text-center">
                <span className="text-5xl">{simulation.estSoutenable ? '✅' : '🚨'}</span>
                <h3 className={`text-xl font-bold mt-3 ${
                  simulation.estSoutenable ? 'text-green-800' : 'text-red-800'
                }`}>
                  {simulation.estSoutenable ? 'Scénario soutenable' : 'Scénario risqué'}
                </h3>
                <p className={`text-sm mt-2 ${
                  simulation.estSoutenable ? 'text-green-600' : 'text-red-600'
                }`}>
                  Déficit {dernierAn.deficitPib.toFixed(1)}% | Dette {dernierAn.dettePib.toFixed(1)}% du PIB en {dernierAn.annee}
                </p>
              </div>
            </div>

            {/* Alertes */}
            {simulation.alertes.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-3">⚠️ Alertes</h3>
                <div className="space-y-2">
                  {simulation.alertes.map((alerte, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg text-sm ${
                        alerte.type === 'danger' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {alerte.message}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            {simulation.suggestions.length > 0 && (
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-bold text-blue-900 mb-3">💡 Suggestions</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  {simulation.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span>•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Impact concret */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4">🏗️ Impact concret sur {projectionYears} ans</h3>
              <div className="space-y-3">
                {simulation.impactsCumules
                  .filter(i => i.totalVariation !== 0)
                  .sort((a, b) => Math.abs(b.totalVariation) - Math.abs(a.totalVariation))
                  .map(impact => (
                    <div key={impact.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <span>{impact.icon}</span>
                        <span className="text-sm text-gray-700">{impact.nom}</span>
                      </div>
                      <div className={`text-right ${impact.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                        <span className="font-bold">
                          {impact.isPositive ? '+' : '-'}{impact.unitsTotal}
                        </span>
                        <span className="text-xs ml-1">{impact.impacts.unitName}</span>
                      </div>
                    </div>
                  ))}
              </div>

              {simulation.impactsCumules.every(i => i.totalVariation === 0) && (
                <p className="text-gray-500 text-sm text-center py-4">
                  Ajustez les curseurs pour voir l&apos;impact concret
                </p>
              )}
            </div>

            {/* Résumé chiffré */}
            <div className="bg-gray-900 text-white rounded-xl p-6">
              <h3 className="font-bold mb-4">📊 Résumé {dernierAn.annee}</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">PIB</span>
                  <span className="font-bold">{formatCFA(dernierAn.pib, true)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Recettes</span>
                  <span className="font-bold text-green-400">{formatCFA(dernierAn.recettes, true)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Dépenses</span>
                  <span className="font-bold text-red-400">{formatCFA(dernierAn.depenses, true)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-700 pt-2">
                  <span className="text-gray-400">Dette totale</span>
                  <span className="font-bold">{formatCFA(dernierAn.dette, true)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Note pédagogique */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-bold text-blue-900 mb-2">🎓 Ce que ce simulateur vous apprend</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
            <div>
              <strong>Arbitrages nécessaires</strong>
              <p>On ne peut pas tout augmenter sans conséquence. Plus de dépenses = plus d&apos;impôts ou plus de dette.</p>
            </div>
            <div>
              <strong>Effet du temps</strong>
              <p>Les déficits s&apos;accumulent en dette. Un petit déficit chaque année peut devenir un gros problème.</p>
            </div>
            <div>
              <strong>Croissance et recettes</strong>
              <p>Une économie qui croît génère plus de recettes fiscales, permettant plus d&apos;investissements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

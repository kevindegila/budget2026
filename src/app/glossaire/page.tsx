'use client';

import React, { useState } from 'react';

interface Term {
  term: string;
  definition: string;
  example?: string;
  category: string;
}

const glossaryTerms: Term[] = [
  // Termes généraux
  {
    term: "Budget de l'État",
    definition: "Document qui prévoit et autorise les recettes (argent qui rentre) et les dépenses (argent qui sort) de l'État pour une année. C'est comme le budget d'un ménage, mais à l'échelle du pays.",
    example: "En 2026, le budget du Bénin est de 3 784 milliards FCFA.",
    category: "general"
  },
  {
    term: "Loi de Finances",
    definition: "Texte voté par l'Assemblée Nationale qui autorise le gouvernement à collecter les impôts et à dépenser l'argent public pour l'année à venir.",
    category: "general"
  },
  {
    term: "Exercice budgétaire",
    definition: "Période d'une année (du 1er janvier au 31 décembre) pendant laquelle le budget est exécuté.",
    category: "general"
  },

  // PIB et économie
  {
    term: "PIB (Produit Intérieur Brut)",
    definition: "Valeur totale de tout ce que le pays produit en une année (biens et services). C'est la mesure de la richesse créée par l'économie nationale.",
    example: "Le PIB du Bénin en 2026 est estimé à 15 546 milliards FCFA. Si on divise par 13 millions d'habitants, cela fait environ 1,2 million FCFA par personne par an.",
    category: "economie"
  },
  {
    term: "PIB nominal vs PIB réel",
    definition: "Le PIB nominal est calculé aux prix actuels. Le PIB réel est corrigé de l'inflation pour mesurer la vraie croissance de la production.",
    example: "Si les prix augmentent de 2% et le PIB nominal de 5%, la croissance réelle est d'environ 3%.",
    category: "economie"
  },
  {
    term: "Croissance économique",
    definition: "Augmentation de la richesse produite par le pays d'une année à l'autre, exprimée en pourcentage.",
    example: "Une croissance de 7,5% signifie que l'économie béninoise produit 7,5% de richesse en plus qu'en 2025.",
    category: "economie"
  },
  {
    term: "Inflation",
    definition: "Hausse générale des prix. Quand l'inflation est de 2%, ce qui coûtait 100 FCFA coûte maintenant 102 FCFA.",
    example: "Avec une inflation de 2%, votre pouvoir d'achat diminue si vos revenus n'augmentent pas d'au moins 2%.",
    category: "economie"
  },

  // Recettes
  {
    term: "Recettes fiscales",
    definition: "Argent collecté par l'État via les impôts et taxes (TVA, impôt sur le revenu, droits de douane, etc.).",
    example: "En 2026, les recettes fiscales représentent 2 356 milliards FCFA, soit 62% des ressources de l'État.",
    category: "recettes"
  },
  {
    term: "Pression fiscale",
    definition: "Part des recettes fiscales dans le PIB. Elle mesure le niveau d'imposition dans le pays.",
    example: "Une pression fiscale de 14,4% signifie que sur 100 FCFA de richesse créée, l'État en prélève 14,4 FCFA en impôts.",
    category: "recettes"
  },
  {
    term: "Recettes non fiscales",
    definition: "Revenus de l'État qui ne proviennent pas des impôts : revenus du domaine public, dividendes des entreprises publiques, amendes, etc.",
    category: "recettes"
  },
  {
    term: "Dons et appuis budgétaires",
    definition: "Argent donné par des pays partenaires ou organisations internationales pour aider le Bénin.",
    category: "recettes"
  },

  // Dépenses
  {
    term: "Dépenses de personnel",
    definition: "Salaires et avantages des fonctionnaires (enseignants, médecins, policiers, agents de l'État...).",
    example: "644 milliards FCFA en 2026, soit 21% des dépenses totales.",
    category: "depenses"
  },
  {
    term: "Dépenses de fonctionnement",
    definition: "Achats nécessaires au fonctionnement quotidien de l'État : fournitures, carburant, électricité des bâtiments publics, etc.",
    category: "depenses"
  },
  {
    term: "Transferts et subventions",
    definition: "Argent versé par l'État à d'autres entités : collectivités locales, entreprises publiques, aides sociales aux citoyens.",
    example: "Les bourses scolaires, les subventions aux agriculteurs, les aides aux communes sont des transferts.",
    category: "depenses"
  },
  {
    term: "Dépenses d'investissement",
    definition: "Argent utilisé pour construire ou acquérir des infrastructures durables : routes, écoles, hôpitaux, ponts...",
    example: "1 212 milliards FCFA d'investissements en 2026, soit 40% des dépenses - le Bénin investit massivement.",
    category: "depenses"
  },
  {
    term: "Service de la dette",
    definition: "Remboursement des emprunts de l'État : le principal (capital emprunté) et les intérêts.",
    example: "267 milliards FCFA d'intérêts à payer en 2026.",
    category: "depenses"
  },

  // Dette et déficit
  {
    term: "Déficit budgétaire",
    definition: "Situation où l'État dépense plus qu'il ne gagne. La différence doit être financée par des emprunts.",
    example: "Déficit 2026 = 419 milliards FCFA (2,7% du PIB). L'État dépense 419 milliards de plus que ses recettes.",
    category: "dette"
  },
  {
    term: "Dette publique",
    definition: "Total de l'argent que l'État a emprunté et qu'il doit encore rembourser.",
    example: "La dette représente 50,5% du PIB, soit environ 7 850 milliards FCFA.",
    category: "dette"
  },
  {
    term: "Ratio dette/PIB",
    definition: "Comparaison entre la dette et la richesse du pays. Plus ce ratio est bas, plus la dette est soutenable.",
    example: "50,5% signifie que la dette équivaut à environ 6 mois de production nationale.",
    category: "dette"
  },
  {
    term: "Critères de convergence UEMOA",
    definition: "Règles économiques que les pays de l'Union (dont le Bénin) doivent respecter : déficit max 3% du PIB, dette max 70% du PIB, inflation max 3%.",
    example: "Avec un déficit de 2,7% et une dette de 50,5%, le Bénin respecte les critères UEMOA.",
    category: "dette"
  },

  // Termes techniques
  {
    term: "AE (Autorisations d'Engagement)",
    definition: "Montant maximum que l'État peut s'engager à payer pour des projets pluriannuels (même si le paiement se fait sur plusieurs années).",
    example: "Pour construire une route sur 3 ans, l'AE couvre le coût total du contrat dès la première année.",
    category: "technique"
  },
  {
    term: "CP (Crédits de Paiement)",
    definition: "Argent effectivement disponible pour payer les dépenses dans l'année. C'est le budget réel utilisable.",
    example: "Les CP de 2026 permettent de payer les factures de 2026, y compris pour des projets commencés avant.",
    category: "technique"
  },
  {
    term: "DPPD",
    definition: "Document de Programmation Pluriannuelle des Dépenses. Plan budgétaire sur 3 ans pour chaque ministère.",
    category: "technique"
  },
  {
    term: "Programme budgétaire",
    definition: "Regroupement de crédits destinés à une politique publique précise, avec des objectifs et indicateurs de performance.",
    example: "Le programme 'Enseignement primaire' regroupe tous les moyens pour l'école primaire.",
    category: "technique"
  },

  // Institutions
  {
    term: "FNRB (Fonds National des Retraites du Bénin)",
    definition: "Organisme qui gère les pensions de retraite des fonctionnaires. Son budget (90,6 Mds) est séparé du budget général.",
    category: "institutions"
  },
  {
    term: "FADeC",
    definition: "Fonds d'Appui au Développement des Communes. Argent transféré aux mairies pour financer leurs projets locaux.",
    example: "59 milliards FCFA transférés aux communes en 2026.",
    category: "institutions"
  },
  {
    term: "Comptes d'Affectation Spéciale",
    definition: "Budgets réservés à des usages précis : catastrophes naturelles, modernisation des impôts, sport, culture...",
    example: "28 milliards pour la prévention des catastrophes, 6 milliards pour moderniser les impôts.",
    category: "institutions"
  },
];

const categories = [
  { id: 'all', label: 'Tous les termes', icon: '📚' },
  { id: 'general', label: 'Termes généraux', icon: '📋' },
  { id: 'economie', label: 'Économie', icon: '📈' },
  { id: 'recettes', label: 'Recettes', icon: '💰' },
  { id: 'depenses', label: 'Dépenses', icon: '💸' },
  { id: 'dette', label: 'Dette & Déficit', icon: '🏦' },
  { id: 'technique', label: 'Termes techniques', icon: '⚙️' },
  { id: 'institutions', label: 'Institutions', icon: '🏛️' },
];

export default function GlossairePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  const filteredTerms = glossaryTerms.filter(term => {
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;
    const matchesSearch = term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-900">
            📖 Glossaire du Budget
          </h1>
          <p className="text-gray-600 mt-2">
            Comprendre les termes du budget de l&apos;État en langage simple
          </p>
        </div>

        {/* Recherche */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Rechercher un terme..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          />
        </div>

        {/* Catégories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Liste des termes */}
        <div className="space-y-4">
          {filteredTerms.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setExpandedTerm(expandedTerm === item.term ? null : item.term)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
              >
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{item.term}</h3>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {categories.find(c => c.id === item.category)?.label}
                  </span>
                </div>
                <span className="text-2xl text-gray-400">
                  {expandedTerm === item.term ? '−' : '+'}
                </span>
              </button>

              {expandedTerm === item.term && (
                <div className="px-6 pb-6 border-t border-gray-100">
                  <p className="text-gray-700 mt-4 leading-relaxed">
                    {item.definition}
                  </p>
                  {item.example && (
                    <div className="mt-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                      <p className="text-sm font-medium text-blue-800">💡 Exemple concret :</p>
                      <p className="text-blue-700 mt-1">{item.example}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredTerms.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">🔍</p>
            <p>Aucun terme trouvé pour cette recherche.</p>
          </div>
        )}

        {/* Note de bas de page */}
        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h3 className="font-bold text-amber-800 mb-2">💬 Vous avez une question ?</h3>
          <p className="text-amber-700">
            Si un terme n&apos;est pas clair ou manque dans ce glossaire, le budget citoyen est conçu
            pour être compris par tous. N&apos;hésitez pas à explorer les différentes sections du site
            pour mieux comprendre comment l&apos;argent public est utilisé.
          </p>
        </div>
      </div>
    </div>
  );
}

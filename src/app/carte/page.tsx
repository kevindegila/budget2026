'use client';

import React, { useState } from 'react';
import { BeninMap } from '@/components/BeninMap';
import { formatCFA } from '@/utils/formatters';
import budgetData from '@/data/budget.json';

interface DepartmentInfo {
  code: string;
  name: string;
  capital: string;
  population: number;
}

// Données réelles sur les départements du Bénin
const departmentDetails: Record<string, {
  superficie: number;
  communes: number;
  description: string;
  secteursCles: string[];
}> = {
  AL: {
    superficie: 26242,
    communes: 6,
    description: "Département le plus septentrional du Bénin, frontalier du Niger. Zone d'élevage et d'agriculture.",
    secteursCles: ['Agriculture', 'Élevage', 'Commerce transfrontalier'],
  },
  AK: {
    superficie: 20499,
    communes: 9,
    description: "Région montagneuse avec la chaîne de l'Atacora. Riche patrimoine culturel et touristique.",
    secteursCles: ['Tourisme', 'Agriculture', 'Artisanat'],
  },
  BO: {
    superficie: 25856,
    communes: 8,
    description: "Plus grand département, abritant Parakou, la 2ème ville du pays. Carrefour commercial.",
    secteursCles: ['Commerce', 'Transport', 'Agriculture'],
  },
  DO: {
    superficie: 11126,
    communes: 4,
    description: "Département créé en 1999. Région agricole et d'élevage.",
    secteursCles: ['Agriculture', 'Élevage', 'Artisanat'],
  },
  CO: {
    superficie: 13931,
    communes: 6,
    description: "Au cœur du Bénin, région de collines et de sites historiques.",
    secteursCles: ['Agriculture', 'Tourisme culturel', 'Artisanat'],
  },
  ZO: {
    superficie: 5243,
    communes: 9,
    description: "Berceau historique du royaume du Dahomey. Sites classés UNESCO à Abomey.",
    secteursCles: ['Tourisme', 'Agriculture', 'Culture'],
  },
  PL: {
    superficie: 3264,
    communes: 5,
    description: "Département frontalier du Nigeria. Zone de commerce transfrontalier intense.",
    secteursCles: ['Commerce', 'Agriculture', 'Services'],
  },
  CU: {
    superficie: 2404,
    communes: 6,
    description: "Région agricole dynamique, production de palmier à huile.",
    secteursCles: ['Agriculture', 'Agroalimentaire', 'Commerce'],
  },
  MO: {
    superficie: 1605,
    communes: 6,
    description: "Département côtier, accès à l'océan Atlantique. Pêche et agriculture.",
    secteursCles: ['Pêche', 'Agriculture', 'Tourisme balnéaire'],
  },
  AT: {
    superficie: 3233,
    communes: 8,
    description: "Département le plus peuplé hors Cotonou. Forte activité économique.",
    secteursCles: ['Commerce', 'Industrie', 'Services'],
  },
  LI: {
    superficie: 79,
    communes: 1,
    description: "Le plus petit département, entièrement occupé par Cotonou, capitale économique.",
    secteursCles: ['Port', 'Commerce', 'Services', 'Finance'],
  },
  OU: {
    superficie: 1281,
    communes: 9,
    description: "Abrite Porto-Novo, la capitale politique. Région historique et culturelle.",
    secteursCles: ['Administration', 'Culture', 'Commerce'],
  },
};

export default function CartePage() {
  const [selectedDept, setSelectedDept] = useState<DepartmentInfo | null>(null);

  // Budget total et répartition
  const budgetTotal = (budgetData as any).budget_loi_finances?.total_2026 || 3_783_984_000_000;
  const population = 13_500_000;

  const handleDepartmentClick = (dept: DepartmentInfo | null) => {
    setSelectedDept(dept);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Carte du Bénin
          </h1>
          <p className="text-gray-600 mt-2">
            Explorez les 12 départements du Bénin et leurs caractéristiques
          </p>
        </div>

        {/* Stats générales */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">12</p>
            <p className="text-sm text-gray-500">Départements</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-green-600">77</p>
            <p className="text-sm text-gray-500">Communes</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-purple-600">114 763 km²</p>
            <p className="text-sm text-gray-500">Superficie</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 text-center">
            <p className="text-2xl font-bold text-orange-600">~13,5 M</p>
            <p className="text-sm text-gray-500">Population</p>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Carte */}
          <div>
            <BeninMap
              onDepartmentClick={handleDepartmentClick}
              selectedDepartment={selectedDept?.code}
            />
          </div>

          {/* Détails */}
          <div>
            {selectedDept ? (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl">
                    {selectedDept.code}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedDept.name}</h2>
                    <p className="text-gray-500">Chef-lieu: {selectedDept.capital}</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-6">
                  {departmentDetails[selectedDept.code]?.description}
                </p>

                {/* Stats du département */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm text-blue-600">Population</p>
                    <p className="text-xl font-bold text-blue-800">
                      {new Intl.NumberFormat('fr-FR').format(selectedDept.population)} hab.
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-sm text-green-600">Superficie</p>
                    <p className="text-xl font-bold text-green-800">
                      {new Intl.NumberFormat('fr-FR').format(departmentDetails[selectedDept.code]?.superficie || 0)} km²
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <p className="text-sm text-purple-600">Communes</p>
                    <p className="text-xl font-bold text-purple-800">
                      {departmentDetails[selectedDept.code]?.communes || 0}
                    </p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-4">
                    <p className="text-sm text-orange-600">Densité</p>
                    <p className="text-xl font-bold text-orange-800">
                      {Math.round(selectedDept.population / (departmentDetails[selectedDept.code]?.superficie || 1))} hab/km²
                    </p>
                  </div>
                </div>

                {/* Secteurs clés */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Secteurs économiques clés</h3>
                  <div className="flex flex-wrap gap-2">
                    {departmentDetails[selectedDept.code]?.secteursCles.map((secteur, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {secteur}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Budget estimé par habitant */}
                <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-700">
                    <strong>Budget par habitant (estimation nationale) :</strong>
                  </p>
                  <p className="text-2xl font-bold text-amber-800 mt-1">
                    {formatCFA(Math.round(budgetTotal / population), false)} / hab / an
                  </p>
                  <p className="text-xs text-amber-600 mt-2">
                    Soit environ {formatCFA(Math.round(budgetTotal / population / 12), false)} par mois
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="text-6xl mb-4">👆</div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Sélectionnez un département
                </h2>
                <p className="text-gray-600">
                  Cliquez sur un département de la carte pour voir ses informations détaillées
                </p>
              </div>
            )}

            {/* Liste des départements */}
            <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Les 12 départements
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(departmentDetails)
                  .sort(([, a], [, b]) => b.superficie - a.superficie)
                  .map(([code, details]) => {
                    const deptInfo = {
                      code,
                      name: code === 'AL' ? 'Alibori' : code === 'AK' ? 'Atacora' : code === 'BO' ? 'Borgou' :
                            code === 'DO' ? 'Donga' : code === 'CO' ? 'Collines' : code === 'ZO' ? 'Zou' :
                            code === 'PL' ? 'Plateau' : code === 'CU' ? 'Couffo' : code === 'MO' ? 'Mono' :
                            code === 'AT' ? 'Atlantique' : code === 'LI' ? 'Littoral' : 'Ouémé',
                      capital: code === 'AL' ? 'Kandi' : code === 'AK' ? 'Natitingou' : code === 'BO' ? 'Parakou' :
                               code === 'DO' ? 'Djougou' : code === 'CO' ? 'Dassa-Zoumé' : code === 'ZO' ? 'Abomey' :
                               code === 'PL' ? 'Pobè' : code === 'CU' ? 'Aplahoué' : code === 'MO' ? 'Lokossa' :
                               code === 'AT' ? 'Ouidah' : code === 'LI' ? 'Cotonou' : 'Porto-Novo',
                      population: code === 'AL' ? 868000 : code === 'AK' ? 772000 : code === 'BO' ? 1214000 :
                                  code === 'DO' ? 543000 : code === 'CO' ? 717000 : code === 'ZO' ? 852000 :
                                  code === 'PL' ? 624000 : code === 'CU' ? 745000 : code === 'MO' ? 498000 :
                                  code === 'AT' ? 1398000 : code === 'LI' ? 679000 : 1100000,
                    };
                    return (
                      <button
                        key={code}
                        onClick={() => handleDepartmentClick(deptInfo)}
                        className={`p-3 rounded-lg text-left transition-colors ${
                          selectedDept?.code === code
                            ? 'bg-blue-50 border-2 border-blue-300'
                            : 'bg-gray-50 hover:bg-gray-100 border border-transparent'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-900">{deptInfo.name}</span>
                          <span className="text-xs text-gray-500">{details.communes} com.</span>
                        </div>
                        <span className="text-xs text-gray-500">{deptInfo.capital}</span>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>

        {/* Note d'information */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-bold text-blue-900 mb-2">À propos de cette carte</h3>
          <p className="text-blue-800 text-sm">
            Cette carte présente les 12 départements du Bénin avec leurs caractéristiques démographiques
            et économiques. Le budget de l&apos;État ({formatCFA(budgetTotal, true)}) bénéficie à l&apos;ensemble
            du territoire à travers les services publics, les infrastructures et les transferts aux communes.
            La répartition exacte par département dépend des projets spécifiques de chaque ministère.
          </p>
        </div>
      </div>
    </div>
  );
}

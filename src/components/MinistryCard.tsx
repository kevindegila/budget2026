'use client';

import React from 'react';
import Link from 'next/link';
import { formatCFA, calculateEvolution, sectorColors, ministereCategoriesMap } from '../utils/formatters';

interface MinistryCardProps {
  ministry: any;
}

export function MinistryCard({ ministry }: MinistryCardProps) {
  const budget2026 = ministry.budget?.['2026']?.cp || 0;
  const budget2025 = ministry.budget?.['2025']?.cp || 0;
  const evolution = calculateEvolution(budget2026, budget2025);
  const category = ministereCategoriesMap[ministry.code] || 'gouvernance';
  const color = sectorColors[category];

  // Effectifs - peut être un nombre ou un objet
  const effectifs2026 = (() => {
    const eff = ministry.effectifs?.['2026'];
    if (typeof eff === 'number') return eff;
    if (typeof eff === 'object' && eff !== null) return eff.total || 0;
    return 0;
  })();

  // Dépenses par nature
  const depenses = ministry.depenses_par_nature || {};
  const personnel = depenses.personnel || 0;
  const biensServices = depenses.biens_services || 0;
  const transferts = depenses.transferts || 0;
  const investissements = depenses.investissements || 0;
  const totalDepenses = personnel + biensServices + transferts + investissements;

  return (
    <Link href={`/ministere/${ministry.code}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group h-full">
        {/* Barre de couleur en haut */}
        <div className="h-2" style={{ backgroundColor: color }} />

        <div className="p-6 flex flex-col h-full">
          {/* En-tête */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                  {ministry.code}
                </span>
                <span
                  className="text-xs px-2 py-1 rounded-full text-white"
                  style={{ backgroundColor: color }}
                >
                  {category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mt-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                {ministry.nom_complet || ministry.code}
              </h3>
            </div>
          </div>

          {/* Budget */}
          <div className="mb-4">
            <p className="text-2xl font-bold text-gray-900">
              {formatCFA(budget2026, true)}
            </p>
            {budget2025 > 0 && (
              <p className={`text-sm ${evolution >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {evolution >= 0 ? '↑' : '↓'} {Math.abs(evolution).toFixed(1)}% vs 2025
              </p>
            )}
          </div>

          {/* Statistiques rapides */}
          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
              <p className="text-gray-500">Programmes</p>
              <p className="font-semibold text-gray-900">
                {ministry.programmes?.length || 0}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Projets</p>
              <p className="font-semibold text-gray-900">
                {ministry.projets_majeurs?.length || 0}
              </p>
            </div>
          </div>

          {/* Répartition des dépenses (mini barre) */}
          {totalDepenses > 0 && (
            <div className="mt-auto">
              <p className="text-xs text-gray-500 mb-1">Répartition des dépenses</p>
              <div className="h-2 flex rounded-full overflow-hidden bg-gray-100">
                {personnel > 0 && (
                  <div
                    className="bg-blue-500"
                    style={{ width: `${(personnel / totalDepenses) * 100}%` }}
                    title={`Personnel: ${formatCFA(personnel, true)}`}
                  />
                )}
                {biensServices > 0 && (
                  <div
                    className="bg-green-500"
                    style={{ width: `${(biensServices / totalDepenses) * 100}%` }}
                    title={`Biens & Services: ${formatCFA(biensServices, true)}`}
                  />
                )}
                {transferts > 0 && (
                  <div
                    className="bg-yellow-500"
                    style={{ width: `${(transferts / totalDepenses) * 100}%` }}
                    title={`Transferts: ${formatCFA(transferts, true)}`}
                  />
                )}
                {investissements > 0 && (
                  <div
                    className="bg-purple-500"
                    style={{ width: `${(investissements / totalDepenses) * 100}%` }}
                    title={`Investissements: ${formatCFA(investissements, true)}`}
                  />
                )}
              </div>
              <div className="flex justify-between mt-1 text-[10px] text-gray-400">
                <span>Personnel</span>
                <span>Invest.</span>
              </div>
            </div>
          )}

          {/* Lien voir plus */}
          <div className="mt-4 text-right">
            <span className="text-blue-600 text-sm font-medium group-hover:underline">
              Voir les détails →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// Grille de cartes ministères
interface MinistryGridProps {
  ministries: any[];
}

export function MinistryGrid({ ministries }: MinistryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {ministries.map((ministry) => (
        <MinistryCard key={ministry.code} ministry={ministry} />
      ))}
    </div>
  );
}

'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { StatCard, StatCardGrid } from '@/components/StatCard';
import {
  BudgetEvolutionChart,
  BudgetPieChart,
  ProgressGauge,
} from '@/components/BudgetChart';
import budgetData from '@/data/budget.json';
import {
  formatCFA,
  calculateEvolution,
  sectorColors,
  ministereCategoriesMap,
} from '@/utils/formatters';

export default function MinisterePage() {
  const params = useParams();
  const code = (params?.code as string) || '';

  // Trouver le ministère
  const ministry = budgetData.ministeres.find(
    (m: any) => m.code === code || m.code === code.toUpperCase()
  );

  if (!ministry) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Ministère non trouvé
          </h1>
          <p className="text-gray-600 mb-6">
            Le code &quot;{code}&quot; ne correspond à aucun ministère.
          </p>
          <Link
            href="/ministeres"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Voir tous les ministères
          </Link>
        </div>
      </div>
    );
  }

  const m = ministry as any;
  const budget2026 = m.budget?.['2026']?.cp || 0;
  const budget2025 = m.budget?.['2025']?.cp || 0;
  const evolution = calculateEvolution(budget2026, budget2025);
  const category = ministereCategoriesMap[m.code] || 'gouvernance';
  const color = sectorColors[category];

  // Données pour l'évolution
  const evolutionData = [
    { year: '2025', budget: m.budget?.['2025']?.cp || 0 },
    { year: '2026', budget: m.budget?.['2026']?.cp || 0 },
    { year: '2027', budget: m.budget?.['2027']?.cp || 0 },
    { year: '2028', budget: m.budget?.['2028']?.cp || 0 },
  ];

  // Données pour la répartition des dépenses
  const depensesData = m.depenses_par_nature
    ? [
        { name: 'Personnel', value: m.depenses_par_nature.personnel || 0 },
        { name: 'Biens & Services', value: m.depenses_par_nature.biens_services || 0 },
        { name: 'Transferts', value: m.depenses_par_nature.transferts || 0 },
        { name: 'Investissements', value: m.depenses_par_nature.investissements || 0 },
      ].filter((d) => d.value > 0)
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href="/ministeres"
                  className="text-gray-400 hover:text-gray-600"
                >
                  ← Retour
                </Link>
                <span
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: color }}
                >
                  {category}
                </span>
              </div>
              <h1 className="text-3xl font-display font-bold text-gray-900">
                {m.nom_complet || m.code}
              </h1>
              <p className="text-gray-500 mt-1">Code: {m.code}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Budget 2026</p>
              <p className="text-3xl font-bold text-gray-900">
                {formatCFA(budget2026, true)}
              </p>
              <p className={`text-sm ${evolution >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {evolution >= 0 ? '↑' : '↓'} {Math.abs(evolution).toFixed(1)}% vs 2025
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats rapides */}
        <StatCardGrid>
          <StatCard
            title="Budget 2026"
            value={budget2026}
            type="currency"
            evolution={evolution}
            color="blue"
          />
          <StatCard
            title="Programmes"
            value={m.programmes?.length || 0}
            type="number"
            color="green"
          />
          <StatCard
            title="Projets majeurs"
            value={m.projets_majeurs?.length || 0}
            type="number"
            color="purple"
          />
          <StatCard
            title="Effectifs 2026"
            value={
              typeof m.effectifs?.['2026'] === 'number'
                ? m.effectifs['2026']
                : typeof m.effectifs?.['2026'] === 'object'
                  ? m.effectifs['2026']?.total || 0
                  : 0
            }
            type="number"
            color="orange"
          />
        </StatCardGrid>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <BudgetEvolutionChart
            data={evolutionData}
            title="Évolution budgétaire 2025-2028"
          />
          {depensesData.length > 0 && (
            <BudgetPieChart
              data={depensesData}
              title="Répartition par nature de dépenses"
            />
          )}
        </div>

        {/* Programmes */}
        {m.programmes && m.programmes.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
              Programmes ({m.programmes.length})
            </h2>
            <div className="grid gap-6">
              {m.programmes.map((prog: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-sm p-6 border-l-4"
                  style={{ borderColor: color }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-sm text-gray-500">
                        Programme {prog.code}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900">
                        {prog.nom}
                      </h3>
                    </div>
                    {prog.budget_2026 && (
                      <div className="text-right">
                        <p className="text-lg font-bold text-blue-600">
                          {formatCFA(
                            typeof prog.budget_2026 === 'object'
                              ? prog.budget_2026.cp
                              : prog.budget_2026,
                            true
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                  {prog.objectif && (
                    <p className="text-gray-600 mb-4">{prog.objectif}</p>
                  )}
                  {prog.actions && prog.actions.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Actions:
                      </p>
                      <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        {prog.actions.map((action: any, i: number) => (
                          <li key={i}>
                            {typeof action === 'string' ? action : action.nom || action.code}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Indicateurs */}
        {m.indicateurs_cles && m.indicateurs_cles.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
              Indicateurs de performance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {m.indicateurs_cles.map((ind: any, idx: number) => (
                <ProgressGauge
                  key={idx}
                  label={ind.nom}
                  current={ind.valeur_reference || 0}
                  target={ind.cible_2028 || ind.cible_2026 || 100}
                  unit={ind.unite || '%'}
                />
              ))}
            </div>
          </section>
        )}

        {/* Projets majeurs */}
        {m.projets_majeurs && m.projets_majeurs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
              Projets majeurs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {m.projets_majeurs.map((projet: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold text-gray-900 mb-2">{projet.nom}</h3>
                  {projet.budget > 0 && (
                    <p className="text-blue-600 font-semibold mb-2">
                      {formatCFA(projet.budget, true)}
                    </p>
                  )}
                  {projet.description && (
                    <p className="text-sm text-gray-600">{projet.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

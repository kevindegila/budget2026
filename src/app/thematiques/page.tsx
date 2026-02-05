'use client';

import React from 'react';
import Link from 'next/link';
import budgetData from '@/data/budget.json';
import { formatCFA, sectorColors, ministereCategoriesMap } from '@/utils/formatters';

// Configuration des thématiques
const themes = [
  {
    id: 'education',
    name: 'Éducation',
    icon: '📚',
    description: 'Enseignement maternel, primaire, secondaire et supérieur',
    ministries: ['022', '020', '021'],  // MEMP, MESRS, MESTFP
  },
  {
    id: 'sante',
    name: 'Santé',
    icon: '🏥',
    description: 'Services de santé et protection sanitaire',
    ministries: ['MS'],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    icon: '🌾',
    description: 'Agriculture, élevage et pêche',
    ministries: ['MAEP'],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    icon: '🏗️',
    description: 'Transports, cadre de vie, énergie et eau',
    ministries: ['MCVT', 'MEEM'],
  },
  {
    id: 'securite',
    name: 'Sécurité',
    icon: '🛡️',
    description: 'Défense nationale et sécurité intérieure',
    ministries: ['MDN', 'MISP'],
  },
  {
    id: 'economie',
    name: 'Économie',
    icon: '💰',
    description: 'Finances, industrie, commerce et PME',
    ministries: ['MEF', 'MIC', 'MPMEPE'],
  },
  {
    id: 'social',
    name: 'Social',
    icon: '🤝',
    description: 'Affaires sociales, travail et emploi',
    ministries: ['MASM', 'MTFP'],
  },
  {
    id: 'numerique',
    name: 'Numérique',
    icon: '💻',
    description: 'Transformation digitale et technologies',
    ministries: ['MND'],
  },
  {
    id: 'culture',
    name: 'Culture & Sports',
    icon: '🎭',
    description: 'Tourisme, culture, arts et sports',
    ministries: ['MTCA', 'MSPORTS'],
  },
  {
    id: 'gouvernance',
    name: 'Gouvernance',
    icon: '🏛️',
    description: 'Justice, décentralisation et affaires étrangères',
    ministries: ['MJL', 'MDC', 'MDGL', 'MAE'],
  },
];

export default function ThematiquesPage() {
  // Calculer le budget total par thématique
  const themesWithBudget = themes.map((theme) => {
    const budget = theme.ministries.reduce((sum, code) => {
      const ministry = budgetData.ministeres.find((m: any) => m.code === code);
      return sum + (ministry?.budget?.['2026']?.cp || 0);
    }, 0);

    const ministeriesData = theme.ministries
      .map((code) => budgetData.ministeres.find((m: any) => m.code === code))
      .filter(Boolean);

    return {
      ...theme,
      budget,
      ministeriesCount: ministeriesData.length,
      programsCount: ministeriesData.reduce(
        (sum: number, m: any) => sum + (m?.programmes?.length || 0),
        0
      ),
    };
  });

  // Trier par budget décroissant
  const sortedThemes = [...themesWithBudget].sort((a, b) => b.budget - a.budget);

  // Budget total
  const totalBudget = budgetData.totaux.budget_total_2026;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Explorer par thématique
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Découvrez comment le budget est réparti entre les grands secteurs de l&apos;action publique
          </p>
        </div>

        {/* Vue d'ensemble */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Répartition par secteur
          </h2>
          <div className="space-y-3">
            {sortedThemes.map((theme) => {
              const percentage = (theme.budget / totalBudget) * 100;
              return (
                <div key={theme.id}>
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2">
                      <span>{theme.icon}</span>
                      <span className="font-medium text-gray-900">{theme.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold text-gray-900">
                        {formatCFA(theme.budget, true)}
                      </span>
                      <span className="text-gray-500 text-sm ml-2">
                        ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: sectorColors[theme.id] || '#6B7280',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Grille des thématiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themesWithBudget.map((theme) => (
            <Link key={theme.id} href={`/thematiques/${theme.id}`}>
              <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer h-full">
                {/* Barre de couleur */}
                <div
                  className="h-2"
                  style={{ backgroundColor: sectorColors[theme.id] || '#6B7280' }}
                />

                <div className="p-6">
                  {/* Icône et titre */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-4xl">{theme.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {theme.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {theme.ministeriesCount} ministère(s)
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4">{theme.description}</p>

                  {/* Stats */}
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {formatCFA(theme.budget, true)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {((theme.budget / totalBudget) * 100).toFixed(1)}% du budget total
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        {theme.programsCount} programmes
                      </p>
                    </div>
                  </div>

                  {/* Lien */}
                  <div className="mt-4 pt-4 border-t flex justify-between items-center">
                    <div className="flex gap-1">
                      {theme.ministries.slice(0, 3).map((code) => (
                        <span
                          key={code}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {code}
                        </span>
                      ))}
                      {theme.ministries.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{theme.ministries.length - 3}
                        </span>
                      )}
                    </div>
                    <span className="text-blue-600 text-sm font-medium group-hover:underline">
                      Explorer →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

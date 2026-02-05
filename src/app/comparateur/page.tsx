'use client';

import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import budgetData from '@/data/budget.json';
import { formatCFA, calculateEvolution, sectorColors, ministereCategoriesMap } from '@/utils/formatters';

export default function ComparateurPage() {
  const [ministry1, setMinistry1] = useState<string>('MS');
  const [ministry2, setMinistry2] = useState<string>('MEMP');
  const [selectedYear, setSelectedYear] = useState<'2026' | '2027' | '2028'>('2026');

  // Trouver les ministères sélectionnés
  const m1 = budgetData.ministeres.find((m: any) => m.code === ministry1);
  const m2 = budgetData.ministeres.find((m: any) => m.code === ministry2);

  // Données pour le graphique comparatif
  const comparisonData = useMemo(() => {
    if (!m1 || !m2) return [];
    return [
      {
        name: 'Budget ' + selectedYear,
        [m1.code]: m1.budget?.[selectedYear]?.cp || 0,
        [m2.code]: m2.budget?.[selectedYear]?.cp || 0,
      },
      {
        name: 'Personnel',
        [m1.code]: m1.depenses_par_nature?.personnel || 0,
        [m2.code]: m2.depenses_par_nature?.personnel || 0,
      },
      {
        name: 'Investissements',
        [m1.code]: m1.depenses_par_nature?.investissements || 0,
        [m2.code]: m2.depenses_par_nature?.investissements || 0,
      },
      {
        name: 'Transferts',
        [m1.code]: m1.depenses_par_nature?.transferts || 0,
        [m2.code]: m2.depenses_par_nature?.transferts || 0,
      },
    ];
  }, [m1, m2, selectedYear]);

  // Données pour le radar
  const radarData = useMemo(() => {
    if (!m1 || !m2) return [];
    const maxBudget = Math.max(
      m1.budget?.[selectedYear]?.cp || 0,
      m2.budget?.[selectedYear]?.cp || 0
    );
    const maxProg = Math.max(
      m1.programmes?.length || 0,
      m2.programmes?.length || 0
    );
    const maxEff = Math.max(
      typeof m1.effectifs?.['2026'] === 'number' ? m1.effectifs['2026'] : 0,
      typeof m2.effectifs?.['2026'] === 'number' ? m2.effectifs['2026'] : 0
    );
    const maxProj = Math.max(
      m1.projets_majeurs?.length || 0,
      m2.projets_majeurs?.length || 0
    );

    return [
      {
        subject: 'Budget',
        [m1.code]: maxBudget > 0 ? ((m1.budget?.[selectedYear]?.cp || 0) / maxBudget) * 100 : 0,
        [m2.code]: maxBudget > 0 ? ((m2.budget?.[selectedYear]?.cp || 0) / maxBudget) * 100 : 0,
      },
      {
        subject: 'Programmes',
        [m1.code]: maxProg > 0 ? ((m1.programmes?.length || 0) / maxProg) * 100 : 0,
        [m2.code]: maxProg > 0 ? ((m2.programmes?.length || 0) / maxProg) * 100 : 0,
      },
      {
        subject: 'Effectifs',
        [m1.code]: maxEff > 0 ? ((typeof m1.effectifs?.['2026'] === 'number' ? m1.effectifs['2026'] : 0) / maxEff) * 100 : 0,
        [m2.code]: maxEff > 0 ? ((typeof m2.effectifs?.['2026'] === 'number' ? m2.effectifs['2026'] : 0) / maxEff) * 100 : 0,
      },
      {
        subject: 'Projets',
        [m1.code]: maxProj > 0 ? ((m1.projets_majeurs?.length || 0) / maxProj) * 100 : 0,
        [m2.code]: maxProj > 0 ? ((m2.projets_majeurs?.length || 0) / maxProj) * 100 : 0,
      },
    ];
  }, [m1, m2, selectedYear]);

  // Données d'évolution
  const evolutionData = useMemo(() => {
    if (!m1 || !m2) return [];
    return ['2025', '2026', '2027', '2028'].map((year) => ({
      year,
      [m1.code]: (m1.budget as any)?.[year]?.cp || 0,
      [m2.code]: (m2.budget as any)?.[year]?.cp || 0,
    }));
  }, [m1, m2]);

  const getEvolution = (m: any) => {
    const b2025 = m?.budget?.['2025']?.cp || 0;
    const b2026 = m?.budget?.['2026']?.cp || 0;
    return b2025 > 0 ? ((b2026 - b2025) / b2025) * 100 : 0;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Comparateur de ministères
          </h1>
          <p className="text-gray-600 mt-2">
            Comparez les budgets et indicateurs de deux ministères
          </p>
        </div>

        {/* Sélecteurs */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Ministère 1 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ministère 1
              </label>
              <select
                value={ministry1}
                onChange={(e) => setMinistry1(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              >
                {budgetData.ministeres.map((m: any) => (
                  <option key={m.code} value={m.code}>
                    {m.code} - {m.nom_complet || m.code}
                  </option>
                ))}
              </select>
            </div>

            {/* VS */}
            <div className="flex items-end justify-center">
              <span className="text-3xl font-bold text-gray-300 pb-3">VS</span>
            </div>

            {/* Ministère 2 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ministère 2
              </label>
              <select
                value={ministry2}
                onChange={(e) => setMinistry2(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              >
                {budgetData.ministeres.map((m: any) => (
                  <option key={m.code} value={m.code}>
                    {m.code} - {m.nom_complet || m.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sélecteur d'année */}
          <div className="mt-4 flex justify-center">
            <div className="inline-flex rounded-lg border border-gray-200 p-1">
              {(['2026', '2027', '2028'] as const).map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedYear === year
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Comparaison rapide */}
        {m1 && m2 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Card Ministère 1 */}
              <div
                className="bg-white rounded-xl shadow-sm p-6 border-t-4"
                style={{ borderColor: sectorColors[ministereCategoriesMap[m1.code] || 'gouvernance'] }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-sm text-gray-500">{m1.code}</span>
                    <h3 className="text-xl font-bold text-gray-900">
                      {m1.nom_complet || m1.code}
                    </h3>
                  </div>
                  <span
                    className="px-2 py-1 rounded text-xs font-medium text-white"
                    style={{ backgroundColor: sectorColors[ministereCategoriesMap[m1.code] || 'gouvernance'] }}
                  >
                    {ministereCategoriesMap[m1.code] || 'autre'}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Budget {selectedYear}</span>
                    <span className="font-bold text-blue-600">
                      {formatCFA(m1.budget?.[selectedYear]?.cp || 0, true)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Évolution</span>
                    <span className={`font-medium ${getEvolution(m1) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {getEvolution(m1) >= 0 ? '↑' : '↓'} {Math.abs(getEvolution(m1)).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Programmes</span>
                    <span className="font-medium">{m1.programmes?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Effectifs</span>
                    <span className="font-medium">
                      {typeof m1.effectifs?.['2026'] === 'number'
                        ? new Intl.NumberFormat('fr-FR').format(m1.effectifs['2026'])
                        : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Projets majeurs</span>
                    <span className="font-medium">{m1.projets_majeurs?.length || 0}</span>
                  </div>
                </div>
              </div>

              {/* Card Ministère 2 */}
              <div
                className="bg-white rounded-xl shadow-sm p-6 border-t-4"
                style={{ borderColor: sectorColors[ministereCategoriesMap[m2.code] || 'gouvernance'] }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-sm text-gray-500">{m2.code}</span>
                    <h3 className="text-xl font-bold text-gray-900">
                      {m2.nom_complet || m2.code}
                    </h3>
                  </div>
                  <span
                    className="px-2 py-1 rounded text-xs font-medium text-white"
                    style={{ backgroundColor: sectorColors[ministereCategoriesMap[m2.code] || 'gouvernance'] }}
                  >
                    {ministereCategoriesMap[m2.code] || 'autre'}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Budget {selectedYear}</span>
                    <span className="font-bold text-purple-600">
                      {formatCFA(m2.budget?.[selectedYear]?.cp || 0, true)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Évolution</span>
                    <span className={`font-medium ${getEvolution(m2) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {getEvolution(m2) >= 0 ? '↑' : '↓'} {Math.abs(getEvolution(m2)).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Programmes</span>
                    <span className="font-medium">{m2.programmes?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Effectifs</span>
                    <span className="font-medium">
                      {typeof m2.effectifs?.['2026'] === 'number'
                        ? new Intl.NumberFormat('fr-FR').format(m2.effectifs['2026'])
                        : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Projets majeurs</span>
                    <span className="font-medium">{m2.projets_majeurs?.length || 0}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Graphiques */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Comparaison en barres */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Comparaison des budgets
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={comparisonData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(v) => formatCFA(v, true)} />
                    <YAxis type="category" dataKey="name" width={100} />
                    <Tooltip formatter={(value: number) => formatCFA(value, true)} />
                    <Legend />
                    <Bar dataKey={m1.code} fill="#3B82F6" name={m1.code} />
                    <Bar dataKey={m2.code} fill="#8B5CF6" name={m2.code} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Radar */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Profil comparé
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar
                      name={m1.code}
                      dataKey={m1.code}
                      stroke="#3B82F6"
                      fill="#3B82F6"
                      fillOpacity={0.3}
                    />
                    <Radar
                      name={m2.code}
                      dataKey={m2.code}
                      stroke="#8B5CF6"
                      fill="#8B5CF6"
                      fillOpacity={0.3}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Évolution comparée */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Évolution budgétaire comparée 2025-2028
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={evolutionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis tickFormatter={(v) => formatCFA(v, true)} />
                  <Tooltip formatter={(value: number) => formatCFA(value, true)} />
                  <Legend />
                  <Bar dataKey={m1.code} fill="#3B82F6" name={m1.code} />
                  <Bar dataKey={m2.code} fill="#8B5CF6" name={m2.code} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { MinistryCard } from '@/components/MinistryCard';
import budgetData from '@/data/budget.json';
import { formatCFA, sectorColors } from '@/utils/formatters';

// Configuration des thématiques
const themesConfig: Record<string, {
  name: string;
  icon: string;
  description: string;
  ministries: string[];
  color: string;
}> = {
  education: {
    name: 'Éducation',
    icon: '📚',
    description: 'Enseignement maternel, primaire, secondaire, technique et supérieur',
    ministries: ['022', '020', '021'],  // MEMP, MESRS, MESTFP
    color: '#3B82F6',
  },
  sante: {
    name: 'Santé',
    icon: '🏥',
    description: 'Services de santé publique et protection sanitaire',
    ministries: ['MS'],
    color: '#10B981',
  },
  agriculture: {
    name: 'Agriculture',
    icon: '🌾',
    description: 'Agriculture, élevage, pêche et sécurité alimentaire',
    ministries: ['MAEP'],
    color: '#84CC16',
  },
  infrastructure: {
    name: 'Infrastructure',
    icon: '🏗️',
    description: 'Transports, cadre de vie, énergie, eau et mines',
    ministries: ['MCVT', 'MEEM'],
    color: '#F59E0B',
  },
  securite: {
    name: 'Sécurité',
    icon: '🛡️',
    description: 'Défense nationale et sécurité intérieure',
    ministries: ['MDN', 'MISP'],
    color: '#EF4444',
  },
  economie: {
    name: 'Économie',
    icon: '💰',
    description: 'Finances publiques, industrie, commerce et PME',
    ministries: ['MEF', 'MIC', 'MPMEPE'],
    color: '#8B5CF6',
  },
  social: {
    name: 'Social',
    icon: '🤝',
    description: 'Protection sociale, travail et fonction publique',
    ministries: ['MASM', 'MTFP'],
    color: '#EC4899',
  },
  numerique: {
    name: 'Numérique',
    icon: '💻',
    description: 'Transformation digitale et économie numérique',
    ministries: ['MND'],
    color: '#06B6D4',
  },
  culture: {
    name: 'Culture & Sports',
    icon: '🎭',
    description: 'Tourisme, culture, arts, jeunesse et sports',
    ministries: ['MTCA', 'MSPORTS'],
    color: '#F97316',
  },
  gouvernance: {
    name: 'Gouvernance',
    icon: '🏛️',
    description: 'Justice, décentralisation, relations extérieures',
    ministries: ['MJL', 'MDC', 'MDGL', 'MAE'],
    color: '#6B7280',
  },
};

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function ThemePage() {
  const params = useParams();
  const themeId = (params?.theme as string) || '';

  const theme = themesConfig[themeId];

  if (!theme) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Thématique non trouvée
          </h1>
          <Link
            href="/thematiques"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Voir toutes les thématiques
          </Link>
        </div>
      </div>
    );
  }

  // Récupérer les ministères de cette thématique
  const ministries = theme.ministries
    .map((code) => budgetData.ministeres.find((m: any) => m.code === code))
    .filter(Boolean) as any[];

  // Calculs
  const totalBudget = ministries.reduce(
    (sum, m) => sum + (m.budget?.['2026']?.cp || 0),
    0
  );
  const totalPrograms = ministries.reduce(
    (sum, m) => sum + (m.programmes?.length || 0),
    0
  );
  const totalProjects = ministries.reduce(
    (sum, m) => sum + (m.projets_majeurs?.length || 0),
    0
  );
  const totalEffectifs = ministries.reduce((sum, m) => {
    const eff = m.effectifs?.['2026'];
    return sum + (typeof eff === 'number' ? eff : 0);
  }, 0);

  // Données pour le graphique de répartition
  const repartitionData = ministries.map((m) => ({
    name: m.code,
    value: m.budget?.['2026']?.cp || 0,
    fullName: m.nom_complet || m.code,
  }));

  // Données pour l'évolution
  const evolutionData = ['2025', '2026', '2027', '2028'].map((year) => {
    const data: any = { year };
    ministries.forEach((m) => {
      data[m.code] = m.budget?.[year]?.cp || 0;
    });
    return data;
  });

  // Tous les projets majeurs
  const allProjects = ministries.flatMap((m) =>
    (m.projets_majeurs || []).map((p: any) => ({
      ...p,
      ministry: m.code,
    }))
  );

  // Tous les programmes
  const allPrograms = ministries.flatMap((m) =>
    (m.programmes || []).map((p: any) => ({
      ...p,
      ministry: m.code,
    }))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/thematiques"
            className="text-gray-500 hover:text-gray-700 text-sm mb-4 inline-block"
          >
            ← Toutes les thématiques
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{theme.icon}</span>
            <div>
              <h1 className="text-3xl font-display font-bold text-gray-900">
                {theme.name}
              </h1>
              <p className="text-gray-600 mt-1">{theme.description}</p>
            </div>
          </div>
        </div>
        <div className="h-2" style={{ backgroundColor: theme.color }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats globales */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-3xl font-bold text-gray-900">
              {formatCFA(totalBudget, true)}
            </p>
            <p className="text-gray-500 text-sm">Budget 2026</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-3xl font-bold text-gray-900">{ministries.length}</p>
            <p className="text-gray-500 text-sm">Ministère(s)</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-3xl font-bold text-gray-900">{totalPrograms}</p>
            <p className="text-gray-500 text-sm">Programmes</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-3xl font-bold text-gray-900">
              {new Intl.NumberFormat('fr-FR').format(totalEffectifs)}
            </p>
            <p className="text-gray-500 text-sm">Effectifs</p>
          </div>
        </div>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Répartition */}
          {ministries.length > 1 && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Répartition du budget
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={repartitionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} (${(percent * 100).toFixed(0)}%)`
                    }
                  >
                    {repartitionData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => formatCFA(value, true)}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Évolution */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Évolution 2025-2028
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={evolutionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis tickFormatter={(v) => formatCFA(v, true)} />
                <Tooltip formatter={(value: number) => formatCFA(value, true)} />
                <Legend />
                {ministries.map((m, idx) => (
                  <Line
                    key={m.code}
                    type="monotone"
                    dataKey={m.code}
                    stroke={COLORS[idx % COLORS.length]}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ministères */}
        <section className="mb-12">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
            Ministères concernés
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ministries.map((m) => (
              <MinistryCard key={m.code} ministry={m} />
            ))}
          </div>
        </section>

        {/* Programmes */}
        {allPrograms.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
              Programmes budgétaires ({allPrograms.length})
            </h2>
            <div className="grid gap-4">
              {allPrograms.slice(0, 6).map((prog, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg shadow-sm p-4 flex justify-between items-start"
                >
                  <div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {prog.ministry}
                    </span>
                    <h3 className="font-semibold text-gray-900 mt-1">
                      {prog.nom}
                    </h3>
                    {prog.objectif && (
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {prog.objectif}
                      </p>
                    )}
                  </div>
                  {prog.budget_2026 && (
                    <span className="text-blue-600 font-semibold whitespace-nowrap ml-4">
                      {formatCFA(
                        typeof prog.budget_2026 === 'object'
                          ? prog.budget_2026.cp
                          : prog.budget_2026,
                        true
                      )}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projets majeurs */}
        {allProjects.length > 0 && (
          <section>
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
              Projets majeurs ({allProjects.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allProjects.slice(0, 9).map((projet, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow"
                >
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {projet.ministry}
                  </span>
                  <h3 className="font-semibold text-gray-900 mt-2">
                    {projet.nom}
                  </h3>
                  {projet.budget > 0 && (
                    <p className="text-blue-600 font-semibold mt-1">
                      {formatCFA(projet.budget, true)}
                    </p>
                  )}
                  {projet.description && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {projet.description}
                    </p>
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

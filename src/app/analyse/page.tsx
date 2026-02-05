'use client';

import React from 'react';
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
import budgetData from '@/data/budget.json';
import { formatCFA } from '@/utils/formatters';

export default function AnalysePage() {
  const data = budgetData as any;

  // Top ministères
  const topMinisteres = [
    { name: 'MCVT (Transports)', budget: 455.8, pct: 21.4, color: '#3B82F6' },
    { name: 'MESTFP (Secondaire)', budget: 311.1, pct: 14.6, color: '#10B981' },
    { name: 'MEMP (Primaire)', budget: 210.1, pct: 9.9, color: '#8B5CF6' },
    { name: 'Santé', budget: 198.1, pct: 9.3, color: '#F59E0B' },
    { name: 'MEEM (Énergie/Eau)', budget: 175.3, pct: 8.2, color: '#EF4444' },
    { name: 'MAEP (Agriculture)', budget: 147.5, pct: 6.9, color: '#84CC16' },
    { name: 'Autres', budget: 629.5, pct: 29.7, color: '#6B7280' },
  ];

  // Structure des dépenses
  const structureDepenses = [
    { name: 'Investissements', value: 1212, pct: 39.5, color: '#10B981' },
    { name: 'Personnel', value: 644, pct: 21.0, color: '#3B82F6' },
    { name: 'Transferts', value: 588, pct: 19.2, color: '#8B5CF6' },
    { name: 'Intérêts dette', value: 267, pct: 8.7, color: '#EF4444' },
    { name: 'Biens & Services', value: 226, pct: 7.4, color: '#F59E0B' },
    { name: 'Autres', value: 128, pct: 4.2, color: '#6B7280' },
  ];

  // Évolution prévue
  const evolutionMinisteres = [
    { name: 'MCVT', value: 66, positive: true },
    { name: 'MDGL', value: 38, positive: true },
    { name: 'MESRS', value: 26, positive: true },
    { name: 'Santé', value: 25, positive: true },
    { name: 'MISP', value: 12, positive: true },
    { name: 'MEF', value: -5, positive: false },
    { name: 'MEEM', value: -27, positive: false },
    { name: 'MESTFP', value: -30, positive: false },
  ];

  // Sources de financement
  const sourcesFinancement = [
    { name: 'Impôts (DGI)', value: 1473, pct: 55.7, color: '#3B82F6' },
    { name: 'Douanes (DGD)', value: 882, pct: 33.3, color: '#10B981' },
    { name: 'Non fiscales', value: 208, pct: 7.9, color: '#F59E0B' },
    { name: 'Fonds concours', value: 55, pct: 2.1, color: '#8B5CF6' },
    { name: 'Dons', value: 20, pct: 0.8, color: '#EC4899' },
  ];

  // Effectifs
  const effectifs = [
    { name: 'MEMP (Primaire)', value: 27188, color: '#3B82F6' },
    { name: 'Santé', value: 19598, color: '#10B981' },
    { name: 'MEF (Finances)', value: 4342, color: '#F59E0B' },
    { name: 'MAEP (Agriculture)', value: 2081, color: '#84CC16' },
    { name: 'Autres', value: 3015, color: '#6B7280' },
  ];

  // Indicateurs UEMOA
  const indicateursUEMOA = [
    { nom: 'Déficit/PIB', valeur: 2.7, seuil: 3, unite: '%', ok: true },
    { nom: 'Dette/PIB', valeur: 50.5, seuil: 70, unite: '%', ok: true },
    { nom: 'Inflation', valeur: 2.0, seuil: 3, unite: '%', ok: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Analyse du Budget 2026
          </h1>
          <p className="text-gray-600 mt-2">
            Insights clés extraits des documents budgétaires officiels
          </p>
        </div>

        {/* Indicateurs clés */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
            <p className="text-blue-100 text-sm">Budget Total 2026</p>
            <p className="text-2xl font-bold">3 784 Mds</p>
            <p className="text-blue-200 text-sm">+6,6% vs 2025</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
            <p className="text-green-100 text-sm">Investissements</p>
            <p className="text-2xl font-bold">39,5%</p>
            <p className="text-green-200 text-sm">1 212 Mds FCFA</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white">
            <p className="text-amber-100 text-sm">Dette / PIB</p>
            <p className="text-2xl font-bold">50,5%</p>
            <p className="text-amber-200 text-sm">Seuil UEMOA: 70%</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
            <p className="text-purple-100 text-sm">Déficit</p>
            <p className="text-2xl font-bold">2,7% PIB</p>
            <p className="text-purple-200 text-sm">419 Mds FCFA</p>
          </div>
        </div>

        {/* Insight 1: Priorités budgétaires */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            1. Priorités budgétaires
          </h2>
          <p className="text-gray-600 mb-6">
            Les infrastructures (MCVT) et l'éducation dominent le budget 2026
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-700 mb-4">Top ministères par budget</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topMinisteres} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={(v) => `${v} Mds`} />
                  <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => [`${v} Mds FCFA`, 'Budget']} />
                  <Bar dataKey="budget" fill="#3B82F6" radius={[0, 4, 4, 0]}>
                    {topMinisteres.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-4">Répartition sectorielle</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={topMinisteres}
                    dataKey="budget"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, pct }) => `${pct}%`}
                  >
                    {topMinisteres.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v} Mds FCFA`, 'Budget']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Insight box */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="font-semibold text-blue-900">Insight clé</p>
            <p className="text-blue-800">
              L'éducation (MEMP + MESTFP + MESRS combinés) représente <strong>610 Mds FCFA soit 16% du budget national</strong>.
              C'est une priorité claire du gouvernement pour le capital humain.
            </p>
          </div>
        </div>

        {/* Insight 2: Investissement vs Fonctionnement */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            2. Structure des dépenses
          </h2>
          <p className="text-gray-600 mb-6">
            Une politique d'investissement ambitieuse : près de 40% du budget
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={structureDepenses}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    label={({ name, pct }) => `${name}: ${pct}%`}
                    labelLine={false}
                  >
                    {structureDepenses.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v} Mds FCFA`, 'Montant']} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {structureDepenses.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-gray-900">{item.value} Mds</span>
                    <span className="text-gray-500 ml-2">({item.pct}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <p className="font-semibold text-green-900">Insight clé</p>
            <p className="text-green-800">
              Le Bénin consacre <strong>39,5% de son budget aux investissements</strong> - c'est significativement plus
              élevé que la moyenne régionale, signe d'une politique de développement ambitieuse (routes, écoles, hôpitaux).
            </p>
          </div>
        </div>

        {/* Insight 3: Poids de la dette */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            3. Poids de la dette
          </h2>
          <p className="text-gray-600 mb-6">
            Une dette maîtrisée mais un coût significatif
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-red-50 rounded-xl p-6 text-center">
              <p className="text-red-600 text-sm mb-2">Intérêts de la dette</p>
              <p className="text-4xl font-bold text-red-700">267 Mds</p>
              <p className="text-red-500 text-sm mt-2">8,7% des dépenses</p>
            </div>
            <div className="bg-amber-50 rounded-xl p-6 text-center">
              <p className="text-amber-600 text-sm mb-2">Ratio intérêts / recettes fiscales</p>
              <p className="text-4xl font-bold text-amber-700">11,3%</p>
              <p className="text-amber-500 text-sm mt-2">Pour 100 FCFA d'impôts, 11 FCFA pour les intérêts</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <p className="text-blue-600 text-sm mb-2">Stock de dette / PIB</p>
              <p className="text-4xl font-bold text-blue-700">50,5%</p>
              <p className="text-blue-500 text-sm mt-2">Bien sous le seuil UEMOA de 70%</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
            <p className="font-semibold text-amber-900">Insight clé</p>
            <p className="text-amber-800">
              La dette reste <strong>soutenable</strong> (50,5% du PIB vs seuil de 70%), mais les intérêts
              représentent <strong>267 Mds FCFA par an</strong> - l'équivalent du budget du ministère de la Santé.
            </p>
          </div>
        </div>

        {/* Insight 4: Conformité UEMOA */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            4. Conformité aux critères UEMOA
          </h2>
          <p className="text-gray-600 mb-6">
            Le Bénin respecte tous les critères de convergence
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {indicateursUEMOA.map((ind) => (
              <div key={ind.nom} className="relative">
                <div className={`rounded-xl p-6 ${ind.ok ? 'bg-green-50' : 'bg-red-50'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <p className={`font-semibold ${ind.ok ? 'text-green-800' : 'text-red-800'}`}>
                      {ind.nom}
                    </p>
                    <span className={`text-2xl ${ind.ok ? '' : ''}`}>
                      {ind.ok ? '✅' : '⚠️'}
                    </span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className={`text-3xl font-bold ${ind.ok ? 'text-green-700' : 'text-red-700'}`}>
                      {ind.valeur}{ind.unite}
                    </span>
                    <span className="text-gray-500 text-sm mb-1">
                      / {ind.seuil}{ind.unite} max
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-4 bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${ind.ok ? 'bg-green-500' : 'bg-red-500'}`}
                      style={{ width: `${Math.min((ind.valeur / ind.seuil) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <p className="font-semibold text-green-900">Insight clé</p>
            <p className="text-green-800">
              Le Bénin respecte <strong>tous les critères de convergence UEMOA</strong> : déficit maîtrisé (2,7% vs 3%),
              dette soutenable (50,5% vs 70%), inflation contrôlée (2% vs 3%). C'est un signal de bonne gestion macroéconomique.
            </p>
          </div>
        </div>

        {/* Insight 5: Évolution 2026-2028 */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            5. Évolution prévue 2026-2028
          </h2>
          <p className="text-gray-600 mb-6">
            Forte croissance pour les infrastructures, ajustements dans d'autres secteurs
          </p>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={evolutionMinisteres} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tickFormatter={(v) => `${v}%`} domain={[-40, 80]} />
              <YAxis type="category" dataKey="name" width={80} />
              <Tooltip formatter={(v) => [`${v}%`, 'Évolution']} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {evolutionMinisteres.map((entry, index) => (
                  <Cell key={index} fill={entry.positive ? '#10B981' : '#EF4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-6 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
            <p className="font-semibold text-purple-900">Insight clé</p>
            <p className="text-purple-800">
              Le MCVT (Transports) verra son budget <strong>augmenter de 66%</strong> d'ici 2028, reflétant les grands
              projets d'infrastructure. Les baisses dans certains ministères correspondent à l'achèvement de projets spécifiques.
            </p>
          </div>
        </div>

        {/* Insight 6: Sources de financement */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            6. Sources de financement
          </h2>
          <p className="text-gray-600 mb-6">
            Une forte autonomie financière, peu de dépendance aux dons
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sourcesFinancement}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, pct }) => `${pct}%`}
                >
                  {sourcesFinancement.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`${v} Mds FCFA`, 'Montant']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>

            <div className="space-y-4">
              {sourcesFinancement.map((source) => (
                <div key={source.name} className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <span className="text-gray-700">{source.name}</span>
                      <span className="font-bold">{source.value} Mds</span>
                    </div>
                    <div className="mt-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: `${source.pct}%`, backgroundColor: source.color }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="font-semibold text-blue-900">Insight clé</p>
            <p className="text-blue-800">
              Les dons ne représentent que <strong>0,8% des ressources</strong> (20 Mds sur 2 646 Mds).
              Le Bénin finance son budget essentiellement par ses propres recettes fiscales, garantissant son <strong>autonomie financière</strong>.
            </p>
          </div>
        </div>

        {/* Insight 7: Effectifs */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            7. Effectifs de la fonction publique
          </h2>
          <p className="text-gray-600 mb-6">
            56 224 agents dans les 21 ministères analysés
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={effectifs}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={80} />
                <YAxis tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => [`${v.toLocaleString()} agents`, 'Effectifs']} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {effectifs.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="flex flex-col justify-center">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-600">Éducation primaire (MEMP)</p>
                  <p className="text-3xl font-bold text-blue-800">27 188 agents</p>
                  <p className="text-sm text-blue-600">48% des effectifs</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-600">Santé</p>
                  <p className="text-3xl font-bold text-green-800">19 598 agents</p>
                  <p className="text-sm text-green-600">35% des effectifs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
            <p className="font-semibold text-indigo-900">Insight clé</p>
            <p className="text-indigo-800">
              L'éducation primaire et la santé concentrent <strong>83% des effectifs de l'État</strong>.
              Ce sont les services publics de proximité qui emploient le plus d'agents pour servir les citoyens.
            </p>
          </div>
        </div>

        {/* Conclusion */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">En résumé</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-200 mb-2">Points forts</h3>
              <ul className="space-y-2 text-blue-100">
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Politique d'investissement ambitieuse (40%)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Priorité éducation-santé claire</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Respect des critères UEMOA</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Faible dépendance à l'aide extérieure</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-blue-200 mb-2">Points d'attention</h3>
              <ul className="space-y-2 text-blue-100">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">!</span>
                  <span>Coût de la dette significatif (267 Mds/an)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">!</span>
                  <span>Déficit de 419 Mds à financer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">!</span>
                  <span>Pression fiscale à améliorer (14,4%)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

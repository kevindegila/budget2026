'use client';

import React from 'react';
import Link from 'next/link';
import { StatCard, StatCardGrid } from '@/components/StatCard';
import { BudgetTreemap } from '@/components/BudgetTreemap';
import budgetData from '@/data/budget.json';
import { formatCFA, ministereCategoriesMap, ministereNoms } from '@/utils/formatters';

export default function HomePage() {
  // Budget officiel de la Loi de Finances
  const budgetLoiFinances = (budgetData as any).budget_loi_finances || {
    total_2026: 3_783_984_000_000,
    total_2025: 3_551_005_000_000,
    evolution_pct: 6.6
  };

  // Préparer les données pour le treemap
  const treemapData = budgetData.ministeres.map((m: any) => ({
    name: m.nom_complet || ministereNoms[m.code] || m.code,
    code: m.code,
    value: m.budget?.['2026']?.cp || 0,
    category: ministereCategoriesMap[m.code] || 'gouvernance',
  })).filter((d: any) => d.value > 0);

  // Évolution officielle
  const evolution = budgetLoiFinances.evolution_pct;

  // Données clés pour les highlights
  const highlights = {
    investissement: 39.5,
    education: 610,
    dette: 50.5,
    deficit: 2.7,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Budget du Bénin 2026
            </h1>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Explorez les finances publiques béninoises de manière interactive et transparente
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/analyse"
                className="px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              >
                Voir l'analyse complète
              </Link>
              <Link
                href="/simulateur"
                className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Simuler le budget
              </Link>
            </div>
          </div>
        </div>

        {/* Bande tricolore */}
        <div className="h-2 flex">
          <div className="flex-1 bg-benin-green" />
          <div className="flex-1 bg-benin-yellow" />
          <div className="flex-1 bg-benin-red" />
        </div>
      </section>

      {/* Stats Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <StatCardGrid>
          <StatCard
            title="Budget Total 2026"
            value={budgetLoiFinances.total_2026}
            type="currency"
            evolution={evolution}
            color="blue"
          />
          <StatCard
            title="Investissements"
            value={1212000000000}
            type="currency"
            color="green"
          />
          <StatCard
            title="Ministères"
            value={budgetData.metadata.nombre_ministeres}
            type="number"
            color="purple"
          />
          <StatCard
            title="Agents publics"
            value={budgetData.totaux.effectifs_total_2026}
            type="number"
            color="orange"
          />
        </StatCardGrid>
      </section>

      {/* Section Insights rapides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-display font-bold text-gray-900">
            Ce qu'il faut retenir
          </h2>
          <p className="text-gray-600 mt-2">Les chiffres clés du budget 2026</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Insight 1 */}
          <Link href="/analyse" className="group">
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white h-full hover:shadow-xl transition-all hover:scale-105">
              <div className="text-5xl mb-4">🏗️</div>
              <div className="text-4xl font-bold mb-2">{highlights.investissement}%</div>
              <div className="text-green-100 font-medium">pour l'investissement</div>
              <p className="text-green-200 text-sm mt-3">
                Routes, écoles, hôpitaux... Le Bénin investit massivement
              </p>
              <div className="mt-4 text-green-200 text-sm group-hover:text-white transition-colors">
                En savoir plus →
              </div>
            </div>
          </Link>

          {/* Insight 2 */}
          <Link href="/analyse" className="group">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white h-full hover:shadow-xl transition-all hover:scale-105">
              <div className="text-5xl mb-4">📚</div>
              <div className="text-4xl font-bold mb-2">{highlights.education} Mds</div>
              <div className="text-blue-100 font-medium">pour l'éducation</div>
              <p className="text-blue-200 text-sm mt-3">
                16% du budget pour former la jeunesse béninoise
              </p>
              <div className="mt-4 text-blue-200 text-sm group-hover:text-white transition-colors">
                En savoir plus →
              </div>
            </div>
          </Link>

          {/* Insight 3 */}
          <Link href="/analyse" className="group">
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white h-full hover:shadow-xl transition-all hover:scale-105">
              <div className="text-5xl mb-4">📊</div>
              <div className="text-4xl font-bold mb-2">{highlights.dette}%</div>
              <div className="text-amber-100 font-medium">dette / PIB</div>
              <p className="text-amber-200 text-sm mt-3">
                Bien sous le seuil UEMOA de 70%
              </p>
              <div className="mt-4 text-amber-200 text-sm group-hover:text-white transition-colors">
                En savoir plus →
              </div>
            </div>
          </Link>

          {/* Insight 4 */}
          <Link href="/analyse" className="group">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white h-full hover:shadow-xl transition-all hover:scale-105">
              <div className="text-5xl mb-4">✅</div>
              <div className="text-4xl font-bold mb-2">{highlights.deficit}%</div>
              <div className="text-purple-100 font-medium">déficit maîtrisé</div>
              <p className="text-purple-200 text-sm mt-3">
                Respect des critères de convergence UEMOA
              </p>
              <div className="mt-4 text-purple-200 text-sm group-hover:text-white transition-colors">
                En savoir plus →
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Treemap Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-display font-bold text-gray-900">
              Répartition par ministère
            </h2>
            <p className="text-gray-600">Cliquez sur un ministère pour voir ses détails</p>
          </div>
          <Link
            href="/ministeres"
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
          >
            Voir tous les ministères →
          </Link>
        </div>
        <BudgetTreemap
          data={treemapData}
          onMinistryClick={(code) => {
            window.location.href = `/ministere/${code}`;
          }}
        />
      </section>

      {/* Section outils interactifs */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900">
              Outils interactifs
            </h2>
            <p className="text-gray-600 mt-2">
              Explorez le budget de manière ludique et pédagogique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Simulateur */}
            <Link href="/simulateur" className="group">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-transparent hover:border-blue-500 transition-all h-full">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                  🎛️
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Simulateur de budget</h3>
                <p className="text-gray-600 mb-4">
                  Et si on augmentait le budget de l'éducation ? Simulez différents scénarios et voyez leur impact sur les finances publiques.
                </p>
                <ul className="text-sm text-gray-500 space-y-1 mb-6">
                  <li>• Ajustez les budgets par secteur</li>
                  <li>• Voyez l'impact sur la dette</li>
                  <li>• Comprenez les arbitrages nécessaires</li>
                </ul>
                <span className="text-blue-600 font-semibold group-hover:text-blue-800">
                  Lancer le simulateur →
                </span>
              </div>
            </Link>

            {/* Analyse */}
            <Link href="/analyse" className="group">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-transparent hover:border-green-500 transition-all h-full">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                  📈
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Analyse approfondie</h3>
                <p className="text-gray-600 mb-4">
                  Découvrez les insights clés extraits des documents budgétaires officiels avec des visualisations claires.
                </p>
                <ul className="text-sm text-gray-500 space-y-1 mb-6">
                  <li>• 7 insights majeurs expliqués</li>
                  <li>• Graphiques interactifs</li>
                  <li>• Conformité aux critères UEMOA</li>
                </ul>
                <span className="text-green-600 font-semibold group-hover:text-green-800">
                  Voir l'analyse →
                </span>
              </div>
            </Link>

            {/* Glossaire */}
            <Link href="/glossaire" className="group">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-transparent hover:border-purple-500 transition-all h-full">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                  📖
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Glossaire citoyen</h3>
                <p className="text-gray-600 mb-4">
                  PIB, déficit, dette... Tous les termes du budget expliqués simplement, avec des exemples concrets.
                </p>
                <ul className="text-sm text-gray-500 space-y-1 mb-6">
                  <li>• 27 termes expliqués</li>
                  <li>• Exemples avec chiffres réels</li>
                  <li>• Recherche par catégorie</li>
                </ul>
                <span className="text-purple-600 font-semibold group-hover:text-purple-800">
                  Consulter le glossaire →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Section "Votre part" - Teaser simulateur */}
      <section className="bg-gradient-to-r from-blue-900 to-purple-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl font-display font-bold mb-4">
                Combien l'État dépense pour vous ?
              </h2>
              <p className="text-blue-200 text-lg mb-6">
                Avec un budget de {formatCFA(budgetLoiFinances.total_2026, true)} pour 13,5 millions d'habitants,
                l'État dépense en moyenne :
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-3xl font-bold">{formatCFA(280295, false)}</p>
                  <p className="text-blue-200">par habitant / an</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-3xl font-bold">{formatCFA(23358, false)}</p>
                  <p className="text-blue-200">par habitant / mois</p>
                </div>
              </div>
              <Link
                href="/simulateur"
                className="inline-block px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
              >
                Découvrir ma part du budget →
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 rounded-2xl p-8">
                <div className="space-y-4">
                  {[
                    { icon: '👨‍👩‍👧‍👦', label: 'Parent d\'élève', desc: 'Éducation de vos enfants' },
                    { icon: '👨‍🌾', label: 'Agriculteur', desc: 'Subventions et pistes rurales' },
                    { icon: '🎓', label: 'Étudiant', desc: 'Bourses et universités' },
                    { icon: '👴', label: 'Retraité', desc: 'Santé et protection sociale' },
                  ].map((profil) => (
                    <div key={profil.label} className="flex items-center gap-4 bg-white/5 rounded-xl p-4">
                      <span className="text-3xl">{profil.icon}</span>
                      <div>
                        <p className="font-semibold text-white">{profil.label}</p>
                        <p className="text-blue-200 text-sm">{profil.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-center text-blue-200 mt-6 text-sm">
                  Sélectionnez votre profil dans le simulateur
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-display font-bold mb-4">
            Un budget citoyen pour tous
          </h2>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Ce site a été créé pour rendre les finances publiques du Bénin accessibles et compréhensibles
            par tous les citoyens. Les données proviennent des documents officiels du Budget Citoyen 2026.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/ministeres"
              className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Explorer les ministères
            </Link>
            <Link
              href="/glossaire"
              className="px-6 py-3 border border-gray-600 text-gray-300 font-semibold rounded-lg hover:bg-gray-800 transition-colors"
            >
              Comprendre les termes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

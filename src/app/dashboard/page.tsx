'use client';

import React, { useState } from 'react';
import { StatCard, StatCardGrid } from '@/components/StatCard';
import {
  MinistryRankingChart,
  BudgetEvolutionChart,
  BudgetPieChart,
  ExpenseStackedChart,
} from '@/components/BudgetChart';
import budgetData from '@/data/budget.json';
import { formatCFA, ministereCategoriesMap, sectorColors, getMinistryShortName } from '@/utils/formatters';

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<'2026' | '2027' | '2028'>('2026');

  // Budget officiel de la Loi de Finances
  const budgetLoiFinances = (budgetData as any).budget_loi_finances || {
    total_2026: 3_783_984_000_000,
    total_2025: 3_551_005_000_000,
    evolution_pct: 6.6
  };

  // Calculs pour les stats
  const totals = budgetData.totaux;
  const evolution = budgetLoiFinances.evolution_pct;

  // Top 10 ministères
  const top10 = budgetData.ministeres
    .slice(0, 10)
    .map((m: any) => ({
      name: getMinistryShortName(m.code),
      value: m.budget?.[selectedYear]?.cp || 0,
    }));

  // Évolution budgétaire (Loi de Finances officielle)
  const evolutionData = [
    { year: '2025', budget: budgetLoiFinances.total_2025 },
    { year: '2026', budget: budgetLoiFinances.total_2026 },
    { year: '2027', budget: totals.budget_total_2027 * 1.78 }, // Estimation
    { year: '2028', budget: totals.budget_total_2028 * 1.58 }, // Estimation
  ];

  // Répartition sectorielle officielle (Budget Citoyen)
  const repartitionSectorielle = (budgetData as any).repartition_sectorielle || {};
  const categoryData = [
    { name: 'Affaires économiques', value: repartitionSectorielle.affaires_economiques?.montant || 0 },
    { name: 'Services généraux', value: repartitionSectorielle.services_generaux?.montant || 0 },
    { name: 'Enseignement', value: repartitionSectorielle.enseignement?.montant || 0 },
    { name: 'Logement & équipements', value: repartitionSectorielle.logement_equipements?.montant || 0 },
    { name: 'Santé', value: repartitionSectorielle.sante?.montant || 0 },
    { name: 'Protection sociale', value: repartitionSectorielle.protection_sociale?.montant || 0 },
    { name: 'Sécurité', value: repartitionSectorielle.ordre_securite?.montant || 0 },
    { name: 'Défense', value: repartitionSectorielle.defense?.montant || 0 },
    { name: 'Culture & loisirs', value: repartitionSectorielle.culture_loisirs?.montant || 0 },
    { name: 'Environnement', value: repartitionSectorielle.environnement?.montant || 0 },
  ].filter(d => d.value > 0);

  // Indicateurs macro
  const indicateursMacro = (budgetData as any).indicateurs_macro || {};

  // Ressources officielles (Budget Citoyen)
  const ressourcesOfficielles = (budgetData as any).ressources || {};
  const ressourcesData = [
    { name: 'Recettes fiscales', value: ressourcesOfficielles.recettes_fiscales || 0 },
    { name: 'Recettes non fiscales', value: ressourcesOfficielles.recettes_non_fiscales || 0 },
    { name: 'Dons & fonds concours', value: (ressourcesOfficielles.dons_budgetaires || 0) + (ressourcesOfficielles.fonds_concours || 0) },
  ];

  // Dépenses par nature officielles (Budget Citoyen)
  const depensesOfficielles = (budgetData as any).depenses_nature || {};
  const depensesData = [
    { name: 'Personnel', value: depensesOfficielles.personnel || 0 },
    { name: 'Biens & Services', value: depensesOfficielles.biens_services || 0 },
    { name: 'Transferts', value: depensesOfficielles.transferts || 0 },
    { name: 'Investissements', value: depensesOfficielles.investissements || 0 },
    { name: 'Intérêts dette', value: depensesOfficielles.interets_dette || 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">
              Tableau de bord
            </h1>
            <p className="text-gray-600 mt-1">
              Vue d&apos;ensemble des finances publiques béninoises
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <span className="text-sm text-gray-500">Année:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value as any)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="2026">2026</option>
              <option value="2027">2027</option>
              <option value="2028">2028</option>
            </select>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Exporter
            </button>
          </div>
        </div>

        {/* Stats principales */}
        <StatCardGrid>
          <StatCard
            title="Budget Loi de Finances 2026"
            value={budgetLoiFinances.total_2026}
            type="currency"
            evolution={evolution}
            color="blue"
          />
          <StatCard
            title={`Budget Ministères ${selectedYear}`}
            value={totals[`budget_total_${selectedYear}` as keyof typeof totals] as number}
            type="currency"
            color="green"
          />
          <StatCard
            title="Investissements"
            value={totals.investissements_total}
            type="currency"
            color="orange"
          />
          <StatCard
            title="Effectifs"
            value={totals.effectifs_total_2026}
            type="number"
            color="purple"
          />
        </StatCardGrid>

        {/* Note explicative */}
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
          <strong>Comprendre les chiffres :</strong> Le budget total de la Loi de Finances ({formatCFA(budgetLoiFinances.total_2026, true)})
          inclut le budget des ministères, le Fonds National des Retraites, les Comptes d&apos;Affectation Spéciale
          et les opérations de trésorerie. Le détail ci-dessous concerne les {budgetData.metadata.nombre_ministeres} ministères.
        </div>

        {/* Ligne 2: Graphiques principaux */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <MinistryRankingChart
            data={top10}
            title={`Top 10 ministères - ${selectedYear}`}
          />
          <BudgetEvolutionChart
            data={evolutionData}
            title="Évolution budgétaire 2025-2028"
          />
        </div>

        {/* Ligne 3: Répartitions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <BudgetPieChart
            data={categoryData}
            title="Répartition par secteur"
          />
          <BudgetPieChart
            data={ressourcesData}
            title="Sources de financement"
          />
          <BudgetPieChart
            data={depensesData}
            title="Nature des dépenses"
          />
        </div>

        {/* Statistiques détaillées */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Statistiques détaillées
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-500">Nombre de ministères</p>
              <p className="text-2xl font-bold text-gray-900">
                {budgetData.metadata.nombre_ministeres}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Programmes budgétaires</p>
              <p className="text-2xl font-bold text-gray-900">
                {totals.nombre_programmes}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Projets d&apos;investissement</p>
              <p className="text-2xl font-bold text-gray-900">
                {totals.nombre_projets}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Effectifs totaux</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Intl.NumberFormat('fr-FR').format(totals.effectifs_total_2026)}
              </p>
            </div>
          </div>

          {/* Indicateurs macro officiels */}
          <div className="mt-6 pt-6 border-t">
            <h3 className="font-semibold text-gray-900 mb-4">Indicateurs macroéconomiques 2026</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-600">Croissance PIB</p>
                <p className="text-2xl font-bold text-blue-800">{indicateursMacro.croissance_pib || 7.5}%</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-green-600">PIB nominal</p>
                <p className="text-2xl font-bold text-green-800">{formatCFA(indicateursMacro.pib_nominal_2026 || 0, true)}</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-4">
                <p className="text-sm text-amber-600">Inflation</p>
                <p className="text-2xl font-bold text-amber-800">{indicateursMacro.inflation || 2.0}%</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-purple-600">Pression fiscale</p>
                <p className="text-2xl font-bold text-purple-800">{indicateursMacro.pression_fiscale || 14.4}%</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-sm text-red-600">Déficit budgétaire</p>
                <p className="text-2xl font-bold text-red-800">{indicateursMacro.deficit_budgetaire_pct || -2.7}% PIB</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Dette/PIB</p>
                <p className="text-2xl font-bold text-gray-800">{indicateursMacro.dette_pib || 50.5}%</p>
              </div>
              <div className="bg-indigo-50 rounded-lg p-4">
                <p className="text-sm text-indigo-600">Investissements</p>
                <p className="text-2xl font-bold text-indigo-800">{formatCFA(depensesOfficielles.investissements || 0, true)}</p>
              </div>
              <div className="bg-teal-50 rounded-lg p-4">
                <p className="text-sm text-teal-600">Recettes fiscales</p>
                <p className="text-2xl font-bold text-teal-800">{formatCFA(ressourcesOfficielles.recettes_fiscales || 0, true)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

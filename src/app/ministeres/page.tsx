'use client';

import React, { useState, useMemo } from 'react';
import { MinistryGrid } from '@/components/MinistryCard';
import budgetData from '@/data/budget.json';
import { sectorColors, ministereCategoriesMap } from '@/utils/formatters';

type SortOption = 'budget' | 'name' | 'evolution';
type FilterCategory = 'all' | string;

export default function MinisteresPage() {
  const [sortBy, setSortBy] = useState<SortOption>('budget');
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Obtenir les catégories uniques
  const categories = useMemo(() => {
    const cats = new Set<string>();
    budgetData.ministeres.forEach((m: any) => {
      const cat = ministereCategoriesMap[m.code];
      if (cat) cats.add(cat);
    });
    return Array.from(cats);
  }, []);

  // Filtrer et trier les ministères
  const filteredMinistries = useMemo(() => {
    let result = [...budgetData.ministeres];

    // Filtre par catégorie
    if (filterCategory !== 'all') {
      result = result.filter((m: any) =>
        ministereCategoriesMap[m.code] === filterCategory
      );
    }

    // Filtre par recherche
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((m: any) =>
        m.code.toLowerCase().includes(query) ||
        (m.nom_complet && m.nom_complet.toLowerCase().includes(query))
      );
    }

    // Tri
    result.sort((a: any, b: any) => {
      switch (sortBy) {
        case 'budget':
          return (b.budget?.['2026']?.cp || 0) - (a.budget?.['2026']?.cp || 0);
        case 'name':
          return (a.nom_complet || a.code).localeCompare(b.nom_complet || b.code);
        case 'evolution':
          const evoA = a.budget?.['2025']?.cp
            ? ((a.budget?.['2026']?.cp - a.budget?.['2025']?.cp) / a.budget?.['2025']?.cp) * 100
            : 0;
          const evoB = b.budget?.['2025']?.cp
            ? ((b.budget?.['2026']?.cp - b.budget?.['2025']?.cp) / b.budget?.['2025']?.cp) * 100
            : 0;
          return evoB - evoA;
        default:
          return 0;
      }
    });

    return result;
  }, [sortBy, filterCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Ministères
          </h1>
          <p className="text-gray-600 mt-2">
            Explorez les budgets des {budgetData.metadata.nombre_ministeres} ministères béninois
          </p>
        </div>

        {/* Filtres et recherche */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Recherche */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Rechercher un ministère..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filtre par catégorie */}
            <div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Toutes les catégories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Tri */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="budget">Trier par budget</option>
                <option value="name">Trier par nom</option>
                <option value="evolution">Trier par évolution</option>
              </select>
            </div>
          </div>

          {/* Légende des catégories */}
          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(filterCategory === cat ? 'all' : cat)}
                className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-colors ${
                  filterCategory === cat
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: sectorColors[cat] }}
                />
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Résultats */}
        <div className="mb-4 text-sm text-gray-500">
          {filteredMinistries.length} ministère(s) trouvé(s)
        </div>

        {/* Grille des ministères */}
        <MinistryGrid ministries={filteredMinistries} />
      </div>
    </div>
  );
}

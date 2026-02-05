'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { formatCFA } from '../utils/formatters';

// Couleurs pour les graphiques
const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

interface ChartProps {
  data: any[];
  title: string;
}

// Graphique en barres horizontales pour le classement des ministères
export function MinistryRankingChart({ data, title }: ChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data} layout="vertical" margin={{ left: 150 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            tickFormatter={(value) => formatCFA(value, true)}
          />
          <YAxis type="category" dataKey="name" width={140} />
          <Tooltip
            formatter={(value: number) => formatCFA(value, true)}
            labelStyle={{ color: '#374151' }}
          />
          <Bar dataKey="value" fill="#3B82F6" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Graphique linéaire pour l'évolution budgétaire
export function BudgetEvolutionChart({ data, title }: ChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis tickFormatter={(value) => formatCFA(value, true)} />
          <Tooltip
            formatter={(value: number) => formatCFA(value, true)}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="budget"
            stroke="#3B82F6"
            strokeWidth={3}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
            name="Budget (CP)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// Graphique en secteurs pour la répartition
export function BudgetPieChart({ data, title }: ChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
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
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => formatCFA(value, true)} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

// Graphique en barres empilées pour la comparaison des dépenses
export function ExpenseStackedChart({ data, title }: ChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={(value) => formatCFA(value, true)} />
          <Tooltip formatter={(value: number) => formatCFA(value, true)} />
          <Legend />
          <Bar dataKey="personnel" stackId="a" fill="#3B82F6" name="Personnel" />
          <Bar dataKey="biens_services" stackId="a" fill="#10B981" name="Biens & Services" />
          <Bar dataKey="transferts" stackId="a" fill="#F59E0B" name="Transferts" />
          <Bar dataKey="investissements" stackId="a" fill="#8B5CF6" name="Investissements" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Indicateur de progression (gauge)
interface ProgressGaugeProps {
  label: string;
  current: number;
  target: number;
  unit?: string;
}

export function ProgressGauge({ label, current, target, unit = '%' }: ProgressGaugeProps) {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <div className="bg-white rounded-lg p-4 border">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm text-gray-500">
          {current}{unit} / {target}{unit}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="bg-blue-600 h-3 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1 text-right">
        {percentage.toFixed(0)}% de l'objectif
      </p>
    </div>
  );
}

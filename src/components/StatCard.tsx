import React from 'react';
import { formatCFA, formatPercent } from '../utils/formatters';

interface StatCardProps {
  title: string;
  value: number;
  type: 'currency' | 'percent' | 'number';
  evolution?: number;
  icon?: React.ReactNode;
  color?: string;
}

export function StatCard({ title, value, type, evolution, icon, color = 'blue' }: StatCardProps) {
  const formattedValue = () => {
    switch (type) {
      case 'currency':
        return formatCFA(value, true);
      case 'percent':
        return formatPercent(value);
      default:
        return new Intl.NumberFormat('fr-FR').format(value);
    }
  };

  const evolutionColor = evolution && evolution >= 0 ? 'text-green-600' : 'text-red-600';
  const evolutionIcon = evolution && evolution >= 0 ? '↑' : '↓';

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 border-${color}-500`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {formattedValue()}
          </p>
          {evolution !== undefined && (
            <p className={`text-sm mt-1 ${evolutionColor}`}>
              {evolutionIcon} {formatPercent(Math.abs(evolution))} vs 2025
            </p>
          )}
        </div>
        {icon && (
          <div className={`p-3 bg-${color}-100 rounded-full`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

interface StatCardGridProps {
  children: React.ReactNode;
}

export function StatCardGrid({ children }: StatCardGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {children}
    </div>
  );
}

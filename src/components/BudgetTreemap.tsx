'use client';

import React from 'react';
import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCFA, sectorColors, ministereCategoriesMap, getMinistryShortName } from '../utils/formatters';

interface TreemapDataItem {
  name: string;
  code: string;
  value: number;
  category: string;
}

interface BudgetTreemapProps {
  data: TreemapDataItem[];
  onMinistryClick?: (code: string) => void;
}

const CustomContent = (props: any) => {
  const { x, y, width, height, name, value, code, category } = props;

  if (width < 50 || height < 30) return null;

  const color = sectorColors[category] || '#6B7280';
  const displayName = getMinistryShortName(code);

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{
          fill: color,
          stroke: '#fff',
          strokeWidth: 2,
          cursor: 'pointer',
        }}
      />
      {width > 80 && height > 40 && (
        <>
          <text
            x={x + width / 2}
            y={y + height / 2 - 8}
            textAnchor="middle"
            fill="#fff"
            fontSize={14}
            fontWeight="bold"
          >
            {displayName}
          </text>
          <text
            x={x + width / 2}
            y={y + height / 2 + 12}
            textAnchor="middle"
            fill="#fff"
            fontSize={11}
          >
            {formatCFA(value, true)}
          </text>
        </>
      )}
    </g>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;

  const data = payload[0].payload;

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg border">
      <p className="font-bold text-gray-900">{data.name}</p>
      <p className="text-gray-600">Code: {data.code}</p>
      <p className="text-lg font-semibold text-blue-600">
        {formatCFA(data.value, true)}
      </p>
    </div>
  );
};

export function BudgetTreemap({ data, onMinistryClick }: BudgetTreemapProps) {
  const handleClick = (data: any) => {
    if (onMinistryClick && data.code) {
      onMinistryClick(data.code);
    }
  };

  return (
    <div className="w-full h-[500px] bg-white rounded-xl shadow-lg p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Répartition du budget par ministère
      </h3>
      <ResponsiveContainer width="100%" height="90%">
        <Treemap
          data={data}
          dataKey="value"
          aspectRatio={4 / 3}
          stroke="#fff"
          content={<CustomContent />}
          onClick={handleClick}
        >
          <Tooltip content={<CustomTooltip />} />
        </Treemap>
      </ResponsiveContainer>

      {/* Légende */}
      <div className="flex flex-wrap gap-4 mt-4 justify-center">
        {Object.entries(sectorColors).map(([key, color]) => (
          <div key={key} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: color }}
            />
            <span className="text-sm text-gray-600 capitalize">{key}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

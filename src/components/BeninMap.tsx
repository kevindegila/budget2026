'use client';

import React, { useState } from 'react';
import beninGeo from '@/data/benin-geo.json';

interface BeninMapProps {
  onDepartmentClick?: (dept: { code: string; name: string; capital: string; population: number } | null) => void;
  selectedDepartment?: string | null;
}

// Projection simple pour convertir lat/long en coordonnées SVG
function project(lon: number, lat: number): [number, number] {
  // Bénin: lon ~0.77 à 3.85, lat ~6.2 à 12.4
  const minLon = 0.5;
  const maxLon = 4.0;
  const minLat = 6.0;
  const maxLat = 12.6;

  const width = 300;
  const height = 500;

  const x = ((lon - minLon) / (maxLon - minLon)) * width;
  const y = height - ((lat - minLat) / (maxLat - minLat)) * height;

  return [x, y];
}

// Convertir les coordonnées GeoJSON en chemin SVG
function geoToPath(coordinates: number[][][]): string {
  return coordinates.map(ring => {
    const points = ring.map(([lon, lat]) => {
      const [x, y] = project(lon, lat);
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')} Z`;
  }).join(' ');
}

// Calculer le centroïde d'un polygone
function getCentroid(coordinates: number[][][]): [number, number] {
  const ring = coordinates[0];
  let sumX = 0, sumY = 0;
  ring.forEach(([lon, lat]) => {
    const [x, y] = project(lon, lat);
    sumX += x;
    sumY += y;
  });
  return [sumX / ring.length, sumY / ring.length];
}

// Couleurs pour les départements
const departmentColors: Record<string, string> = {
  AL: '#FCD34D', // Jaune
  AK: '#86EFAC', // Vert clair
  BO: '#93C5FD', // Bleu clair
  DO: '#C4B5FD', // Violet clair
  CO: '#FCA5A5', // Rouge clair
  ZO: '#FDBA74', // Orange clair
  PL: '#A5F3FC', // Cyan
  CU: '#D8B4FE', // Mauve
  MO: '#BEF264', // Lime
  AT: '#FDE047', // Jaune vif
  LI: '#F87171', // Rouge (Cotonou - capitale économique)
  OU: '#4ADE80', // Vert (Porto-Novo - capitale)
};

export function BeninMap({ onDepartmentClick, selectedDepartment }: BeninMapProps) {
  const [hoveredDept, setHoveredDept] = useState<string | null>(null);

  return (
    <div className="relative">
      <svg
        viewBox="0 0 300 500"
        className="w-full max-w-sm mx-auto"
        style={{ filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15))' }}
      >
        <defs>
          <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Fond */}
        <rect x="0" y="0" width="300" height="500" fill="#F0F9FF" />

        {/* Océan Atlantique */}
        <rect x="0" y="430" width="300" height="70" fill="url(#oceanGrad)" />
        <text x="150" y="470" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
          Golfe de Guinée
        </text>

        {/* Pays voisins */}
        <text x="8" y="250" fill="#9CA3AF" fontSize="11" fontWeight="500"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
          TOGO
        </text>
        <text x="285" y="200" fill="#9CA3AF" fontSize="11" fontWeight="500"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
          NIGERIA
        </text>
        <text x="150" y="15" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontWeight="500">
          NIGER
        </text>
        <text x="50" y="30" fill="#9CA3AF" fontSize="9" fontWeight="500">
          BURKINA FASO
        </text>

        {/* Départements */}
        {(beninGeo as any).features.map((feature: any) => {
          const { code, name, capital, population } = feature.properties;
          const path = geoToPath(feature.geometry.coordinates);
          const [cx, cy] = getCentroid(feature.geometry.coordinates);
          const isSelected = selectedDepartment === code;
          const isHovered = hoveredDept === code;

          return (
            <g key={code}>
              <path
                d={path}
                fill={departmentColors[code] || '#E5E7EB'}
                stroke={isSelected ? '#1D4ED8' : isHovered ? '#3B82F6' : '#FFFFFF'}
                strokeWidth={isSelected ? 3 : isHovered ? 2 : 1.5}
                className="cursor-pointer transition-all duration-200"
                filter={isSelected ? 'url(#glow)' : undefined}
                style={{
                  opacity: isHovered || isSelected ? 1 : 0.9,
                  transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                  transformOrigin: `${cx}px ${cy}px`,
                }}
                onClick={() => onDepartmentClick?.({ code, name, capital, population })}
                onMouseEnter={() => setHoveredDept(code)}
                onMouseLeave={() => setHoveredDept(null)}
              />
              <text
                x={cx}
                y={cy - 5}
                textAnchor="middle"
                fill="#1F2937"
                fontSize={code === 'LI' ? '8' : '10'}
                fontWeight="700"
                className="pointer-events-none select-none"
                style={{ textShadow: '0 0 3px white, 0 0 3px white' }}
              >
                {name}
              </text>
              <text
                x={cx}
                y={cy + 8}
                textAnchor="middle"
                fill="#6B7280"
                fontSize="7"
                className="pointer-events-none select-none"
                style={{ textShadow: '0 0 2px white' }}
              >
                {capital}
              </text>
            </g>
          );
        })}

        {/* Marqueur Cotonou */}
        <circle cx="185" cy="415" r="4" fill="#DC2626" stroke="white" strokeWidth="1.5" />
        <text x="185" y="408" textAnchor="middle" fill="#DC2626" fontSize="7" fontWeight="600">
          Cotonou
        </text>

        {/* Marqueur Porto-Novo */}
        <circle cx="220" cy="400" r="3" fill="#059669" stroke="white" strokeWidth="1" />
        <text x="240" y="403" textAnchor="start" fill="#059669" fontSize="6" fontWeight="500">
          Porto-Novo
        </text>
      </svg>

      {/* Légende */}
      <div className="mt-4 bg-white rounded-lg p-4 shadow-sm">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-600">Capitale économique</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-green-600"></div>
            <span className="text-gray-600">Capitale politique</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Cliquez sur un département pour voir ses détails
        </p>
      </div>
    </div>
  );
}

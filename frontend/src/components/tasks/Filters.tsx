// ============================================================
//  Filters – przełącznik filtrów: Wszystkie / Aktywne / Ukończone
// ============================================================

import React from 'react';
import { FilterType, TaskStats } from '../../types';

interface FiltersProps {
  current: FilterType;
  stats: TaskStats;
  onChange: (f: FilterType) => void;
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all',       label: 'Wszystkie' },
  { key: 'active',    label: 'Aktywne' },
  { key: 'completed', label: 'Ukończone' },
];

const Filters: React.FC<FiltersProps> = ({ current, stats, onChange }) => {
  const counts: Record<FilterType, number> = {
    all:       stats.total,
    active:    stats.active,
    completed: stats.completed,
  };

  return (
    <div className="filter-bar">
      {FILTERS.map(f => (
        <button
          key={f.key}
          className={`filter-btn${current === f.key ? ' active' : ''}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
          <span style={{
            marginLeft: '6px',
            background: current === f.key ? 'rgba(255,255,255,0.2)' : 'var(--panel)',
            color: current === f.key ? '#fff' : 'var(--text-muted)',
            borderRadius: '99px',
            padding: '1px 7px',
            fontSize: '0.73rem',
            fontWeight: '700',
            fontFamily: 'var(--font-mono)',
          }}>
            {counts[f.key]}
          </span>
        </button>
      ))}
    </div>
  );
};

export default Filters;

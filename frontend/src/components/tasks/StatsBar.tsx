// ============================================================
//  StatsBar – pasek statystyk w górnej części dashboardu
// ============================================================

import React from 'react';
import { TaskStats } from '../../types';

interface StatsBarProps {
  stats: TaskStats;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  const completionPct = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '28px' }}>
      {/* Total */}
      <div className="stat-card">
        <div className="stat-value" style={{ color: 'var(--text)' }}>{stats.total}</div>
        <div className="stat-label">Wszystkie</div>
        <div style={{ height: '3px', background: 'var(--border)', borderRadius: '2px', marginTop: '8px' }}>
          <div style={{ height: '100%', width: '100%', background: 'var(--accent)', borderRadius: '2px' }} />
        </div>
      </div>

      {/* Active */}
      <div className="stat-card">
        <div className="stat-value" style={{ color: 'var(--accent)' }}>{stats.active}</div>
        <div className="stat-label">Aktywne</div>
        <div style={{ height: '3px', background: 'var(--border)', borderRadius: '2px', marginTop: '8px' }}>
          <div style={{
            height: '100%',
            width: stats.total > 0 ? `${(stats.active / stats.total) * 100}%` : '0%',
            background: 'var(--accent)',
            borderRadius: '2px',
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* Completed */}
      <div className="stat-card">
        <div className="stat-value" style={{ color: 'var(--success)' }}>{stats.completed}</div>
        <div className="stat-label">Ukończone</div>
        <div style={{ height: '3px', background: 'var(--border)', borderRadius: '2px', marginTop: '8px' }}>
          <div style={{
            height: '100%',
            width: stats.total > 0 ? `${(stats.completed / stats.total) * 100}%` : '0%',
            background: 'var(--success)',
            borderRadius: '2px',
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* Progress */}
      <div className="stat-card">
        <div className="stat-value" style={{
          background: 'linear-gradient(135deg, var(--accent), #8B5CF6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          {completionPct}%
        </div>
        <div className="stat-label">Ukończono</div>
        <div style={{ height: '3px', background: 'var(--border)', borderRadius: '2px', marginTop: '8px' }}>
          <div style={{
            height: '100%',
            width: `${completionPct}%`,
            background: 'linear-gradient(to right, var(--accent), #8B5CF6)',
            borderRadius: '2px',
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>
    </div>
  );
};

export default StatsBar;

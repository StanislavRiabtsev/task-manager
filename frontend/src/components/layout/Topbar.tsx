// ============================================================
//  Topbar – górny pasek nawigacji
// ============================================================

import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const BREADCRUMBS: Record<string, string> = {
  '/': 'Dashboard',
  '/tasks/new': 'Nowe zadanie',
};

const Topbar: React.FC = () => {
  const { pathname } = useLocation();
  const isEdit = pathname.startsWith('/tasks/') && pathname.includes('/edit');

  const crumb = isEdit ? 'Edytuj zadanie' : BREADCRUMBS[pathname] || pathname;

  return (
    <header style={{
      height: '56px',
      background: 'var(--panel)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 28px',
      gap: '12px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>
          Task Manager
        </Link>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <span style={{ color: 'var(--text)', fontWeight: '600' }}>{crumb}</span>
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 10px',
          background: 'var(--success-dim)',
          border: '1px solid rgba(34,197,94,0.2)',
          borderRadius: '99px',
          fontSize: '0.72rem',
          fontWeight: '700',
          color: 'var(--success)',
          letterSpacing: '0.03em',
        }}>
          <span style={{ width: '5px', height: '5px', background: 'var(--success)', borderRadius: '50%', display: 'inline-block' }} />
          API LIVE
        </div>
      </div>
    </header>
  );
};

export default Topbar;

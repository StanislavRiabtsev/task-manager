// ============================================================
//  Sidebar – nawigacja boczna
// ============================================================

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

interface NavItem {
  to: string;
  icon: string;
  label: string;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/',      icon: '⬛', label: 'Dashboard',     end: true },
  { to: '/tasks/new', icon: '＋', label: 'Nowe zadanie' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside style={{
      width: '220px',
      minHeight: '100vh',
      background: 'var(--panel)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: '24px 20px 20px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'var(--accent)',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.9rem',
            fontWeight: '800',
            color: '#fff',
            letterSpacing: '-0.02em',
          }}>TM</div>
          <div>
            <div style={{ fontWeight: '700', fontSize: '0.92rem', letterSpacing: '-0.01em' }}>
              Task Manager
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '500' }}>
              v1.0.0
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '8px 12px 6px' }}>
          Menu
        </div>
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '9px 12px',
              borderRadius: '7px',
              marginBottom: '2px',
              fontSize: '0.88rem',
              fontWeight: '600',
              color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              background: isActive ? 'var(--accent-dim)' : 'transparent',
              transition: 'all 0.15s ease',
              textDecoration: 'none',
              border: isActive ? '1px solid rgba(59,130,246,0.2)' : '1px solid transparent',
            })}
          >
            <span style={{ fontSize: '0.8rem' }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid var(--border)',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
      }}>
        <div>Node.js + Express</div>
        <div>React + TypeScript</div>
      </div>
    </aside>
  );
};

export default Sidebar;

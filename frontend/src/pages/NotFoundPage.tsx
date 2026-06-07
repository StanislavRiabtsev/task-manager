// ============================================================
//  NotFoundPage – ekran błędu 404
// ============================================================

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      {/* Kod błędu */}
      <div className="not-found-code">404</div>

      {/* Komunikat */}
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
        Strona nie istnieje
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '420px', lineHeight: '1.65' }}>
        Podany adres URL nie odpowiada żadnej stronie w aplikacji.
        Sprawdź URL lub wróć do dashboardu.
      </p>

      {/* Dekoracja */}
      <div style={{
        marginTop: '16px',
        marginBottom: '16px',
        padding: '12px 20px',
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.82rem',
        color: 'var(--text-muted)',
      }}>
        <span style={{ color: 'var(--danger)' }}>GET</span>{' '}
        <span style={{ color: 'var(--text)' }}>{window.location.pathname}</span>{' '}
        <span style={{ color: 'var(--danger)' }}>404 Not Found</span>
      </div>

      {/* Akcje */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          ← Wróć
        </button>
        <Link to="/" className="btn btn-primary">
          Dashboard →
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

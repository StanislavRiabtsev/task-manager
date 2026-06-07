// ============================================================
//  CreateTaskPage – formularz tworzenia nowego zadania
// ============================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import TaskForm from '../components/tasks/TaskForm';
import { taskService } from '../services/taskService';
import { CreateTaskPayload } from '../types';

const CreateTaskPage: React.FC = () => {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (payload: CreateTaskPayload): Promise<void> => {
    await taskService.createTask(payload);
    setSuccess(true);
    // Redirect po chwili
    setTimeout(() => navigate('/'), 1200);
  };

  return (
    <div className="page-content" style={{ maxWidth: '680px' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <Link to="/" style={{ color: 'var(--text-muted)' }}>Dashboard</Link>
        <span>/</span>
        <span style={{ color: 'var(--text)' }}>Nowe zadanie</span>
      </div>

      {/* Header */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Nowe zadanie</h1>
          <p className="page-subtitle">Wypełnij formularz, aby dodać nowe zadanie do listy.</p>
        </div>
      </div>

      {/* Success */}
      {success && (
        <div className="alert alert-success" style={{ marginBottom: '20px' }}>
          ✓ Zadanie zostało utworzone! Przekierowuję…
        </div>
      )}

      {/* Form card */}
      <div className="card">
        <TaskForm
          onSubmit={handleSubmit}
          submitLabel="Utwórz zadanie"
        />
      </div>

      {/* Hint */}
      <p style={{ marginTop: '16px', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
        Pola oznaczone * są wymagane. Opis jest opcjonalny.
      </p>
    </div>
  );
};

export default CreateTaskPage;

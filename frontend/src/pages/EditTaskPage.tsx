// ============================================================
//  EditTaskPage – formularz edycji istniejącego zadania
// ============================================================

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import TaskForm from '../components/tasks/TaskForm';
import { taskService } from '../services/taskService';
import { Task, CreateTaskPayload } from '../types';

const EditTaskPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Pobierz zadanie
  useEffect(() => {
    const fetchTask = async () => {
      if (!id) { setFetchError('Brak ID zadania.'); setLoading(false); return; }
      try {
        const data = await taskService.getTaskById(Number(id));
        setTask(data);
      } catch (err) {
        setFetchError(err instanceof Error ? err.message : 'Błąd ładowania zadania.');
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleSubmit = async (payload: CreateTaskPayload): Promise<void> => {
    if (!task) return;
    await taskService.updateTask(task.id, payload);
    setSuccess(true);
    setTimeout(() => navigate('/'), 1200);
  };

  // ── Loading ──
  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Ładowanie zadania…</span>
      </div>
    );
  }

  // ── Error ──
  if (fetchError || !task) {
    return (
      <div className="page-content" style={{ maxWidth: '680px' }}>
        <div className="alert alert-error">
          <span>⚠</span> {fetchError || 'Nie znaleziono zadania.'}
        </div>
        <div style={{ marginTop: '16px' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            ← Wróć do listy
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content" style={{ maxWidth: '680px' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <Link to="/" style={{ color: 'var(--text-muted)' }}>Dashboard</Link>
        <span>/</span>
        <span style={{ color: 'var(--text)' }}>Edytuj: {task.title}</span>
      </div>

      {/* Header */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Edytuj zadanie</h1>
          <p className="page-subtitle">
            Zadanie <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85em', color: 'var(--text-muted)' }}>#{task.id}</span> – zmień dane i zapisz.
          </p>
        </div>
      </div>

      {/* Success */}
      {success && (
        <div className="alert alert-success" style={{ marginBottom: '20px' }}>
          ✓ Zmiany zostały zapisane! Przekierowuję…
        </div>
      )}

      {/* Form card */}
      <div className="card">
        <TaskForm
          initialData={task}
          onSubmit={handleSubmit}
          submitLabel="Zapisz zmiany"
        />
      </div>

      {/* Metadata */}
      <div style={{
        marginTop: '16px',
        padding: '12px 16px',
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        fontSize: '0.78rem',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)',
        display: 'flex',
        gap: '24px',
        flexWrap: 'wrap',
      }}>
        <span>ID: #{task.id}</span>
        <span>Utworzono: {new Date(task.created_at).toLocaleString('pl-PL')}</span>
        <span>Status: {task.status === 1 ? 'Ukończone' : 'Aktywne'}</span>
      </div>
    </div>
  );
};

export default EditTaskPage;

// ============================================================
//  TaskTable – tabela zadań z akcjami
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Task } from '../../types';

interface TaskTableProps {
  tasks: Task[];
  loading: boolean;
  onDelete: (id: number) => Promise<void>;
  onToggleStatus: (task: Task) => Promise<void>;
}

// ── Helper ──
const formatDate = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const truncate = (text: string | null, max = 80): string => {
  if (!text) return '—';
  return text.length > max ? text.slice(0, max) + '…' : text;
};

// ── Confirm Modal ──
interface ConfirmModalProps {
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
}
const ConfirmModal: React.FC<ConfirmModalProps> = ({ title, onConfirm, onCancel }) => (
  <div className="overlay" onClick={onCancel}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      <h3 style={{ marginBottom: '10px' }}>Potwierdź usunięcie</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
        Czy na pewno chcesz usunąć zadanie <strong style={{ color: 'var(--text)' }}>„{title}"</strong>?
        Tej operacji nie można cofnąć.
      </p>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button className="btn btn-secondary" onClick={onCancel}>Anuluj</button>
        <button className="btn btn-primary" style={{ background: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={onConfirm}>
          Usuń zadanie
        </button>
      </div>
    </div>
  </div>
);

// ── Main ──
const TaskTable: React.FC<TaskTableProps> = ({ tasks, loading, onDelete, onToggleStatus }) => {
  const navigate = useNavigate();
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  const handleDelete = async () => {
    if (confirmId === null) return;
    setDeletingId(confirmId);
    setConfirmId(null);
    await onDelete(confirmId);
    setDeletingId(null);
  };

  const handleToggle = async (task: Task) => {
    setTogglingId(task.id);
    await onToggleStatus(task);
    setTogglingId(null);
  };

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Ładowanie zadań…</span>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <div className="empty-title">Brak zadań</div>
        <div className="empty-subtitle">Nie ma żadnych zadań spełniających kryteria filtrowania. Utwórz nowe zadanie.</div>
      </div>
    );
  }

  const confirmTask = tasks.find(t => t.id === confirmId);

  return (
    <>
      {confirmId !== null && confirmTask && (
        <ConfirmModal
          title={confirmTask.title}
          onConfirm={handleDelete}
          onCancel={() => setConfirmId(null)}
        />
      )}

      <div className="task-table-wrap">
        <table className="task-table">
          <thead>
            <tr>
              <th className="col-title">Tytuł</th>
              <th className="col-desc">Opis</th>
              <th className="col-status">Status</th>
              <th className="col-date">Data utworzenia</th>
              <th className="col-actions">Akcje</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task.id}>
                {/* Tytuł */}
                <td className="col-title">
                  <span style={{ fontWeight: 600 }}>{task.title}</span>
                  <span style={{
                    display: 'block',
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                    marginTop: '2px',
                  }}>
                    #{task.id}
                  </span>
                </td>

                {/* Opis */}
                <td className="col-desc">{truncate(task.description)}</td>

                {/* Status */}
                <td className="col-status">
                  <span className={`badge badge-${task.status === 1 ? 'completed' : 'active'}`}>
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
                    {task.status === 1 ? 'Ukończone' : 'Aktywne'}
                  </span>
                </td>

                {/* Data */}
                <td className="col-date">{formatDate(task.created_at)}</td>

                {/* Akcje */}
                <td className="col-actions">
                  <div className="actions-cell">
                    {/* Toggle */}
                    <button
                      className={`btn btn-sm btn-icon ${task.status === 1 ? 'btn-ghost' : 'btn-success'}`}
                      onClick={() => handleToggle(task)}
                      disabled={togglingId === task.id}
                      title={task.status === 1 ? 'Oznacz jako aktywne' : 'Oznacz jako ukończone'}
                    >
                      {togglingId === task.id ? '…' : task.status === 1 ? '↩' : '✓'}
                    </button>

                    {/* Edit */}
                    <button
                      className="btn btn-sm btn-icon btn-ghost"
                      onClick={() => navigate(`/tasks/${task.id}/edit`)}
                      title="Edytuj zadanie"
                    >
                      ✎
                    </button>

                    {/* Delete */}
                    <button
                      className="btn btn-sm btn-icon btn-danger"
                      onClick={() => setConfirmId(task.id)}
                      disabled={deletingId === task.id}
                      title="Usuń zadanie"
                    >
                      {deletingId === task.id ? '…' : '✕'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default TaskTable;

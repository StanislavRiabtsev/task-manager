// ============================================================
//  TaskCard – karta podsumowania zadania (widok mobilny/grid)
// ============================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onToggleStatus: (task: Task) => void;
}

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('pl-PL', { day: '2-digit', month: 'short', year: 'numeric' });

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete, onToggleStatus }) => {
  const navigate = useNavigate();
  const isCompleted = task.status === 1;

  return (
    <div className="card" style={{
      cursor: 'default',
      borderLeft: `3px solid ${isCompleted ? 'var(--success)' : 'var(--accent)'}`,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '10px' }}>
        <div>
          <h3 style={{
            fontSize: '0.95rem',
            fontWeight: 700,
            textDecoration: isCompleted ? 'line-through' : 'none',
            color: isCompleted ? 'var(--text-secondary)' : 'var(--text)',
            marginBottom: '4px',
          }}>
            {task.title}
          </h3>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            #{task.id} · {formatDate(task.created_at)}
          </span>
        </div>
        <span className={`badge badge-${isCompleted ? 'completed' : 'active'}`}>
          {isCompleted ? 'Ukończone' : 'Aktywne'}
        </span>
      </div>

      {/* Description */}
      {task.description && (
        <p style={{
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          lineHeight: '1.55',
          marginBottom: '16px',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {task.description}
        </p>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: '6px', marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
        <button
          className={`btn btn-sm ${isCompleted ? 'btn-ghost' : 'btn-success'}`}
          onClick={() => onToggleStatus(task)}
          style={{ flex: 1 }}
        >
          {isCompleted ? '↩ Cofnij' : '✓ Ukończ'}
        </button>
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => navigate(`/tasks/${task.id}/edit`)}
        >
          ✎ Edytuj
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(task.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default TaskCard;

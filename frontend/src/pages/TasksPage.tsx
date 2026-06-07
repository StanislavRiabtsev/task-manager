// ============================================================
//  TasksPage – Dashboard / Lista zadań
// ============================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import TaskTable from '../components/tasks/TaskTable';
import Filters from '../components/tasks/Filters';
import StatsBar from '../components/tasks/StatsBar';

const TasksPage: React.FC = () => {
  const navigate = useNavigate();
  const { tasks, stats, loading, error, filter, setFilter, deleteTask, toggleStatus } = useTasks();

  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Zarządzaj wszystkimi swoimi zadaniami w jednym miejscu.</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/tasks/new')}>
          + Nowe zadanie
        </button>
      </div>

      {/* Statystyki */}
      <StatsBar stats={stats} />

      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', gap: '12px', flexWrap: 'wrap' }}>
        <Filters current={filter} stats={stats} onChange={setFilter} />
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => window.location.reload()}
          title="Odśwież"
          style={{ color: 'var(--text-muted)' }}
        >
          ↻ Odśwież
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error" style={{ marginBottom: '20px' }}>
          <span>⚠</span> {error}
        </div>
      )}

      {/* Tabela */}
      <TaskTable
        tasks={tasks}
        loading={loading}
        onDelete={deleteTask}
        onToggleStatus={toggleStatus}
      />

      {/* Footer info */}
      {!loading && tasks.length > 0 && (
        <div style={{
          marginTop: '16px',
          textAlign: 'right',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          Wyświetlono {tasks.length} z {stats.total} zadań
        </div>
      )}
    </div>
  );
};

export default TasksPage;

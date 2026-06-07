// ============================================================
//  useTasks – custom hook do zarządzania stanem zadań
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { Task, TaskStats, FilterType } from '../types';
import { taskService } from '../services/taskService';

interface UseTasksReturn {
  tasks: Task[];
  stats: TaskStats;
  loading: boolean;
  error: string | null;
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  refresh: () => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  toggleStatus: (task: Task) => Promise<void>;
}

export const useTasks = (): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats>({ total: 0, active: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await taskService.getAllTasks(filter);
      setTasks(result.tasks);
      setStats(result.stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd ładowania zadań.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const deleteTask = async (id: number): Promise<void> => {
    try {
      await taskService.deleteTask(id);
      await fetchTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd usuwania zadania.');
    }
  };

  const toggleStatus = async (task: Task): Promise<void> => {
    try {
      await taskService.updateTask(task.id, {
        status: task.status === 0 ? 1 : 0,
      });
      await fetchTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd zmiany statusu.');
    }
  };

  return {
    tasks,
    stats,
    loading,
    error,
    filter,
    setFilter,
    refresh: fetchTasks,
    deleteTask,
    toggleStatus,
  };
};

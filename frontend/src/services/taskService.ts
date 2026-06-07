// ============================================================
//  taskService.ts – komunikacja z REST API (axios)
// ============================================================

import axios, { AxiosInstance, AxiosError } from 'axios';
import {
  Task,
  TaskStats,
  CreateTaskPayload,
  UpdateTaskPayload,
  ApiResponse,
  FilterType,
  TaskStatus,
} from '../types';

// ──────────────────────────────────────────────
// Instancja axios
// ──────────────────────────────────────────────

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Interceptor – obsługa błędów globalnie
api.interceptors.response.use(
  response => response,
  (error: AxiosError<{ error: { message: string } }>) => {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Nieznany błąd serwera.';
    return Promise.reject(new Error(message));
  }
);

// ──────────────────────────────────────────────
// Helper – mapowanie filtra na status
// ──────────────────────────────────────────────

const filterToStatus = (filter: FilterType): TaskStatus | undefined => {
  if (filter === 'active') return 0;
  if (filter === 'completed') return 1;
  return undefined;
};

// ──────────────────────────────────────────────
// Serwis zadań
// ──────────────────────────────────────────────

export const taskService = {
  /**
   * Pobierz listę zadań (opcjonalnie filtrowaną)
   */
  async getAllTasks(
    filter: FilterType = 'all'
  ): Promise<{ tasks: Task[]; stats: TaskStats }> {
    const status = filterToStatus(filter);
    const params = status !== undefined ? { status } : {};
    const { data } = await api.get<ApiResponse<Task[]>>('/tasks', { params });
    return {
      tasks: data.data,
      stats: data.meta
        ? { total: data.meta.total, active: data.meta.active, completed: data.meta.completed }
        : { total: 0, active: 0, completed: 0 },
    };
  },

  /**
   * Pobierz jedno zadanie
   */
  async getTaskById(id: number): Promise<Task> {
    const { data } = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return data.data;
  },

  /**
   * Utwórz zadanie
   */
  async createTask(payload: CreateTaskPayload): Promise<Task> {
    const { data } = await api.post<ApiResponse<Task>>('/tasks', payload);
    return data.data;
  },

  /**
   * Zaktualizuj zadanie
   */
  async updateTask(id: number, payload: UpdateTaskPayload): Promise<Task> {
    const { data } = await api.put<ApiResponse<Task>>(`/tasks/${id}`, payload);
    return data.data;
  },

  /**
   * Usuń zadanie
   */
  async deleteTask(id: number): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },

  /**
   * Pobierz statystyki
   */
  async getStats(): Promise<TaskStats> {
    const { data } = await api.get<ApiResponse<TaskStats>>('/tasks/stats');
    return data.data;
  },
};

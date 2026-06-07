// ============================================================
//  Typy globalne aplikacji
// ============================================================

export type TaskStatus = 0 | 1;

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  created_at: string;
}

export interface TaskStats {
  total: number;
  active: number;
  completed: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: TaskStats & { filtered: boolean };
}

export interface ApiError {
  success: false;
  error: {
    message: string;
    statusCode: number;
  };
}

export type FilterType = 'all' | 'active' | 'completed';

export interface CreateTaskPayload {
  title: string;
  description?: string;
  status?: TaskStatus;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

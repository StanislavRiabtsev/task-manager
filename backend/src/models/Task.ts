// ============================================================
//  Task Model – reprezentacja danych + zapytania SQL (Repository)
// ============================================================

import { pool } from "../config/database";
import { ResultSetHeader, RowDataPacket } from "mysql2";

// ──────────────────────────────────────────────
// Typy
// ──────────────────────────────────────────────

export type TaskStatus = 0 | 1; // 0 = aktywne, 1 = ukończone

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  created_at: Date;
}

export interface CreateTaskDTO {
  title: string;
  description?: string;
  status?: TaskStatus;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export interface TaskFilters {
  status?: TaskStatus;
}

// ──────────────────────────────────────────────
// TaskModel – metody dostępu do bazy
// ──────────────────────────────────────────────

export const TaskModel = {
  /**
   * Pobierz wszystkie zadania (opcjonalnie filtrowane po statusie)
   */
  async findAll(filters: TaskFilters = {}): Promise<Task[]> {
    let sql = "SELECT * FROM tasks";
    const params: unknown[] = [];

    if (filters.status !== undefined) {
      sql += " WHERE status = ?";
      params.push(filters.status);
    }

    sql += " ORDER BY created_at DESC";

    const [rows] = await pool.execute<RowDataPacket[]>(sql, params);
    return rows as Task[];
  },

  /**
   * Pobierz jedno zadanie po ID
   */
  async findById(id: number): Promise<Task | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT * FROM tasks WHERE id = ?",
      [id],
    );
    const tasks = rows as Task[];
    return tasks.length > 0 ? tasks[0] : null;
  },

  /**
   * Utwórz nowe zadanie
   */
  async create(data: CreateTaskDTO): Promise<Task> {
    const { title, description = null, status = 0 } = data;

    const [result] = await pool.execute<ResultSetHeader>(
      "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)",
      [title, description, status],
    );

    const insertId = (result as ResultSetHeader).insertId;
    const newTask = await this.findById(insertId);

    if (!newTask) throw new Error("Failed to retrieve created task.");
    return newTask;
  },

  /**
   * Zaktualizuj istniejące zadanie
   */
  async update(id: number, data: UpdateTaskDTO): Promise<Task | null> {
    const fields: string[] = [];
    const params: unknown[] = [];

    if (data.title !== undefined) {
      fields.push("title = ?");
      params.push(data.title);
    }
    if (data.description !== undefined) {
      fields.push("description = ?");
      params.push(data.description);
    }
    if (data.status !== undefined) {
      fields.push("status = ?");
      params.push(data.status);
    }

    if (fields.length === 0) return this.findById(id);

    params.push(id);
    await pool.execute<ResultSetHeader>(
      `UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`,
      params,
    );

    return this.findById(id);
  },

  /**
   * Usuń zadanie
   */
  async delete(id: number): Promise<boolean> {
    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM tasks WHERE id = ?",
      [id],
    );
    return (result as ResultSetHeader).affectedRows > 0;
  },

  /**
   * Statystyki
   */
  async getStats(): Promise<{
    total: number;
    active: number;
    completed: number;
  }> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT
         COUNT(*) AS total,
         COALESCE(SUM(status = 0), 0) AS active,
         COALESCE(SUM(status = 1), 0) AS completed
       FROM tasks`,
    );
    const row = rows[0];
    return {
      total: Number(row.total),
      active: Number(row.active),
      completed: Number(row.completed),
    };
  },
};

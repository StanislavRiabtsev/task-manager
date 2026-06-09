import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { TaskModel, TaskStatus } from '../models/Task';
import { AppError } from '../middleware/errorHandler';

const validateRequest = (req: Request): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new AppError(
      `Błąd walidacji: ${errors.array().map(e => e.msg).join(', ')}`,
      400
    );
  }
};

export const TaskController = {
  getAllTasks: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const statusParam = req.query.status;
      const filters: { status?: TaskStatus } = {};

      if (statusParam !== undefined) {
        const statusNum = Number(statusParam);
        if (statusNum !== 0 && statusNum !== 1) {
          throw new AppError('Parametr status musi być 0 (aktywne) lub 1 (ukończone).', 400);
        }
        filters.status = statusNum as TaskStatus;
      }

      const tasks = await TaskModel.findAll(filters);
      const stats = await TaskModel.getStats();

      res.json({
        success: true,
        data: tasks,
        meta: { ...stats, filtered: statusParam !== undefined },
      });
    } catch (error) {
      next(error);
    }
  },

  getTaskById: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) throw new AppError('Nieprawidłowe ID zadania.', 400);

      const task = await TaskModel.findById(id);
      if (!task) throw new AppError(`Zadanie o ID ${id} nie istnieje.`, 404);

      res.json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  },

  createTask: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      validateRequest(req);

      const { title, description, status } = req.body;

      const task = await TaskModel.create({
        title: title.trim(),
        description: description?.trim() || undefined,
        status: status !== undefined ? Number(status) as TaskStatus : 0,
      });

      res.status(201).json({
        success: true,
        message: 'Zadanie zostało utworzone pomyślnie.',
        data: task,
      });
    } catch (error) {
      next(error);
    }
  },

  updateTask: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      validateRequest(req);

      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) throw new AppError('Nieprawidłowe ID zadania.', 400);

      const existing = await TaskModel.findById(id);
      if (!existing) throw new AppError(`Zadanie o ID ${id} nie istnieje.`, 404);

      const { title, description, status } = req.body;

      const updated = await TaskModel.update(id, {
        title: title?.trim(),
        description: description?.trim(),
        status: status !== undefined ? Number(status) as TaskStatus : undefined,
      });

      res.json({
        success: true,
        message: 'Zadanie zostało zaktualizowane.',
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  },

  deleteTask: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) throw new AppError('Nieprawidłowe ID zadania.', 400);

      const existing = await TaskModel.findById(id);
      if (!existing) throw new AppError(`Zadanie o ID ${id} nie istnieje.`, 404);

      await TaskModel.delete(id);

      res.json({
        success: true,
        message: 'Zadanie zostało usunięte.',
        data: null,
      });
    } catch (error) {
      next(error);
    }
  },

  getStats: async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const stats = await TaskModel.getStats();
      res.json({ success: true, data: stats });
    } catch (error) {
      next(error);
    }
  },
};

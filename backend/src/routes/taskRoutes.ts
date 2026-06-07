// ============================================================
//  Routing zadań – /api/tasks
// ============================================================

import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';
import { createTaskValidators, updateTaskValidators } from '../middleware/validators';

const router = Router();

// ── Statystyki (musi być przed /:id, żeby nie zostać przechwycony) ──
router.get('/stats', TaskController.getStats);

// ── CRUD ──
router.get('/', TaskController.getAllTasks);
router.get('/:id', TaskController.getTaskById);
router.post('/', createTaskValidators, TaskController.createTask);
router.put('/:id', updateTaskValidators, TaskController.updateTask);
router.delete('/:id', TaskController.deleteTask);

export default router;

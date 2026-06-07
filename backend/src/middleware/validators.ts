// ============================================================
//  Walidatory – express-validator
// ============================================================

import { body } from 'express-validator';

export const createTaskValidators = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Tytuł jest wymagany.')
    .isLength({ min: 3 })
    .withMessage('Tytuł musi mieć co najmniej 3 znaki.')
    .isLength({ max: 255 })
    .withMessage('Tytuł nie może przekraczać 255 znaków.'),

  body('description')
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Opis nie może przekraczać 2000 znaków.'),

  body('status')
    .optional()
    .isIn([0, 1, '0', '1'])
    .withMessage('Status musi być 0 (aktywne) lub 1 (ukończone).'),
];

export const updateTaskValidators = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage('Tytuł musi mieć co najmniej 3 znaki.')
    .isLength({ max: 255 })
    .withMessage('Tytuł nie może przekraczać 255 znaków.'),

  body('description')
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Opis nie może przekraczać 2000 znaków.'),

  body('status')
    .optional()
    .isIn([0, 1, '0', '1'])
    .withMessage('Status musi być 0 (aktywne) lub 1 (ukończone).'),
];

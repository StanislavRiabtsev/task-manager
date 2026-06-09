import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Object.setPrototypeOf(this, AppError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export const notFoundHandler = (req: Request, _res: Response, next: NextFunction): void => {
  next(new AppError(`Nie znaleziono ścieżki: ${req.method} ${req.originalUrl}`, 404));
};

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof AppError && err.isOperational) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        statusCode: err.statusCode,
      },
    });
    return;
  }

  const mysqlError = err as NodeJS.ErrnoException;
  if (mysqlError.code === 'ER_DUP_ENTRY') {
    res.status(409).json({
      success: false,
      error: { message: 'Duplikat – zasób już istnieje.', statusCode: 409 },
    });
    return;
  }

  console.error('💥 Nieznany błąd:', err);
  res.status(500).json({
    success: false,
    error: {
      message: 'Wewnętrzny błąd serwera.',
      statusCode: 500,
    },
  });
};

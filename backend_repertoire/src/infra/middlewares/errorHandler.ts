import { Request, Response, NextFunction } from "express";
import { AppError } from "../../utils/AppError";
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const isAppError = err instanceof AppError;

  const statusCode = isAppError ? err.statusCode : 500;
  const message = isAppError ? err.message : "Internal Server Error";

  // 🔎 Log full error only in dev
  if (process.env.NODE_ENV !== "production") {
    console.error({
      message: err.message,
      stack: err.stack,
    });
  }

  return res.status(statusCode).json({
    status: "error",
    statusCode,
    message,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
};

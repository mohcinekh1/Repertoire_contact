export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean = true;
  constructor(public message: string, statusCode = 400) {
    super(message);
    this.name = "APP_ERROR";
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}
